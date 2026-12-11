// Asset: giant_striped_snail | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi giant striped snail with logarithmic spiral shell, raised stripes,
// skinned eyestalks, mantle collar, undulating pedal skirt, and tiered moss/mushroom/lantern decor.

export const meta = {
    id: 'giant_striped_snail',
    name: 'Giant Striped Snail',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_sockets', 'rideable_mount'],
    sceneTags: ['snail', 'gastropod', 'forest', 'giant', 'striped', 'creature', 'wild'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'forest_amber', options: ['forest_amber', 'meadow_jade', 'twilight_plum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shellSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        stalkHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.26, step: 0.06 },
        shellDecor: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Forest Amber Snail',
            values: { colorway: 'forest_amber', accentColor: '', shellSize: 1.0, stalkHeight: 1.0, shellDecor: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Meadow Snail',
            values: { colorway: 'forest_amber', accentColor: '', shellSize: 0.84, stalkHeight: 0.82, shellDecor: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Elder Lantern Snail',
            values: { colorway: 'meadow_jade', accentColor: '', shellSize: 1.20, stalkHeight: 1.22, shellDecor: 3, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Bioluminescent Twilight',
            values: { colorway: 'twilight_plum', accentColor: '#00E5FF', shellSize: 1.04, stalkHeight: 1.06, shellDecor: 2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Mossy Jade Shell',
            values: { colorway: 'meadow_jade', accentColor: '#FF9E2C', shellSize: 1.12, stalkHeight: 0.88, shellDecor: 1, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['giant_forest_mushroom', 'mossy_forest_stump', 'woodland_stag_beetle', 'glowing_fern_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
        buildCreatureFacialFeatures, buildCreatureNeck, buildCreatureTail, buildStylizedEye,
        makeLoftSurface, makeTaperedTube, makeSkinnedTube, makeLatheProfile,
        makeSmoothBlob, makeRoundedBox, makeGroundFoliageClump,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['forest_amber', 'meadow_jade', 'twilight_plum'], 'forest_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shellSize = clamp(options.shellSize, 0.82, 1.22, 1.0);
    const stalkHeight = clamp(options.stalkHeight, 0.78, 1.26, 1.0);
    const shellDecor = clampInt(options.shellDecor, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, shellSize, stalkHeight, shellDecor, nightMode, scale: S });

    const PALETTES = {
        forest_amber: {
            body: '#D9B88C', bodyDark: '#9B754D', sole: '#EFE1C6', blush: '#F48B82',
            shellBase: '#E5BC73', shellStripe: '#5B321B', shellTrim: '#FFF3D6', shellLip: '#F5E4C3',
            moss: '#4F8F45', mushCap: '#D95B43', brass: '#D4A24C', twine: '#7A5634', glow: '#FFAE38'
        },
        meadow_jade: {
            body: '#C8CFA4', bodyDark: '#828F5E', sole: '#EAEAD2', blush: '#F29388',
            shellBase: '#74B288', shellStripe: '#294D3B', shellTrim: '#E7F5DC', shellLip: '#DCEBD1',
            moss: '#3E824A', mushCap: '#E58A3C', brass: '#CFA052', twine: '#6E5132', glow: '#76FF9B'
        },
        twilight_plum: {
            body: '#BFA7C9', bodyDark: '#735884', sole: '#E5D8EC', blush: '#F08CA8',
            shellBase: '#8A67A8', shellStripe: '#332048', shellTrim: '#EEDDF8', shellLip: '#DFCBEA',
            moss: '#3B7A6B', mushCap: '#4E8CD9', brass: '#BFA678', twine: '#564362', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.forest_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: 1.44 * S,
        halfL: 0.72 * S,
        bodyRx: 0.28 * S,
        bodyRy: 0.20 * S,
        bodyCenterY: 0.22 * S,
        footH: 0.14 * S,
        neckH: 0.20 * S,
        neckFwd: 0.24 * S,
        headLen: 0.34 * S,
        craniumW: 0.25 * S,
        craniumH: 0.21 * S,
        stalkLen: 0.34 * stalkHeight * S,
        tentacleLen: 0.16 * S,
        shellR: 0.62 * shellSize * S,
        shellCenterY: 0.27 * shellSize * S,
        shellMountZ: -0.10 * S,
        shellDecor
    });

    const matBody = makeMat('mat_snail_body', 'organic_skin', {
        color: pal.body, roughness: 0.44, metalness: 0.02,
        microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matBodyDark = makeMat('mat_snail_body_dark', 'organic_skin', {
        color: pal.bodyDark, roughness: 0.50, metalness: 0.02,
        microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matSole = makeMat('mat_snail_sole', 'organic_skin', {
        color: pal.sole, roughness: 0.52, metalness: 0.02, aoMode: 'warm'
    });
    const matBlush = makeMat('mat_snail_blush', 'organic_skin', {
        color: pal.blush, roughness: 0.48, metalness: 0.0
    });
    const matShellBase = makeMat('mat_shell_base', 'primary_surface', {
        color: pal.shellBase, roughness: 0.34, metalness: 0.04,
        microKind: 'horn_bone', aoMode: 'warm', clearcoat: 0.22, clearcoatRoughness: 0.36
    });
    const matShellStripe = makeMat('mat_shell_stripe', 'secondary_trim', {
        color: pal.shellStripe, roughness: 0.36, metalness: 0.04,
        microKind: 'horn_bone', aoMode: 'warm'
    });
    const matShellTrim = makeMat('mat_shell_trim', 'secondary_trim', {
        color: pal.shellTrim, roughness: 0.32, metalness: 0.03
    });
    const matShellLip = makeMat('mat_shell_lip', 'secondary_trim', {
        color: pal.shellLip, roughness: 0.28, metalness: 0.05
    });
    const matMoss = makeMat('mat_shell_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matMushCap = makeMat('mat_mush_cap', 'cloth_accent', {
        color: pal.mushCap, roughness: 0.46, metalness: 0.02
    });
    const matTwine = makeMat('mat_shell_twine', 'wood_natural', {
        color: pal.twine, roughness: 0.78, metalness: 0.02, microKind: 'woven_basket'
    });
    const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_snail_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forest_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_snail_body) matByName.mat_snail_body.color.set(p.body);
        if (matByName.mat_snail_body_dark) matByName.mat_snail_body_dark.color.set(p.bodyDark);
        if (matByName.mat_snail_sole) matByName.mat_snail_sole.color.set(p.sole);
        if (matByName.mat_snail_blush) matByName.mat_snail_blush.color.set(p.blush);
        if (matByName.mat_shell_base) matByName.mat_shell_base.color.set(p.shellBase);
        if (matByName.mat_shell_stripe) matByName.mat_shell_stripe.color.set(p.shellStripe);
        if (matByName.mat_shell_trim) matByName.mat_shell_trim.color.set(p.shellTrim);
        if (matByName.mat_shell_lip) matByName.mat_shell_lip.color.set(p.shellLip);
        if (matByName.mat_shell_moss) matByName.mat_shell_moss.color.set(p.moss);
        if (matByName.mat_mush_cap) matByName.mat_mush_cap.color.set(p.mushCap);
        if (matByName.mat_shell_twine) matByName.mat_shell_twine.color.set(p.twine);
        if (matByName.mat_lantern_brass) matByName.mat_lantern_brass.color.set(p.brass);
        if (matByName.mat_snail_glow) {
            matByName.mat_snail_glow.color.set(g);
            setDayEmissive(matByName.mat_snail_glow, g, 0.22);
            setNightEmissive(matByName.mat_snail_glow, g, 1.45);
        }
    });

    // ---- 1. Root Body Pivot & Gastropod Muscular Foot ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.bodyCenterY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 14], y: [-28, 28], z: [-10, 10] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.bodyRx, L.bodyRy, 0.96, 0.86, 0.02 * S, {
        dorsalRidge: 0.03, sternalKeel: 0.0, bellyFlat: 0.34
    });
    const torsoMesh = markNamedPart(makeMesh('snail_torso', torsoSpec.makeTorsoGeo({ tubularSeg: lodSeg(20, 12), radialSeg: lodSeg(16, 10) }), matBody));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.62);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.62);
    const sShell = torsoSpec.evalAtZ(L.shellMountZ);

    // Broad undulating creeping pedal sole + ruffled left/right foot skirts
    const solePts = [];
    const soleStations = [];
    const soleCount = 9;
    for (let i = 0; i < soleCount; i++) {
        const u = i / (soleCount - 1);
        const z = -L.halfL * 0.88 + u * (L.len * 0.90);
        const sl = torsoSpec.evalAtZ(Math.max(-L.halfL * 0.85, Math.min(L.halfL * 0.85, z)));
        const taper = Math.sin(u * Math.PI);
        const rx = (0.11 * S + sl.rx * 0.98 * Math.pow(taper, 0.45));
        const ry = (0.042 + 0.036 * taper) * S;
        solePts.push([0, sl.botY + 0.022 * S, z]);
        soleStations.push({ t: u, profile: 'd_trim', scaleX: rx, scaleY: ry });
    }
    const soleGeo = makeLoftSurface(solePts, soleStations, {
        tubularSeg: lodSeg(22, 12), radialSeg: lodSeg(14, 8),
        normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    bodyPivot.add(markNamedPart(makeMesh('snail_pedal_sole', soleGeo, matSole)));

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const skirtPts = [];
        const skirtRadii = [];
        const nSkirt = 13;
        for (let i = 0; i < nSkirt; i++) {
            const u = i / (nSkirt - 1);
            const z = -L.halfL * 0.80 + u * (L.len * 0.82);
            const sl = torsoSpec.evalAtZ(Math.max(-L.halfL * 0.82, Math.min(L.halfL * 0.82, z)));
            const env = Math.sin(u * Math.PI);
            const waveX = Math.sin(u * Math.PI * 5.0 + (side === 'l' ? 0 : 1.1)) * 0.018 * S * env;
            const waveY = Math.cos(u * Math.PI * 5.0) * 0.008 * S * env;
            skirtPts.push([sgn * (sl.rx * 0.96 + waveX), sl.botY + 0.036 * S + waveY, z]);
            skirtRadii.push((0.022 + 0.024 * env) * S);
        }
        const skirtGeo = makeTaperedTube(skirtPts, skirtRadii, lodSeg(20, 12), lodSeg(8, 6), {
            profile: 'ribbon', aspect: 0.68, normalHint: [0, 1, 0], capEnds: true
        });
        bodyPivot.add(makeMesh(`snail_pedal_skirt_${side}`, skirtGeo, matBodyDark));
    }

    // Dorsal soft skin ridges along the exposed back ahead of the shell
    for (let i = 0; i < 3; i++) {
        const zR = L.halfL * (0.28 + i * 0.19);
        const sR = torsoSpec.evalAtZ(zR);
        const ridgeGeo = makeSmoothBlob((0.042 - i * 0.005) * S, {
            wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.55, scaleY: 0.52, scaleZ: 1.4, seed: 31 + i * 7
        });
        const ridge = makeMesh(`snail_dorsal_fold_${i + 1}`, ridgeGeo, matBodyDark);
        ridge.position.set(0, sR.topY - 0.010 * S, zR);
        bodyPivot.add(ridge);
    }

    // ---- 2. Skinned Neck, Gastropod Head, Eyestalks & Oral Tentacles ----
    const headSpec = {
        headProfile: 'gastropod_soft',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.craniumW * 0.78,
        snoutH: L.craniumH * 0.68,
        snoutDrop: 0.018 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matBody, {
        scale: S, name: 'snail_neck', zNeck: L.halfL * 0.78,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: sFront.rx * 0.72, rMid: sFront.rx * 0.56, rTip: sFront.rx * 0.46,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3,
        limitsDeg: { x: [-20, 26], y: [-32, 32], z: [-16, 16] }
    });

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 26], y: [-35, 35], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.06, 0, 0], [0, -0.012 * S, 0.01 * S], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('snail_head', makeCreatureHeadLoft(headSpec), matBody));
    headOffset.add(headMesh);

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matBody, trim: matBodyDark }, {
        faceHost: headOffset, archetypeRole: 'gastropod_soft', skipEyes: true, skipNose: true, hasArticulatedJaw: false
    });

    // Gentle vinyl smile dimple & warm cheek blushes
    const smilePts = [
        [-0.044 * S, -0.022 * S, L.headLen * 0.76],
        [0, -0.036 * S, L.headLen * 0.80],
        [0.044 * S, -0.022 * S, L.headLen * 0.76]
    ];
    headOffset.add(makeMesh('snail_smile_line', makeTaperedTube(smilePts, [0.006 * S, 0.008 * S, 0.006 * S], 10, 6, { capEnds: true }), matBodyDark));

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheekPt = evalCreatureHeadPoint(headSpec, 0.62, sgn * 56, -0.004 * S);
        const blushMesh = makeMesh(`snail_blush_${side}`, makeSmoothBlob(0.030 * S, {
            wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.15, scaleY: 0.75, scaleZ: 0.55, seed: side === 'l' ? 11 : 17
        }), matBlush);
        blushMesh.position.set(...cheekPt);
        blushMesh.rotation.y = sgn * 0.62;
        blushMesh.userData.aoOccluder = false;
        headOffset.add(blushMesh);
    }

    // Upper retractable skinned eyestalks with glossy vinyl eyes + subtle curious asymmetry
    const rEye = 0.036 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const asymX = side === 'l' ? -0.016 * S : 0.012 * S;
        const asymY = side === 'l' ? 0.024 * S : -0.010 * S;
        const rootPt = evalCreatureHeadPoint(headSpec, 0.46, sgn * 34, -0.018 * S);
        const stalkPivot = markNamedPart(makeBonePivot(`eyestalk_${side}_pivot`, headOffset, rootPt, {
            role: 'eyestalk_sway', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-35, 35], y: [-25, 25], z: [-28, 28] }
        }));
        const stalkPts = [
            [0, -0.012 * S, 0],
            [sgn * 0.032 * S, L.stalkLen * 0.38, 0.042 * S],
            [sgn * 0.068 * S + asymX * 0.5, L.stalkLen * 0.76 + asymY * 0.5, 0.088 * S],
            [sgn * 0.088 * S + asymX, L.stalkLen + asymY, 0.122 * S]
        ];
        const stalkRadii = [0.030 * S, 0.022 * S, 0.019 * S, 0.034 * S];
        const stalkRig = makeSkinnedTube(`eyestalk_${side}`, stalkPts, stalkRadii, matBody, {
            boneCount: 3, bonePrefix: `eyestalk_${side}`, parent: stalkPivot,
            tubularSeg: lodSeg(16, 10), radialSeg: lodSeg(10, 6)
        });
        for (const b of stalkRig.bones) {
            registerJoint(b, { role: 'eyestalk_bend', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-28, 28], z: [-24, 24] } });
        }

        const bulbMesh = makeMesh(`eye_bulb_${side}`, makeSmoothBlob(0.042 * S, {
            wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.0, scaleY: 1.04, scaleZ: 1.08, seed: side === 'l' ? 41 : 47
        }), matBody);
        bulbMesh.position.set(0, 0.008 * S, 0.006 * S);
        stalkRig.tipBone.add(bulbMesh);

        const eyeRes = buildStylizedEye(`snail_eye_${side}`, {
            radius: rEye,
            irisColor: colorway === 'twilight_plum' ? '#2A1845' : '#231A14',
            pupilShape: 'round',
            highlightStyle: 'anime_dual',
            depthScale: 0.58,
            showLash: false,
            showEyelid: true,
            eyelidColor: pal.bodyDark,
            skinMat: matBodyDark
        });
        eyeRes.group.position.set(0, 0.010 * S, 0.032 * S);
        eyeRes.group.rotation.y = sgn * 0.16;
        eyeRes.irisMesh.userData.aoOccluder = false;
        eyeRes.irisMesh.userData.aoReceiver = false;
        stalkRig.tipBone.add(eyeRes.group);
    }

    // Lower sensory oral tentacles
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rootPt = evalCreatureHeadPoint(headSpec, 0.72, sgn * 50, -0.014 * S);
        const tentPivot = makeBonePivot(`tentacle_${side}_pivot`, headOffset, rootPt, {
            role: 'tentacle_feel', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-25, 25], y: [-30, 30] }
        });
        const tPts = [
            [0, 0, -0.010 * S],
            [sgn * 0.035 * S, -0.025 * S, L.tentacleLen * 0.52],
            [sgn * 0.068 * S, -0.056 * S, L.tentacleLen]
        ];
        tentPivot.add(makeMesh(`oral_tentacle_${side}`, makeTaperedTube(tPts, [0.019 * S, 0.013 * S, 0.015 * S], 10, 8, { capEnds: true }), matBodyDark));
        const tipKnob = makeMesh(`oral_tentacle_tip_${side}`, makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.04, seed: side === 'l' ? 53 : 59 }), matSole);
        tipKnob.position.set(...tPts[2]);
        tentPivot.add(tipKnob);
    }

    // ---- 3. Skinned Rear Gastropod Tail ----
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'terrestrial', name: 'snail_tail',
        zAttach: -L.halfL * 0.76,
        points: [[0, -0.01 * S, 0], [0, -0.045 * S, -0.18 * S], [0, -0.072 * S, -0.34 * S]],
        radii: [sRear.rx * 0.62, sRear.rx * 0.34, 0.024 * S],
        boneCount: 3, bonePrefix: 'tail',
        limitsDeg: { x: [-12, 16], y: [-30, 30] }
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_glide', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-12, 16], y: [-30, 30] } });
    }

    // ---- 4. Giant Helicospiral Striped Shell Assembly ----
    const shellPivot = markNamedPart(makeBonePivot('shell_pivot', bodyPivot, [0, sShell.cy + sShell.ry * 0.36, L.shellMountZ], {
        role: 'shell_sway', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-8, 12], y: [-12, 12], z: [-10, 10] }
    }));

    // Fleshy mantle collar sealing the shell aperture to the dorsal torso
    const collarPts = [];
    const collarSeg = 18;
    for (let i = 0; i < collarSeg; i++) {
        const a = (i / collarSeg) * Math.PI * 2;
        collarPts.push([
            Math.cos(a) * (0.24 * L.shellR / 0.62),
            Math.sin(a) * (0.14 * S) - 0.02 * S,
            Math.sin(a) * (0.12 * S) + 0.16 * L.shellR
        ]);
    }
    shellPivot.add(markNamedPart(makeMesh('snail_mantle_collar', makeTaperedTube(collarPts, 0.052 * S, lodSeg(20, 12), lodSeg(10, 6), { closed: true }), matBodyDark)));

    // Parametric dextral helicospiral evaluator
    const spiralTurns = 2.65;
    const thetaEnd = -Math.PI * 0.36;
    const evalSpiral = (u) => {
        const uu = Math.max(0, Math.min(1, u));
        const theta = thetaEnd - (1 - uu) * spiralTurns * Math.PI * 2;
        const g = Math.pow(uu, 1.52);
        const rTube = (0.022 + 0.355 * g) * L.shellR;
        const rCoil = (0.032 + 0.435 * g) * L.shellR;
        const x = -0.34 * (1 - Math.pow(uu, 1.12)) * L.shellR;
        const y = L.shellCenterY + rCoil * Math.sin(theta);
        const z = rCoil * Math.cos(theta);
        return { x, y, z, rTube, rCoil, theta, g };
    };

    const shellPath = [];
    const shellStations = [];
    const nSpiral = 42;
    for (let i = 0; i < nSpiral; i++) {
        const u = i / (nSpiral - 1);
        const sp = evalSpiral(u);
        shellPath.push([sp.x, sp.y, sp.z]);
        shellStations.push({ t: u, profile: 'circle', scaleX: sp.rTube * 0.96, scaleY: sp.rTube * 1.04 });
    }
    const shellGeo = makeLoftSurface(shellPath, shellStations, {
        tubularSeg: lodSeg(48, 28), radialSeg: lodSeg(16, 10),
        normalHint: [1, 0, 0], smoothCapNormals: true
    });
    const shellMesh = markNamedPart(makeMesh('snail_shell_main', shellGeo, matShellBase));
    shellPivot.add(shellMesh);

    // Watertight rounded apex cap on the right spire tip
    const spApex = evalSpiral(0.02);
    const apexMesh = makeMesh('snail_shell_apex', makeSmoothBlob(0.055 * L.shellR, {
        wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.35, scaleY: 0.95, scaleZ: 0.95, seed: 71
    }), matShellStripe);
    apexMesh.position.set(spApex.x - 0.015 * L.shellR, spApex.y, spApex.z);
    shellPivot.add(apexMesh);

    // Flared ceramic-thick aperture lip (peristome) at u = 1
    const spEnd = evalSpiral(1.0);
    const spPrev = evalSpiral(0.975);
    const tVec = new THREE.Vector3(spEnd.x - spPrev.x, spEnd.y - spPrev.y, spEnd.z - spPrev.z).normalize();
    const radVec = new THREE.Vector3(0, Math.sin(spEnd.theta), Math.cos(spEnd.theta)).normalize();
    const latVec = new THREE.Vector3().crossVectors(tVec, radVec).normalize();
    const lipPts = [];
    const nLip = 20;
    for (let i = 0; i < nLip; i++) {
        const a = (i / nLip) * Math.PI * 2;
        const c = Math.cos(a), sn = Math.sin(a);
        const rRad = spEnd.rTube * 1.02;
        const rLat = spEnd.rTube * 0.96;
        lipPts.push([
            spEnd.x + radVec.x * c * rRad + latVec.x * sn * rLat,
            spEnd.y + radVec.y * c * rRad + latVec.y * sn * rLat,
            spEnd.z + radVec.z * c * rRad + latVec.z * sn * rLat
        ]);
    }
    shellPivot.add(markNamedPart(makeMesh('snail_shell_lip', makeTaperedTube(lipPts, 0.032 * L.shellR, lodSeg(22, 14), lodSeg(10, 6), { closed: true }), matShellLip)));

    // Sculpted 3D spiral stripes wrapping the outer shell whorls
    const stripeSpecs = [
        { name: 'snail_shell_stripe_equator', phi: 0.0, widthMult: 0.044, mat: matShellStripe, uStart: 0.14 },
        { name: 'snail_shell_stripe_left', phi: 0.56, widthMult: 0.034, mat: matShellStripe, uStart: 0.18 },
        { name: 'snail_shell_stripe_right', phi: -0.50, widthMult: 0.030, mat: matShellStripe, uStart: 0.18 },
        { name: 'snail_shell_suture_trim', phi: 0.94, widthMult: 0.018, mat: matShellTrim, uStart: 0.22 }
    ];
    for (const st of stripeSpecs) {
        const pts = [];
        const radii = [];
        const nSt = 36;
        for (let i = 0; i < nSt; i++) {
            const u = st.uStart + (i / (nSt - 1)) * (0.985 - st.uStart);
            const sp = evalSpiral(u);
            const rSurf = sp.rTube + 0.002 * S;
            const cPhi = Math.cos(st.phi);
            const sPhi = Math.sin(st.phi);
            pts.push([
                sp.x + rSurf * sPhi * 0.96,
                sp.y + rSurf * cPhi * Math.sin(sp.theta) * 1.02,
                sp.z + rSurf * cPhi * Math.cos(sp.theta) * 1.02
            ]);
            radii.push((0.008 + st.widthMult * sp.g) * L.shellR);
        }
        const stripeGeo = makeTaperedTube(pts, radii, lodSeg(38, 22), lodSeg(8, 6), {
            profile: 'ribbon', aspect: 0.48, capEnds: true
        });
        shellPivot.add(makeMesh(st.name, stripeGeo, st.mat));
    }

    // ---- 5. Structure Tier Decor (shellDecor 1..3) ----
    const evalShellSurface = (u, phi, offset = 0) => {
        const sp = evalSpiral(u);
        const rSurf = sp.rTube + offset;
        const cPhi = Math.cos(phi);
        const sPhi = Math.sin(phi);
        return [
            sp.x + rSurf * sPhi * 0.96,
            sp.y + rSurf * cPhi * Math.sin(sp.theta) * 1.02,
            sp.z + rSurf * cPhi * Math.cos(sp.theta) * 1.02
        ];
    };

    // Find highest dorsal point on outer whorl for moss/mushrooms & rider_seat
    let topU = 0.78;
    let topYVal = -999;
    for (let i = 0; i <= 40; i++) {
        const uTest = 0.62 + (i / 40) * 0.34;
        const ptTest = evalShellSurface(uTest, 0, 0);
        if (ptTest[1] > topYVal) {
            topYVal = ptTest[1];
            topU = uTest;
        }
    }

    if (shellDecor >= 1) {
        // Transverse calcareous growth ribs along the outer whorl
        for (let k = 0; k < 6; k++) {
            const uRib = 0.60 + k * 0.062;
            const spA = evalSpiral(uRib);
            const spB = evalSpiral(Math.min(1, uRib + 0.015));
            const tan = new THREE.Vector3(spB.x - spA.x, spB.y - spA.y, spB.z - spA.z).normalize();
            const rad = new THREE.Vector3(0, Math.sin(spA.theta), Math.cos(spA.theta)).normalize();
            const lat = new THREE.Vector3().crossVectors(tan, rad).normalize();
            const ribPts = [];
            for (let j = 0; j < 14; j++) {
                const a = (j / 14) * Math.PI * 2;
                const rOut = spA.rTube + 0.005 * S;
                ribPts.push([
                    spA.x + rad.x * Math.cos(a) * rOut + lat.x * Math.sin(a) * rOut * 0.96,
                    spA.y + rad.y * Math.cos(a) * rOut + lat.y * Math.sin(a) * rOut * 0.96,
                    spA.z + rad.z * Math.cos(a) * rOut + lat.z * Math.sin(a) * rOut * 0.96
                ]);
            }
            shellPivot.add(makeMesh(`shell_growth_rib_${k + 1}`, makeTaperedTube(ribPts, 0.0085 * S, 14, 6, { closed: true }), matShellTrim));
        }

        // Asymmetric moss cushion + tiny fern tufts on the upper-left shell shoulder (+X)
        const mossSpots = [
            { u: topU + 0.02, phi: 0.32, r: 0.145 * L.shellR, sx: 1.25, sy: 0.42, sz: 1.35 },
            { u: topU - 0.04, phi: 0.48, r: 0.105 * L.shellR, sx: 1.15, sy: 0.38, sz: 1.20 },
            { u: topU + 0.06, phi: 0.14, r: 0.092 * L.shellR, sx: 1.10, sy: 0.36, sz: 1.10 }
        ];
        for (const [idx, ms] of mossSpots.entries()) {
            const pM = evalShellSurface(ms.u, ms.phi, -0.012 * S);
            const mossMesh = makeMesh(`shell_moss_pad_${idx + 1}`, makeSmoothBlob(ms.r, {
                wSeg: 10, hSeg: 6, amp: 0.14, scaleX: ms.sx, scaleY: ms.sy, scaleZ: ms.sz, seed: 83 + idx * 11
            }), matMoss);
            mossMesh.position.set(...pM);
            mossMesh.rotation.set(0.12 - idx * 0.08, 0.25 * idx, -0.22);
            shellPivot.add(mossMesh);
        }

        const fernPt = evalShellSurface(topU - 0.03, 0.44, 0.008 * S);
        const fern = makeGroundFoliageClump('shell_fern_tuft', matMoss, {
            blades: 6, width: 0.045 * S, height: 0.12 * S, tiltDeg: 32
        });
        fern.position.set(...fernPt);
        fern.rotation.set(-0.18, 0.4, -0.35);
        shellPivot.add(fern);
    }

    if (shellDecor >= 2) {
        // Cluster of 3 stylized forest mushrooms with bioluminescent gill cores
        const mushSpecs = [
            { u: topU + 0.02, phi: 0.34, h: 0.13 * S, rCap: 0.072 * S, tiltZ: -0.24, tiltX: 0.08 },
            { u: topU - 0.01, phi: 0.46, h: 0.095 * S, rCap: 0.052 * S, tiltZ: -0.42, tiltX: -0.10 },
            { u: topU + 0.05, phi: 0.22, h: 0.075 * S, rCap: 0.040 * S, tiltZ: -0.12, tiltX: 0.18 }
        ];
        for (const [idx, m] of mushSpecs.entries()) {
            const basePt = evalShellSurface(m.u, m.phi, -0.006 * S);
            const stemGeo = makeLatheProfile([
                [0, 0], [m.rCap * 0.34, 0], [m.rCap * 0.24, m.h * 0.55],
                [m.rCap * 0.20, m.h], [0, m.h]
            ], 10);
            const stem = makeMesh(`shell_mush_stem_${idx + 1}`, stemGeo, matShellTrim);
            stem.position.set(...basePt);
            stem.rotation.set(m.tiltX, idx * 0.9, m.tiltZ);
            shellPivot.add(stem);

            const capGeo = makeLatheProfile([
                [0, 0], [m.rCap * 0.92, 0.004 * S], [m.rCap, m.rCap * 0.24],
                [m.rCap * 0.72, m.rCap * 0.56], [m.rCap * 0.32, m.rCap * 0.72], [0, m.rCap * 0.76]
            ], 12);
            const cap = makeMesh(`shell_mush_cap_${idx + 1}`, capGeo, matMushCap);
            cap.position.set(0, m.h - 0.006 * S, 0);
            stem.add(cap);

            const gillGeo = makeLatheProfile([
                [0, 0], [m.rCap * 0.84, 0.002 * S], [m.rCap * 0.76, 0.014 * S], [0, 0.016 * S]
            ], 10);
            const gill = makeMesh(`shell_mush_gill_${idx + 1}`, gillGeo, matGlow);
            gill.position.set(0, m.h - 0.010 * S, 0);
            stem.add(gill);
        }

        // Two tiny glowing dewdrop gems perched on the moss edge
        for (let d = 0; d < 2; d++) {
            const dewPt = evalShellSurface(topU + 0.06 - d * 0.09, 0.26 + d * 0.24, 0.020 * S);
            const dew = makeMesh(`shell_dew_gem_${d + 1}`, makeSmoothBlob(0.020 * S, {
                wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.0, scaleY: 1.25, scaleZ: 1.0, seed: 101 + d * 13
            }), matGlow);
            dew.position.set(...dewPt);
            shellPivot.add(dew);
        }
    }

    if (shellDecor >= 3) {
        // Woven twine harness loop + hanging brass forest dew-lantern on the right flank (-X)
        const uStrap = 0.84;
        const spS = evalSpiral(uStrap);
        const spS2 = evalSpiral(uStrap + 0.015);
        const tanS = new THREE.Vector3(spS2.x - spS.x, spS2.y - spS.y, spS2.z - spS.z).normalize();
        const radS = new THREE.Vector3(0, Math.sin(spS.theta), Math.cos(spS.theta)).normalize();
        const latS = new THREE.Vector3().crossVectors(tanS, radS).normalize();
        const strapPts = [];
        for (let j = 0; j < 18; j++) {
            const a = (j / 18) * Math.PI * 2;
            const rOut = spS.rTube + 0.012 * S;
            strapPts.push([
                spS.x + radS.x * Math.cos(a) * rOut + latS.x * Math.sin(a) * rOut * 0.96,
                spS.y + radS.y * Math.cos(a) * rOut + latS.y * Math.sin(a) * rOut * 0.96,
                spS.z + radS.z * Math.cos(a) * rOut + latS.z * Math.sin(a) * rOut * 0.96
            ]);
        }
        shellPivot.add(markNamedPart(makeMesh('shell_twine_harness', makeTaperedTube(strapPts, 0.016 * S, 18, 8, { closed: true }), matTwine)));

        const hookPt = evalShellSurface(uStrap, -0.78, 0.022 * S);
        const lanternPivot = markNamedPart(makeBonePivot('lantern_pivot', shellPivot, hookPt, {
            role: 'lantern_swing', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-24, 24], z: [-24, 24] }
        }));

        const hookRing = makeMesh('lantern_brass_hook', makeRoundedBox(0.036 * S, 0.056 * S, 0.036 * S, 0.012 * S, 2, 2.4), matBrass);
        hookRing.position.set(0, -0.018 * S, 0);
        lanternPivot.add(hookRing);

        const capGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.058 * S, 0.022 * S], [0.026 * S, 0.050 * S], [0, 0.054 * S]
        ], 12);
        const lanternCap = makeMesh('lantern_brass_cap', capGeo, matBrass);
        lanternCap.position.set(0, -0.095 * S, 0);
        lanternPivot.add(lanternCap);

        const globeGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0.008 * S], [0.056 * S, 0.048 * S], [0.048 * S, 0.092 * S], [0, 0.098 * S]
        ], 12);
        const lanternGlass = makeMesh('lantern_glass_globe', globeGeo, matGlass);
        lanternGlass.position.set(0, -0.192 * S, 0);
        lanternPivot.add(lanternGlass);

        const lanternCore = makeMesh('lantern_glow_core', makeSmoothBlob(0.030 * S, {
            wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.9, scaleY: 1.25, scaleZ: 0.9, seed: 127
        }), matGlow);
        lanternCore.position.set(0, -0.145 * S, 0);
        lanternPivot.add(lanternCore);

        const baseGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0.004 * S], [0.058 * S, 0.026 * S], [0.054 * S, 0.036 * S], [0, 0.036 * S]
        ], 12);
        const lanternBase = makeMesh('lantern_brass_base', baseGeo, matBrass);
        lanternBase.position.set(0, -0.222 * S, 0);
        lanternPivot.add(lanternBase);
    }

    // ---- 6. Sockets & Analytical Colliders ----
    const seatPt = evalShellSurface(topU, 0.0, 0.018 * S);
    addSocket('rider_seat', shellPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, L.craniumH * 0.56, L.headLen * 0.16], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.030 * S, L.headLen * 0.84], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_snail_foot', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(shellMesh, { name: 'col_snail_shell', type: 'sphere', parentNode: shellPivot, layer: 'creature' });

    const _unusedRand = rand();
    void _unusedRand;

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(L.footH.toFixed(4)),
            frontLegLength: Number(L.footH.toFixed(4)),
            rearLegLength: Number(L.footH.toFixed(4)),
            hipHeight: Number(L.bodyCenterY.toFixed(4)),
            axleSpan: Number((L.len * 0.62).toFixed(4))
        }
    });
}