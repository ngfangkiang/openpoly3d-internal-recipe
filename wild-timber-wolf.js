// Asset: wild_timber_wolf | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2B Wild Quadruped) | Rig: quadruped_creature | Unified Hybrid Skinning
export const meta = {
    id: 'wild_timber_wolf',
    name: 'Wild Timber Wolf',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wild_predator', 'articulated_jaw', 'equippable_sockets'],
    sceneTags: ['wolf', 'canine', 'predator', 'forest', 'wildlife', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'timber_grey', options: ['timber_grey', 'arctic_white', 'shadow_alpha'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.12, min: 1.00, max: 1.26, step: 0.04 },
        maneRuffScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        alphaGearTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 2, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Timber Alpha', values: { colorway: 'timber_grey', accentColor: '', bodyLength: 1.12, maneRuffScale: 1.0, alphaGearTier: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Yearling', values: { colorway: 'timber_grey', accentColor: '', bodyLength: 1.00, maneRuffScale: 0.80, alphaGearTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Dire Pack Leader', values: { colorway: 'timber_grey', accentColor: '#FF9E2C', bodyLength: 1.26, maneRuffScale: 1.25, alphaGearTier: 2, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Moonlit Spirit Wolf', values: { colorway: 'shadow_alpha', accentColor: '#00E5FF', bodyLength: 1.16, maneRuffScale: 1.10, alphaGearTier: 2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Arctic Tundra Wolf', values: { colorway: 'arctic_white', accentColor: '#FF9E2C', bodyLength: 1.08, maneRuffScale: 1.20, alphaGearTier: 0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['forest_pine_tree', 'hunting_ranger_hero', 'wooden_camp_bonfire', 'wild_red_fox'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeConformedSaddlePad, makeCurvedPatch,
        makeSkinnedLimb, makeSculptedPawOrHoof, makeBeveledExtrude, makeTaperedTube,
        makeSmoothBlob, makeRoundedBox, makeLatheProfile, blendSeamNormals,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['timber_grey', 'arctic_white', 'shadow_alpha'], 'timber_grey');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.00, 1.26, 1.12);
    const maneRuffScale = clamp(options.maneRuffScale, 0.75, 1.30, 1.0);
    const alphaGearTier = clampInt(options.alphaGearTier, 0, 2, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, maneRuffScale, alphaGearTier, nightMode, scale: S });

    const PALETTES = {
        timber_grey: { coat: '#7E848C', mantle: '#4A5058', belly: '#E6DDD0', dark: '#272B30', leather: '#5A3A22', bone: '#EAE0CC', brass: '#D4A24C', eye: '#E8A838', rune: '#FF9E2C' },
        arctic_white: { coat: '#E6EEF4', mantle: '#BCC7D2', belly: '#F9FCFF', dark: '#2E343C', leather: '#6E4726', bone: '#F2EAD9', brass: '#D4A24C', eye: '#42B6E6', rune: '#00E5FF' },
        shadow_alpha: { coat: '#383E48', mantle: '#20242B', belly: '#8C949E', dark: '#15181E', leather: '#3C271E', bone: '#D8D0C0', brass: '#B8C4D0', eye: '#00E5FF', rune: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.timber_grey;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.195 * S,
        chestRy: 0.215 * S,
        hipY: 0.58 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        neckH: 0.27 * S,
        neckFwd: 0.24 * S,
        headLen: 0.36 * S,
        craniumW: 0.195 * S,
        craniumH: 0.185 * S,
        ruffScale: maneRuffScale,
        gearTier: alphaGearTier
    });

    const matCoat = makeMat('mat_wolf_coat', 'organic_skin', { color: pal.coat, roughness: 0.72, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matMantle = makeMat('mat_wolf_mantle', 'primary_surface', { color: pal.mantle, roughness: 0.78, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matBelly = makeMat('mat_wolf_belly', 'organic_skin', { color: pal.belly, roughness: 0.68, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.07 });
    const matDark = makeMat('mat_wolf_dark', 'secondary_trim', { color: pal.dark, roughness: 0.42, metalness: 0.04, microKind: 'horn_bone' });
    const matLeather = makeMat('mat_wolf_leather', 'secondary_trim', { color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matBone = makeMat('mat_wolf_bone', 'stone_mineral', { color: pal.bone, roughness: 0.52, metalness: 0.02, microKind: 'horn_bone' });
    const matBrass = makeMat('mat_wolf_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matRune = makeMat('mat_wolf_rune', 'emissive_core', {
        color: runeHex, roughness: 0.14, metalness: 0.12,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_wolf_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B221C';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = runeHex;
        ctx.beginPath();
        ctx.arc(w * 0.46, h * 0.5, w * 0.22, 0.35 * Math.PI, 1.65 * Math.PI);
        ctx.arc(w * 0.56, h * 0.5, w * 0.17, 1.55 * Math.PI, 0.45 * Math.PI, true);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.35, metalness: 0.25, nightEmissive: runeHex, nightEmissiveIntensity: 0.9, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.timber_grey;
        const g = rHex(applied.accentColor, p.rune);
        if (matByName.mat_wolf_coat) matByName.mat_wolf_coat.color.set(p.coat);
        if (matByName.mat_wolf_mantle) matByName.mat_wolf_mantle.color.set(p.mantle);
        if (matByName.mat_wolf_belly) matByName.mat_wolf_belly.color.set(p.belly);
        if (matByName.mat_wolf_dark) matByName.mat_wolf_dark.color.set(p.dark);
        if (matByName.mat_wolf_leather) matByName.mat_wolf_leather.color.set(p.leather);
        if (matByName.mat_wolf_bone) matByName.mat_wolf_bone.color.set(p.bone);
        if (matByName.mat_wolf_brass) matByName.mat_wolf_brass.color.set(p.brass);
        if (matByName.mat_wolf_rune) {
            matByName.mat_wolf_rune.color.set(g);
            setDayEmissive(matByName.mat_wolf_rune, g, 0.22);
            setNightEmissive(matByName.mat_wolf_rune, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-16, 16] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.76, 0.84, 0.032 * S, {
        proportionMode: 'heroic_steed', dorsalRidge: 0.05, sternalKeel: 0.14, bellyFlat: 0.04,
        muscleProfile: { pectoralBulge: 0.12, ribFluting: 0.04, flankTuck: 0.12, haunchFlare: 0.10 }
    });
    const torsoMesh = markNamedPart(makeMesh('wolf_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const mantleGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.74, L.halfL * 0.78, {
        thickness: 0.011 * S, clearance: 0.002 * S, spanAngleDeg: 104
    });
    bodyPivot.add(markNamedPart(makeMesh('wolf_dorsal_mantle', mantleGeo, matMantle)));
    mantleGeo.dispose();

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.44, L.len * 0.62, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { segX: 6, segY: 3, oval: 0.88 });
    const bellyPatch = makeMesh('wolf_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.003 * S, 0.02 * S);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const scapGeo = makeSmoothBlob(0.105 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.72, scaleY: 1.12, scaleZ: 1.18 });
    const haunchGeo = makeSmoothBlob(0.112 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.76, scaleY: 1.15, scaleZ: 1.24 });
    bodyPivot.updateMatrixWorld(true);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scap = makeMesh(`wolf_scapula_${side}`, scapGeo, matCoat);
        scap.position.set(sgn * (sFront.rx * 0.66), sFront.cy - 0.01 * S, L.frontZ - 0.015 * S);
        bodyPivot.add(scap);
        scap.updateMatrixWorld(true);
        blendSeamNormals(scap, scap.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.055 * S);

        const haunch = makeMesh(`wolf_haunch_${side}`, haunchGeo, matCoat);
        haunch.position.set(sgn * (sRear.rx * 0.68), sRear.cy - 0.015 * S, L.rearZ + 0.01 * S);
        bodyPivot.add(haunch);
        haunch.updateMatrixWorld(true);
        blendSeamNormals(haunch, haunch.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.055 * S);
    }
    scapGeo.dispose();
    haunchGeo.dispose();

    const headSpec = {
        headProfile: 'canine_fox', headLen: L.headLen,
        craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: 0.092 * S, snoutH: 0.084 * S, snoutDrop: 0.022 * S,
        browRidge: 0.018 * S, cheekboneFlare: 0.024 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S, name: 'wolf_neck', zNeck: L.halfL * 0.82,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.135 * S, rMid: 0.108 * S, rTip: 0.088 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    const hackleGeo = makeSmoothBlob(0.048 * S * L.ruffScale, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.85, scaleY: 0.72, scaleZ: 1.65 });
    for (let i = 0; i < 3; i++) {
        const u = 0.22 + i * 0.26;
        const hInfo = neckRes.evalNeckAt(u, 0.012 * S * L.ruffScale);
        const hMesh = makeMesh(`wolf_dorsal_hackle_${i}`, hackleGeo, matMantle);
        hMesh.position.set(...hInfo.localPos);
        hMesh.rotation.x = -0.35;
        hInfo.bone.add(hMesh);
    }
    hackleGeo.dispose();

    const ruffGeo = makeSmoothBlob(0.062 * S * L.ruffScale, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.38 });
    for (let i = 0; i < 2; i++) {
        const u = 0.24 + i * 0.34;
        const tInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.008 * S * L.ruffScale);
        const ruff = makeMesh(`wolf_throat_ruff_${i}`, ruffGeo, matBelly);
        ruff.position.set(...tInfo.localPos);
        ruff.rotation.x = tInfo.rotX + 0.22;
        tInfo.bone.add(ruff);
    }
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const fInfo = neckRes.evalNeckSurfaceAt(0.36, sgn * Math.PI * 0.58, 0.006 * S * L.ruffScale);
        const fMesh = makeMesh(`wolf_neck_flank_ruff_${side}`, ruffGeo, matCoat);
        fMesh.position.set(...fInfo.localPos);
        fMesh.rotation.set(fInfo.rotX, sgn * 0.32, sgn * -0.18);
        fMesh.scale.set(0.75, 0.85, 1.15);
        fInfo.bone.add(fMesh);
    }
    ruffGeo.dispose();

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-45, 45], z: [-20, 20] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pose_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('wolf_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matCoat, primary: matCoat, trim: matDark, nostril: matDark, horn: matBone, teeth: matBone
    }, {
        faceHost: headOffset, archetypeRole: 'canine_fox', irisColor: pal.eye,
        pupilShape: 'round', browFierceness: 0.65, hasArticulatedJaw: true, fangPairs: 2, attachCorrectives: true
    });

    const cheekTuftGeo = makeSmoothBlob(0.036 * S * L.ruffScale, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 0.68, scaleY: 0.82, scaleZ: 1.55 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cPt = evalCreatureHeadPoint(headSpec, 0.28, sgn * 96, -0.008 * S);
        const cheek = makeMesh(`wolf_cheek_ruff_${side}`, cheekTuftGeo, matBelly);
        cheek.position.set(...cPt);
        cheek.rotation.set(-0.12, sgn * 0.36, sgn * -0.15);
        headOffset.add(cheek);
    }
    cheekTuftGeo.dispose();

    const earOuterGeo = makeBeveledExtrude([[-0.038 * S, 0], [0.038 * S, 0], [0.006 * S, 0.125 * S]], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.012 * S });
    const earInnerGeo = makeBeveledExtrude([[-0.022 * S, 0.012 * S], [0.022 * S, 0.012 * S], [0.003 * S, 0.088 * S]], 0.007 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.008 * S });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eAnchor = evalCreatureHeadPoint(headSpec, 0.20, sgn * 42, -0.014 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headOffset, eAnchor, {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 22], z: [-25, 25] }
        });
        const tiltZ = side === 'l' ? 0.16 : -0.26;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.12, sgn * -0.18, tiltZ], [0, 0, 0], { isPreview: false });
        const earOut = makeMesh(`wolf_ear_outer_${side}`, earOuterGeo, matMantle);
        earOut.position.set(0, -0.012 * S, 0);
        const earIn = makeMesh(`wolf_ear_inner_${side}`, earInnerGeo, matBelly);
        earIn.position.set(0, -0.008 * S, 0.006 * S);
        earOff.add(earOut, earIn);

        if (L.gearTier >= 1 && side === 'r') {
            const ringPts = [];
            for (let k = 0; k < 8; k++) {
                const a = (k / 8) * Math.PI * 2;
                ringPts.push([-0.024 * S + Math.cos(a) * 0.009 * S, 0.058 * S + Math.sin(a) * 0.009 * S, 0]);
            }
            const ringGeo = makeTaperedTube(ringPts, 0.0032 * S, 12, 6, { closed: true });
            earOff.add(makeMesh('wolf_ear_cuff_r', ringGeo, matBrass));
            ringGeo.dispose();
        }
    }
    earOuterGeo.dispose();
    earInnerGeo.dispose();

    const deg = Math.PI / 180;
    const legPairLens = { f: L.hipY - 0.055 * S, r: L.hipY - 0.055 * S };
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 11 : -20;
        const lowerX = isFront ? -15 : 40;
        const ankleX = isFront ? 4 : -20;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.052 * S) / Math.max(0.6, cosSum);
        legPairLens[prefix] = totalDrop;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42, lowerLen: totalDrop * 0.36, tarsusLen: totalDrop * 0.22,
                rTop: 0.078 * S, rJoint: 0.050 * S, rEnd: 0.036 * S,
                chubbyFlare: 0.16, profile: 'anatomical_leg', isLeg: true,
                origin: [sgn * (sLeg.rx * 0.72), originY, zPos],
                restAngleXDeg: restX, lowerBendXDeg: lowerX, ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'canine_paw', {
                primary: matBelly, skin: matBelly, claw: matDark, pad: matDark
            }, { scale: S * 0.86 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S, style: 'terrestrial', name: 'wolf_tail', zAttach: -L.halfL * 0.80,
        points: [[0, 0, 0], [0, -0.055 * S, -0.18 * S], [0, -0.135 * S, -0.36 * S], [0, -0.075 * S, -0.52 * S]],
        radii: [0.050 * S * L.ruffScale, 0.072 * S * L.ruffScale, 0.062 * S * L.ruffScale, 0.022 * S],
        boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 35], y: [-45, 45] } });
    }
    const tipGeo = makeSmoothBlob(0.036 * S * L.ruffScale, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 0.75, scaleY: 0.78, scaleZ: 1.95 });
    const tipPlume = makeMesh('wolf_tail_tip', tipGeo, matMantle);
    tipPlume.position.set(0, 0.008 * S, -0.035 * S);
    tailRes.tipBone.add(tipPlume);
    tipGeo.dispose();

    if (L.gearTier >= 1) {
        const cordPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            const info = neckRes.evalNeckSurfaceAt(0.18, a, 0.010 * S);
            cordPts.push(info.inPivotPos);
        }
        const cordGeo = makeTaperedTube(cordPts, 0.014 * S, 18, 8, { closed: true, profile: 'strap' });
        neckRes.neckPivot.add(markNamedPart(makeMesh('wolf_talisman_collar', cordGeo, matLeather)));
        cordGeo.dispose();

        const pAnchor = neckRes.evalNeckSurfaceAt(0.18, Math.PI * 0.82, 0.018 * S);
        const claspGeo = makeLatheProfile([[0, -0.006 * S], [0.018 * S, -0.006 * S], [0.018 * S, 0.006 * S], [0, 0.006 * S]], 12);
        const clasp = makeMesh('wolf_collar_clasp', claspGeo, matBrass);
        clasp.position.set(...pAnchor.localPos);
        clasp.rotation.x = Math.PI * 0.5;
        pAnchor.bone.add(clasp);
        claspGeo.dispose();

        const fangGeo = makeLatheProfile([[0, 0], [0.011 * S, 0.006 * S], [0.008 * S, 0.028 * S], [0.002 * S, 0.052 * S], [0, 0.056 * S]], 8);
        for (const [idx, dx] of [[-0.018 * S], [0.018 * S]].map((v, i) => [i, v[0]])) {
            const fang = makeMesh(`wolf_fang_charm_${idx}`, fangGeo, matBone);
            fang.position.set(pAnchor.localPos[0] + dx, pAnchor.localPos[1] - 0.012 * S, pAnchor.localPos[2] + 0.012 * S);
            fang.rotation.set(Math.PI, 0, idx === 0 ? 0.24 : -0.24);
            pAnchor.bone.add(fang);
        }
        fangGeo.dispose();

        const moonGeo = makeRoundedBox(0.028 * S, 0.038 * S, 0.018 * S, 0.008 * S, 2, 2.4);
        const moonCharm = makeMesh('wolf_moonstone_pendant', moonGeo, matRune, false);
        moonCharm.position.set(pAnchor.localPos[0], pAnchor.localPos[1] - 0.032 * S, pAnchor.localPos[2] + 0.016 * S);
        pAnchor.bone.add(moonCharm);
        moonGeo.dispose();
    }

    if (L.gearTier >= 2) {
        const harnessGeo = makeConformedSaddlePad(torsoSpec, L.halfL * 0.06, L.halfL * 0.54, {
            thickness: 0.014 * S, clearance: 0.012 * S, spanAngleDeg: 118
        });
        bodyPivot.add(markNamedPart(makeMesh('wolf_alpha_harness', harnessGeo, matLeather)));
        harnessGeo.dispose();

        const crestPt = torsoSpec.evalSurfaceAt(L.halfL * 0.30, 0, 0.026 * S);
        const rCrest = 0.058 * S;
        const crestGeo = makeLatheProfile([[0, -0.006 * S], [rCrest, -0.006 * S], [rCrest * 0.94, 0.010 * S], [0, 0.010 * S]], 16);
        const crestMesh = markNamedPart(makeMesh('wolf_dorsal_crest', crestGeo, matBrass));
        crestMesh.position.set(...crestPt);
        bodyPivot.add(crestMesh);
        crestGeo.dispose();
        mountSurfaceDecal('wolf_crest_emblem', crestMesh, crestDecalMat, [rCrest * 1.65, rCrest * 1.65], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: bodyPivot
        });

        const pouchFrame = torsoSpec.evalSurfaceFrameAt(L.halfL * 0.24, Math.PI * 0.44, 0.020 * S);
        const pouchGeo = makeRoundedBox(0.048 * S, 0.072 * S, 0.095 * S, 0.014 * S, 2, 2.3);
        const pouch = makeMesh('wolf_flank_pouch_l', pouchGeo, matLeather);
        pouch.position.set(...pouchFrame.pos);
        pouch.rotation.set(...pouchFrame.rotLongitudinal);
        bodyPivot.add(pouch);
        pouchGeo.dispose();

        const browPt = evalCreatureHeadPoint(headSpec, 0.36, 0, 0.004 * S);
        const browRuneGeo = makeRoundedBox(0.022 * S, 0.028 * S, 0.014 * S, 0.006 * S, 1, 2.4);
        const browRune = makeMesh('wolf_brow_rune', browRuneGeo, matRune, false);
        browRune.position.set(...browPt);
        headOffset.add(browRune);
        browRuneGeo.dispose();
    }

    const seatPt = torsoSpec.evalSurfaceAt(0, 0, 0.028 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, evalCreatureHeadPoint(headSpec, 0.24, 0, 0.016 * S), [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthHost = faceRes && faceRes.jawPivot ? faceRes.jawPivot : headOffset;
    const mouthPos = faceRes && faceRes.jawMouthAnchorLocal ? faceRes.jawMouthAnchorLocal : [0, -0.04 * S, L.headLen * 0.82];
    addSocket('mouth_fx', mouthHost, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_wolf_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_wolf_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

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