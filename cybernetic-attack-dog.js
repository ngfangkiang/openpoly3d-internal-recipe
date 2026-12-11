// Asset: cybernetic_attack_dog | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (quadruped_creature) | Tactical K9 Cyber-Hound
// 3-Bone Digitigrade Legs + Articulated Jaw + Modular Armor Tiers + Dorsal Sensor Turret

export const meta = {
    id: 'cybernetic_attack_dog',
    name: 'Cybernetic Attack Dog',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_combat', 'equippable_sockets', 'modular_armor'],
    sceneTags: ['cyberpunk', 'dog', 'hound', 'attack_dog', 'cybernetic', 'quadruped', 'k9'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_obsidian', options: ['tactical_obsidian', 'k9_interceptor', 'desert_hound'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.98, min: 0.86, max: 1.12, step: 0.04 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian K9', values: { colorway: 'tactical_obsidian', accentColor: '', bodyLength: 0.98, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stripped Recon', values: { colorway: 'tactical_obsidian', accentColor: '', bodyLength: 0.86, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Interceptor', values: { colorway: 'k9_interceptor', accentColor: '', bodyLength: 1.12, armorTier: 3, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Hunter', values: { colorway: 'tactical_obsidian', accentColor: '#FF3B6B', bodyLength: 1.02, armorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Tracker', values: { colorway: 'desert_hound', accentColor: '#FF9E2C', bodyLength: 0.94, armorTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cybernetic_handler', 'tactical_drone_pod', 'security_charging_dock', 'cyberpunk_alley_barrier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
        buildCreatureFacialFeatures, buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff,
        makeCurvedPatch, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_obsidian', 'k9_interceptor', 'desert_hound'], 'tactical_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.86, 1.12, 0.98);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, armorTier, nightMode, scale: S });

    const PALETTES = {
        tactical_obsidian: { coat: '#2E343E', armor: '#586270', trim: '#22262E', chrome: '#B8C4D0', harness: '#3A434F', glow: '#00E5FF', decalBg: '#1D222A' },
        k9_interceptor: { coat: '#323842', armor: '#E2E8F0', trim: '#252B34', chrome: '#C4D0DC', harness: '#2F6FD6', glow: '#FF9E2C', decalBg: '#1B283C' },
        desert_hound: { coat: '#4A3F36', armor: '#C4A478', trim: '#2D2722', chrome: '#C8B89A', harness: '#4F5E43', glow: '#FF3B6B', decalBg: '#3A3128' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        armorTier,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.175 * S,
        chestRy: 0.205 * S,
        hipY: 0.56 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        headLen: 0.34 * S,
        craniumW: 0.185 * S,
        craniumH: 0.175 * S,
        neckH: 0.24 * S,
        neckFwd: 0.20 * S,
        dorsalZ: 0.04 * S
    });

    const matCoat = makeMat('mat_hound_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.48, metalness: 0.14, microKind: 'carbon_weave', aoShadowTint: 'plum_vinyl', airbrushGradient: 0.07
    });
    const matArmor = makeMat('mat_hound_armor', 'metal_hardware', {
        color: pal.armor, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_hound_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matChrome = makeMat('mat_hound_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matHarness = makeMat('mat_hound_harness', 'cloth_accent', {
        color: pal.harness, roughness: 0.76, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matGum = makeMat('mat_hound_gum', 'organic_skin', {
        color: '#46262C', roughness: 0.44, metalness: 0.02
    });
    const matCore = makeMat('mat_hound_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matSerialDecal = makeCanvasDecal('mat_hound_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.decalBg;
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('K9-07', w * 0.5, h * 0.42, w - 52);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('CYBER UNIT', w * 0.5, h * 0.74, w - 52);
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.12, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hound_coat) matByName.mat_hound_coat.color.set(p.coat);
        if (matByName.mat_hound_armor) matByName.mat_hound_armor.color.set(p.armor);
        if (matByName.mat_hound_trim) matByName.mat_hound_trim.color.set(p.trim);
        if (matByName.mat_hound_chrome) matByName.mat_hound_chrome.color.set(p.chrome);
        if (matByName.mat_hound_harness) matByName.mat_hound_harness.color.set(p.harness);
        if (matByName.mat_hound_core) {
            matByName.mat_hound_core.color.set(g);
            setDayEmissive(matByName.mat_hound_core, g, 0.35);
            setNightEmissive(matByName.mat_hound_core, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.78, 0.90, 0.032 * S, {
        dorsalRidge: 0.05, sternalKeel: 0.14, bellyFlat: 0.06,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.06, flankTuck: 0.12, haunchFlare: 0.16 }
    });
    const torsoMesh = markNamedPart(makeMesh('hound_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.18, L.len * 0.56, 0.012 * S, 1 / (sMid.rx * 1.12), 0, { segX: 6, segY: 3, oval: 0.82 });
    const bellyPlate = makeMesh('hound_belly_keel', bellyGeo, matTrim);
    bellyPlate.rotation.x = Math.PI * 0.5;
    bellyPlate.position.set(0, sMid.botY + 0.004 * S, 0.02 * S);
    bodyPivot.add(bellyPlate);
    bellyGeo.dispose();

    const chestCoreHousingGeo = makeRoundedBox(0.11 * S, 0.095 * S, 0.055 * S, 0.016 * S, 2, 2.3);
    const chestPt = torsoSpec.evalSurfaceAt(L.halfL * 0.78, Math.PI * 0.82, 0.004 * S);
    const chestHousing = makeMesh('hound_chest_guard', chestCoreHousingGeo, matArmor);
    chestHousing.position.set(0, chestPt[1], chestPt[2]);
    chestHousing.rotation.x = -0.35;
    bodyPivot.add(chestHousing);
    chestCoreHousingGeo.dispose();

    const chestCoreGeo = makeLatheProfile([[0, -0.008 * S], [0.024 * S, -0.008 * S], [0.028 * S, 0.006 * S], [0, 0.012 * S]], 12);
    const chestCore = makeMesh('hound_chest_sensor', chestCoreGeo, matCore, false);
    chestCore.rotation.x = Math.PI * 0.5;
    chestCore.position.set(0, 0, 0.024 * S);
    chestHousing.add(chestCore);
    chestCoreGeo.dispose();

    const cowlGeo = makeCurvedPatch(0.16 * S, 0.14 * S, 0.014 * S, 2.2 / S, 0.8 / S, { segX: 6, segY: 4, oval: 0.75 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const shFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.02 * S, sgn * 1.12, 0.002 * S);
        const shCowl = makeMesh(`hound_scapula_cowl_${side}`, cowlGeo, matArmor);
        shCowl.position.set(...shFrame.pos);
        shCowl.rotation.set(0, sgn * Math.PI * 0.5, sgn * 0.22);
        bodyPivot.add(shCowl);

        const haFrame = torsoSpec.evalSurfaceFrameAt(L.rearZ - 0.01 * S, sgn * 1.15, 0.002 * S);
        const haCowl = makeMesh(`hound_haunch_cowl_${side}`, cowlGeo, matArmor);
        haCowl.position.set(...haFrame.pos);
        haCowl.rotation.set(0, sgn * Math.PI * 0.5, sgn * 0.26);
        bodyPivot.add(haCowl);
    }
    cowlGeo.dispose();

    const ventGeo = makeRoundedBox(0.036 * S, 0.044 * S, 0.068 * S, 0.008 * S, 1, 2.4);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const vFrame = torsoSpec.evalSurfaceFrameAt(-L.halfL * 0.72, sgn * 0.62, 0.004 * S);
        const vent = makeMesh(`hound_rear_heatsink_${side}`, ventGeo, matTrim);
        vent.position.set(...vFrame.pos);
        vent.rotation.set(-0.24, sgn * 0.28, 0);
        bodyPivot.add(vent);
    }
    ventGeo.dispose();

    const headSpec = {
        headProfile: 'canine_fox', headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: 0.095 * S, snoutH: 0.088 * S, snoutDrop: 0.016 * S,
        browRidge: 0.018 * S, orbitIndent: 0.012 * S, cheekboneFlare: 0.016 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S, name: 'hound_neck', zNeck: L.halfL * 0.82,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.115 * S, rMid: 0.098 * S, rTip: 0.082 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    const collarPlateGeo = makeRoundedBox(0.115 * S, 0.026 * S, 0.056 * S, 0.008 * S, 1, 2.3);
    const throatScuteGeo = makeRoundedBox(0.088 * S, 0.022 * S, 0.052 * S, 0.007 * S, 1, 2.3);
    for (const [idx, uVal] of [0.28, 0.62].entries()) {
        const dInfo = neckRes.evalNeckAt(uVal, 0.008 * S);
        const dPlate = makeMesh(`hound_neck_dorsal_${idx}`, collarPlateGeo, matArmor);
        dPlate.position.set(...dInfo.localPos);
        dPlate.rotation.x = -0.35;
        dInfo.bone.add(dPlate);

        const vInfo = neckRes.evalNeckSurfaceAt(uVal, Math.PI, 0.006 * S);
        const vPlate = makeMesh(`hound_neck_throat_${idx}`, throatScuteGeo, matTrim);
        vPlate.position.set(...vInfo.localPos);
        vPlate.rotation.x = vInfo.rotX;
        vInfo.bone.add(vPlate);
    }
    collarPlateGeo.dispose();
    throatScuteGeo.dispose();

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-45, 45], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pose_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('hound_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    const facial = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matCoat, primary: matCoat, trim: matTrim, horn: matArmor,
        teeth: matChrome, gum: matGum, tongue: matCore
    }, {
        faceHost: headOffset, archetypeRole: 'canine_fox',
        irisColor: glowHex, pupilShape: 'slit',
        hasArticulatedJaw: true, fangPairs: 2, jawOpenRatio: 0.14, attachCorrectives: true
    });

    const earPts = [[-0.032 * S, 0], [0.032 * S, 0], [0.016 * S, 0.095 * S], [0, 0.125 * S], [-0.022 * S, 0.088 * S]];
    const earGeo = makeBeveledExtrude(earPts, 0.014 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.010 * S });
    const earInnerGeo = makeBeveledExtrude([[-0.018 * S, 0.012 * S], [0.018 * S, 0.012 * S], [0, 0.082 * S]], 0.008 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.006 * S });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earRoot = evalCreatureHeadPoint(headSpec, 0.22, sgn * 48, -0.012 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headOffset, earRoot, {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-22, 22], z: [-25, 25] }
        });
        const tiltZ = side === 'l' ? 0.16 : -0.28;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [-0.14, sgn * 0.22, tiltZ], [0, 0, 0], { isPreview: false });
        const earM = makeMesh(`hound_ear_${side}`, earGeo, matArmor);
        earM.position.set(0, -0.010 * S, 0);
        earOff.add(earM);
        const earIn = makeMesh(`hound_ear_inner_${side}`, earInnerGeo, matTrim);
        earIn.position.set(0, -0.006 * S, 0.007 * S);
        earOff.add(earIn);
        if (side === 'r') {
            const earPin = makeMesh('hound_ear_sensor_r', makeRoundedBox(0.012 * S, 0.042 * S, 0.012 * S, 0.003 * S, 1, 2.2), matCore, false);
            earPin.position.set(-0.014 * S, 0.098 * S, 0.004 * S);
            earOff.add(earPin);
        }
    }
    earGeo.dispose();
    earInnerGeo.dispose();

    const opticPt = evalCreatureHeadPoint(headSpec, 0.44, -36, 0.024 * S);
    const opticHousing = makeMesh('hound_optic_monocle_r', makeRoundedBox(0.036 * S, 0.032 * S, 0.048 * S, 0.008 * S, 1, 2.3), matArmor);
    opticHousing.position.set(...opticPt);
    opticHousing.rotation.set(0.08, -0.32, 0);
    headOffset.add(opticHousing);
    const opticLens = makeMesh('hound_optic_lens_r', makeLatheProfile([[0, -0.006 * S], [0.012 * S, -0.006 * S], [0.012 * S, 0.006 * S], [0, 0.008 * S]], 10), matCore, false);
    opticLens.rotation.x = Math.PI * 0.5;
    opticLens.position.set(0, 0, 0.022 * S);
    opticHousing.add(opticLens);

    if (armorTier >= 2) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, { tStart: 0.14, tEnd: 0.86, clearance: 0.012 * S, thickness: 0.010 * S, spanAngleDeg: 74, crestHeight: 0.012 * S });
        headOffset.add(markNamedPart(makeMesh('hound_chamfron', chamfronGeo, matArmor)));
        chamfronGeo.dispose();
    }

    const deg = Math.PI / 180;
    const legPairLens = { f: 0.50 * S, r: 0.50 * S };
    let hockHeightVal = 0.16 * S;
    const jointCapGeo = makeLatheProfile([[0, -0.018 * S], [0.036 * S, -0.018 * S], [0.040 * S, 0], [0.036 * S, 0.018 * S], [0, 0.018 * S]], 12);
    jointCapGeo.rotateZ(Math.PI * 0.5);

    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 11 : -20;
        const lowerX = isFront ? -14 : 40;
        const ankleX = isFront ? 4 : -20;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const footClearY = 0.042 * S;
        const totalDrop = (L.hipY + originY - footClearY) / Math.max(0.6, cosSum);
        legPairLens[prefix] = totalDrop;
        if (!isFront) hockHeightVal = totalDrop * 0.22 + footClearY;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42, lowerLen: totalDrop * 0.36, tarsusLen: totalDrop * 0.22,
                rTop: 0.068 * S, rJoint: 0.046 * S, rEnd: 0.036 * S, chubbyFlare: 0.18,
                profile: 'anatomical_leg', isLeg: true,
                origin: [sgn * (sLeg.rx * 0.74), originY, zPos],
                restAngleXDeg: restX, lowerBendXDeg: lowerX, ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            const jCap = makeMesh(`hound_joint_cap_${prefix}${side}`, jointCapGeo, matChrome);
            jCap.position.set(0, 0, 0);
            leg.lowerAttachFrame.add(jCap);

            if (armorTier >= 2) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.84,
                    clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.004 * S
                });
                const greave = makeMesh(`hound_greave_${prefix}${side}`, greaveGeo, matArmor);
                leg.lowerAttachFrame.add(greave);
                greaveGeo.dispose();
            }

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'canine_paw', {
                primary: matTrim, claw: matChrome, pad: matCoat
            }, { scale: 0.85 * S });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);
        }
    }
    jointCapGeo.dispose();

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matTrim, {
        scale: S, style: 'terrestrial', name: 'hound_tail',
        points: [[0, 0, 0], [0, 0.08 * S, -0.14 * S], [0, 0.15 * S, -0.28 * S], [0, 0.12 * S, -0.38 * S]],
        radii: [0.032 * S, 0.026 * S, 0.020 * S, 0.014 * S],
        boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 35], y: [-45, 45] } });
    }
    const tailTipGeo = makeLatheProfile([[0, -0.012 * S], [0.018 * S, -0.004 * S], [0.012 * S, 0.028 * S], [0, 0.044 * S]], 10);
    tailTipGeo.rotateX(-Math.PI * 0.5);
    const tailTip = makeMesh('hound_tail_sensor', tailTipGeo, matCore, false);
    tailTip.position.set(0, 0, 0);
    tailRes.tipBone.add(tailTip);
    tailTipGeo.dispose();

    if (armorTier >= 1) {
        const vestGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.42, L.halfL * 0.46, {
            thickness: 0.018 * S, clearance: 0.008 * S, spanAngleDeg: 118
        });
        bodyPivot.add(markNamedPart(makeMesh('hound_tactical_vest', vestGeo, matHarness)));
        vestGeo.dispose();

        const deckTopPt = torsoSpec.evalSurfaceAt(L.dorsalZ, 0, 0.028 * S);
        const dorsalDeckGeo = makeRoundedBox(0.18 * S, 0.032 * S, 0.28 * S, 0.009 * S, 2, 2.3);
        const dorsalDeck = markNamedPart(makeMesh('hound_dorsal_deck', dorsalDeckGeo, matArmor));
        dorsalDeck.position.set(0, deckTopPt[1] + 0.010 * S, L.dorsalZ);
        bodyPivot.add(dorsalDeck);
        dorsalDeckGeo.dispose();

        if (armorTier < 3) {
            mountSurfaceDecal('hound_serial_decal', dorsalDeck, matSerialDecal, [0.13 * S, 0.13 * S], {
                face: '+y', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: bodyPivot
            });
        }

        const flankFrameL = torsoSpec.evalSurfaceFrameAt(-0.08 * S, 1.02, 0.026 * S);
        const battPackGeo = makeRoundedBox(0.056 * S, 0.088 * S, 0.165 * S, 0.012 * S, 2, 2.25);
        const battPack = makeMesh('hound_flank_battery_l', battPackGeo, matArmor);
        battPack.position.set(...flankFrameL.pos);
        battPack.rotation.set(0, 0, -0.32);
        bodyPivot.add(battPack);
        battPackGeo.dispose();

        const battLed = makeMesh('hound_batt_led_l', makeRoundedBox(0.010 * S, 0.016 * S, 0.088 * S, 0.003 * S, 1, 2.2), matCore, false);
        battLed.position.set(0.028 * S, 0.018 * S, 0);
        battPack.add(battLed);

        const antBasePt = torsoSpec.evalSurfaceAt(-0.18 * S, -0.58, 0.016 * S);
        const antBase = makeMesh('hound_antenna_base_r', makeRoundedBox(0.032 * S, 0.032 * S, 0.044 * S, 0.008 * S, 1, 2.2), matTrim);
        antBase.position.set(...antBasePt);
        bodyPivot.add(antBase);
        makeStrutBetween('hound_antenna_mast_r', antBasePt, [antBasePt[0] - 0.04 * S, antBasePt[1] + 0.24 * S, antBasePt[2] - 0.08 * S], [0.007 * S, 0.003 * S], matChrome, { parent: bodyPivot, embedA: 0.012 * S, embedB: 0 });
    }

    if (armorTier >= 3) {
        const turretBasePt = torsoSpec.evalSurfaceAt(L.dorsalZ, 0, 0.048 * S);
        const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', bodyPivot, [0, turretBasePt[1] + 0.016 * S, L.dorsalZ], {
            role: 'dorsal_turret_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-120, 120] }
        }));
        const turretPodGeo = makeRoundedBox(0.145 * S, 0.072 * S, 0.19 * S, 0.016 * S, 2, 2.3);
        const turretPod = makeMesh('hound_turret_pod', turretPodGeo, matArmor);
        turretPod.position.set(0, 0.034 * S, 0);
        turretPivot.add(turretPod);
        turretPodGeo.dispose();

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretPivot, [0, 0.068 * S, -0.02 * S], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 24, spinAxis: 'y' }
        }));
        const coreCellGeo = makeLatheProfile([[0, -0.012 * S], [0.032 * S, -0.012 * S], [0.036 * S, 0.008 * S], [0.022 * S, 0.022 * S], [0, 0.024 * S]], 12);
        corePivot.add(makeMesh('hound_dorsal_core', coreCellGeo, matCore, false));
        coreCellGeo.dispose();

        const barrelGeo = makeTaperedTube([[0, 0, 0], [0, 0, 0.19 * S]], [0.014 * S, 0.011 * S], 8, 8, { capEnds: true });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const barrel = makeMesh(`hound_pulse_barrel_${side}`, barrelGeo, matChrome);
            barrel.position.set(sgn * 0.044 * S, 0.038 * S, 0.08 * S);
            turretPivot.add(barrel);
        }
        barrelGeo.dispose();
    }

    const dorsalMountPt = torsoSpec.evalSurfaceAt(L.dorsalZ, 0, 0.046 * S);
    addSocket('pintle_mount', bodyPivot, dorsalMountPt, [0, 0, 0], { accepts: ['weapon_ranged'] });
    addSocket('head_top', headOffset, [0, L.craniumH * 0.56, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthHost = (facial && facial.jawPivot) ? facial.jawPivot : headOffset;
    const mouthPos = (facial && facial.jawMouthAnchorLocal) ? facial.jawMouthAnchorLocal : [0, -0.035 * S, L.headLen * 0.80];
    addSocket('mouth_fx', mouthHost, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_hound_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z', pad: 0.02 * S });
    addAutoCollider(headMesh, { name: 'col_hound_head', type: 'sphere', parentNode: headOffset, layer: 'creature', pad: 0.015 * S });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((legPairLens.f + legPairLens.r) * 0.5).toFixed(4)),
            frontLegLength: Number(legPairLens.f.toFixed(4)),
            rearLegLength: Number(legPairLens.r.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            hockHeight: Number(hockHeightVal.toFixed(4))
        }
    });
}