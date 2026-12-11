// Asset: hammerhead_shark | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (02c_aquatic_flyer) | Rig: aquatic_flyer | Pivot: center (locked)
// Silhouette: Fusiform countershaded shark, swept cephalofoil with lateral ocular lobes, heterocercal tail, optional dorsal SAT-TAG

export const meta = {
    id: 'hammerhead_shark',
    name: 'Hammerhead Shark',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'apex_predator', 'telemetry_tagged'],
    sceneTags: ['aquatic', 'shark', 'hammerhead', 'underwater', 'predator', 'ocean', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ocean_slate', options: ['ocean_slate', 'reef_bronze', 'abyssal_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.55, min: 1.25, max: 1.85, step: 0.15 },
        hammerSpan: { type: 'number', group: 'proportion', default: 0.66, min: 0.48, max: 0.84, step: 0.06 },
        hasTrackingTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Great Hammerhead',
            values: { colorway: 'ocean_slate', accentColor: '', bodyLength: 1.55, hammerSpan: 0.66, hasTrackingTag: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bonnethead Juvenile',
            values: { colorway: 'reef_bronze', accentColor: '', bodyLength: 1.25, hammerSpan: 0.48, hasTrackingTag: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Apex Titan Hammerhead',
            values: { colorway: 'abyssal_cobalt', accentColor: '', bodyLength: 1.85, hammerSpan: 0.84, hasTrackingTag: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Deep Night Prowler',
            values: { colorway: 'abyssal_cobalt', accentColor: '#00E5FF', bodyLength: 1.60, hammerSpan: 0.72, hasTrackingTag: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Wild Scalloped Patrol',
            values: { colorway: 'reef_bronze', accentColor: '#FF9E2C', bodyLength: 1.70, hammerSpan: 0.78, hasTrackingTag: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['manta_ray', 'coral_reef_arch', 'deep_sea_diver', 'sunken_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeRoundedBox,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildStylizedEye, buildCreatureFin, buildCreatureTail,
        makeLoftSurface, makeTaperedTube, makeCurvedPatch, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ocean_slate', 'reef_bronze', 'abyssal_cobalt'], 'ocean_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.25, 1.85, 1.55);
    const hammerSpan = clamp(options.hammerSpan, 0.48, 0.84, 0.66);
    const hasTrackingTag = options.hasTrackingTag !== undefined ? Boolean(options.hasTrackingTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hammerSpan, hasTrackingTag, nightMode, scale: S });

    const PALETTES = {
        ocean_slate: { body: '#526A7D', belly: '#E8EEF2', finTip: '#344756', gill: '#2A3844', eye: '#F2B830', glow: '#00E5FF' },
        reef_bronze: { body: '#6D6857', belly: '#F2ECD8', finTip: '#474337', gill: '#38342A', eye: '#FFB347', glow: '#FF9E2C' },
        abyssal_cobalt: { body: '#2B4263', belly: '#C7D6E8', finTip: '#1A2A42', gill: '#152133', eye: '#4DF3FF', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ocean_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.22 * S,
        chestRy: 0.24 * S,
        headLen: 0.44 * S,
        hammerHalf: hammerSpan * 0.5 * S,
        dorsalH: 0.44 * S,
        finSpan: 0.54 * S,
        tailLen: 0.82 * S,
        rEye: 0.030 * S,
        rTagBolt: 0.008 * S,
        rBeacon: 0.015 * S,
        rPore: 0.009 * S
    });

    const matBody = makeMat('mat_shark_body', 'organic_skin', {
        color: pal.body, roughness: 0.44, metalness: 0.04, microKind: 'hide_wrinkle', aoMode: 'cool'
    });
    const matBelly = makeMat('mat_shark_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.54, metalness: 0.02, aoMode: 'warm'
    });
    const matFinTip = makeMat('mat_shark_fin_tip', 'secondary_trim', {
        color: pal.finTip, roughness: 0.48, metalness: 0.04
    });
    const matGill = makeMat('mat_shark_gill', 'secondary_trim', {
        color: pal.gill, roughness: 0.68, metalness: 0.02
    });
    const matHardware = makeMat('mat_tag_housing', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.55, hdrMetalness: 0.84
    });
    const matBrass = makeMat('mat_tag_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_shark_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matTagDecal = makeCanvasDecal('mat_shark_tag_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E252D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#00E5FF';
        ctx.fillRect(24, 26, 26, h - 52);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('SHK-07', 68, h * 0.42, w - 90);
        ctx.fillStyle = '#9FB4C7';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('OCEAN SAT', 68, h * 0.72, w - 90);
    }, { width: 256, height: 160, roughness: 0.36, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ocean_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shark_body) matByName.mat_shark_body.color.set(p.body);
        if (matByName.mat_shark_belly) matByName.mat_shark_belly.color.set(p.belly);
        if (matByName.mat_shark_fin_tip) matByName.mat_shark_fin_tip.color.set(p.finTip);
        if (matByName.mat_shark_gill) matByName.mat_shark_gill.color.set(p.gill);
        if (matByName.mat_shark_glow) {
            matByName.mat_shark_glow.color.set(g);
            setDayEmissive(matByName.mat_shark_glow, g, 0.28);
            setNightEmissive(matByName.mat_shark_glow, g, 1.65);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-25, 25] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.72, 0.46, 0.025 * S, {
        dorsalRidge: 0.14, sternalKeel: 0.08, bellyFlat: 0.12
    });
    bodyPivot.add(markNamedPart(makeMesh('hammerhead_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 20, radialSeg: 14 }), matBody)));

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.45);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.58);

    const bellyMain = makeMesh('hammerhead_belly_main', makeCurvedPatch(sMid.rx * 1.38, L.len * 0.62, 0.012 * S, 1 / (sMid.rx * 1.02), 0, { oval: 0.88 }), matBelly);
    bellyMain.rotation.x = Math.PI * 0.5;
    bellyMain.position.set(0, sMid.botY + 0.005 * S, 0.02 * S);
    bodyPivot.add(bellyMain);

    const bellyThroat = makeMesh('hammerhead_belly_throat', makeCurvedPatch(sFront.rx * 1.15, L.len * 0.24, 0.010 * S, 1 / (sFront.rx * 1.05), 0, { oval: 0.90 }), matBelly);
    bellyThroat.rotation.x = Math.PI * 0.5 + 0.08;
    bellyThroat.position.set(0, sFront.botY + 0.014 * S, L.halfL * 0.56);
    bodyPivot.add(bellyThroat);

    const dorsalRidge = makeMesh('hammerhead_dorsal_ridge', makeTaperedTube(
        [[0, sFront.topY - 0.01 * S, L.halfL * 0.55], [0, sMid.topY + 0.006 * S, 0.02 * S], [0, sRear.topY - 0.005 * S, -L.halfL * 0.68]],
        [0.014 * S, 0.024 * S, 0.010 * S], 12, 6, { profile: 'd_trim', normalHint: [0, 1, 0] }
    ), matFinTip);
    bodyPivot.add(dorsalRidge);

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        for (let i = 0; i < 5; i++) {
            const zGill = L.halfL * (0.64 - i * 0.072);
            const gPt = torsoSpec.evalSurfaceAt(zGill, sgn * (96 * Math.PI / 180), 0.003 * S);
            const slitH = (0.068 - i * 0.004) * S;
            const gill = makeMesh(`hammerhead_gill_${sideTag}_${i}`, makeTaperedTube(
                [[0, slitH, 0.012 * S], [sgn * 0.007 * S, 0, 0], [0, -slitH, 0.014 * S]],
                [0.005 * S, 0.008 * S, 0.005 * S], 6, 5, { profile: 'd_trim', normalHint: [sgn, 0, 0] }
            ), matGill);
            gill.position.set(gPt[0], gPt[1], gPt[2]);
            bodyPivot.add(gill);
        }
        for (let k = 0; k < 3; k++) {
            const zPore = L.halfL * (0.14 - k * 0.28);
            const pPt = torsoSpec.evalSurfaceAt(zPore, sgn * (78 * Math.PI / 180), 0.002 * S);
            const pore = makeMesh(`hammerhead_pore_${sideTag}_${k}`, makeFaceted(new THREE.OctahedronGeometry(L.rPore, 0)), matGlow, false);
            pore.position.set(pPt[0], pPt[1], pPt[2]);
            pore.scale.set(0.55, 0.75, 1.35);
            bodyPivot.add(pore);
        }
    }

    const scarPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.08, -(72 * Math.PI / 180), 0.004 * S);
    const flankScar = makeMesh('hammerhead_flank_scar_r', makeTaperedTube(
        [[0, 0.032 * S, 0.055 * S], [-0.006 * S, 0, 0], [0, -0.028 * S, -0.055 * S]],
        [0.004 * S, 0.008 * S, 0.004 * S], 6, 5, { profile: 'd_trim', normalHint: [-1, 0, 0] }
    ), matBelly);
    flankScar.position.set(scarPt[0], scarPt[1], scarPt[2]);
    bodyPivot.add(flankScar);

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.01 * S, L.halfL - 0.05 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-35, 35], z: [-15, 15] }
    }));

    const headSpec = {
        headProfile: 'abyssal_predator', headLen: L.headLen,
        craniumW: 0.26 * S, craniumH: 0.20 * S, snoutW: 0.19 * S, snoutH: 0.11 * S, snoutDrop: 0.02 * S
    };
    const headMesh = markNamedPart(makeMesh('hammerhead_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matBody, trim: matFinTip }, {
        archetypeRole: 'abyssal_predator', irisColor: pal.eye, skipEyes: true, skipNose: true, fangPairs: 4
    });

    const hammerZCenter = L.headLen * 0.56;
    const hammerZMid = L.headLen * 0.50;
    const hammerZTip = L.headLen * 0.40;
    const hammerY = 0.015 * S;

    const cephalofoilMesh = markNamedPart(makeMesh('hammerhead_cephalofoil', makeLoftSurface(
        [
            [-L.hammerHalf, hammerY - 0.006 * S, hammerZTip],
            [-L.hammerHalf * 0.55, hammerY, hammerZMid],
            [0, hammerY + 0.010 * S, hammerZCenter],
            [L.hammerHalf * 0.55, hammerY, hammerZMid],
            [L.hammerHalf, hammerY - 0.006 * S, hammerZTip]
        ],
        [
            { t: 0.00, profile: 'airfoil', thickness: 0.068 * S, chord: 0.145 * S },
            { t: 0.25, profile: 'airfoil', thickness: 0.056 * S, chord: 0.165 * S },
            { t: 0.50, profile: 'airfoil', thickness: 0.098 * S, chord: 0.240 * S },
            { t: 0.75, profile: 'airfoil', thickness: 0.056 * S, chord: 0.165 * S },
            { t: 1.00, profile: 'airfoil', thickness: 0.068 * S, chord: 0.145 * S }
        ],
        { tubularSeg: 18, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
    ), matBody));
    headPivot.add(cephalofoilMesh);

    const cephalofoilBelly = makeMesh('hammerhead_cephalofoil_belly', makeLoftSurface(
        [
            [-L.hammerHalf * 0.88, hammerY - 0.022 * S, hammerZTip + 0.01 * S],
            [0, hammerY - 0.032 * S, hammerZCenter - 0.01 * S],
            [L.hammerHalf * 0.88, hammerY - 0.022 * S, hammerZTip + 0.01 * S]
        ],
        [
            { t: 0.0, profile: 'airfoil', thickness: 0.022 * S, chord: 0.10 * S },
            { t: 0.5, profile: 'airfoil', thickness: 0.030 * S, chord: 0.16 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.022 * S, chord: 0.10 * S }
        ],
        { tubularSeg: 12, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
    ), matBelly);
    headPivot.add(cephalofoilBelly);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeRes = buildStylizedEye(`hammerhead_eye_${side}`, {
            radius: L.rEye, irisColor: pal.eye, scleraColor: '#101820',
            pupilShape: 'slit', highlightStyle: 'single', showLash: false, showEyelid: true, eyelidColor: pal.finTip
        });
        eyeRes.group.position.set(sgn * (L.hammerHalf + 0.002 * S), hammerY - 0.004 * S, hammerZTip + 0.018 * S);
        eyeRes.group.rotation.y = sgn * (Math.PI * 0.5 - 0.28);
        headPivot.add(eyeRes.group);

        const brow = makeMesh(`hammerhead_brow_${side}`, makeTaperedTube(
            [
                [sgn * (L.hammerHalf * 0.72), hammerY + 0.028 * S, hammerZTip + 0.035 * S],
                [sgn * (L.hammerHalf * 0.96), hammerY + 0.034 * S, hammerZTip + 0.022 * S],
                [sgn * (L.hammerHalf + 0.012 * S), hammerY + 0.018 * S, hammerZTip - 0.015 * S]
            ],
            [0.010 * S, 0.015 * S, 0.009 * S], 8, 6, { profile: 'd_trim', normalHint: [0, 1, 0] }
        ), matFinTip);
        headPivot.add(brow);

        const naris = makeMesh(`hammerhead_naris_${side}`, makeTaperedTube(
            [
                [sgn * (L.hammerHalf * 0.44), hammerY - 0.018 * S, hammerZMid + 0.070 * S],
                [sgn * (L.hammerHalf * 0.64), hammerY - 0.016 * S, hammerZMid + 0.056 * S]
            ],
            [0.006 * S, 0.008 * S], 6, 5
        ), matGill);
        headPivot.add(naris);
    }

    buildCreatureFin('hammerhead_dorsal_first', torsoSpec, matBody, {
        scale: S, placement: 'dorsal', zStart: 0.28 * S, zEnd: -0.14 * S,
        finSpan: L.dorsalH, sweepBack: 0.26 * S, thickness: 0.032 * S, rayMat: matFinTip, parent: bodyPivot
    });

    buildCreatureFin('hammerhead_dorsal_second', torsoSpec, matBody, {
        scale: S, placement: 'dorsal', zStart: -L.halfL * 0.52, zEnd: -L.halfL * 0.76,
        finSpan: L.dorsalH * 0.30, sweepBack: 0.11 * S, thickness: 0.016 * S, rayMat: matFinTip, parent: bodyPivot
    });

    if (hasTrackingTag) {
        const tagY = sMid.topY + L.dorsalH * 0.40;
        const tagZ = 0.02 * S;
        const tagHousing = makeMesh('hammerhead_tag_housing', makeRoundedBox(0.032 * S, 0.072 * S, 0.115 * S, 0.007 * S), matHardware);
        tagHousing.position.set(0.024 * S, tagY, tagZ);
        bodyPivot.add(tagHousing);

        const tagPlateR = makeMesh('hammerhead_tag_clamp_r', makeRoundedBox(0.016 * S, 0.058 * S, 0.092 * S, 0.005 * S), matHardware);
        tagPlateR.position.set(-0.018 * S, tagY, tagZ);
        bodyPivot.add(tagPlateR);

        for (let b = 0; b < 2; b++) {
            const bolt = makeMesh(`hammerhead_tag_bolt_${b}`, new THREE.CylinderGeometry(L.rTagBolt, L.rTagBolt, 0.068 * S, 8), matBrass);
            bolt.rotation.z = Math.PI * 0.5;
            bolt.position.set(0.004 * S, tagY + (b === 0 ? 0.016 : -0.016) * S, tagZ + (b === 0 ? 0.030 : -0.030) * S);
            bodyPivot.add(bolt);
        }

        const antenna = makeMesh('hammerhead_tag_antenna', makeTaperedTube(
            [
                [0.026 * S, tagY + 0.028 * S, tagZ - 0.030 * S],
                [0.036 * S, tagY + 0.125 * S, tagZ - 0.095 * S],
                [0.040 * S, tagY + 0.215 * S, tagZ - 0.165 * S]
            ],
            [0.007 * S, 0.005 * S, 0.004 * S], 10, 6
        ), matBrass);
        bodyPivot.add(antenna);

        const beacon = makeMesh('hammerhead_tag_beacon', makeFaceted(new THREE.OctahedronGeometry(L.rBeacon, 0)), matGlow, false);
        beacon.position.set(0.040 * S, tagY + 0.218 * S, tagZ - 0.168 * S);
        bodyPivot.add(beacon);

        mountSurfaceDecal('hammerhead_tag_decal', tagHousing, matTagDecal, [0.092 * S, 0.054 * S], {
            face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pPt = torsoSpec.evalSurfaceAt(L.halfL * 0.26, sgn * (114 * Math.PI / 180), -0.02 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, pPt, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-28, 28], z: [-24, 24] }
        }));
        buildCreatureFin(`hammerhead_pectoral_${side}`, null, matBody, {
            scale: S, placement: `pectoral_${side}`, zStart: 0.15 * S, zEnd: -0.14 * S,
            finSpan: L.finSpan, sweepBack: 0.24 * S, thickness: 0.024 * S, rayMat: matFinTip, parent: finPivot
        });

        const zPelv = -L.halfL * 0.36;
        const sPelv = torsoSpec.evalAtZ(zPelv);
        const pelvic = makeMesh(`hammerhead_pelvic_${side}`, makeLoftSurface(
            [
                [sgn * sPelv.rx * 0.62, sPelv.botY + 0.028 * S, zPelv],
                [sgn * (sPelv.rx + 0.145 * S), sPelv.botY - 0.048 * S, zPelv - 0.125 * S]
            ],
            [
                { t: 0.0, profile: 'airfoil', thickness: 0.020 * S, chord: 0.130 * S },
                { t: 1.0, profile: 'airfoil', thickness: 0.008 * S, chord: 0.036 * S }
            ],
            { tubularSeg: 8, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        ), matFinTip);
        bodyPivot.add(pelvic);
    }

    const zAnal = -L.halfL * 0.64;
    const sAnal = torsoSpec.evalAtZ(zAnal);
    const analFin = makeMesh('hammerhead_anal_fin', makeLoftSurface(
        [
            [0, sAnal.botY + 0.020 * S, zAnal],
            [0, sAnal.botY - 0.088 * S, zAnal - 0.105 * S]
        ],
        [
            { t: 0.0, profile: 'airfoil', thickness: 0.018 * S, chord: 0.110 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.007 * S, chord: 0.032 * S }
        ],
        { tubularSeg: 8, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    ), matFinTip);
    bodyPivot.add(analFin);

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'aquatic_propulsion', name: 'hammerhead_tail',
        length: L.tailLen, rMid: 0.072 * S, rTip: 0.028 * S, boneCount: 3, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] } });
    }

    for (const sgn of [-1, 1]) {
        const keel = makeMesh(`hammerhead_precaudal_keel_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(
            [[sgn * 0.032 * S, 0, 0.08 * S], [sgn * 0.044 * S, 0, -0.02 * S], [sgn * 0.022 * S, 0, -0.10 * S]],
            [0.008 * S, 0.014 * S, 0.006 * S], 8, 5, { profile: 'd_trim', normalHint: [sgn, 0, 0] }
        ), matFinTip);
        tailRes.bones[2].add(keel);
    }

    buildCreatureFin('hammerhead_caudal_upper', null, matBody, {
        scale: S, placement: 'caudal', zStart: 0.11 * S, zEnd: -0.10 * S,
        finSpan: L.finSpan * 0.90, sweepBack: 0.34 * S, thickness: 0.022 * S, embed: 0.03 * S,
        rayMat: matFinTip, parent: tailRes.tipBone
    });

    const caudalLower = makeMesh('hammerhead_caudal_lower', makeLoftSurface(
        [
            [0, -0.008 * S, 0.024 * S],
            [0, -L.finSpan * 0.38, -0.195 * S]
        ],
        [
            { t: 0.0, profile: 'airfoil', thickness: 0.022 * S, chord: 0.125 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.008 * S, chord: 0.034 * S }
        ],
        { tubularSeg: 10, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    ), matFinTip);
    tailRes.tipBone.add(caudalLower);

    addSocket('head_top', headPivot, [0, 0.12 * S, L.headLen * 0.32], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.05 * S, L.headLen * 0.58], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_hammerhead_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'creature' });
    addAutoCollider(cephalofoilMesh, { name: 'col_hammerhead_cephalofoil', type: 'box', parentNode: headPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: { tailLength: Number(L.tailLen.toFixed(4)) }
    });
}