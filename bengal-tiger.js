// Asset: bengal_tiger | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized Bengal Tiger with 3-zone countershading, conformed 3D stripes,
// digitigrade feline kinematics, articulated ears/jaw/tail, and tiered guardian tack.

export const meta = {
    id: 'bengal_tiger',
    name: 'Bengal Tiger',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wild_predator', 'equippable_sockets'],
    sceneTags: ['tiger', 'feline', 'big_cat', 'wild_animal', 'predator', 'quadruped'],
    region: ['southeast_asia', 'south_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bengal_amber', options: ['bengal_amber', 'siberian_white', 'melanistic_shadow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.32, min: 1.16, max: 1.48, step: 0.08 },
        collarTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 2, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Bengal Guardian', values: { colorway: 'bengal_amber', accentColor: '', bodyLength: 1.32, collarTier: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Cub Hunter', values: { colorway: 'bengal_amber', accentColor: '', bodyLength: 1.16, collarTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Royal White Tiger', values: { colorway: 'siberian_white', accentColor: '', bodyLength: 1.48, collarTier: 2, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Shadow Prowler', values: { colorway: 'melanistic_shadow', accentColor: '#FF9E2C', bodyLength: 1.36, collarTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild White Tiger', values: { colorway: 'siberian_white', accentColor: '#00E5FF', bodyLength: 1.40, collarTier: 0, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['malayan_tapir', 'jungle_banyan_tree', 'asian_elephant', 'jungle_temple_ruin'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff, buildSaddleBedroll,
        makeSkinnedLimb, makeSculptedPawOrHoof,
        makeSmoothBlob, makeCurvedPatch, makeRoundedBox, makeLatheProfile, blendSeamNormals,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bengal_amber', 'siberian_white', 'melanistic_shadow'], 'bengal_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.16, 1.48, 1.32);
    const collarTier = clampInt(options.collarTier, 0, 2, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, collarTier, nightMode, scale: S });

    const PALETTES = {
        bengal_amber: {
            coat: '#D97228', cream: '#F6E8D2', stripe: '#221B18',
            leather: '#5E3820', brass: '#D4A24C', eye: '#F2A922', gem: '#00E5FF', scar: '#E8B8A2'
        },
        siberian_white: {
            coat: '#EDE8DF', cream: '#FAF6EE', stripe: '#2C2A2E',
            leather: '#4B362C', brass: '#D8B05C', eye: '#42B3E5', gem: '#2F81F7', scar: '#D8C0B4'
        },
        melanistic_shadow: {
            coat: '#343238', cream: '#7A7268', stripe: '#18161A',
            leather: '#3E281C', brass: '#C69546', eye: '#FF9E2C', gem: '#FF9E2C', scar: '#6A5B56'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.bengal_amber;
    const gemHex = resolveHex(accentColor, pal.gem);
    const eyeHex = resolveHex(accentColor, pal.eye);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.27 * S,
        chestRy: 0.30 * S,
        hipY: 0.78 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: 0.02 * S,
        headLen: 0.42 * S,
        neckH: 0.24 * S,
        neckFwd: 0.28 * S,
        tailLen: 0.86 * S
    });

    const matCoat = makeMat('mat_tiger_coat', 'organic_skin', { color: pal.coat, roughness: 0.56, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matCream = makeMat('mat_tiger_cream', 'cloth_accent', { color: pal.cream, roughness: 0.72, metalness: 0.02, microKind: 'cloth' });
    const matStripe = makeMat('mat_tiger_stripe', 'secondary_trim', { color: pal.stripe, roughness: 0.64, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matTeeth = makeMat('mat_tiger_teeth', 'stone_mineral', { color: '#F3EAD8', roughness: 0.24, metalness: 0.04, microKind: 'horn_bone' });
    const matScar = makeMat('mat_tiger_scar', 'primary_surface', { color: pal.scar, roughness: 0.62, metalness: 0.02 });
    const matLeather = makeMat('mat_tiger_leather', 'wood_natural', { color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_tiger_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matGem = makeMat('mat_tiger_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bengal_amber;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_tiger_coat) matByName.mat_tiger_coat.color.set(p.coat);
        if (matByName.mat_tiger_cream) matByName.mat_tiger_cream.color.set(p.cream);
        if (matByName.mat_tiger_stripe) matByName.mat_tiger_stripe.color.set(p.stripe);
        if (matByName.mat_tiger_scar) matByName.mat_tiger_scar.color.set(p.scar);
        if (matByName.mat_tiger_leather) matByName.mat_tiger_leather.color.set(p.leather);
        if (matByName.mat_tiger_brass) matByName.mat_tiger_brass.color.set(p.brass);
        if (matByName.mat_tiger_gem) {
            matByName.mat_tiger_gem.color.set(g);
            setDayEmissive(matByName.mat_tiger_gem, g, 0.18);
            setNightEmissive(matByName.mat_tiger_gem, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-38, 38], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.82, 0.90, 0.032 * S, {
        dorsalRidge: 0.03,
        sternalKeel: 0.08,
        bellyFlat: 0.06,
        muscleProfile: { pectoralBulge: 0.10, ribFluting: 0.03, flankTuck: 0.08, haunchFlare: 0.10 }
    });
    const torsoMesh = markNamedPart(makeMesh('tiger_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Ventral cream countershading patches
    const bellyZList = [-0.58, -0.20, 0.18, 0.56];
    for (const [idx, zFrac] of bellyZList.entries()) {
        const zVal = zFrac * L.halfL;
        const sl = torsoSpec.evalAtZ(zVal);
        const patchGeo = makeCurvedPatch(sl.rx * 1.18, L.halfL * 0.40, 0.014 * S, 1.85, 0.25, { segX: 6, segY: 3, oval: 0.72 });
        const patch = makeMesh(`tiger_belly_${idx + 1}`, patchGeo, matCream);
        patch.position.set(0, sl.botY + 0.008 * S, zVal);
        patch.rotation.x = Math.PI * 0.5;
        bodyPivot.add(patch);
    }

    // Plush cream chest ruff on sternum
    const sChest = torsoSpec.evalAtZ(L.halfL * 0.78);
    const chestRuff = makeMesh('tiger_chest_ruff', makeSmoothBlob(0.125 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.18, scaleY: 1.05, scaleZ: 0.72, seed: 11 }), matCream);
    chestRuff.position.set(0, sChest.cy - sChest.ry * 0.34, L.halfL * 0.80);
    bodyPivot.add(chestRuff);

    // Muscular static scapula & haunch masses blended into torso
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scap = makeMesh(`tiger_scapula_${side}`, makeSmoothBlob(0.145 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.62, scaleY: 1.18, scaleZ: 1.08, seed: side === 'l' ? 21 : 22 }), matCoat);
        scap.position.set(sgn * (sFront.rx * 0.74), sFront.cy + 0.03 * S, L.frontZ + 0.02 * S);
        bodyPivot.add(scap);
        scap.updateMatrixWorld(true);
        torsoMesh.updateMatrixWorld(true);
        blendSeamNormals(scap, scap.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.045 * S);

        const haunch = makeMesh(`tiger_haunch_${side}`, makeSmoothBlob(0.155 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.64, scaleY: 1.20, scaleZ: 1.16, seed: side === 'l' ? 31 : 32 }), matCoat);
        haunch.position.set(sgn * (sRear.rx * 0.76), sRear.cy + 0.02 * S, L.rearZ - 0.02 * S);
        bodyPivot.add(haunch);
        haunch.updateMatrixWorld(true);
        blendSeamNormals(haunch, haunch.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.048 * S);
    }

    // Conformed 3D tiger stripes along dorsal & flank contour
    const stripeSpecs = [
        [0.54, 0.64, 114],
        [0.24, 0.35, 128],
        [-0.06, 0.05, 108],
        [-0.36, -0.25, 124],
        [-0.64, -0.54, 102]
    ];
    for (const [idx, spec] of stripeSpecs.entries()) {
        const [f0, f1, spanDeg] = spec;
        const stripeGeo = makeConformedSaddlePad(torsoSpec, f0 * L.halfL, f1 * L.halfL, {
            segZ: 3, segA: 12, spanAngleDeg: spanDeg, thickness: 0.008 * S, clearance: 0.004 * S
        });
        bodyPivot.add(makeMesh(`tiger_stripe_${idx + 1}`, stripeGeo, matStripe));
    }

    // Neck & Feline Head
    const headSpec = {
        headProfile: 'feline',
        headLen: L.headLen,
        craniumW: 0.25 * S,
        craniumH: 0.225 * S,
        snoutW: 0.138 * S,
        snoutH: 0.118 * S,
        snoutDrop: 0.018 * S,
        cheekboneFlare: 0.16,
        browRidge: 0.10
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S, name: 'tiger_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.165 * S, rMid: 0.145 * S, rTip: 0.115 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    // Dorsal neck stripes & cream throat ruff
    for (const [idx, uVal] of [0.26, 0.58].entries()) {
        const nInfo = neckRes.evalNeckAt(uVal, 0.004 * S);
        const nStripe = makeMesh(`tiger_neck_stripe_${idx + 1}`, makeRoundedBox(nInfo.radius * 1.48, 0.018 * S, 0.048 * S, 0.008 * S, 1, 2.3), matStripe);
        nStripe.position.set(...nInfo.localPos);
        nInfo.bone.add(nStripe);
    }
    const throatInfo = neckRes.evalNeckSurfaceAt(0.36, Math.PI, 0.004 * S);
    const throatTuft = makeMesh('tiger_throat_ruff', makeSmoothBlob(0.082 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 41 }), matCream);
    throatTuft.position.set(...throatInfo.localPos);
    throatTuft.rotation.x = throatInfo.rotX;
    throatInfo.bone.add(throatTuft);

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-45, 45], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pose_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('tiger_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matCoat, primary: matCoat, trim: matCream, nostril: matStripe, trimDark: matStripe, teeth: matTeeth
    }, {
        faceHost: headOffset, archetypeRole: 'feline', irisColor: eyeHex, pupilShape: 'slit',
        hasArticulatedJaw: true, fangPairs: 2, jawOpenRatio: 0.08
    });

    // Conformed forehead stripes (iconic tiger brow bands)
    for (const [idx, band] of [[0.14, 0.22, 54], [0.28, 0.36, 58], [0.42, 0.50, 48]].entries()) {
        const [t0, t1, spDeg] = band;
        const crownStripe = makeMesh(`tiger_crown_stripe_${idx + 1}`, makeConformedHeadArmor(headSpec, {
            tStart: t0, tEnd: t1, segZ: 2, segA: 8, spanAngleDeg: spDeg, thickness: 0.006 * S, clearance: 0.003 * S
        }), matStripe);
        headOffset.add(crownStripe);
    }

    // Plush cream cheek ruffs & articulated feline ears with white ocelli back-spots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheekPt = evalCreatureHeadPoint(headSpec, 0.44, sgn * 84, 0.004 * S);
        const cheekRuff = makeMesh(`tiger_cheek_ruff_${side}`, makeSmoothBlob(0.072 * S, { wSeg: 8, hSeg: 6, amp: 0.07, scaleX: 0.65, scaleY: 0.92, scaleZ: 1.25, seed: side === 'l' ? 51 : 52 }), matCream);
        cheekRuff.position.set(...cheekPt);
        cheekRuff.rotation.y = sgn * 0.28;
        headOffset.add(cheekRuff);

        const earAnchor = evalCreatureHeadPoint(headSpec, 0.20, sgn * 48, -0.012 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earAnchor, {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 20], z: [-22, 22] }
        }));
        const earOffset = makeBoneOffset(earPivot, `ear_${side}_offset`, [-0.14, sgn * 0.22, -sgn * 0.28], [0, 0, 0], { isPreview: false });
        const earOuter = makeMesh(`tiger_ear_outer_${side}`, makeRoundedBox(0.068 * S, 0.074 * S, 0.032 * S, 0.022 * S, 2, 2.3), matStripe);
        earOuter.position.set(0, 0.032 * S, 0);
        earOffset.add(earOuter);

        const earInner = makeMesh(`tiger_ear_inner_${side}`, makeRoundedBox(0.044 * S, 0.048 * S, 0.016 * S, 0.014 * S, 1, 2.3), matCream);
        earInner.position.set(0, 0.028 * S, 0.012 * S);
        earOffset.add(earInner);

        const earSpot = makeMesh(`tiger_ear_spot_${side}`, makeRoundedBox(0.030 * S, 0.028 * S, 0.010 * S, 0.010 * S, 1, 2.3), matCream);
        earSpot.position.set(0, 0.034 * S, -0.015 * S);
        earOffset.add(earSpot);
    }

    // Hero Asymmetry #1: subtle right-brow battle scar mark
    const scarPt = evalCreatureHeadPoint(headSpec, 0.56, -34, 0.005 * S);
    const browScar = makeMesh('tiger_brow_scar_r', makeRoundedBox(0.012 * S, 0.042 * S, 0.008 * S, 0.004 * S, 1, 2.3), matScar);
    browScar.position.set(...scarPt);
    browScar.rotation.set(0.18, -0.42, 0.34);
    headOffset.add(browScar);

    // 4 Digitigrade Feline Legs + Cream Paws + Conformed Leg Stripes
    const deg = Math.PI / 180;
    let frontLegLen = 0;
    let rearLegLen = 0;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -20;
        const lowerX = isFront ? -14 : 40;
        const ankleX = isFront ? 4 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.055 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.105 : 0.112) * S,
                rJoint: 0.068 * S,
                rEnd: 0.052 * S,
                chubbyFlare: 0.20,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.72), originY, zPos],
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

            // Conformed leg stripes mounted on upperAttachFrame
            for (const [cIdx, fracRange] of [[0.18, 0.34], [0.54, 0.68]].entries()) {
                const cuffGeo = makeConformedLimbCuff(leg, {
                    segment: 'upper', yStartFrac: fracRange[0], yEndFrac: fracRange[1],
                    clearance: 0.005 * S, flareTop: 0.002 * S, flareBot: 0.002 * S, radialSeg: 10
                });
                leg.upperAttachFrame.add(makeMesh(`leg_${prefix}${side}_stripe_${cIdx + 1}`, cuffGeo, matStripe));
            }

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'feline_paw', {
                primary: matCream, claw: matTeeth, pad: matStripe
            }, { scale: S * 1.05 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);
        }
    }

    // Long Expressive Striped Tiger Tail
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S, style: 'terrestrial', name: 'tiger_tail',
        length: L.tailLen,
        points: [
            [0, 0, 0],
            [0, -0.14 * S, -0.26 * S],
            [0, -0.22 * S, -0.56 * S],
            [0, -0.08 * S, -0.86 * S]
        ],
        radii: [0.056 * S, 0.046 * S, 0.040 * S, 0.032 * S],
        boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-28, 35], y: [-40, 40] } });
    }
    const tailTip = makeMesh('tiger_tail_tip', makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.0, scaleY: 1.0, scaleZ: 1.45, seed: 61 }), matStripe);
    tailRes.tipBone.add(tailTip);

    for (const [idx, bIdx] of [1, 2].entries()) {
        const rTailRing = (idx === 0 ? 0.049 : 0.043) * S;
        const ringGeo = makeLatheProfile([
            [0, -0.022 * S], [rTailRing, -0.022 * S], [rTailRing * 1.04, 0], [rTailRing, 0.022 * S], [0, 0.022 * S]
        ], 10);
        const ring = makeMesh(`tiger_tail_ring_${idx + 1}`, ringGeo, matStripe);
        ring.rotation.x = Math.PI * 0.5;
        tailRes.bones[bIdx].add(ring);
    }

    // Structure Knob: Tiered Collar & Royal Guardian Tack
    if (collarTier >= 1) {
        const collarInfo = neckRes.evalNeckAt(0.20, 0);
        const rCollar = collarInfo.radius + 0.020 * S;
        const collarGeo = makeLatheProfile([
            [0, -0.026 * S], [rCollar, -0.026 * S], [rCollar + 0.008 * S, 0], [rCollar, 0.026 * S], [0, 0.026 * S]
        ], 14);
        const collarMesh = markNamedPart(makeMesh('tiger_collar_band', collarGeo, matLeather));
        collarMesh.position.set(...collarInfo.localPos);
        collarMesh.rotation.x = Math.PI * 0.36;
        collarInfo.bone.add(collarMesh);

        // Hero Asymmetry #2: right-offset brass guardian bell & glowing spirit charm
        const charmInfo = neckRes.evalNeckSurfaceAt(0.20, -Math.PI * 0.72, 0.024 * S);
        const rBell = 0.030 * S;
        const bell = makeMesh('tiger_collar_bell_r', makeSmoothBlob(rBell, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 1.0, scaleY: 1.12, scaleZ: 1.0, seed: 71 }), matBrass);
        bell.position.set(...charmInfo.localPos);
        charmInfo.bone.add(bell);

        const rGem = 0.016 * S;
        const collarGem = makeMesh('tiger_collar_gem_r', makeRoundedBox(rGem * 1.5, rGem * 1.5, rGem * 1.2, 0.006 * S, 1, 2.4), matGem);
        collarGem.position.set(charmInfo.localPos[0] - 0.008 * S, charmInfo.localPos[1] - 0.006 * S, charmInfo.localPos[2] + 0.022 * S);
        charmInfo.bone.add(collarGem);
    }

    if (collarTier >= 2) {
        const harnessGeo = makeConformedSaddlePad(torsoSpec, L.frontZ - 0.16 * S, L.frontZ + 0.14 * S, {
            segZ: 4, segA: 14, spanAngleDeg: 132, thickness: 0.018 * S, clearance: 0.008 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('tiger_shoulder_harness', harnessGeo, matLeather)));

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const frame = torsoSpec.evalSurfaceFrameAt(L.frontZ, sgn * 1.12, 0.016 * S);
            const plate = makeMesh(`tiger_shoulder_crest_${side}`, makeRoundedBox(0.088 * S, 0.072 * S, 0.022 * S, 0.010 * S, 1, 2.3), matBrass);
            plate.position.set(...frame.pos);
            plate.rotation.set(...frame.rotLongitudinal);
            bodyPivot.add(plate);

            const runeFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ, sgn * 1.12, 0.028 * S);
            const runeCore = makeMesh(`tiger_shoulder_gem_${side}`, makeRoundedBox(0.030 * S, 0.030 * S, 0.012 * S, 0.006 * S, 1, 2.3), matGem);
            runeCore.position.set(...runeFrame.pos);
            runeCore.rotation.set(...runeFrame.rotLongitudinal);
            bodyPivot.add(runeCore);
        }

        // Asymmetric right-flank expedition scroll pack
        buildSaddleBedroll('tiger_scroll_pack_r', torsoSpec, { cloth: matCream, strap: matLeather, buckle: matBrass }, {
            scale: S * 0.72, zCenter: -0.10 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        // Forehead spirit-jade brow gem seated proud of crown stripes
        const browGemPt = evalCreatureHeadPoint(headSpec, 0.42, 0, 0.016 * S);
        const browGem = makeMesh('tiger_brow_gem', makeRoundedBox(0.032 * S, 0.036 * S, 0.018 * S, 0.008 * S, 1, 2.4), matGem);
        browGem.position.set(...browGemPt);
        headOffset.add(browGem);
    }

    // Standard Sockets & Analytical Colliders
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.028 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    const headTopPt = evalCreatureHeadPoint(headSpec, 0.28, 0, 0.024 * S);
    addSocket('head_top', headOffset, headTopPt, [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthHost = (faceRes && faceRes.jawHost) ? faceRes.jawHost : headOffset;
    const mouthAnchor = (faceRes && faceRes.jawMouthAnchorLocal) ? faceRes.jawMouthAnchorLocal : [0, -0.04 * S, L.headLen * 0.80];
    addSocket('mouth_fx', mouthHost, mouthAnchor, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_tiger_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headOffset, { name: 'col_tiger_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.hipY - 0.055 * S).toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            hockHeight: Number((rearLegLen * 0.22 + 0.055 * S).toFixed(4))
        }
    });
}