// Asset: creature_eye_stalk | Pack: underwater | OpenPoly3D V1.0 Recipe
// Abyssal Eye Stalk — Floating Vinyl-Chibi Multi-Stalk Sentinel (aquatic_flyer)
// Primary: Bulbous Mantle + Giant Central Eye | Secondary: Articulated Eyestalks, Fins & Ribbon Tail | Tertiary: Ventral Tendrils & Bioluminescent Crest

export const meta = {
    id: 'creature_eye_stalk',
    name: 'Abyssal Eye Stalk',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'bioluminescent_lure', 'arcane_sentinel'],
    sceneTags: ['aquatic', 'eyestalk', 'beholder', 'underwater', 'abyssal', 'creature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_violet', options: ['abyssal_violet', 'reef_coral', 'kelp_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stalkReach: { type: 'number', group: 'proportion', default: 0.44, min: 0.32, max: 0.56, step: 0.06 },
        stalkCount: { type: 'select', group: 'structure', default: '6', options: ['4', '6'] },
        hasCrownCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Abyssal Watcher', values: { colorway: 'abyssal_violet', accentColor: '', stalkReach: 0.44, stalkCount: '6', hasCrownCrest: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Reef Hatchling', values: { colorway: 'reef_coral', accentColor: '', stalkReach: 0.32, stalkCount: '4', hasCrownCrest: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Kelp Overseer', values: { colorway: 'kelp_emerald', accentColor: '', stalkReach: 0.56, stalkCount: '6', hasCrownCrest: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Bioluminescent Gaze', values: { colorway: 'abyssal_violet', accentColor: '#00E5FF', stalkReach: 0.48, stalkCount: '6', hasCrownCrest: true, nightMode: true, scale: 1.02 } },
        alt_silhouette: { label: 'Coral Sentry', values: { colorway: 'reef_coral', accentColor: '#FF9E2C', stalkReach: 0.50, stalkCount: '4', hasCrownCrest: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['abyssal_coral_spire', 'bioluminescent_jelly_lamp', 'deep_sea_nautilus_shell', 'sunken_watcher_idol'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildStylizedEye, buildCreatureFin, buildCreatureTail,
        makeTaperedTube, makeCurvedPatch, makeLatheProfile, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        makeSkinnedTube, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_violet', 'reef_coral', 'kelp_emerald'], 'abyssal_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stalkReach = clamp(options.stalkReach, 0.32, 0.56, 0.44);
    const stalkCount = pick(String(options.stalkCount ?? '6'), ['4', '6'], '6');
    const hasCrownCrest = options.hasCrownCrest !== undefined ? Boolean(options.hasCrownCrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, stalkReach, stalkCount, hasCrownCrest, nightMode, scale: S });

    const PALETTES = {
        abyssal_violet: { body: '#4A356B', belly: '#B8A4D9', fin: '#2E6F8C', chitin: '#2F2640', glow: '#00E5FF', iris: '#FF3B6B' },
        reef_coral: { body: '#C94E4B', belly: '#F7D4B2', fin: '#D98A3C', chitin: '#593338', glow: '#FF9E2C', iris: '#00E5FF' },
        kelp_emerald: { body: '#2B6E5B', belly: '#A8D9B8', fin: '#3B8C78', chitin: '#243B34', glow: '#7CFF6B', iris: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_violet;
    const glowHex = resolveHex(accentColor, pal.glow);
    const irisHex = resolveHex(accentColor, pal.iris);

    const L = strictLayout({
        S,
        bodyLen: 0.92 * S,
        halfL: 0.46 * S,
        chestRx: 0.34 * S,
        chestRy: 0.33 * S,
        headLen: 0.34 * S,
        rMainEye: 0.125 * S,
        stalkLen: stalkReach * S,
        finSpan: 0.34 * S,
        tailLen: 0.66 * S,
        rMedallion: 0.088 * S,
        extraCrownStalks: stalkCount === '6' ? 4 : 2,
        hasCrest: hasCrownCrest
    });

    const matBody = makeMat('mat_eyestalk_body', 'organic_skin', {
        color: pal.body, roughness: 0.44, metalness: 0.04, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_eyestalk_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.50, metalness: 0.02, aoMode: 'warm'
    });
    const matFin = makeMat('mat_eyestalk_fin', 'secondary_trim', {
        color: pal.fin, roughness: 0.68, metalness: 0.04, microKind: 'scales'
    });
    const matChitin = makeMat('mat_eyestalk_chitin', 'stone_mineral', {
        color: pal.chitin, roughness: 0.86, metalness: 0.04, microKind: 'horn_bone'
    });
    const matEyeGloss = makeMat('mat_eyestalk_eye_gloss', 'glass_clear', {
        color: '#101824', roughness: 0.08, metalness: 0.14
    });
    const matGlow = makeMat('mat_eyestalk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matCatchlight = makeMat('mat_eyestalk_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, metalness: 0.0,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.65 : 0.35,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.65
    });

    const matDorsalDecal = makeCanvasDecal('mat_eyestalk_dorsal_rune', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.chitin;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(cx, cy, w * 0.28, h * 0.16, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.ellipse(cx, cy, w * 0.07, h * 0.13, 0, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.35, metalness: 0.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_violet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_eyestalk_body) matByName.mat_eyestalk_body.color.set(p.body);
        if (matByName.mat_eyestalk_belly) matByName.mat_eyestalk_belly.color.set(p.belly);
        if (matByName.mat_eyestalk_fin) matByName.mat_eyestalk_fin.color.set(p.fin);
        if (matByName.mat_eyestalk_chitin) matByName.mat_eyestalk_chitin.color.set(p.chitin);
        if (matByName.mat_eyestalk_glow) {
            matByName.mat_eyestalk_glow.color.set(g);
            setDayEmissive(matByName.mat_eyestalk_glow, g, 0.42);
            setNightEmissive(matByName.mat_eyestalk_glow, g, 1.55);
        }
        if (matByName.mat_eyestalk_dorsal_rune) {
            setDayEmissive(matByName.mat_eyestalk_dorsal_rune, g, 0.25);
            setNightEmissive(matByName.mat_eyestalk_dorsal_rune, g, 1.15);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-22, 22] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.chestRx, L.chestRy, 0.96, 0.72, 0.025 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.08, bellyFlat: 0.06
    });
    const torsoMesh = markNamedPart(makeMesh('eyestalk_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matBody));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.24, L.bodyLen * 0.54, 0.010 * S, 1 / (sMid.rx * 1.06), 0, { oval: 0.88 });
    const bellyMesh = makeMesh('eyestalk_belly', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, 0);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    for (const sgn of [-1, 1]) {
        const gillPt = torsoSpec.evalSurfaceAt(L.halfL * 0.26, sgn * (94 * Math.PI / 180), 0.005 * S);
        const gillGeo = makeTaperedTube(
            [[0, 0.075 * S, 0.02 * S], [sgn * 0.014 * S, 0, 0], [0, -0.075 * S, 0.02 * S]],
            [0.010 * S, 0.016 * S, 0.010 * S], 8, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] }
        );
        const gill = makeMesh(`eyestalk_gill_${sgn > 0 ? 'l' : 'r'}`, gillGeo, matFin);
        gill.position.set(gillPt[0], gillPt[1], gillPt[2]);
        bodyPivot.add(gill);
        gillGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.01 * S, L.halfL - 0.08 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-28, 28], z: [-14, 14] }
    }));
    const headSpec = {
        headProfile: 'gastropod_soft',
        headLen: L.headLen,
        craniumW: 0.42 * S,
        craniumH: 0.40 * S,
        snoutW: 0.30 * S,
        snoutH: 0.24 * S,
        snoutDrop: 0.02 * S
    };
    const headMesh = markNamedPart(makeMesh('eyestalk_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matBody, trim: matFin, horn: matChitin
    }, {
        archetypeRole: 'gastropod_soft', skipEyes: true, skipNose: true,
        hasArticulatedJaw: true, jawOpenRatio: 0.18, fangPairs: 2
    });

    const eyeMainPivot = markNamedPart(makeBonePivot('eye_main_pivot', headPivot, [0, 0.045 * S, L.headLen * 0.68], {
        role: 'eye_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-22, 22], y: [-28, 28] }
    }));
    const centralEye = buildStylizedEye('eyestalk_central_eye', {
        radius: L.rMainEye,
        irisColor: irisHex,
        scleraColor: '#EEF5FB',
        pupilShape: 'slit',
        highlightStyle: 'anime_dual',
        depthScale: 0.72,
        showLash: false,
        showEyelid: true,
        eyelidColor: pal.body,
        skinMat: matBody
    });
    eyeMainPivot.add(centralEye.group);

    const orbitRingPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        orbitRingPts.push([Math.cos(a) * L.rMainEye * 1.06, Math.sin(a) * L.rMainEye * 1.02, -0.012 * S]);
    }
    const orbitGeo = makeTaperedTube(orbitRingPts, 0.024 * S, 14, 7, { closed: true });
    headPivot.add(makeMesh('eyestalk_orbit_rim', orbitGeo, matFin));
    orbitGeo.dispose();

    const browGeo = makeTaperedTube([
        [-0.14 * S, 0.13 * S, L.headLen * 0.56],
        [-0.06 * S, 0.18 * S, L.headLen * 0.66],
        [0.06 * S, 0.18 * S, L.headLen * 0.66],
        [0.14 * S, 0.13 * S, L.headLen * 0.56]
    ], [0.018 * S, 0.030 * S, 0.030 * S, 0.018 * S], 10, 7);
    headPivot.add(makeMesh('eyestalk_brow_ridge', browGeo, matChitin));
    browGeo.dispose();

    const buildEyePod = (prefix, parentNode, localPos, rPod, lookEuler) => {
        const podGroup = makeOffsetGroup(parentNode, `${prefix}_pod_offset`, { rot: lookEuler, pos: localPos });
        const podGeo = makeSmoothBlob(rPod, { wSeg: 12, hSeg: 10, amp: 0.05, freq: 2.2, scaleX: 1.02, scaleY: 0.96, scaleZ: 1.12, seed: 19 });
        const podMesh = makeMesh(`${prefix}_pod`, podGeo, matBody);
        podGroup.add(podMesh);
        podGeo.dispose();

        const rimGeo = makeLatheProfile([
            [0, -0.012 * S], [rPod * 0.88, -0.010 * S], [rPod * 0.94, 0.010 * S],
            [rPod * 0.78, 0.022 * S], [0, 0.020 * S]
        ], 12);
        const rimMesh = makeMesh(`${prefix}_eyelid_rim`, rimGeo, matFin);
        rimMesh.rotation.x = Math.PI * 0.5;
        rimMesh.position.set(0, 0, rPod * 0.66);
        podGroup.add(rimMesh);
        rimGeo.dispose();

        const rOrb = rPod * 0.68;
        const orbGeo = new THREE.SphereGeometry(rOrb, 12, 10);
        const orbMesh = makeMesh(`${prefix}_eyeball`, orbGeo, matEyeGloss);
        orbMesh.scale.set(1.0, 1.0, 0.68);
        orbMesh.position.set(0, 0, rPod * 0.78);
        podGroup.add(orbMesh);
        orbGeo.dispose();

        const irisGeo = new THREE.SphereGeometry(rOrb * 0.56, 10, 8);
        const irisMesh = makeMesh(`${prefix}_iris`, irisGeo, matGlow, false);
        irisMesh.scale.set(0.65, 1.0, 0.36);
        irisMesh.position.set(0, 0, rPod * 0.78 + rOrb * 0.52);
        podGroup.add(irisMesh);
        irisGeo.dispose();

        const glGeo = new THREE.SphereGeometry(rOrb * 0.18, 6, 6);
        const glMesh = makeMesh(`${prefix}_catchlight`, glGeo, matCatchlight, false);
        glMesh.position.set(rOrb * 0.22, rOrb * 0.24, rPod * 0.78 + rOrb * 0.64);
        podGroup.add(glMesh);
        glGeo.dispose();
    };

    const heroStalkSpecs = [
        { side: 'l', sgn: 1, z: 0.14 * S, angDeg: 42, tipX: 0.28 * S, tipY: L.stalkLen * 1.12, tipZ: 0.18 * S, rPod: 0.078 * S, rot: [-0.14, 0.28, 0.08] },
        { side: 'r', sgn: -1, z: 0.10 * S, angDeg: -48, tipX: -0.32 * S, tipY: L.stalkLen * 0.94, tipZ: 0.12 * S, rPod: 0.072 * S, rot: [-0.08, -0.34, -0.06] }
    ];
    for (const hs of heroStalkSpecs) {
        const basePt = torsoSpec.evalSurfaceAt(hs.z, hs.angDeg * Math.PI / 180, -0.022 * S);
        const stalkPivot = markNamedPart(makeBonePivot(`eyestalk_${hs.side}_pivot`, bodyPivot, basePt, {
            role: 'tentacle_stalk', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-28, 28], y: [-30, 30], z: [-28, 28] }
        }));

        const collarGeo = makeLatheProfile([
            [0, -0.015 * S], [0.056 * S, -0.012 * S], [0.048 * S, 0.020 * S], [0.036 * S, 0.042 * S], [0, 0.042 * S]
        ], 10);
        const collarMesh = makeMesh(`eyestalk_hero_collar_${hs.side}`, collarGeo, matFin);
        collarMesh.rotation.z = -hs.sgn * 0.36;
        stalkPivot.add(collarMesh);
        collarGeo.dispose();

        const stalkPts = [
            [0, 0, 0],
            [hs.tipX * 0.38, hs.tipY * 0.42, hs.tipZ * 0.20],
            [hs.tipX * 0.82, hs.tipY * 0.80, hs.tipZ * 0.65],
            [hs.tipX, hs.tipY, hs.tipZ]
        ];
        const stalkRig = makeSkinnedTube(`eyestalk_hero_tube_${hs.side}`, stalkPts, [0.038 * S, 0.030 * S, 0.026 * S, 0.032 * S], matBody, {
            boneCount: 2, bonePrefix: `eyestalk_${hs.side}`, parent: stalkPivot, tubularSeg: 12, radialSeg: 8
        });
        for (const b of stalkRig.bones) {
            registerJoint(b, { role: 'tentacle_stalk', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-24, 24], z: [-24, 24] } });
        }
        buildEyePod(`eyestalk_hero_${hs.side}`, stalkRig.tipBone, stalkRig.tipLocalPos, hs.rPod, hs.rot);
    }

    const crownConfigs = [
        { idx: 1, z: -0.02 * S, angDeg: 26, dx: 0.16 * S, dy: L.stalkLen * 1.02, dz: -0.04 * S, rPod: 0.064 * S, rot: [-0.18, 0.22, 0] },
        { idx: 2, z: -0.06 * S, angDeg: -28, dx: -0.18 * S, dy: L.stalkLen * 0.92, dz: -0.08 * S, rPod: 0.062 * S, rot: [-0.12, -0.26, 0] },
        { idx: 3, z: -0.18 * S, angDeg: 58, dx: 0.30 * S, dy: L.stalkLen * 0.72, dz: -0.14 * S, rPod: 0.056 * S, rot: [-0.06, 0.55, 0] },
        { idx: 4, z: -0.20 * S, angDeg: -60, dx: -0.28 * S, dy: L.stalkLen * 0.68, dz: -0.16 * S, rPod: 0.056 * S, rot: [-0.04, -0.58, 0] }
    ];
    for (let i = 0; i < L.extraCrownStalks; i++) {
        const cfg = crownConfigs[i];
        const basePt = torsoSpec.evalSurfaceAt(cfg.z, cfg.angDeg * Math.PI / 180, -0.024 * S);
        const tiltJitter = (rand() - 0.5) * 0.04 * S;
        const pts = [
            basePt,
            [basePt[0] + cfg.dx * 0.45, basePt[1] + cfg.dy * 0.52, basePt[2] + cfg.dz * 0.35],
            [basePt[0] + cfg.dx + tiltJitter, basePt[1] + cfg.dy, basePt[2] + cfg.dz]
        ];
        const tubeGeo = makeTaperedTube(pts, [0.032 * S, 0.024 * S, 0.028 * S], 10, 7);
        bodyPivot.add(makeMesh(`eyestalk_crown_tube_${cfg.idx}`, tubeGeo, matBody));
        tubeGeo.dispose();

        const colGeo = makeLatheProfile([
            [0, -0.012 * S], [0.044 * S, -0.010 * S], [0.038 * S, 0.016 * S], [0.028 * S, 0.032 * S], [0, 0.032 * S]
        ], 9);
        const colMesh = makeMesh(`eyestalk_crown_collar_${cfg.idx}`, colGeo, matFin);
        colMesh.position.set(basePt[0], basePt[1], basePt[2]);
        colMesh.rotation.z = -(cfg.angDeg * Math.PI / 180) * 0.55;
        bodyPivot.add(colMesh);
        colGeo.dispose();

        buildEyePod(`eyestalk_crown_${cfg.idx}`, bodyPivot, pts[2], cfg.rPod, cfg.rot);
    }

    const medPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.44, 0, -0.008 * S);
    const medGeo = makeLatheProfile([
        [0, -0.018 * S], [L.rMedallion * 1.06, -0.014 * S], [L.rMedallion, 0.016 * S], [0, 0.016 * S]
    ], 14);
    const medMesh = makeMesh('eyestalk_dorsal_medallion', medGeo, matChitin);
    medMesh.position.set(medPt[0], medPt[1], medPt[2]);
    medMesh.rotation.x = -0.22;
    bodyPivot.add(medMesh);
    medGeo.dispose();
    mountSurfaceDecal('eyestalk_dorsal_rune_decal', medMesh, matDorsalDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: bodyPivot
    });

    for (let i = 0; i < 3; i++) {
        const zN = (-0.08 - i * 0.14) * S;
        const pN = torsoSpec.evalSurfaceAt(zN, 0, -0.008 * S);
        const rNod = (0.028 - i * 0.004) * S;
        const nodGeo = makeSmoothBlob(rNod, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 0.72, seed: 31 + i });
        const nod = makeMesh(`eyestalk_dorsal_nodule_${i + 1}`, nodGeo, matGlow, false);
        nod.position.set(pN[0], pN[1] + 0.006 * S, pN[2]);
        bodyPivot.add(nod);
        nodGeo.dispose();
    }

    if (L.hasCrest) {
        const crestAnchor = torsoSpec.evalSurfaceAt(0.06 * S, -74 * Math.PI / 180, -0.016 * S);
        const crystalSpecs = [
            { dx: 0, dy: 0.02 * S, dz: 0, h: 0.13 * S, r: 0.032 * S, rx: 0.12, rz: 0.42 },
            { dx: -0.02 * S, dy: -0.01 * S, dz: -0.05 * S, h: 0.095 * S, r: 0.024 * S, rx: -0.22, rz: 0.62 },
            { dx: 0.01 * S, dy: 0.04 * S, dz: 0.045 * S, h: 0.080 * S, r: 0.022 * S, rx: 0.34, rz: 0.32 }
        ];
        for (const [idx, cs] of crystalSpecs.entries()) {
            const cGeo = makeFaceted(new THREE.OctahedronGeometry(cs.r, 0));
            cGeo.scale(1.0, cs.h / (cs.r * 2), 1.0);
            const cMesh = makeMesh(`eyestalk_crest_crystal_${idx + 1}`, cGeo, idx === 0 ? matGlow : matChitin, idx !== 0);
            cMesh.position.set(crestAnchor[0] + cs.dx, crestAnchor[1] + cs.dy, crestAnchor[2] + cs.dz);
            cMesh.rotation.set(cs.rx, 0.25 * idx, cs.rz);
            bodyPivot.add(cMesh);
            cGeo.dispose();
        }
        const barnPt = torsoSpec.evalSurfaceAt(-0.14 * S, 78 * Math.PI / 180, -0.012 * S);
        for (let b = 0; b < 2; b++) {
            const bGeo = makeLatheProfile([
                [0, -0.012 * S], [(0.038 - b * 0.010) * S, -0.010 * S],
                [(0.026 - b * 0.006) * S, 0.026 * S], [0, 0.022 * S]
            ], 8);
            const bMesh = makeMesh(`eyestalk_flank_barnacle_${b + 1}`, bGeo, matChitin);
            bMesh.position.set(barnPt[0], barnPt[1] - b * 0.045 * S, barnPt[2] + b * 0.055 * S);
            bMesh.rotation.z = -1.28;
            bodyPivot.add(bMesh);
            bGeo.dispose();
        }
    }

    const tendrilConfigs = [
        { x: 0.12 * S, z: 0.14 * S, dx: 0.06 * S, dy: -0.28 * S, dz: -0.08 * S },
        { x: -0.12 * S, z: 0.12 * S, dx: -0.07 * S, dy: -0.26 * S, dz: -0.10 * S },
        { x: 0.14 * S, z: -0.08 * S, dx: 0.09 * S, dy: -0.32 * S, dz: -0.16 * S },
        { x: -0.14 * S, z: -0.10 * S, dx: -0.08 * S, dy: -0.30 * S, dz: -0.14 * S }
    ];
    for (const [idx, tc] of tendrilConfigs.entries()) {
        const sSlice = torsoSpec.evalAtZ(tc.z);
        const startY = sSlice.botY + 0.032 * S;
        const tGeo = makeTaperedTube([
            [tc.x, startY, tc.z],
            [tc.x + tc.dx * 0.45, startY + tc.dy * 0.48, tc.z + tc.dz * 0.40],
            [tc.x + tc.dx, startY + tc.dy, tc.z + tc.dz]
        ], [0.026 * S, 0.016 * S, 0.006 * S], 9, 6);
        bodyPivot.add(makeMesh(`eyestalk_ventral_tendril_${idx + 1}`, tGeo, matFin));
        tGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pPt = torsoSpec.evalSurfaceAt(-0.04 * S, sgn * (106 * Math.PI / 180), -0.022 * S);
        const finPivot = markNamedPart(makeBonePivot(`fin_${side}_pivot`, bodyPivot, pPt, {
            role: 'pectoral_fin', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-28, 28], z: [-24, 24] }
        }));
        buildCreatureFin(`eyestalk_pectoral_${side}`, null, matFin, {
            scale: S, placement: `pectoral_${side}`, zStart: 0.12 * S, zEnd: -0.12 * S,
            finSpan: L.finSpan, sweepBack: 0.18 * S, rayMat: matGlow, parent: finPivot
        });
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'ribbon_vertical', name: 'eyestalk_tail',
        length: L.tailLen, rMid: 0.072 * S, rTip: 0.026 * S, boneCount: 3, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] } });
    }
    buildCreatureFin('eyestalk_caudal_fluke', null, matFin, {
        scale: S, placement: 'caudal', zStart: 0.10 * S, zEnd: -0.10 * S,
        finSpan: L.finSpan * 0.74, sweepBack: 0.22 * S, embed: 0.024 * S, rayMat: matGlow, parent: tailRes.tipBone
    });

    addSocket('head_top', headPivot, [0, 0.21 * S, 0.06 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.06 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(torsoMesh, { name: 'col_eyestalk_body', type: 'sphere', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(headMesh, { name: 'col_eyestalk_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: { tailLength: Number(L.tailLen.toFixed(4)) }
    });
}