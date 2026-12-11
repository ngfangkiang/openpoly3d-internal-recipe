// Asset: mounted_bone_skeleton | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Sculpted skeletal warhorse mount with articulated ribcage, vertebrae, equine skull, 3-bone digitigrade bone limbs, and tiered war barding.

export const meta = {
    id: 'mounted_bone_skeleton',
    name: 'Mounted Bone Skeleton',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['mount', 'skeleton', 'bone', 'undead', 'steed', 'quadruped', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aged_ivory', options: ['aged_ivory', 'charred_ash', 'gilded_relic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.50, min: 1.34, max: 1.68, step: 0.06 },
        hornOrCrestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.5, max: 1.5, step: 0.25 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Armored Bone Steed', values: { colorway: 'aged_ivory', accentColor: '', bodyLength: 1.50, hornOrCrestScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Bone Pony', values: { colorway: 'aged_ivory', accentColor: '', bodyLength: 1.34, hornOrCrestScale: 0.5, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Dread Relic Charger', values: { colorway: 'gilded_relic', accentColor: '', bodyLength: 1.68, hornOrCrestScale: 1.5, armorTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Soulfire Nightmare', values: { colorway: 'charred_ash', accentColor: '#00E5FF', bodyLength: 1.52, hornOrCrestScale: 1.25, armorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Saddled Ossuary Courser', values: { colorway: 'gilded_relic', accentColor: '#FF9E2C', bodyLength: 1.56, hornOrCrestScale: 0.75, armorTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['skeletal_knight_rider', 'bone_war_lance', 'crypt_stable_arch', 'soul_lantern_prop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeGroup, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll,
        makeSkinnedLimb, makeConformedLimbCuff, makeSculptedPawOrHoof,
        makeRoundedBox, makeTaperedTube, makeLatheProfile, makeSmoothBlob, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aged_ivory', 'charred_ash', 'gilded_relic'], 'aged_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.34, 1.68, 1.50);
    const hornOrCrestScale = clamp(options.hornOrCrestScale, 0.5, 1.5, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornOrCrestScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        aged_ivory: { bone: '#E8DEC8', boneDark: '#BFB094', marrow: '#2A2730', leather: '#5A3A22', cloth: '#7A2E3A', iron: '#3E4652', brass: '#D4A24C', soul: '#00E5FF' },
        charred_ash: { bone: '#646A74', boneDark: '#434852', marrow: '#1C1E26', leather: '#3B2820', cloth: '#3A3252', iron: '#2C313A', brass: '#9E8762', soul: '#FF3B6B' },
        gilded_relic: { bone: '#F2EBD9', boneDark: '#C9BA98', marrow: '#2B242E', leather: '#6B4423', cloth: '#2E4C6D', iron: '#4B525E', brass: '#E6B84C', soul: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.aged_ivory;
    const soulHex = resolveHex(accentColor, pal.soul);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.275 * S,
        chestRy: 0.315 * S,
        hipY: 0.90 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: 0.02 * S,
        headLen: 0.49 * S,
        neckH: 0.57 * S,
        neckFwd: 0.35 * S,
        headPitch: 0.84,
        crestScale: hornOrCrestScale
    });

    const matBone = makeMat('mat_skel_bone', 'organic_skin', { color: pal.bone, roughness: 0.62, metalness: 0.02, microKind: 'horn_bone', aoMode: 'warm' });
    const matBoneDark = makeMat('mat_skel_bone_dark', 'secondary_trim', { color: pal.boneDark, roughness: 0.70, metalness: 0.02, microKind: 'horn_bone', aoMode: 'warm' });
    const matMarrow = makeMat('mat_skel_marrow', 'stone_mineral', { color: pal.marrow, roughness: 0.88, metalness: 0.02 });
    const matLeather = makeMat('mat_skel_leather', 'wood_natural', { color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_skel_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matIron = makeMat('mat_skel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_skel_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matSoulGlow = makeMat('mat_skel_soul', 'emissive_core', {
        color: soulHex, roughness: 0.12, metalness: 0.10,
        emissive: soulHex, emissiveIntensity: nightMode ? 1.40 : 0.28,
        dayEmissive: soulHex, dayEmissiveIntensity: 0.28,
        nightEmissive: soulHex, nightEmissiveIntensity: 1.40,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_skel_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#2B303A';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.bone;
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.05, r * 0.42, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(cx - r * 0.20, cy + h * 0.08, r * 0.40, r * 0.24);
        ctx.fillStyle = '#1E222A';
        ctx.beginPath();
        ctx.arc(cx - r * 0.16, cy - h * 0.04, r * 0.11, 0, Math.PI * 2);
        ctx.arc(cx + r * 0.16, cy - h * 0.04, r * 0.11, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aged_ivory;
        const sHex = rHex(applied.accentColor, p.soul);
        if (matByName.mat_skel_bone) matByName.mat_skel_bone.color.set(p.bone);
        if (matByName.mat_skel_bone_dark) matByName.mat_skel_bone_dark.color.set(p.boneDark);
        if (matByName.mat_skel_marrow) matByName.mat_skel_marrow.color.set(p.marrow);
        if (matByName.mat_skel_leather) matByName.mat_skel_leather.color.set(p.leather);
        if (matByName.mat_skel_cloth) matByName.mat_skel_cloth.color.set(p.cloth);
        if (matByName.mat_skel_iron) matByName.mat_skel_iron.color.set(p.iron);
        if (matByName.mat_skel_brass) matByName.mat_skel_brass.color.set(p.brass);
        if (matByName.mat_skel_soul) {
            matByName.mat_skel_soul.color.set(sHex);
            setDayEmissive(matByName.mat_skel_soul, sHex, 0.28);
            setNightEmissive(matByName.mat_skel_soul, sHex, 1.40);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.80, 0.92, 0.045 * S, {
        proportionMode: 'chibi_steed',
        dorsalRidge: 0.05,
        sternalKeel: 0.14,
        bellyFlat: 0.06,
        muscleProfile: { pectoralBulge: 0.06, ribFluting: 0.08, flankTuck: 0.12, haunchFlare: 0.10 }
    });
    const torsoCore = markNamedPart(makeMesh('skel_marrow_core', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 14 }), matMarrow));
    bodyPivot.add(torsoCore);

    const sChest = torsoSpec.evalAtZ(L.halfL * 0.55);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Sculpted ribcage (7 curved bone rib pairs hugging torsoSpec)
    for (let i = 0; i < 7; i++) {
        const u = i / 6;
        const zRib = L.halfL * (0.62 - u * 0.76);
        const endAng = Math.PI * (0.86 - u * 0.14);
        const rRibBase = (0.022 - u * 0.004) * S;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pts = [];
            for (let k = 0; k <= 5; k++) {
                const f = k / 5;
                const ang = sgn * (0.08 + f * (endAng - 0.08));
                const off = k === 0 || k === 5 ? -0.008 * S : 0.014 * S;
                const p = torsoSpec.evalSurfaceAt(zRib - f * 0.035 * S, ang, off);
                pts.push(p);
            }
            const ribMesh = makeMesh(`skel_rib_${i + 1}_${side}`, makeTaperedTube(pts, [rRibBase * 0.92, rRibBase * 1.1, rRibBase * 0.85], 8, 6, { profile: 'd_trim', aspect: 0.72 }), matBone);
            bodyPivot.add(ribMesh);
        }
    }

    // Sternum keel bridging chest ribs
    const sternPts = [];
    for (let k = 0; k <= 4; k++) {
        const zS = L.halfL * (0.08 + (k / 4) * 0.68);
        sternPts.push(torsoSpec.evalSurfaceAt(zS, Math.PI, 0.006 * S));
    }
    bodyPivot.add(markNamedPart(makeMesh('skel_sternum_keel', makeTaperedTube(sternPts, [0.024 * S, 0.034 * S, 0.028 * S], 8, 6, { profile: 'd_trim', aspect: 0.85 }), matBoneDark)));

    // Soul heart core nestled at chest sternum front
    const soulHeart = markNamedPart(makeMesh('skel_soul_heart', makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.85, scaleY: 1.15, scaleZ: 0.85, seed: 11 }), matSoulGlow));
    const heartPt = torsoSpec.evalSurfaceAt(L.halfL * 0.74, Math.PI * 0.72, -0.010 * S);
    soulHeart.position.set(0, heartPt[1] + 0.04 * S, heartPt[2] + 0.015 * S);
    bodyPivot.add(soulHeart);

    // Dorsal vertebral spine column (strictly clearing rider seat |z - L.saddleZ| <= 0.14 * S)
    const spineZList = [
        L.halfL * 0.64, L.halfL * 0.48, L.halfL * 0.34,
        -L.halfL * 0.30, -L.halfL * 0.46, -L.halfL * 0.62
    ];
    for (let idx = 0; idx < spineZList.length; idx++) {
        const zV = spineZList[idx];
        const vPt = torsoSpec.evalSurfaceAt(zV, 0, -0.006 * S);
        const hSpine = (idx < 3 ? 0.058 - idx * 0.008 : 0.044 - (idx - 3) * 0.006) * S * (0.85 + 0.15 * L.crestScale);
        const vert = makeMesh(`skel_vertebra_${idx + 1}`, makeRoundedBox(0.032 * S, hSpine, 0.046 * S, 0.010 * S, 1, 2.3), idx % 2 === 0 ? matBone : matBoneDark);
        vert.position.set(0, vPt[1] + hSpine * 0.38, vPt[2]);
        vert.rotation.x = idx < 3 ? -0.22 : -0.14;
        bodyPivot.add(vert);
    }

    // Scapula & Pelvic bone anchor plates
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ, sgn * Math.PI * 0.42, -0.008 * S);
        const scap = makeMesh(`skel_scapula_${side}`, makeRoundedBox(0.042 * S, 0.22 * S, 0.16 * S, 0.016 * S, 2, 2.4, 0.78), matBone);
        scap.position.set(...scapFrame.pos);
        scap.rotation.set(0.22, sgn * 0.14, sgn * -0.16);
        bodyPivot.add(scap);

        const pelvFrame = torsoSpec.evalSurfaceFrameAt(L.rearZ, sgn * Math.PI * 0.36, -0.008 * S);
        const pelv = makeMesh(`skel_pelvis_${side}`, makeRoundedBox(0.048 * S, 0.19 * S, 0.20 * S, 0.018 * S, 2, 2.4, 0.82), matBone);
        pelv.position.set(...pelvFrame.pos);
        pelv.rotation.set(-0.18, sgn * -0.12, sgn * 0.18);
        bodyPivot.add(pelv);
    }

    // Neck + Cervical Vertebrae + Equine Skull
    const headSpec = {
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: 0.205 * S,
        craniumH: 0.225 * S,
        snoutW: 0.108 * S,
        snoutH: 0.112 * S,
        snoutDrop: 0.038 * S,
        browRidge: 0.022 * S,
        orbitIndent: 0.022 * S,
        cheekboneFlare: 0.024 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matBone, {
        scale: S, name: 'skel_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.15 * S, rMid: 0.112 * S, rTip: 0.086 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    for (let c = 0; c < 3; c++) {
        const u = 0.20 + c * 0.24;
        const dInfo = neckRes.evalNeckAt(u, 0.012 * S);
        const crestH = (0.056 - c * 0.008) * S * (0.8 + 0.2 * L.crestScale);
        const cVert = makeMesh(`skel_cervical_crest_${c + 1}`, makeRoundedBox(0.028 * S, crestH, 0.046 * S, 0.009 * S, 1, 2.3), matBoneDark);
        cVert.position.set(...dInfo.localPos);
        cVert.rotation.x = -0.35;
        dInfo.bone.add(cVert);

        const vInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.004 * S);
        const vRing = makeMesh(`skel_cervical_ventral_${c + 1}`, makeRoundedBox(0.068 * S, 0.022 * S, 0.042 * S, 0.008 * S, 1, 2.3), matBoneDark);
        vRing.position.set(...vInfo.localPos);
        vRing.rotation.x = vInfo.rotX;
        vInfo.bone.add(vRing);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-45, 45], z: [-20, 20] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [L.headPitch, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('skel_skull', makeCreatureHeadLoft(headSpec), matBone));
    headOffset.add(headMesh);

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matBone, trim: matMarrow, horn: matBoneDark
    }, {
        faceHost: headOffset,
        archetypeRole: 'equine_horse',
        irisColor: soulHex,
        pupilShape: 'horizontal',
        hasArticulatedJaw: false
    });

    // Skull zygomatic ridges & curved bone brow horns (asymmetric battle-notched left horn)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheekPts = [
            evalCreatureHeadPoint(headSpec, 0.28, sgn * 66, 0.004 * S),
            evalCreatureHeadPoint(headSpec, 0.48, sgn * 64, 0.006 * S),
            evalCreatureHeadPoint(headSpec, 0.66, sgn * 58, 0.002 * S)
        ];
        headOffset.add(makeMesh(`skel_zygomatic_${side}`, makeTaperedTube(cheekPts, [0.014 * S, 0.017 * S, 0.011 * S], 6, 6, { profile: 'd_trim' }), matBoneDark));

        const hornBase = evalCreatureHeadPoint(headSpec, 0.20, sgn * 34, -0.014 * S);
        const hLen = (side === 'l' ? 0.145 : 0.175) * S * L.crestScale;
        const hornPts = [
            [0, 0, 0],
            [sgn * 0.036 * S * L.crestScale, hLen * 0.56, -0.022 * S * L.crestScale],
            [sgn * 0.056 * S * L.crestScale, hLen, -0.068 * S * L.crestScale]
        ];
        const hornMesh = markNamedPart(makeMesh(`skel_brow_horn_${side}`, makeTaperedTube(hornPts, [0.024 * S, 0.015 * S, 0.005 * S], 8, 6), matBoneDark));
        hornMesh.position.set(...hornBase);
        hornMesh.rotation.x = -L.headPitch * 0.78;
        headOffset.add(hornMesh);
    }

    // Localized glowing soul-fire brow rune gem (clears chamfron tStart=0.34)
    const browPt = evalCreatureHeadPoint(headSpec, 0.24, 0, 0.012 * S);
    const browGem = markNamedPart(makeMesh('skel_brow_soul_gem', makeRoundedBox(0.034 * S, 0.042 * S, 0.022 * S, 0.009 * S, 1, 2.3), matSoulGlow));
    browGem.position.set(browPt[0], browPt[1] + 0.006 * S, browPt[2] + 0.004 * S);
    headOffset.add(browGem);

    if (armorTier >= 2) {
        const chamfron = markNamedPart(makeMesh('skel_chamfron', makeConformedHeadArmor(headSpec, {
            tStart: 0.34, tEnd: 0.86, clearance: 0.012 * S, spanAngleDeg: 72, thickness: 0.014 * S
        }), matIron));
        headOffset.add(chamfron);
    }

    // 4 Articulated 3-Bone Digitigrade Skeletal Legs
    const deg = Math.PI / 180;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 38;
        const ankleX = isFront ? -10 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.06 * S) / Math.max(0.6, cosSum);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matBone, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: 0.088 * S,
                rJoint: 0.054 * S,
                rEnd: 0.044 * S,
                chubbyFlare: 0.16,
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

            // Chunky bone condyle knee/hock cap + fetlock bone collar
            const kneeCap = makeMesh(`skel_condyle_${prefix}${side}`, makeSmoothBlob(0.062 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.05, seed: isFront ? 3 : 7 }), matBoneDark);
            kneeCap.position.set(0, 0, 0);
            leg.lowerAttachFrame.add(kneeCap);

            const fetlock = makeMesh(`skel_fetlock_${prefix}${side}`, makeSmoothBlob(0.050 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.04, scaleY: 0.85, scaleZ: 1.04, seed: 9 }), matBoneDark);
            fetlock.position.set(0, 0, 0);
            leg.ankleAttachFrame.add(fetlock);

            if (armorTier >= 2) {
                const greave = makeMesh(`skel_greave_${prefix}${side}`, makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.84, clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.006 * S, radialSeg: 10
                }), matIron);
                leg.lowerAttachFrame.add(greave);
            }

            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', { primary: matBoneDark, claw: matIron }, { scale: S });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);
        }
    }

    // Articulated Skeletal Tail with Caudal Vertebra Rings
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBone, {
        scale: S, style: 'terrestrial', name: 'skel_tail',
        points: [[0, 0, 0], [0, -0.16 * S, -0.18 * S], [0, -0.44 * S, -0.24 * S]],
        radii: [0.036 * S, 0.024 * S, 0.012 * S], boneCount: 3, bonePrefix: 'tail'
    });
    for (let t = 0; t < tailRes.bones.length; t++) {
        const b = tailRes.bones[t];
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] } });
        if (t < 2) {
            const cRing = makeMesh(`skel_tail_ring_${t + 1}`, makeRoundedBox(0.044 * S * (1 - t * 0.2), 0.036 * S * (1 - t * 0.2), 0.032 * S, 0.010 * S, 1, 2.3), matBoneDark);
            cRing.position.set(0, -0.02 * S, -0.02 * S);
            b.add(cRing);
        }
    }
    const tailTipSpade = makeMesh('skel_tail_tip', makeRoundedBox(0.034 * S, 0.062 * S, 0.026 * S, 0.010 * S, 1, 2.3, 0.55), matBoneDark);
    tailTipSpade.position.set(0, 0, 0);
    tailRes.tipBone.add(tailTipSpade);

    // Tiered Saddle, Asymmetric Expedition Bedroll & Soul Lantern, Peytral & Barding
    if (armorTier >= 1) {
        const saddlePad = markNamedPart(makeMesh('skel_saddle_pad', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.24 * S, L.saddleZ + 0.22 * S, {
            thickness: 0.022 * S, clearance: 0.010 * S, spanAngleDeg: 112
        }), matLeather));
        bodyPivot.add(saddlePad);

        // Front pommel & rear cantle arches (strictly outside |z - L.saddleZ| <= 0.14 * S)
        const pommelPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.20 * S, 0, 0.024 * S);
        const pommel = makeMesh('skel_saddle_pommel', makeRoundedBox(0.20 * S, 0.072 * S, 0.048 * S, 0.016 * S, 1, 2.4, 0.85), matLeather);
        pommel.position.set(0, pommelPt[1] + 0.018 * S, pommelPt[2]);
        pommel.rotation.x = 0.24;
        bodyPivot.add(pommel);

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.21 * S, 0, 0.024 * S);
        const cantle = makeMesh('skel_saddle_cantle', makeRoundedBox(0.22 * S, 0.086 * S, 0.048 * S, 0.016 * S, 1, 2.4, 0.88), matLeather);
        cantle.position.set(0, cantlePt[1] + 0.024 * S, cantlePt[2]);
        cantle.rotation.x = -0.28;
        bodyPivot.add(cantle);

        // Hero Asymmetry #1: Right-flank conformed bedroll
        buildSaddleBedroll('skel_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matBrass }, {
            scale: S, zCenter: L.saddleZ - 0.24 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        // Hero Asymmetry #2: Left-flank hanging soul lantern
        const lanFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.18 * S, Math.PI * 0.44, 0.012 * S);
        const lanGroup = makeGroup('skel_flank_lantern_l');
        lanGroup.position.set(lanFrame.pos[0] + 0.024 * S, lanFrame.pos[1] - 0.02 * S, lanFrame.pos[2]);
        lanGroup.rotation.z = (rand() - 0.5) * 0.06;
        const lanBracket = makeMesh('skel_lantern_bracket', makeRoundedBox(0.044 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.2), matBrass);
        lanBracket.position.set(-0.022 * S, 0.048 * S, 0);
        lanGroup.add(lanBracket);
        const lanCap = makeMesh('skel_lantern_cap', makeLatheProfile([[0, 0], [0.044 * S, 0], [0.036 * S, 0.028 * S], [0, 0.046 * S]], 8), matIron);
        lanCap.position.set(0, 0.018 * S, 0);
        lanGroup.add(lanCap);
        const lanCore = makeMesh('skel_lantern_core', makeRoundedBox(0.046 * S, 0.068 * S, 0.046 * S, 0.012 * S, 1, 2.3), matSoulGlow);
        lanCore.position.set(0, -0.022 * S, 0);
        lanGroup.add(lanCore);
        const lanBase = makeMesh('skel_lantern_base', makeRoundedBox(0.056 * S, 0.020 * S, 0.056 * S, 0.006 * S, 1, 2.2), matIron);
        lanBase.position.set(0, -0.062 * S, 0);
        lanGroup.add(lanBase);
        bodyPivot.add(lanGroup);
    }

    if (armorTier >= 2) {
        const peytral = markNamedPart(makeMesh('skel_chest_peytral', makeCurvedPatch(0.32 * S, 0.24 * S, 0.024 * S, 2.2, 0.8, { segX: 8, segY: 6, oval: 0.35 }), matIron));
        peytral.position.set(0, sChest.cy - 0.02 * S, L.halfL * 0.90);
        peytral.rotation.x = 0.22;
        bodyPivot.add(peytral);

        mountSurfaceDecal('skel_peytral_crest', peytral, matCrestDecal, [0.12 * S, 0.12 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const rivet = makeMesh(`skel_peytral_rivet_${side}`, makeSmoothBlob(0.018 * S, { wSeg: 6, hSeg: 6, amp: 0.02 }), matBrass);
            rivet.position.set(sgn * 0.11 * S, sChest.cy + 0.04 * S, L.halfL * 0.86);
            bodyPivot.add(rivet);
        }
    }

    if (armorTier >= 3) {
        const croupBarding = markNamedPart(makeMesh('skel_croup_barding', makeConformedSaddlePad(torsoSpec, L.rearZ - 0.16 * S, L.saddleZ - 0.24 * S, {
            spanAngleDeg: 118, thickness: 0.018 * S, clearance: 0.016 * S
        }), matIron));
        bodyPivot.add(croupBarding);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const shFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.04 * S, sgn * Math.PI * 0.44, 0.014 * S);
            const pauldron = makeMesh(`skel_shoulder_barding_${side}`, makeRoundedBox(0.056 * S, 0.22 * S, 0.22 * S, 0.018 * S, 2, 2.4, 0.82), matIron);
            pauldron.position.set(...shFrame.pos);
            pauldron.rotation.set(0.18, sgn * 0.16, sgn * -0.14);
            bodyPivot.add(pauldron);

            const boss = makeMesh(`skel_shoulder_boss_${side}`, makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBrass);
            boss.position.set(shFrame.pos[0] + sgn * 0.026 * S, shFrame.pos[1] + 0.02 * S, shFrame.pos[2]);
            bodyPivot.add(boss);
        }
    }

    // Strongly-Bound Sockets & Swinging Stirrups
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, armorTier >= 1 ? 0.036 * S : 0.018 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.022 * S), sMid.cy + 0.05 * S, L.saddleZ + 0.05 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        const strap = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.016 * S, 0.26 * S, 0.032 * S, 0.005 * S, 1, 2.2), matLeather);
        strap.position.set(0, -0.13 * S, 0);
        stPivot.add(strap);
        const iron = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.026 * S, 0.092 * S, 0.088 * S, 0.010 * S, 1, 2.5), matIron);
        iron.position.set(0, -0.29 * S, 0);
        stPivot.add(iron);
        addSocket(`stirrup_${side}`, stPivot, [0, -0.33 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });

        addSocket(`bridle_${side}`, headOffset, [sgn * 0.068 * S, -0.042 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['reins_anchor'] });
        addSocket(`saddlebag_${side}`, bodyPivot, [sgn * (sRear.rx + 0.025 * S), sRear.cy + 0.02 * S, L.saddleZ - 0.22 * S], [0, sgn * Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addSocket('head_top', headOffset, [0, 0.14 * S, 0.06 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.06 * S, L.headLen * 0.85], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_skel_steed_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.hipY - 0.08 * S).toFixed(4)),
            frontLegLength: Number((L.hipY - 0.08 * S).toFixed(4)),
            rearLegLength: Number((L.hipY - 0.08 * S).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.33 * S).toFixed(4))
        }
    });
}