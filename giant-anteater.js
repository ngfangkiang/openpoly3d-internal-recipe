// Asset: giant_anteater | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2B Wild Quadruped) | Rig: quadruped_creature
// Signature: Elongated tubular snout, diagonal shoulder stripe, shaggy banner tail, curved digging claws

export const meta = {
    id: 'giant_anteater',
    name: 'Giant Anteater',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wild_creature', 'foraging_tongue', 'equippable_sockets'],
    sceneTags: ['animal', 'anteater', 'wildlife', 'savanna', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cerrado_classic', options: ['cerrado_classic', 'golden_tamandua', 'twilight_forager'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.08, min: 0.96, max: 1.22, step: 0.04 },
        tongueExtended: { type: 'boolean', group: 'structure', default: true },
        hasTrackerCollar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cerrado Anteater', values: { colorway: 'cerrado_classic', accentColor: '', bodyLength: 1.08, tongueExtended: true, hasTrackerCollar: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Juvenile Forager', values: { colorway: 'golden_tamandua', accentColor: '', bodyLength: 0.96, tongueExtended: false, hasTrackerCollar: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Alpha Giant Anteater', values: { colorway: 'cerrado_classic', accentColor: '', bodyLength: 1.22, tongueExtended: true, hasTrackerCollar: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Nocturnal Tracker', values: { colorway: 'twilight_forager', accentColor: '#00E5FF', bodyLength: 1.12, tongueExtended: true, hasTrackerCollar: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Golden Tamandua', values: { colorway: 'golden_tamandua', accentColor: '#FF9E2C', bodyLength: 1.04, tongueExtended: false, hasTrackerCollar: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['savanna_termite_mound', 'cerrado_acacia_tree', 'golden_capybara', 'field_researcher_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeConformedSaddlePad, makeConformedLimbCuff,
        makeSkinnedLimb, makeSculptedPawOrHoof, makeCurvedPatch, makeTaperedTube,
        makeBeveledExtrude, makeRoundedBox, makeSmoothBlob, blendSeamNormals,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cerrado_classic', 'golden_tamandua', 'twilight_forager'], 'cerrado_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.96, 1.22, 1.08);
    const tongueExtended = options.tongueExtended !== undefined ? Boolean(options.tongueExtended) : true;
    const hasTrackerCollar = options.hasTrackerCollar !== undefined ? Boolean(options.hasTrackerCollar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, tongueExtended, hasTrackerCollar, nightMode, scale: S });

    const PALETTES = {
        cerrado_classic: {
            coat: '#6D645B', stripe: '#222429', cream: '#EFE7D6', belly: '#8C8174',
            mane: '#433D38', foreleg: '#ECE3D0', claw: '#E4D8BE', tongue: '#E97288',
            collar: '#5A3A22', brass: '#D4A24C', glow: '#FF9E2C'
        },
        golden_tamandua: {
            coat: '#D4A55B', stripe: '#2A2320', cream: '#F7EBD2', belly: '#E6C68C',
            mane: '#7A5428', foreleg: '#F2E0B8', claw: '#E6DCC8', tongue: '#F07C92',
            collar: '#4A311E', brass: '#E2B350', glow: '#FF9E2C'
        },
        twilight_forager: {
            coat: '#424954', stripe: '#191C22', cream: '#D8E2EE', belly: '#5C6573',
            mane: '#272C35', foreleg: '#CED8E6', claw: '#D4DCE6', tongue: '#E66E8A',
            collar: '#323741', brass: '#B8C4D0', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cerrado_classic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.215 * S,
        chestRy: 0.255 * S,
        hipY: 0.54 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        neckH: 0.13 * S,
        neckFwd: 0.22 * S,
        headLen: 0.48 * S,
        craniumW: 0.155 * S,
        craniumH: 0.165 * S,
        snoutW: 0.054 * S,
        snoutH: 0.056 * S,
        snoutExtLen: 0.19 * S,
        tailLen: 0.84 * S,
        tongueExtended,
        hasTrackerCollar
    });

    const matCoat = makeMat('mat_anteater_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.68, metalness: 0.02, microKind: 'hide_wrinkle',
        aoShadowTint: 'warm_peach', airbrushGradient: 0.07
    });
    const matStripe = makeMat('mat_anteater_stripe', 'organic_skin', {
        color: pal.stripe, roughness: 0.72, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matCream = makeMat('mat_anteater_cream', 'organic_skin', {
        color: pal.cream, roughness: 0.64, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matBelly = makeMat('mat_anteater_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.70, metalness: 0.02
    });
    const matMane = makeMat('mat_anteater_mane', 'cloth_accent', {
        color: pal.mane, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matForeleg = makeMat('mat_anteater_foreleg', 'organic_skin', {
        color: pal.foreleg, roughness: 0.62, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matClaw = makeMat('mat_anteater_claw', 'secondary_trim', {
        color: pal.claw, roughness: 0.36, metalness: 0.06, microKind: 'horn_bone'
    });
    const matNose = makeMat('mat_anteater_nose', 'glass_clear', {
        color: '#1A1C21', roughness: 0.14, metalness: 0.08
    });
    const matTongue = makeMat('mat_anteater_tongue', 'organic_skin', {
        color: pal.tongue, roughness: 0.24, metalness: 0.04
    });
    const matCollar = makeMat('mat_anteater_collar', 'secondary_trim', {
        color: pal.collar, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_anteater_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBeacon = makeMat('mat_anteater_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cerrado_classic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_anteater_coat) matByName.mat_anteater_coat.color.set(p.coat);
        if (matByName.mat_anteater_stripe) matByName.mat_anteater_stripe.color.set(p.stripe);
        if (matByName.mat_anteater_cream) matByName.mat_anteater_cream.color.set(p.cream);
        if (matByName.mat_anteater_belly) matByName.mat_anteater_belly.color.set(p.belly);
        if (matByName.mat_anteater_mane) matByName.mat_anteater_mane.color.set(p.mane);
        if (matByName.mat_anteater_foreleg) matByName.mat_anteater_foreleg.color.set(p.foreleg);
        if (matByName.mat_anteater_claw) matByName.mat_anteater_claw.color.set(p.claw);
        if (matByName.mat_anteater_tongue) matByName.mat_anteater_tongue.color.set(p.tongue);
        if (matByName.mat_anteater_collar) matByName.mat_anteater_collar.color.set(p.collar);
        if (matByName.mat_anteater_brass) matByName.mat_anteater_brass.color.set(p.brass);
        if (matByName.mat_anteater_beacon) {
            matByName.mat_anteater_beacon.color.set(g);
            setDayEmissive(matByName.mat_anteater_beacon, g, 0.22);
            setNightEmissive(matByName.mat_anteater_beacon, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.92, 0.96, 0.048 * S, {
        proportionMode: 'heroic_steed', dorsalRidge: 0.055, sternalKeel: 0.09, bellyFlat: 0.05,
        muscleProfile: { pectoralBulge: 0.07, ribFluting: 0.03, flankTuck: 0.04, haunchFlare: 0.08 }
    });
    const torsoMesh = markNamedPart(makeMesh('anteater_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Ventral countershading belly patch
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.len * 0.60, 0.008 * S, 1 / (sMid.rx * 1.04), 0, { segX: 6, segY: 3, oval: 0.88 });
    const bellyPatch = makeMesh('anteater_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.003 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    // Sculpted scapula & haunch muscle masses blended into static torso
    const haunchGeo = makeSmoothBlob(0.115 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.68, scaleY: 1.05, scaleZ: 1.18, seed: 11 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hMesh = makeMesh(`anteater_haunch_${side}`, haunchGeo, matCoat);
        hMesh.position.set(sgn * (sRear.rx * 0.68), sRear.cy - 0.01 * S, L.rearZ - 0.02 * S);
        bodyPivot.add(hMesh);
        blendSeamNormals(hMesh, null, torsoMesh, null, 0.06 * S);
    }
    haunchGeo.dispose();

    // Iconic diagonal black-and-cream shoulder-to-flank stripe (stepped clearances to prevent Z-fighting)
    const creamBorderGeo = makeConformedSaddlePad(torsoSpec, -0.06 * S, L.halfL * 0.72, {
        segZ: 12, segA: 14, spanAngleDeg: 138, thickness: 0.005 * S, clearance: 0.001 * S
    });
    bodyPivot.add(makeMesh('anteater_stripe_border', creamBorderGeo, matCream));
    creamBorderGeo.dispose();

    const blackStripeGeo = makeConformedSaddlePad(torsoSpec, -0.02 * S, L.halfL * 0.64, {
        segZ: 10, segA: 12, spanAngleDeg: 124, thickness: 0.006 * S, clearance: 0.007 * S
    });
    bodyPivot.add(markNamedPart(makeMesh('anteater_shoulder_stripe', blackStripeGeo, matStripe)));
    blackStripeGeo.dispose();

    // Shaggy dorsal crest/mane tufts along spine (keeping rider_seat zone clean)
    const maneZs = [L.halfL * 0.66, L.halfL * 0.44, L.halfL * 0.22, -L.halfL * 0.22, -L.halfL * 0.48, -L.halfL * 0.70];
    for (let i = 0; i < maneZs.length; i++) {
        const zM = maneZs[i];
        const hTuft = (0.075 + (i % 2) * 0.018) * S;
        const tuftGeo = makeBeveledExtrude(
            [[-0.055 * S, 0], [0.048 * S, 0], [0.015 * S, hTuft], [-0.042 * S, hTuft * 0.84]],
            0.036 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.012 * S }
        );
        const frame = torsoSpec.evalSurfaceFrameAt(zM, 0, -0.016 * S);
        const tuft = makeMesh(`anteater_mane_tuft_${i}`, tuftGeo, matMane);
        tuft.position.set(frame.pos[0], frame.pos[1], frame.pos[2]);
        tuft.rotation.set(0, (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.06);
        bodyPivot.add(tuft);
        tuftGeo.dispose();
    }

    // Neck & Elongated Head
    const headSpec = {
        headProfile: 'canine_fox',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.052 * S,
        browRidge: 0.014 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S, name: 'anteater_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.135 * S, rMid: 0.108 * S, rTip: 0.082 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });
    const neckManeInfo = neckRes.evalNeckAt(0.45, -0.012 * S);
    const neckTuftGeo = makeBeveledExtrude(
        [[-0.048 * S, 0], [0.045 * S, 0], [0.010 * S, 0.068 * S], [-0.038 * S, 0.058 * S]],
        0.032 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S }
    );
    const neckTuft = makeMesh('anteater_neck_mane', neckTuftGeo, matMane);
    neckTuft.position.set(...neckManeInfo.localPos);
    neckManeInfo.bone.add(neckTuft);
    neckTuftGeo.dispose();

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-45, 45], z: [-18, 18] }
    }));
    const headPitch = 0.34;
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [headPitch, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('anteater_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matCoat, trim: matStripe, nostril: matNose, gum: matTongue, tongue: matTongue
    }, {
        faceHost: headOffset, archetypeRole: 'canine_fox', pupilShape: 'round',
        eyeRadius: 0.017 * S, hasArticulatedJaw: false, skipNose: true
    });

    // Iconic elongated curved tubular snout extension + moist button nose tip
    const snoutCurve = [
        [0, -0.036 * S, L.headLen * 0.64],
        [0, -0.056 * S, L.headLen * 0.80],
        [0, -0.082 * S, L.headLen * 0.84 + L.snoutExtLen * 0.55],
        [0, -0.106 * S, L.headLen * 0.84 + L.snoutExtLen]
    ];
    const snoutTubeGeo = makeTaperedTube(snoutCurve, [0.034 * S, 0.028 * S, 0.022 * S, 0.016 * S], 12, 10, { capEnds: true });
    headOffset.add(markNamedPart(makeMesh('anteater_snout_tube', snoutTubeGeo, matCoat)));
    snoutTubeGeo.dispose();

    const snoutTipPos = snoutCurve[3];
    const noseTipGeo = makeSmoothBlob(0.017 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.05, scaleY: 0.88, scaleZ: 0.95 });
    const noseTip = makeMesh('anteater_nose_tip', noseTipGeo, matNose, false);
    noseTip.position.set(snoutTipPos[0], snoutTipPos[1] + 0.002 * S, snoutTipPos[2] + 0.006 * S);
    headOffset.add(noseTip);
    noseTipGeo.dispose();

    // Articulated jaw/mouth-tip pivot for tongue & mouth_fx
    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headOffset, [0, snoutTipPos[1] - 0.006 * S, snoutTipPos[2] - 0.010 * S], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 30] }
    }));
    if (tongueExtended) {
        const tonguePts = [
            [0, 0, -0.012 * S],
            [0.004 * S, -0.018 * S, 0.065 * S],
            [0.018 * S, -0.052 * S, 0.145 * S],
            [0.028 * S, -0.095 * S, 0.215 * S],
            [0.020 * S, -0.125 * S, 0.255 * S]
        ];
        const tongueGeo = makeTaperedTube(tonguePts, [0.0075 * S, 0.0065 * S, 0.0055 * S, 0.0045 * S, 0.003 * S], 14, 8, { capEnds: true });
        jawPivot.add(markNamedPart(makeMesh('anteater_tongue', tongueGeo, matTongue)));
        tongueGeo.dispose();
    }

    // Small rounded ears (counter-pitched upright, asymmetric tilt + optional researcher ear tag on left ear)
    const earGeo = makeBeveledExtrude(
        [[-0.024 * S, 0], [0.024 * S, 0], [0.020 * S, 0.044 * S], [-0.020 * S, 0.044 * S]],
        0.014 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.014 * S }
    );
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headOffset, [sgn * 0.064 * S, 0.062 * S, 0.03 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 18], z: [-22, 22] }
        });
        const asymTilt = side === 'l' ? 0.22 : -0.32;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [-headPitch * 0.72, 0, asymTilt], [0, 0, 0], { isPreview: false });
        const earMesh = makeMesh(`anteater_ear_${side}`, earGeo, matCoat);
        earMesh.position.set(0, -0.008 * S, 0);
        earOff.add(earMesh);

        if (hasTrackerCollar && side === 'l') {
            const tagGeo = makeRoundedBox(0.022 * S, 0.026 * S, 0.006 * S, 0.003 * S, 1, 2.2);
            const earTag = makeMesh('anteater_ear_tag_l', tagGeo, matBeacon, false);
            earTag.position.set(0.018 * S, 0.022 * S, 0.006 * S);
            earTag.rotation.z = -0.25;
            earOff.add(earTag);
            tagGeo.dispose();
        }
    }
    earGeo.dispose();

    // Optional asymmetric wildlife researcher tracker collar + brass buckle + GPS beacon
    if (hasTrackerCollar) {
        const collarPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            collarPts.push([
                Math.sin(a) * 0.132 * S,
                0.045 * S - Math.cos(a) * 0.038 * S,
                L.halfL * 0.75 + Math.cos(a) * 0.115 * S
            ]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.018 * S, 18, 8, { closed: true, profile: 'strap', aspect: 1.5 });
        bodyPivot.add(markNamedPart(makeMesh('anteater_tracker_collar', collarGeo, matCollar)));
        collarGeo.dispose();

        const buckleGeo = makeRoundedBox(0.022 * S, 0.042 * S, 0.036 * S, 0.006 * S, 2, 2.3);
        const buckle = makeMesh('anteater_collar_buckle_r', buckleGeo, matBrass);
        buckle.position.set(-0.134 * S, 0.045 * S, L.halfL * 0.75);
        bodyPivot.add(buckle);
        buckleGeo.dispose();

        const podGeo = makeRoundedBox(0.042 * S, 0.048 * S, 0.056 * S, 0.010 * S, 2, 2.3);
        const pod = makeMesh('anteater_tracker_pod_l', podGeo, matCollar);
        pod.position.set(0.112 * S, 0.105 * S, L.halfL * 0.72);
        pod.rotation.z = -0.52;
        bodyPivot.add(pod);
        podGeo.dispose();

        const ledGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.1, scaleY: 0.75, scaleZ: 1.1 });
        const led = makeMesh('anteater_tracker_led', ledGeo, matBeacon, false);
        led.position.set(0.128 * S, 0.122 * S, L.halfL * 0.72);
        bodyPivot.add(led);
        ledGeo.dispose();
    }

    // Sturdy quadruped legs with exact +X rotation sign law & iconic curved front digging claws
    const deg = Math.PI / 180;
    const legPairLens = { f: L.hipY * 0.85, r: L.hipY * 0.85 };
    const clawCurve = [[0, 0, 0], [0, -0.010 * S, 0.032 * S], [0, -0.028 * S, 0.052 * S], [0, -0.038 * S, 0.046 * S]];
    const clawGeo = makeTaperedTube(clawCurve, [0.0095 * S, 0.0075 * S, 0.0045 * S, 0.0018 * S], 8, 6, { capEnds: true });

    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 38;
        const ankleX = isFront ? -4 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.24;
        const footClearY = 0.048 * S;
        const totalDrop = Math.max(0.24 * S, (L.hipY + originY - footClearY) / Math.max(0.6, cosSum));
        legPairLens[prefix] = totalDrop;

        const legMat = isFront ? matForeleg : matCoat;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, legMat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.088 : 0.095) * S,
                rJoint: 0.062 * S,
                rEnd: 0.048 * S,
                chubbyFlare: 0.18,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.68), originY, zPos],
                restAngleXDeg: restX,
                lowerBendXDeg: lowerX,
                ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            // Distinctive black wrist band on cream forelegs
            if (isFront) {
                const bandGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.56, yEndFrac: 0.88,
                    clearance: 0.008 * S, flareTop: 0.003 * S, flareBot: 0.003 * S
                });
                leg.lowerAttachFrame.add(makeMesh(`anteater_wrist_band_${side}`, bandGeo, matStripe));
                bandGeo.dispose();
            }

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'canine_paw', {
                primary: isFront ? matForeleg : matCoat,
                claw: matClaw,
                pad: matStripe
            }, { scale: S * 0.88 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            // Oversized curved digging claws on front paws
            if (isFront) {
                for (let c = 0; c < 3; c++) {
                    const claw = makeMesh(`anteater_dig_claw_${side}_${c}`, clawGeo, matClaw);
                    const xOff = (c - 1) * 0.022 * S;
                    const cScale = c === 1 ? 1.18 : 0.88;
                    claw.scale.set(cScale, cScale, cScale);
                    claw.position.set(xOff, 0.024 * S, 0.036 * S);
                    claw.rotation.y = -sgn * 0.16;
                    paw.add(claw);
                }
            }
        }
    }
    clawGeo.dispose();

    // Signature massive shaggy banner tail (skinned spine + layered hanging fur fronds)
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        style: 'terrestrial',
        name: 'anteater_tail_core',
        zAttach: -L.halfL * 0.80,
        points: [
            [0, 0, 0],
            [0, 0.02 * S, -L.tailLen * 0.34],
            [0, -0.01 * S, -L.tailLen * 0.68],
            [0, 0.03 * S, -L.tailLen]
        ],
        radii: [0.072 * S, 0.092 * S, 0.084 * S, 0.034 * S],
        aspect: 1.38,
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-22, 26], y: [-38, 38] } });
    }

    // Hanging shaggy plume curtains mounted along the 3 tail bones (staggered X/Z to avoid Z-fighting)
    const frondSpecs = [
        { boneIdx: 0, zOff: -0.10 * S, h: 0.24 * S, w: 0.18 * S, thick: 0.068 * S, mat: matMane },
        { boneIdx: 1, zOff: -0.06 * S, h: 0.30 * S, w: 0.22 * S, thick: 0.074 * S, mat: matCoat },
        { boneIdx: 1, zOff: -0.18 * S, h: 0.32 * S, w: 0.20 * S, thick: 0.062 * S, mat: matMane },
        { boneIdx: 2, zOff: -0.06 * S, h: 0.28 * S, w: 0.20 * S, thick: 0.058 * S, mat: matCoat },
        { boneIdx: 2, zOff: -0.18 * S, h: 0.22 * S, w: 0.16 * S, thick: 0.048 * S, mat: matStripe }
    ];
    for (let i = 0; i < frondSpecs.length; i++) {
        const fs = frondSpecs[i];
        const frondGeo = makeBeveledExtrude(
            [
                [-fs.w * 0.45, 0.02 * S],
                [fs.w * 0.50, 0.02 * S],
                [fs.w * 0.34, -fs.h * 0.78],
                [-fs.w * 0.12, -fs.h],
                [-fs.w * 0.52, -fs.h * 0.65]
            ],
            fs.thick, 0.014 * S, { axis: 'x', cornerRadius: 0.024 * S }
        );
        const frond = makeMesh(`anteater_tail_plume_${i}`, frondGeo, fs.mat);
        frond.position.set(((i % 2) * 2 - 1) * 0.008 * S, -0.01 * S, fs.zOff);
        tailRes.bones[fs.boneIdx].add(frond);
        frondGeo.dispose();
    }

    // Standard quadruped sockets & analytical colliders
    const seatPt = torsoSpec.evalSurfaceAt(0, 0, 0.028 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, L.craniumH * 0.48, 0.04 * S], [-headPitch, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, -0.005 * S, 0.02 * S], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_anteater_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z', pad: 0.02 * S });
    addAutoCollider(headMesh, { name: 'col_anteater_head', type: 'capsule', parentNode: headOffset, layer: 'creature', axis: 'z', pad: 0.015 * S });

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
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}