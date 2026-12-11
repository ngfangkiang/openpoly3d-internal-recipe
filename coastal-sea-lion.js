// Asset: coastal_sea_lion | Pack: underwater | OpenPoly3D V1.0 Recipe
// Vinyl-chibi coastal sea lion with arched skinned neck, bull mane, swept pectoral flippers, and webbed hind paddles.
export const meta = {
    id: 'coastal_sea_lion',
    name: 'Coastal Sea Lion',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'coastal_companion'],
    sceneTags: ['aquatic', 'sea_lion', 'pinniped', 'marine_mammal', 'underwater', 'coastal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'california_chestnut', options: ['california_chestnut', 'stellar_golden', 'arctic_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.32, min: 1.15, max: 1.55, step: 0.1 },
        flipperSpan: { type: 'number', group: 'proportion', default: 0.50, min: 0.40, max: 0.64, step: 0.06 },
        maneStyle: { type: 'select', group: 'structure', default: 'bull_mane', options: ['bull_mane', 'sleek_collar', 'wild_sleek'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Bull Sea Lion', values: { colorway: 'california_chestnut', accentColor: '', bodyLength: 1.32, flipperSpan: 0.50, maneStyle: 'bull_mane', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Playful Pup', values: { colorway: 'stellar_golden', accentColor: '', bodyLength: 1.15, flipperSpan: 0.40, maneStyle: 'wild_sleek', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Alpha Steller Bull', values: { colorway: 'stellar_golden', accentColor: '', bodyLength: 1.55, flipperSpan: 0.64, maneStyle: 'bull_mane', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Patrol Tracker', values: { colorway: 'arctic_slate', accentColor: '#00E5FF', bodyLength: 1.32, flipperSpan: 0.52, maneStyle: 'sleek_collar', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Harbor Scout', values: { colorway: 'arctic_slate', accentColor: '#FF9E2C', bodyLength: 1.42, flipperSpan: 0.58, maneStyle: 'sleek_collar', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['kelp_forest_rock', 'spotted_harbor_seal', 'coral_reef_manta', 'coastal_buoy_marker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeBonePivot, mountPivotAtLocal,
        createCreatureTorsoSpec, buildCreatureNeck, makeCreatureHeadLoft, evalCreatureHeadPoint,
        buildCreatureFacialFeatures, buildCreatureFin, buildCreatureTail,
        makeTaperedTube, makeCurvedPatch, makeRoundedBox, makeLoftSurface, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['california_chestnut', 'stellar_golden', 'arctic_slate'], 'california_chestnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.15, 1.55, 1.32);
    const flipperSpan = clamp(options.flipperSpan, 0.40, 0.64, 0.50);
    const maneStyle = pick(options.maneStyle, ['bull_mane', 'sleek_collar', 'wild_sleek'], 'bull_mane');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, flipperSpan, maneStyle, nightMode, scale: S });

    const PALETTES = {
        california_chestnut: { coat: '#6E4A35', belly: '#B89578', mane: '#543524', flipper: '#3A2820', collar: '#2F6FD6', star: '#E06B4F', beacon: '#00E5FF' },
        stellar_golden: { coat: '#9B7548', belly: '#DFC5A0', mane: '#7C5732', flipper: '#4A3828', collar: '#C93B4B', star: '#E68A3E', beacon: '#FF9E2C' },
        arctic_slate: { coat: '#4F5D6B', belly: '#A4B2BE', mane: '#3B4754', flipper: '#28313A', collar: '#3B8C5A', star: '#D95D6A', beacon: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.california_chestnut;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const hasMane = maneStyle === 'bull_mane';
    const hasCollar = maneStyle === 'bull_mane' || maneStyle === 'sleek_collar';

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.25 * S,
        chestRy: 0.24 * S,
        neckH: 0.25 * S,
        neckFwd: 0.20 * S,
        headLen: 0.36 * S,
        craniumW: 0.22 * S,
        craniumH: 0.21 * S,
        snoutW: 0.14 * S,
        snoutH: 0.12 * S,
        flipperSpan: flipperSpan * S,
        tailLen: 0.42 * S,
        hindSpan: flipperSpan * 0.62 * S,
        hasMane,
        hasCollar
    });

    const matCoat = makeMat('mat_sealion_coat', 'organic_skin', { color: pal.coat, roughness: 0.42, metalness: 0.04, microKind: 'hide_wrinkle' });
    const matBelly = makeMat('mat_sealion_belly', 'organic_skin', { color: pal.belly, roughness: 0.54, metalness: 0.02 });
    const matMane = makeMat('mat_sealion_mane', 'organic_skin', { color: pal.mane, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matFlipper = makeMat('mat_sealion_flipper', 'secondary_trim', { color: pal.flipper, roughness: 0.34, metalness: 0.06, microKind: 'leather' });
    const matWhisker = makeMat('mat_sealion_whisker', 'secondary_trim', { color: '#F2E7D8', roughness: 0.46, metalness: 0.02 });
    const matCollar = makeMat('mat_sealion_collar', 'cloth_accent', { color: pal.collar, roughness: 0.66, metalness: 0.04, microKind: 'rubber' });
    const matBrass = makeMat('mat_sealion_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.86 });
    const matStar = makeMat('mat_sealion_star', 'secondary_trim', { color: pal.star, roughness: 0.62, metalness: 0.02, microKind: 'scales' });
    const matBeacon = makeMat('mat_sealion_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.35,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const tagDecalMat = makeCanvasDecal('mat_sealion_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1B334B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#8FD3F4';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.64);
        ctx.quadraticCurveTo(w * 0.36, h * 0.52, w * 0.50, h * 0.64);
        ctx.quadraticCurveTo(w * 0.64, h * 0.76, w * 0.78, h * 0.64);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.24)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SL-04', w * 0.5, h * 0.38, w * 0.66);
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.california_chestnut;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_sealion_coat) matByName.mat_sealion_coat.color.set(p.coat);
        if (matByName.mat_sealion_belly) matByName.mat_sealion_belly.color.set(p.belly);
        if (matByName.mat_sealion_mane) matByName.mat_sealion_mane.color.set(p.mane);
        if (matByName.mat_sealion_flipper) matByName.mat_sealion_flipper.color.set(p.flipper);
        if (matByName.mat_sealion_collar) matByName.mat_sealion_collar.color.set(p.collar);
        if (matByName.mat_sealion_star) matByName.mat_sealion_star.color.set(p.star);
        if (matByName.mat_sealion_beacon) {
            matByName.mat_sealion_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_sealion_beacon, bHex, 0.35);
            setNightEmissive(matByName.mat_sealion_beacon, bHex, 1.65);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-25, 25] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.74, 0.54, 0.035 * S, {
        dorsalRidge: 0.06,
        sternalKeel: 0.09,
        bellyFlat: 0.12,
        muscleProfile: { pectoralBulge: 0.16, ribFluting: 0.04, flankTuck: 0.08, haunchFlare: 0.06 }
    });
    const torsoMesh = markNamedPart(makeMesh('sealion_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.42);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.42);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.24, L.len * 0.58, 0.012 * S, 1 / (sMid.rx * 1.08), 0, { oval: 0.88, segX: 10, segY: 10 });
    const bellyMesh = makeMesh('sealion_belly', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, 0.02 * S);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    const chestGeo = makeCurvedPatch(sFront.rx * 0.96, sFront.ry * 1.05, 0.012 * S, 1 / (sFront.rx * 1.1), 0.35 / S, { oval: 0.9 });
    const chestMesh = makeMesh('sealion_chest_patch', chestGeo, matBelly);
    chestMesh.position.set(0, sFront.cy - sFront.ry * 0.25, L.halfL * 0.72);
    chestMesh.rotation.x = 0.55;
    bodyPivot.add(chestMesh);
    chestGeo.dispose();

    for (const [idx, zPos] of [L.halfL * 0.18, -L.halfL * 0.08, -L.halfL * 0.34].entries()) {
        const sl = torsoSpec.evalAtZ(zPos);
        const spotGeo = makeCurvedPatch(sl.rx * (0.68 - idx * 0.10), 0.14 * S, 0.008 * S, 1 / (sl.rx * 1.15), 0, { oval: 0.92 });
        const spot = makeMesh(`sealion_dorsal_marking_${idx}`, spotGeo, matMane);
        spot.rotation.x = -Math.PI * 0.5;
        spot.position.set((idx % 2 === 0 ? 1 : -1) * 0.018 * S, sl.topY - 0.003 * S, zPos);
        bodyPivot.add(spot);
        spotGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const shFrame = torsoSpec.evalSurfaceFrameAt(L.halfL * 0.38, sgn * (98 * Math.PI / 180), -0.016 * S);
        const shGeo = makeRoundedBox(0.085 * S, 0.14 * S, 0.20 * S, 0.036 * S, { segments: 2, smoothness: 2.35 });
        const shMesh = makeMesh(`sealion_shoulder_muscle_${side}`, shGeo, matCoat);
        shMesh.position.set(shFrame.pos[0], shFrame.pos[1], shFrame.pos[2]);
        shMesh.rotation.set(0.18, sgn * 0.18, -sgn * 0.22);
        bodyPivot.add(shMesh);
        shGeo.dispose();
    }

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        zNeck: L.halfL * 0.76,
        embedChest: 0.065 * S,
        embedHead: 0.045 * S,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.58,
        rMid: L.chestRy * 0.45,
        rTip: L.chestRy * 0.35,
        aspect: 1.06,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        boneCount: 3,
        name: 'sealion_neck',
        pivotName: 'neck_pivot',
        bonePrefix: 'neck',
        limitsDeg: { x: [-28, 32], y: [-38, 38], z: [-22, 22] }
    });
    markNamedPart(neckRes.neckPivot);

    if (L.hasMane) {
        const maneRingCount = 7;
        for (let i = 0; i < maneRingCount; i++) {
            const ang = (i / maneRingCount) * Math.PI * 2;
            const uPos = i === 0 ? 0.32 : 0.24 + (i % 2) * 0.14;
            const pt = neckRes.evalNeckSurfaceAt(uPos, ang, -0.012 * S);
            const tuftLen = (0.12 + (Math.cos(ang) > 0 ? 0.035 : 0.015)) * S;
            const tuftGeo = makeTaperedTube(
                [[0, 0, 0], [pt.surfaceNormal[0] * 0.045 * S, -0.035 * S, -0.055 * S], [pt.surfaceNormal[0] * 0.03 * S, -0.085 * S, -tuftLen]],
                [0.048 * S, 0.036 * S, 0.012 * S],
                7, 6, { profile: 'd_trim', normalHint: pt.surfaceNormal }
            );
            const tuft = makeMesh(`sealion_mane_tuft_${i}`, tuftGeo, matMane);
            tuft.position.set(pt.localPos[0], pt.localPos[1], pt.localPos[2]);
            pt.bone.add(tuft);
            tuftGeo.dispose();
        }
    }

    if (L.hasCollar) {
        const collarU = L.hasMane ? 0.56 : 0.38;
        const collarPts = [];
        const segs = 14;
        for (let i = 0; i < segs; i++) {
            const ang = (i / segs) * Math.PI * 2;
            const sp = neckRes.evalNeckSurfaceAt(collarU, ang, 0.008 * S);
            collarPts.push(sp.localPos);
        }
        const collarHost = neckRes.evalNeckSurfaceAt(collarU, 0, 0).bone;
        const collarGeo = makeTaperedTube(collarPts, 0.018 * S, 20, 8, { closed: true, profile: 'strap', aspect: 1.55 });
        const collarMesh = markNamedPart(makeMesh('sealion_tracker_collar', collarGeo, matCollar));
        collarHost.add(collarMesh);
        collarGeo.dispose();

        const leftCollarPt = neckRes.evalNeckSurfaceAt(collarU, Math.PI * 0.42, 0.016 * S);
        const podGroup = makeGroup('sealion_beacon_pod_grp');
        podGroup.position.set(leftCollarPt.localPos[0], leftCollarPt.localPos[1], leftCollarPt.localPos[2]);
        podGroup.rotation.set(0.1, 0.45, -0.25);
        collarHost.add(podGroup);

        const podGeo = makeRoundedBox(0.058 * S, 0.052 * S, 0.072 * S, 0.016 * S, { segments: 2, smoothness: 2.3 });
        podGroup.add(makeMesh('sealion_beacon_housing', podGeo, matBrass));
        podGeo.dispose();

        const rBeacon = 0.020 * S;
        const lensGeo = makeLatheProfile([[0, 0], [rBeacon, 0], [rBeacon * 0.92, 0.012 * S], [rBeacon * 0.55, 0.022 * S], [0, 0.025 * S]], 12);
        const lens = makeMesh('sealion_beacon_lens', lensGeo, matBeacon, false);
        lens.rotation.z = -Math.PI * 0.5;
        lens.position.set(0.024 * S, 0, 0);
        podGroup.add(lens);
        lensGeo.dispose();

        const antGeo = makeTaperedTube([[0, 0.018 * S, -0.012 * S], [0.010 * S, 0.068 * S, -0.026 * S]], [0.005 * S, 0.0025 * S], 6, 6);
        podGroup.add(makeMesh('sealion_beacon_antenna', antGeo, matFlipper));
        antGeo.dispose();

        const frontCollarPt = neckRes.evalNeckSurfaceAt(collarU, Math.PI, 0.020 * S);
        const rMedallion = 0.036 * S;
        const tagGeo = makeLatheProfile([[0, -0.006 * S], [rMedallion, -0.006 * S], [rMedallion, 0.006 * S], [0, 0.006 * S]], 16);
        const tagMesh = makeMesh('sealion_collar_medallion', tagGeo, matBrass);
        tagMesh.rotation.x = Math.PI * 0.5;
        tagMesh.position.set(frontCollarPt.localPos[0], frontCollarPt.localPos[1] - 0.022 * S, frontCollarPt.localPos[2] + 0.008 * S);
        collarHost.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('sealion_collar_badge_decal', tagMesh, tagDecalMat, [rMedallion * 1.72, rMedallion * 1.72], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: false
        });
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, neckRes.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-26, 26], y: [-40, 40], z: [-18, 18] }
    }));
    const headSpec = {
        headProfile: 'canine_fox',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.018 * S,
        cheekboneFlare: 0.014 * S
    };
    const headMesh = markNamedPart(makeMesh('sealion_head', makeCreatureHeadLoft(headSpec), matCoat));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matCoat, trim: matFlipper }, {
        archetypeRole: 'canine_fox',
        irisColor: '#1E1410',
        pupilShape: 'round',
        browFierceness: 0.12,
        jawOpenRatio: 0.08
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalCreatureHeadPoint(headSpec, 0.28, sgn * 78, -0.010 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headPivot, earPt, {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-15, 15], z: [-18, 18] }
        }));
        const earGeo = makeTaperedTube(
            [[0, 0, 0], [sgn * 0.022 * S, -0.008 * S, -0.020 * S], [sgn * 0.026 * S, -0.020 * S, -0.044 * S]],
            [0.014 * S, 0.011 * S, 0.005 * S],
            6, 6, { profile: 'ribbon', aspect: 0.55, normalHint: [0, 1, 0] }
        );
        earPivot.add(makeMesh(`sealion_ear_${side}`, earGeo, matFlipper));
        earGeo.dispose();

        const padPt = evalCreatureHeadPoint(headSpec, 0.80, sgn * 108, -0.006 * S);
        const rPad = 0.032 * S;
        const padGeo = makeRoundedBox(rPad * 1.45, rPad * 1.15, rPad * 1.55, rPad * 0.5, { segments: 2, smoothness: 2.4 });
        const padMesh = makeMesh(`sealion_muzzle_pad_${side}`, padGeo, matBelly);
        padMesh.position.set(padPt[0], padPt[1], padPt[2]);
        padMesh.rotation.y = sgn * 0.28;
        headPivot.add(padMesh);
        padGeo.dispose();

        for (let w = 0; w < 3; w++) {
            const wy = (w - 1) * 0.012 * S;
            const wz = (1 - w) * 0.008 * S;
            const wLen = (0.095 + w * 0.014) * S;
            const whiskerGeo = makeTaperedTube(
                [
                    [padPt[0] - sgn * 0.012 * S, padPt[1] + wy, padPt[2] + wz],
                    [padPt[0] + sgn * wLen * 0.55, padPt[1] + wy - 0.006 * S, padPt[2] + wz - 0.018 * S],
                    [padPt[0] + sgn * wLen, padPt[1] + wy - 0.022 * S, padPt[2] + wz - 0.045 * S]
                ],
                [0.0036 * S, 0.0024 * S, 0.0012 * S],
                6, 5
            );
            headPivot.add(makeMesh(`sealion_whisker_${side}_${w}`, whiskerGeo, matWhisker, false));
            whiskerGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const fPt = torsoSpec.evalSurfaceAt(L.halfL * 0.34, sgn * (114 * Math.PI / 180), -0.022 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, fPt, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-32, 32] }
        }));
        buildCreatureFin(`sealion_pectoral_${side}`, null, matFlipper, {
            scale: S,
            placement: `pectoral_${side}`,
            zStart: 0.14 * S,
            zEnd: -0.13 * S,
            finSpan: L.flipperSpan,
            sweepBack: 0.24 * S,
            thickness: 0.032 * S,
            embed: 0.032 * S,
            rayCount: 4,
            rayMat: matCoat,
            parent: finPivot
        });
        addCollider({
            name: `col_sealion_flipper_${side}`,
            type: 'box',
            parentNode: finPivot,
            center: [sgn * L.flipperSpan * 0.45, -0.02 * S, -0.08 * S],
            halfExtents: [L.flipperSpan * 0.48, 0.03 * S, 0.13 * S],
            rot: [0, -sgn * 0.32, -sgn * 0.12],
            layer: 'creature'
        });
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        style: 'aquatic_propulsion',
        name: 'sealion_tail',
        length: L.tailLen,
        rMid: 0.105 * S,
        rTip: 0.052 * S,
        boneCount: 3,
        bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'x'], limitsDeg: { y: [-34, 34], x: [-18, 18] } });
    }

    const tailNubGeo = makeTaperedTube([[0, 0.012 * S, 0.025 * S], [0, 0.008 * S, -0.055 * S], [0, -0.004 * S, -0.105 * S]], [0.030 * S, 0.022 * S, 0.009 * S], 6, 6);
    tailRes.tipBone.add(makeMesh('sealion_tail_nub', tailNubGeo, matCoat));
    tailNubGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hPath = [
            [sgn * 0.018 * S, -0.006 * S, 0.032 * S],
            [sgn * L.hindSpan * 0.42, -0.010 * S, -0.11 * S],
            [sgn * L.hindSpan * 0.88, -0.014 * S, -0.26 * S]
        ];
        const hindGeo = makeLoftSurface(hPath, [
            { t: 0.0, profile: 'airfoil', thickness: 0.028 * S, chord: 0.072 * S },
            { t: 0.55, profile: 'airfoil', thickness: 0.020 * S, chord: 0.125 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.010 * S, chord: 0.092 * S }
        ], { tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true });
        tailRes.tipBone.add(markNamedPart(makeMesh(`sealion_hind_flipper_${side}`, hindGeo, matFlipper)));
        hindGeo.dispose();

        for (let t = 0; t < 3; t++) {
            const frac = (t - 1) * 0.030 * S;
            const toeGeo = makeTaperedTube(
                [
                    [sgn * 0.032 * S, 0.002 * S, -0.02 * S],
                    [sgn * L.hindSpan * 0.48 + frac * 0.5, 0.001 * S, -0.13 * S + frac],
                    [sgn * L.hindSpan * 0.86 + frac, -0.006 * S, -0.25 * S + frac * 1.1]
                ],
                [0.008 * S, 0.006 * S, 0.003 * S],
                6, 5
            );
            tailRes.tipBone.add(makeMesh(`sealion_hind_toe_${side}_${t}`, toeGeo, matCoat, false));
            toeGeo.dispose();
        }
    }

    const starFrame = torsoSpec.evalSurfaceFrameAt(-L.halfL * 0.24, -74 * Math.PI / 180, -0.004 * S);
    const starGroup = makeGroup('sealion_starfish_buddy');
    starGroup.position.set(starFrame.pos[0], starFrame.pos[1], starFrame.pos[2]);
    starGroup.rotation.set(starFrame.rotLongitudinal[0], starFrame.rotLongitudinal[1], starFrame.rotLongitudinal[2]);
    bodyPivot.add(starGroup);

    const rStar = 0.026 * S;
    const starHubGeo = makeLatheProfile([[0, -0.008 * S], [rStar, -0.006 * S], [rStar * 0.82, 0.010 * S], [0, 0.015 * S]], 10);
    starGroup.add(makeMesh('sealion_starfish_center', starHubGeo, matStar));
    starHubGeo.dispose();
    for (let a = 0; a < 5; a++) {
        const ang = (a / 5) * Math.PI * 2 + 0.25;
        const armGeo = makeTaperedTube(
            [[0, 0.002 * S, 0], [Math.cos(ang) * 0.034 * S, 0.004 * S, Math.sin(ang) * 0.034 * S], [Math.cos(ang) * 0.062 * S, -0.004 * S, Math.sin(ang) * 0.062 * S]],
            [0.014 * S, 0.010 * S, 0.004 * S],
            6, 5
        );
        starGroup.add(makeMesh(`sealion_starfish_arm_${a}`, armGeo, matStar, false));
        armGeo.dispose();
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.56, L.headLen * 0.16], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.03 * S, L.headLen * 0.78], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_sealion_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'creature' });
    addCollider({ name: 'col_sealion_head', type: 'sphere', parentNode: headPivot, center: [0, 0, L.headLen * 0.34], radius: L.craniumW * 0.62, layer: 'creature' });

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