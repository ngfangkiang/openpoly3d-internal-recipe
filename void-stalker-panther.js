// Asset: void_stalker_panther | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (quadruped_creature) | Hero Void-Stalker Panther with Phase Tendrils

export const meta = {
    id: 'void_stalker_panther',
    name: 'Void-Stalker Panther',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.08,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['creature_companion', 'equippable_sockets'],
    sceneTags: ['panther', 'feline', 'void', 'stalker', 'phase_tendrils', 'fantasy', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'void_obsidian',
            options: ['void_obsidian', 'astral_indigo', 'eclipse_crimson']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.22, min: 1.04, max: 1.40, step: 0.06 },
        tendrilTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        jawOpen: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 0.85, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Void-Stalker Alpha',
            values: { colorway: 'void_obsidian', accentColor: '', bodyLength: 1.22, tendrilTier: 2, jawOpen: 0.15, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Shadow Cub',
            values: { colorway: 'void_obsidian', accentColor: '', bodyLength: 1.04, tendrilTier: 0, jawOpen: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Apex Rift-Stalker',
            values: { colorway: 'astral_indigo', accentColor: '', bodyLength: 1.40, tendrilTier: 3, jawOpen: 0.55, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Phase-Shift Hunt',
            values: { colorway: 'void_obsidian', accentColor: '#00E5FF', bodyLength: 1.28, tendrilTier: 2, jawOpen: 0.35, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Eclipse Prowler',
            values: { colorway: 'eclipse_crimson', accentColor: '#FF3B6B', bodyLength: 1.16, tendrilTier: 1, jawOpen: 0.25, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['void_rift_portal', 'astral_hunter_ranger', 'phase_fang_dagger', 'obsidian_ruin_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
        buildCreatureFacialFeatures, buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedLimbCuff, makeSkinnedLimb,
        makeSkinnedTube, makeSculptedPawOrHoof, blendSeamNormals,
        makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeDiamondBlade,
        makeSmoothBlob, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['void_obsidian', 'astral_indigo', 'eclipse_crimson'], 'void_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.04, 1.40, 1.22);
    const tendrilTier = clampInt(options.tendrilTier, 0, 3, 2);
    const jawOpen = clamp(options.jawOpen, 0.0, 0.85, 0.15);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, tendrilTier, jawOpen, nightMode, scale: S });

    const PALETTES = {
        void_obsidian: {
            coat: '#1E202C', belly: '#3B3F56', tendril: '#2A1F3D',
            armor: '#7B7494', leather: '#2E2633', claw: '#E0DACD',
            core: '#C84BFF', eye: '#D966FF'
        },
        astral_indigo: {
            coat: '#1B243B', belly: '#384D75', tendril: '#1E3354',
            armor: '#8DA8C9', leather: '#263042', claw: '#E4EAF0',
            core: '#00E5FF', eye: '#38F2FF'
        },
        eclipse_crimson: {
            coat: '#281A22', belly: '#4D313F', tendril: '#3D1928',
            armor: '#B88A52', leather: '#331F22', claw: '#E6DDD0',
            core: '#FF3B6B', eye: '#FF6B4A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.void_obsidian;
    const coreHex = resolveHex(accentColor, pal.core);
    const eyeHex = resolveHex(accentColor, pal.eye);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.21 * S,
        chestRy: 0.235 * S,
        hipY: 0.66 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        headLen: 0.34 * S,
        craniumW: 0.205 * S,
        craniumH: 0.182 * S,
        snoutW: 0.112 * S,
        snoutH: 0.092 * S,
        neckH: 0.26 * S,
        neckFwd: 0.24 * S,
        footClearY: 0.048 * S,
        tendrilTier
    });

    const matCoat = makeMat('mat_panther_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.50, metalness: 0.04, microKind: 'hide_wrinkle'
    });
    const matBelly = makeMat('mat_panther_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.62, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matTendril = makeMat('mat_tendril_hide', 'secondary_trim', {
        color: pal.tendril, roughness: 0.42, metalness: 0.08, microKind: 'scales'
    });
    const matArmor = makeMat('mat_void_armor', 'metal_hardware', {
        color: pal.armor, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLeather = makeMat('mat_panther_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.78, metalness: 0.03, microKind: 'leather'
    });
    const matClaw = makeMat('mat_panther_claw', 'stone_mineral', {
        color: pal.claw, roughness: 0.34, metalness: 0.06, microKind: 'horn_bone'
    });
    const matNose = makeMat('mat_panther_nose', 'secondary_trim', {
        color: '#191722', roughness: 0.18, metalness: 0.06
    });
    const matGum = makeMat('mat_panther_gum', 'organic_skin', {
        color: '#5C2B3B', roughness: 0.48, metalness: 0.02
    });
    const matCore = makeMat('mat_phase_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.12,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_void_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = coreHex;
        ctx.fillStyle = coreHex;
        ctx.lineWidth = Math.max(4, w * 0.032);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.24);
        ctx.lineTo(w * 0.50, h * 0.50);
        ctx.lineTo(w * 0.78, h * 0.24);
        ctx.moveTo(w * 0.26, h * 0.58);
        ctx.lineTo(w * 0.50, h * 0.80);
        ctx.lineTo(w * 0.74, h * 0.58);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.26, w * 0.06, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 256, height: 256, roughness: 0.22, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.30 : 0.28,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.30,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.void_obsidian;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_panther_coat) matByName.mat_panther_coat.color.set(p.coat);
        if (matByName.mat_panther_belly) matByName.mat_panther_belly.color.set(p.belly);
        if (matByName.mat_tendril_hide) matByName.mat_tendril_hide.color.set(p.tendril);
        if (matByName.mat_void_armor) matByName.mat_void_armor.color.set(p.armor);
        if (matByName.mat_panther_leather) matByName.mat_panther_leather.color.set(p.leather);
        if (matByName.mat_panther_claw) matByName.mat_panther_claw.color.set(p.claw);
        if (matByName.mat_phase_core) {
            matByName.mat_phase_core.color.set(cHex);
            setDayEmissive(matByName.mat_phase_core, cHex, 0.35);
            setNightEmissive(matByName.mat_phase_core, cHex, 1.55);
        }
        if (matByName.mat_void_rune_decal) {
            setDayEmissive(matByName.mat_void_rune_decal, cHex, 0.28);
            setNightEmissive(matByName.mat_void_rune_decal, cHex, 1.30);
        }
    });

    // ---- 1. Root & 3-Zone Feline Torso ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.74, 0.86, 0.036 * S, {
        dorsalRidge: 0.06,
        sternalKeel: 0.14,
        bellyFlat: 0.10,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.05, flankTuck: 0.14, haunchFlare: 0.12 }
    });
    const torsoMesh = markNamedPart(makeMesh('panther_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 14 }), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Countershading ventral belly & chest plates
    const bellyZList = [L.halfL * 0.44, 0.0, -L.halfL * 0.38];
    for (let i = 0; i < bellyZList.length; i++) {
        const zb = bellyZList[i];
        const sb = torsoSpec.evalAtZ(zb);
        const pw = sb.rx * 1.18;
        const ph = L.len * 0.24;
        const patchGeo = makeCurvedPatch(pw, ph, 0.014 * S, 1.85 / S, 0.45 / S, { segX: 6, segY: 3, oval: 0.55 });
        const patchMesh = makeMesh(`panther_belly_patch_${i}`, patchGeo, matBelly);
        patchMesh.position.set(0, sb.botY + 0.008 * S, zb);
        patchMesh.rotation.set(Math.PI * 0.5, 0, 0);
        bodyPivot.add(patchMesh);
        patchGeo.dispose();
    }

    // Static muscular scapula & haunch masses blended seamlessly into torso
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.115 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.62, scaleY: 1.18, scaleZ: 1.15, seed: 11 + sgn });
        const scapMesh = makeMesh(`panther_scapula_${side}`, scapGeo, matCoat);
        scapMesh.position.set(sgn * (sFront.rx * 0.72), sFront.cy + sFront.ry * 0.08, L.frontZ - 0.02 * S);
        bodyPivot.add(scapMesh);
        blendSeamNormals(scapMesh, null, torsoMesh, null, 0.05 * S);
        scapGeo.dispose();

        const haunchGeo = makeSmoothBlob(0.125 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.65, scaleY: 1.16, scaleZ: 1.24, seed: 23 + sgn });
        const haunchMesh = makeMesh(`panther_haunch_${side}`, haunchGeo, matCoat);
        haunchMesh.position.set(sgn * (sRear.rx * 0.70), sRear.cy + sRear.ry * 0.02, L.rearZ + 0.02 * S);
        bodyPivot.add(haunchMesh);
        blendSeamNormals(haunchMesh, null, torsoMesh, null, 0.05 * S);
        haunchGeo.dispose();
    }

    // ---- 2. Muscular Neck, Feline Head, Ears & Facial Features ----
    const headSpec = {
        headProfile: 'feline',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.014 * S,
        browRidge: 0.022 * S,
        cheekboneFlare: 0.024 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        name: 'panther_neck',
        zNeck: L.halfL * 0.82,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: Math.max(0.115 * S, L.chestRy * 0.49),
        rMid: 0.098 * S,
        rTip: 0.086 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    // Ventral throat fur ridge plates
    for (let i = 0; i < 3; i++) {
        const u = 0.22 + i * 0.24;
        const info = neckRes.evalNeckSurfaceAt(u, Math.PI, -0.006 * S);
        const tuftGeo = makeRoundedBox(0.082 * S * (1 - i * 0.14), 0.022 * S, 0.068 * S, 0.008 * S, 1, 2.4);
        const tuft = makeMesh(`throat_tuft_${i}`, tuftGeo, matBelly);
        tuft.position.set(...info.localPos);
        tuft.rotation.set(info.rotX, 0, 0);
        info.bone.add(tuft);
        tuftGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-50, 50], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.18, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('panther_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    const facialRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matCoat, primary: matCoat, trim: matBelly, nostril: matNose,
        trimDark: matNose, gum: matGum, teeth: matClaw, tongue: matGum
    }, {
        faceHost: headOffset,
        archetypeRole: 'feline',
        irisColor: eyeHex,
        pupilShape: 'slit',
        jawOpenRatio: jawOpen,
        hasArticulatedJaw: true,
        fangPairs: 2
    });

    // Articulated feline ears + Hero Asymmetric Accent #1 (right ear void-brass cuff)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalCreatureHeadPoint(headSpec, 0.26, sgn * 50, -0.012 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earPt, {
            role: 'ear_swivel', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 35], z: [-25, 25] }
        }));
        const earOff = makeBoneOffset(earPivot, `ear_${side}_offset`, [-0.14, sgn * 0.22, -sgn * 0.34], [0, 0, 0], { isPreview: false });
        const earOuterGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0.008 * S], [0.034 * S, 0.038 * S], [0.018 * S, 0.074 * S], [0, 0.088 * S]
        ], 8, [0.95, 1.0, 0.42]);
        const earOuter = makeMesh(`ear_outer_${side}`, earOuterGeo, matCoat);
        earOff.add(earOuter);
        earOuterGeo.dispose();

        const earInnerGeo = makeLatheProfile([
            [0, 0.010 * S], [0.022 * S, 0.016 * S], [0.019 * S, 0.042 * S], [0.008 * S, 0.066 * S], [0, 0.074 * S]
        ], 7, [0.85, 1.0, 0.28]);
        const earInner = makeMesh(`ear_inner_${side}`, earInnerGeo, matBelly);
        earInner.position.set(0, 0, 0.008 * S);
        earOff.add(earInner);
        earInnerGeo.dispose();

        if (side === 'r') {
            const cuffGeo = makeRoundedBox(0.028 * S, 0.018 * S, 0.026 * S, 0.006 * S, 1, 2.5);
            const cuff = makeMesh('ear_cuff_r', cuffGeo, matArmor);
            cuff.position.set(-0.016 * S, 0.044 * S, 0.002 * S);
            earOff.add(cuff);
            cuffGeo.dispose();
        }
    }

    // Cheek ruff tufts
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheekPt = evalCreatureHeadPoint(headSpec, 0.34, sgn * 84, -0.008 * S);
        const ruffGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0.014 * S], [0.022 * S, 0.048 * S], [0, 0.074 * S]
        ], 7, [0.85, 1.0, 0.55]);
        const ruff = makeMesh(`cheek_ruff_${side}`, ruffGeo, matBelly);
        ruff.position.set(...cheekPt);
        ruff.rotation.set(-0.45, sgn * 0.35, -sgn * 1.15);
        headOffset.add(ruff);
        ruffGeo.dispose();
    }

    // Head armor crest & brow phase gem
    if (tendrilTier >= 3) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.20, tEnd: 0.68, clearance: 0.012 * S, spanAngleDeg: 68, thickness: 0.014 * S, crestHeight: 0.014 * S
        });
        headOffset.add(markNamedPart(makeMesh('panther_chamfron', chamfronGeo, matArmor)));
        chamfronGeo.dispose();
    }
    const browPt = evalCreatureHeadPoint(headSpec, 0.40, 0, (tendrilTier >= 3 ? 0.046 : 0.006) * S);
    const browGemGeo = makeDiamondBlade(0.046 * S, 0.016 * S, 0.026 * S, 0.016 * S, 0.45);
    const browGem = makeMesh('panther_brow_gem', browGemGeo, matCore);
    browGem.position.set(...browPt);
    browGem.rotation.set(Math.PI * 0.42, 0, 0);
    headOffset.add(browGem);
    browGemGeo.dispose();

    // ---- 3. Digitigrade Quadruped Legs (+X Sign Law) & Feline Paws ----
    const deg = Math.PI / 180;
    let frontLegLen = 0;
    let rearLegLen = 0;
    let hockHeightVal = 0;
    let legFlRef = null;

    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 11 : -20;
        const lowerX = isFront ? -15 : 40;
        const ankleX = isFront ? 4 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const uFrac = isFront ? 0.44 : 0.42;
        const lFrac = isFront ? 0.36 : 0.36;
        const tFrac = isFront ? 0.20 : 0.22;
        const cosSum = Math.cos(a1) * uFrac + Math.cos(a2) * lFrac + Math.cos(a3) * tFrac;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - L.footClearY) / Math.max(0.6, cosSum);

        if (isFront) frontLegLen = totalDrop;
        else {
            rearLegLen = totalDrop;
            hockHeightVal = L.footClearY + totalDrop * tFrac * Math.cos(a3);
        }

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * uFrac,
                lowerLen: totalDrop * lFrac,
                tarsusLen: totalDrop * tFrac,
                rTop: (isFront ? 0.088 : 0.096) * S,
                rJoint: 0.056 * S,
                rEnd: 0.044 * S,
                chubbyFlare: 0.18,
                radialSeg: 10,
                rings: 12,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.74), originY, zPos],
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

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'feline_paw', {
                primary: matCoat, claw: matClaw, pad: matNose
            }, { scale: S * 0.88 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            if (isFront && side === 'l') legFlRef = leg;
        }
    }

    // Hero Asymmetric Accent #2: Void-steel hunter shackle cuff on front-left forelimb
    if (legFlRef) {
        const shackleGeo = makeConformedLimbCuff(legFlRef, {
            segment: 'lower', yStartFrac: 0.56, yEndFrac: 0.84,
            clearance: 0.012 * S, flareTop: 0.005 * S, flareBot: 0.005 * S, radialSeg: 10
        });
        const shackleMesh = markNamedPart(makeMesh('shackle_fl_band', shackleGeo, matArmor));
        legFlRef.lowerAttachFrame.add(shackleMesh);
        shackleGeo.dispose();

        const shackleGemGeo = makeRoundedBox(0.022 * S, 0.030 * S, 0.016 * S, 0.006 * S, 1, 2.5);
        const shackleGem = makeMesh('shackle_fl_gem', shackleGemGeo, matCore);
        shackleGem.position.set(0.056 * S, -legFlRef.limbSpec.lowerLen * 0.70, 0.010 * S);
        legFlRef.lowerAttachFrame.add(shackleGem);
        shackleGemGeo.dispose();
    }

    // ---- 4. Agile Skinned Whip-Tail ----
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        style: 'terrestrial',
        name: 'panther_tail',
        points: [
            [0, 0, 0],
            [0, -0.05 * S, -0.22 * S],
            [0.03 * S, 0.08 * S, -0.46 * S],
            [0.05 * S, 0.24 * S, -0.66 * S]
        ],
        radii: [0.044 * S, 0.034 * S, 0.026 * S, 0.018 * S],
        boneCount: 3,
        bonePrefix: 'tail',
        tubularSeg: 16,
        radialSeg: 8
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'y'], limitsDeg: { x: [-30, 35], y: [-45, 45] }
        });
    }
    const tailTipGeo = makeLatheProfile([
        [0, -0.012 * S], [0.024 * S, 0.008 * S], [0.030 * S, 0.042 * S], [0.014 * S, 0.082 * S], [0, 0.105 * S]
    ], 8);
    const tailTip = makeMesh('panther_tail_tuft', tailTipGeo, matTendril);
    tailTip.position.set(...tailRes.caudalAnchorLocal);
    tailTip.rotation.set(-Math.PI * 0.35, 0, 0);
    tailRes.tipBone.add(tailTip);
    tailTipGeo.dispose();

    const tailCoreGeo = makeDiamondBlade(0.054 * S, 0.014 * S, 0.022 * S, 0.014 * S, 0.42);
    const tailCore = makeMesh('panther_tail_core', tailCoreGeo, matCore);
    tailCore.position.set(0, 0.046 * S, 0.018 * S);
    tailTip.add(tailCore);
    tailCoreGeo.dispose();

    // ---- 5. Dorsal Armor Carapace, Phase Spines & Articulated Phase Tendrils ----
    if (tendrilTier >= 2) {
        // Dorsal spine phase shards along back
        const spineCount = tendrilTier >= 3 ? 5 : 3;
        for (let i = 0; i < spineCount; i++) {
            const zSpine = L.halfL * (0.46 - i * (0.86 / Math.max(1, spineCount - 1)));
            const fr = torsoSpec.evalSurfaceFrameAt(zSpine, 0, -0.010 * S);
            const spH = (0.068 + (i === 0 ? 0.018 : 0) - i * 0.006) * S;
            const spineGeo = makeDiamondBlade(spH, 0.018 * S, 0.028 * S, 0.016 * S, 0.38);
            const spineMesh = makeMesh(`dorsal_phase_spine_${i}`, spineGeo, i % 2 === 0 ? matCore : matArmor);
            spineMesh.position.set(...fr.pos);
            spineMesh.rotation.set(-0.48, 0, 0);
            bodyPivot.add(spineMesh);
            spineGeo.dispose();
        }

        // Conformed shoulder carapace plates + glowing phase-rune decal
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const frPlate = torsoSpec.evalSurfaceFrameAt(L.frontZ * 0.56, sgn * 1.05, 0.008 * S);
            const plateGeo = makeCurvedPatch(0.18 * S, 0.16 * S, 0.016 * S, 1.9 / S, 1.1 / S, { segX: 6, segY: 4, oval: 0.45 });
            const plateMesh = markNamedPart(makeMesh(`shoulder_carapace_${side}`, plateGeo, matArmor));
            plateMesh.position.set(...frPlate.pos);
            plateMesh.rotation.set(0, sgn * Math.PI * 0.5, sgn * 0.34);
            bodyPivot.add(plateMesh);
            plateGeo.dispose();

            mountSurfaceDecal(`rune_decal_${side}`, plateMesh, matRuneDecal, [0.105 * S, 0.105 * S], {
                face: '+z', surfaceOffset: 0.005, conformToSurface: 'auto', parent: plateMesh
            });
        }

        // Neck dorsal ruff spines via neckRes.evalNeckAt
        for (let i = 0; i < 2; i++) {
            const nInfo = neckRes.evalNeckAt(0.28 + i * 0.32, -0.006 * S);
            const nSpineGeo = makeDiamondBlade(0.062 * S, 0.015 * S, 0.022 * S, 0.014 * S, 0.4);
            const nSpine = makeMesh(`neck_phase_spine_${i}`, nSpineGeo, matArmor);
            nSpine.position.set(...nInfo.localPos);
            nSpine.rotation.set(-0.62, 0, 0);
            nInfo.bone.add(nSpine);
            nSpineGeo.dispose();
        }
    }

    // Main Twin Shoulder Phase Tendrils (tendrilTier >= 1)
    if (tendrilTier >= 1) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const rootFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ * 0.68, sgn * 0.54, -0.018 * S);
            const tPivot = markNamedPart(makeBonePivot(`tendril_${side}_pivot`, bodyPivot, rootFrame.pos, {
                role: 'tendril_whip', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
                limitsDeg: { x: [-45, 45], y: [-50, 50], z: [-45, 45] }
            }));

            // Sculpted shoulder socket collar
            const collarGeo = makeLatheProfile([
                [0, -0.022 * S], [0.056 * S, -0.012 * S], [0.052 * S, 0.024 * S], [0.036 * S, 0.044 * S], [0, 0.048 * S]
            ], 10);
            const collarMesh = makeMesh(`tendril_collar_${side}`, collarGeo, matArmor);
            collarMesh.rotation.set(0.18, 0, -sgn * 0.42);
            tPivot.add(collarMesh);
            collarGeo.dispose();

            const tPts = [
                [0, 0, 0],
                [sgn * 0.14 * S, 0.24 * S, -0.10 * S],
                [sgn * 0.32 * S, 0.38 * S, 0.06 * S],
                [sgn * 0.36 * S, 0.30 * S, 0.32 * S],
                [sgn * 0.28 * S, 0.18 * S, 0.54 * S]
            ];
            const tRadii = [0.042 * S, 0.032 * S, 0.026 * S, 0.024 * S, 0.020 * S];
            const tRig = makeSkinnedTube(`phase_tendril_${side}`, tPts, tRadii, matTendril, {
                boneCount: 3, bonePrefix: `tendril_${side}`, parent: tPivot,
                tubularSeg: 18, radialSeg: 8, profile: 'round'
            });
            for (const b of tRig.bones) {
                registerJoint(b, {
                    role: 'tendril_chain', kind: 'skinned_bone', order: 'XYZ',
                    axes: ['x', 'y', 'z'], limitsDeg: { x: [-35, 35], y: [-40, 40], z: [-35, 35] }
                });
            }

            // Barbed phase-pad & glowing rift-crystal tip on tipBone
            const padHost = makeBoneOffset(tRig.tipBone, `tendril_pad_${side}_offset`, [0.35, -sgn * 0.25, 0], tRig.tipLocalPos, { isPreview: false });
            const padGeo = makeRoundedBox(0.072 * S, 0.036 * S, 0.125 * S, 0.012 * S, 2, 2.3, 1.18);
            const padMesh = makeMesh(`tendril_pad_${side}`, padGeo, matTendril);
            padMesh.position.set(0, 0, 0.048 * S);
            padHost.add(padMesh);
            padGeo.dispose();

            const capArmorGeo = makeRoundedBox(0.056 * S, 0.020 * S, 0.095 * S, 0.008 * S, 1, 2.4);
            const capArmor = makeMesh(`tendril_armor_${side}`, capArmorGeo, matArmor);
            capArmor.position.set(0, 0.016 * S, 0.044 * S);
            padHost.add(capArmor);
            capArmorGeo.dispose();

            const tipCoreGeo = makeDiamondBlade(0.088 * S, 0.018 * S, 0.030 * S, 0.018 * S, 0.36);
            const tipCore = makeMesh(`tendril_core_${side}`, tipCoreGeo, matCore);
            tipCore.position.set(0, 0.004 * S, 0.095 * S);
            tipCore.rotation.set(Math.PI * 0.5, 0, 0);
            padHost.add(tipCore);
            tipCoreGeo.dispose();

            for (const bSign of [-1, 1]) {
                const barbGeo = makeDiamondBlade(0.062 * S, 0.010 * S, 0.018 * S, 0.010 * S, 0.32);
                const barb = makeMesh(`tendril_barb_${side}_${bSign > 0 ? 'a' : 'b'}`, barbGeo, matClaw);
                barb.position.set(bSign * 0.032 * S, -0.004 * S, 0.068 * S);
                barb.rotation.set(Math.PI * 0.52, bSign * 0.38, 0);
                padHost.add(barb);
                barbGeo.dispose();
            }

            addSocket(`tendril_tip_${side}`, padHost, [0, 0, 0.14 * S], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_impact'] });
        }
    }

    // Secondary Flank Phase Whips (tendrilTier >= 3)
    if (tendrilTier >= 3) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const subFrame = torsoSpec.evalSurfaceFrameAt(-0.04 * S, sgn * 0.68, -0.016 * S);
            const subPivot = markNamedPart(makeBonePivot(`tendril_sub_${side}_pivot`, bodyPivot, subFrame.pos, {
                role: 'tendril_whip', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
                limitsDeg: { x: [-40, 40], y: [-45, 45], z: [-40, 40] }
            }));
            const subPts = [
                [0, 0, 0],
                [sgn * 0.16 * S, 0.16 * S, -0.14 * S],
                [sgn * 0.28 * S, 0.24 * S, -0.34 * S]
            ];
            const subRig = makeSkinnedTube(`phase_tendril_sub_${side}`, subPts, [0.028 * S, 0.020 * S, 0.012 * S], matTendril, {
                boneCount: 2, bonePrefix: `tendril_sub_${side}`, parent: subPivot,
                tubularSeg: 12, radialSeg: 7, profile: 'round'
            });
            for (const b of subRig.bones) {
                registerJoint(b, {
                    role: 'tendril_chain', kind: 'skinned_bone', order: 'XYZ',
                    axes: ['x', 'y'], limitsDeg: { x: [-30, 30], y: [-35, 35] }
                });
            }
            const shardGeo = makeDiamondBlade(0.068 * S, 0.014 * S, 0.024 * S, 0.014 * S, 0.35);
            const shard = makeMesh(`tendril_sub_shard_${side}`, shardGeo, matCore);
            shard.position.set(...subRig.tipLocalPos);
            shard.rotation.set(-Math.PI * 0.42, sgn * 0.35, 0);
            subRig.tipBone.add(shard);
            shardGeo.dispose();
        }
    }

    // ---- 6. Sockets, Colliders & Finalize ----
    const mouthHost = (facialRes && facialRes.jawPivot) ? facialRes.jawPivot : headOffset;
    const mouthPos = (facialRes && facialRes.jawMouthAnchorLocal) ? facialRes.jawMouthAnchorLocal : [0, -0.04 * S, L.headLen * 0.78];
    addSocket('head_top', headOffset, [0, 0.115 * S, 0.05 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', mouthHost, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('back_mount', bodyPivot, torsoSpec.evalSurfaceAt(0, 0, 0.024 * S), [0, 0, 0], { accepts: ['vfx_status', 'backpack'] });

    addAutoCollider(torsoMesh, { name: 'col_panther_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z', pad: 0.04 * S });
    addAutoCollider(headMesh, { name: 'col_panther_head', type: 'sphere', parentNode: headPivot, layer: 'creature', pad: 0.03 * S });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegLen + rearLegLen) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            hockHeight: Number(hockHeightVal.toFixed(4))
        }
    });
}