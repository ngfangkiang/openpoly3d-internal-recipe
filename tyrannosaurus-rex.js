// Asset: tyrannosaurus_rex | Pack: dinosaur | OpenPoly3D V1.0 Recipe
// Bipedal theropod apex predator with 3-zone countershading, osteoderms, battle scar & modular war-saddle tiers.
// Rig: quadruped_creature (hybrid_skinned) | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'tyrannosaurus_rex',
    name: 'Tyrannosaurus Rex',
    pack: 'dinosaur',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['dinosaur', 'trex', 'theropod', 'predator', 'prehistoric', 'creature'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'jungle_apex', options: ['jungle_apex', 'volcanic_tyrant', 'desert_fossil'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.85, min: 1.60, max: 2.15, step: 0.05 },
        crestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.45, step: 0.15 },
        armorTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Jungle Apex', values: { colorway: 'jungle_apex', accentColor: '', bodyLength: 1.85, crestScale: 1.0, armorTier: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Juvenile', values: { colorway: 'desert_fossil', accentColor: '', bodyLength: 1.60, crestScale: 0.7, armorTier: 0, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Armored Siege Tyrant', values: { colorway: 'volcanic_tyrant', accentColor: '', bodyLength: 2.15, crestScale: 1.45, armorTier: 3, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Volcanic Night Stalker', values: { colorway: 'volcanic_tyrant', accentColor: '#FF9E2C', bodyLength: 1.95, crestScale: 1.15, armorTier: 2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'War-Saddled Rex', values: { colorway: 'jungle_apex', accentColor: '#00E5FF', bodyLength: 1.80, crestScale: 1.3, armorTier: 2, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['triceratops_bull', 'velociraptor_pack_hunter', 'prehistoric_fern_grove', 'volcanic_tar_pit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, blendSeamNormals,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff,
        buildSaddleBedroll, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeRoundedBox, makeSmoothBlob, makeCurvedPatch, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['jungle_apex', 'volcanic_tyrant', 'desert_fossil'], 'jungle_apex');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.60, 2.15, 1.85);
    const crestScale = clamp(options.crestScale, 0.7, 1.45, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, crestScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        jungle_apex: {
            hide: '#3E6B42', belly: '#D9C598', stripe: '#223A27', bone: '#EAE0C8',
            gum: '#7A2E36', leather: '#5E3B22', cloth: '#B83D3B', armor: '#C99742',
            eye: '#FFAA22', glow: '#FF9E2C', scar: '#B98C78'
        },
        volcanic_tyrant: {
            hide: '#3A343B', belly: '#8C7A72', stripe: '#1E1A20', bone: '#DDD3C0',
            gum: '#8A2832', leather: '#472C20', cloth: '#9B2C2C', armor: '#7E8894',
            eye: '#FF5522', glow: '#FF6B2C', scar: '#9C6D68'
        },
        desert_fossil: {
            hide: '#A66F42', belly: '#EAD8B4', stripe: '#5E3A24', bone: '#F0E8D4',
            gum: '#7C3238', leather: '#5C3C24', cloth: '#2E6F6A', armor: '#D4A24C',
            eye: '#E6B830', glow: '#00E5FF', scar: '#D8B498'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.jungle_apex;
    const glowHex = resolveHex(accentColor, pal.glow);

    const lenVal = bodyLength * S;
    const halfLVal = lenVal * 0.5;
    const L = strictLayout({
        S,
        len: lenVal,
        halfL: halfLVal,
        chestRx: 0.42 * S,
        chestRy: 0.48 * S,
        hipY: 1.38 * S,
        frontZ: halfLVal * 0.56,
        rearZ: -halfLVal * 0.24,
        saddleZ: halfLVal * 0.08,
        neckH: 0.46 * S,
        neckFwd: 0.44 * S,
        headLen: 0.88 * S,
        tailLen: 1.92 * S,
        crestScale,
        armorTier
    });

    const matHide = makeMat('mat_trex_hide', 'organic_skin', { color: pal.hide, roughness: 0.56, metalness: 0.02, microKind: 'scales' });
    const matBelly = makeMat('mat_trex_belly', 'organic_skin', { color: pal.belly, roughness: 0.64, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matStripe = makeMat('mat_trex_stripe', 'secondary_trim', { color: pal.stripe, roughness: 0.52, metalness: 0.04, microKind: 'scales' });
    const matBone = makeMat('mat_trex_bone', 'stone_mineral', { color: pal.bone, roughness: 0.44, metalness: 0.04, microKind: 'horn_bone' });
    const matGum = makeMat('mat_trex_gum', 'organic_skin', { color: pal.gum, roughness: 0.34, metalness: 0.02 });
    const matScar = makeMat('mat_trex_scar', 'organic_skin', { color: pal.scar, roughness: 0.62, metalness: 0.02 });
    const matLeather = makeMat('mat_trex_leather', 'secondary_trim', { color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_trex_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matArmor = makeMat('mat_trex_armor', 'metal_hardware', { color: pal.armor, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_trex_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matTribalDecal = makeCanvasDecal('mat_trex_tribal_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.cloth;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.armor;
        ctx.lineWidth = w * 0.06;
        ctx.stroke();
        ctx.fillStyle = pal.bone;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.18);
        ctx.lineTo(w * 0.66, h * 0.76);
        ctx.lineTo(w * 0.5, h * 0.64);
        ctx.lineTo(w * 0.34, h * 0.76);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.46, w * 0.075, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.45, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.jungle_apex;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_trex_hide) matByName.mat_trex_hide.color.set(p.hide);
        if (matByName.mat_trex_belly) matByName.mat_trex_belly.color.set(p.belly);
        if (matByName.mat_trex_stripe) matByName.mat_trex_stripe.color.set(p.stripe);
        if (matByName.mat_trex_scar) matByName.mat_trex_scar.color.set(p.scar);
        if (matByName.mat_trex_cloth) matByName.mat_trex_cloth.color.set(p.cloth);
        if (matByName.mat_trex_armor) matByName.mat_trex_armor.color.set(p.armor);
        if (matByName.mat_trex_glow) {
            matByName.mat_trex_glow.color.set(g);
            setDayEmissive(matByName.mat_trex_glow, g, 0.22);
            setNightEmissive(matByName.mat_trex_glow, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.90, 1.08, 0.08 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.08,
        sternalKeel: 0.14,
        bellyFlat: 0.12,
        muscleProfile: { pectoralBulge: 0.10, ribFluting: 0.08, flankTuck: 0.10, haunchFlare: 0.24 }
    });
    const torsoMesh = markNamedPart(makeMesh('trex_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matHide));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Ventral countershaded belly scutes strictly inside [-0.74 * halfL, +0.74 * halfL]
    for (let i = 0; i < 6; i++) {
        const u = i / 5;
        const zPos = (-0.70 + u * 1.40) * L.halfL;
        const sl = torsoSpec.evalAtZ(zPos);
        const scuteW = sl.rx * 1.18;
        const scuteL = (L.len * 0.155);
        const scuteGeo = makeCurvedPatch(scuteW, scuteL, 0.022 * S, 1.15 / S, 0.35 / S, { segX: 6, segY: 3, oval: 0.45 });
        const scute = makeMesh(`trex_belly_scute_${i}`, scuteGeo, matBelly);
        scute.position.set(0, sl.botY + 0.012 * S, zPos);
        scute.rotation.x = Math.PI * 0.5;
        bodyPivot.add(scute);
        scuteGeo.dispose();
    }

    // Muscular static hip haunches blended seamlessly into torso
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const haunchGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, scaleX: 0.72, scaleY: 1.18, scaleZ: 1.24, amp: 0.03, seed: sgn > 0 ? 11 : 17 });
        const haunch = makeMesh(`trex_haunch_${side}`, haunchGeo, matHide);
        haunch.position.set(sgn * (sRear.rx * 0.74), sRear.cy - 0.02 * S, L.rearZ);
        bodyPivot.add(haunch);
        blendSeamNormals(haunch, null, torsoMesh, null, 0.12 * S);
        haunchGeo.dispose();
    }

    // Dorsal osteoderm scute ridge along spine (keeps rider_seat clear)
    for (let i = 0; i < 7; i++) {
        const zPos = (-0.74 + (i / 6) * 1.48) * L.halfL;
        if (Math.abs(zPos - L.saddleZ) <= 0.22 * S) continue;
        const frame = torsoSpec.evalSurfaceFrameAt(zPos, 0, -0.010 * S);
        const rOsteo = (0.044 + (i % 2 === 0 ? 0.012 : 0)) * S * L.crestScale;
        const oGeo = makeSmoothBlob(rOsteo, { wSeg: 8, hSeg: 6, scaleX: 0.48, scaleY: 1.15, scaleZ: 1.35, amp: 0.04, seed: 30 + i });
        const osteo = makeMesh(`trex_dorsal_scute_${i}`, oGeo, matStripe);
        osteo.position.set(...frame.pos);
        osteo.rotation.set(frame.rotLongitudinal[0] - 0.22, (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.06);
        bodyPivot.add(osteo);
        oGeo.dispose();
    }

    // Massive muscular theropod neck & skull
    const headSpec = {
        headProfile: 'theropod',
        headLen: L.headLen,
        craniumW: 0.42 * S,
        craniumH: 0.44 * S,
        snoutW: 0.27 * S,
        snoutH: 0.29 * S,
        snoutDrop: 0.028 * S,
        browRidge: 0.16,
        orbitIndent: 0.14,
        cheekboneFlare: 0.15
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matHide, {
        scale: S,
        name: 'trex_neck',
        zNeck: L.halfL * 0.80,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.62,
        rMid: L.chestRy * 0.50,
        rTip: L.chestRy * 0.42,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    // Dorsal neck osteoderms & ventral throat scutes
    for (let i = 0; i < 3; i++) {
        const u = 0.20 + i * 0.26;
        const dInfo = neckRes.evalNeckAt(u, 0.010 * S);
        const crestGeo = makeSmoothBlob(0.042 * S * L.crestScale, { wSeg: 8, hSeg: 6, scaleX: 0.46, scaleY: 1.2, scaleZ: 1.35, seed: 50 + i });
        const crest = makeMesh(`trex_neck_scute_${i}`, crestGeo, matStripe);
        crest.position.set(...dInfo.localPos);
        crest.rotation.x = -0.35;
        dInfo.bone.add(crest);
        crestGeo.dispose();

        const vInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.006 * S);
        const tGeo = makeCurvedPatch(vInfo.radius * 1.15, 0.14 * S, 0.016 * S, 1.3 / S, 0.25 / S, { segX: 6, segY: 3, oval: 0.4 });
        const throat = makeMesh(`trex_throat_plate_${i}`, tGeo, matBelly);
        throat.position.set(...vInfo.localPos);
        throat.rotation.x = vInfo.rotX + Math.PI * 0.5;
        vInfo.bone.add(throat);
        tGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 34], y: [-45, 45], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.08, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('trex_head', makeCreatureHeadLoft(headSpec), matHide));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matHide, primary: matHide, trim: matStripe, horn: matBone,
        nostril: matStripe, trimDark: matStripe, gum: matGum, teeth: matBone, tongue: matGum
    }, {
        faceHost: headOffset,
        archetypeRole: 'theropod',
        irisColor: pal.eye,
        pupilShape: 'slit',
        hasArticulatedJaw: true,
        jawOpenRatio: nightMode ? 0.22 : 0.10,
        fangPairs: 5,
        attachCorrectives: true
    });

    // Sculpted lacrimal brow crests
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const browPt = evalCreatureHeadPoint(headSpec, 0.34, sgn * 38, -0.010 * S);
        const hornGeo = makeSmoothBlob(0.056 * S * L.crestScale, { wSeg: 8, hSeg: 6, scaleX: 0.55, scaleY: 0.85, scaleZ: 1.65, seed: sgn > 0 ? 71 : 73 });
        const horn = makeMesh(`trex_brow_crest_${side}`, hornGeo, matStripe);
        horn.position.set(...browPt);
        horn.rotation.set(-0.28, sgn * 0.18, -sgn * 0.22);
        headOffset.add(horn);
        hornGeo.dispose();
    }

    // Hero Asymmetric Accent #1: Battle scar across right snout & cheek
    const scarPts = [
        evalCreatureHeadPoint(headSpec, 0.44, -56, 0.004 * S),
        evalCreatureHeadPoint(headSpec, 0.56, -46, 0.005 * S),
        evalCreatureHeadPoint(headSpec, 0.68, -36, 0.004 * S)
    ];
    const scarGeo = makeTaperedTube(scarPts, [0.006 * S, 0.015 * S, 0.005 * S], 8, 6, { profile: 'ribbon', aspect: 0.45 });
    headOffset.add(makeMesh('trex_snout_scar_r', scarGeo, matScar));
    scarGeo.dispose();

    // Powerful bipedal 3-bone digitigrade hind legs (rear sign law: -X / +X / -X)
    const deg = Math.PI / 180;
    const rearRestX = -22, rearLowerX = 44, rearAnkleX = -22;
    const a1 = rearRestX * deg, a2 = (rearRestX + rearLowerX) * deg, a3 = (rearRestX + rearLowerX + rearAnkleX) * deg;
    const cosSumRear = Math.cos(a1) * 0.44 + Math.cos(a2) * 0.34 + Math.cos(a3) * 0.22;
    const rearOriginY = sRear.cy - sRear.ry * 0.16;
    const rearDrop = (L.hipY + rearOriginY - 0.095 * S) / Math.max(0.6, cosSumRear);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_r${side}`, matHide, {
            digitigrade: true,
            upperLen: rearDrop * 0.44,
            lowerLen: rearDrop * 0.34,
            tarsusLen: rearDrop * 0.22,
            rTop: 0.23 * S,
            rJoint: 0.132 * S,
            rEnd: 0.092 * S,
            chubbyFlare: 0.22,
            profile: 'anatomical_leg',
            isLeg: true,
            origin: [sgn * (sRear.rx * 0.80), rearOriginY, L.rearZ],
            restAngleXDeg: rearRestX,
            lowerBendXDeg: rearLowerX,
            ankleBendXDeg: rearAnkleX,
            upperBoneName: `leg_r${side}_pivot`,
            lowerBoneName: `shin_r${side}_pivot`,
            ankleBoneName: `ankle_r${side}_pivot`,
            parent: bodyPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

        const foot = makeSculptedPawOrHoof(`foot_r${side}`, 'dino_three_toe', {
            primary: matHide, claw: matBone, pad: matStripe
        }, { scale: S * 1.45 });
        foot.position.set(...leg.footLocalPos);
        foot.rotation.set(...leg.footWorldFlatRot);
        leg.ankleBone.add(foot);

        // Rear dewclaw spur on tarsus
        const dewGeo = makeTaperedTube([[0, 0, 0], [0, -0.04 * S, -0.065 * S], [0, -0.07 * S, -0.10 * S]], [0.024 * S, 0.016 * S, 0.004 * S], 6, 6);
        const dew = makeMesh(`trex_dewclaw_${side}`, dewGeo, matBone);
        dew.position.set(0, -rearDrop * 0.12, -0.04 * S);
        leg.ankleBone.add(dew);
        dewGeo.dispose();

        if (armorTier >= 3) {
            const greaveGeo = makeConformedLimbCuff(leg, {
                segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.84,
                clearance: 0.014 * S, flareTop: 0.016 * S, flareBot: 0.010 * S
            });
            leg.lowerAttachFrame.add(makeMesh(`trex_shin_greave_${side}`, greaveGeo, matArmor));
            greaveGeo.dispose();
        }
    }

    // Iconic short 2-bone theropod forelimbs (leg_fl_pivot / leg_fr_pivot)
    const armUpperLen = 0.22 * S;
    const armLowerLen = 0.18 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`leg_f${side}`, matHide, {
            digitigrade: false,
            upperLen: armUpperLen,
            lowerLen: armLowerLen,
            rTop: 0.072 * S,
            rJoint: 0.046 * S,
            rEnd: 0.034 * S,
            chubbyFlare: 0.12,
            profile: 'round',
            isLeg: false,
            origin: [sgn * (sFront.rx * 0.78), sFront.cy - sFront.ry * 0.30, L.frontZ],
            restAngleXDeg: 26,
            lowerBendXDeg: -66,
            restAngleZDeg: sgn * 8,
            upperBoneName: `leg_f${side}_pivot`,
            lowerBoneName: `shin_f${side}_pivot`,
            parent: bodyPivot
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        // Mount 2-fingered theropod claws on arm.lowerBone at endLocalPos + endRestRot
        const handGrp = makeGroup(`trex_hand_${side}`);
        handGrp.position.set(...arm.endLocalPos);
        handGrp.rotation.set(...arm.endRestRot);
        arm.lowerBone.add(handGrp);

        const palmGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, scaleX: 0.85, scaleY: 0.9, scaleZ: 1.1 });
        handGrp.add(makeMesh(`trex_palm_${side}`, palmGeo, matHide));
        palmGeo.dispose();

        for (let c = 0; c < 2; c++) {
            const xOff = (c === 0 ? -0.018 : 0.018) * S;
            const clawGeo = makeTaperedTube([[xOff, -0.01 * S, 0.01 * S], [xOff, -0.055 * S, 0.032 * S], [xOff * 0.8, -0.095 * S, 0.015 * S]], [0.013 * S, 0.009 * S, 0.002 * S], 6, 6);
            handGrp.add(makeMesh(`trex_arm_claw_${side}_${c}`, clawGeo, matBone));
            clawGeo.dispose();
        }
    }

    // Massive muscular counterbalancing tail
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matHide, {
        scale: S,
        style: 'terrestrial',
        name: 'trex_tail',
        zAttach: -L.halfL * 0.80,
        length: L.tailLen,
        points: [
            [0, 0, 0],
            [0, 0.06 * S, -L.tailLen * 0.34],
            [0, 0.03 * S, -L.tailLen * 0.68],
            [0, -0.02 * S, -L.tailLen]
        ],
        radii: [0.28 * S, 0.18 * S, 0.105 * S, 0.036 * S],
        boneCount: 3,
        bonePrefix: 'tail',
        tubularSeg: 18,
        radialSeg: 12
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-18, 22], y: [-35, 35] } });
    }

    // Dorsal tail osteoderms & tail tip spike for back_34 & top_down silhouette
    const tailScuteSpec = [
        { bone: tailRes.bones[0], y: 0.22 * S, z: -0.20 * S, r: 0.052 * S },
        { bone: tailRes.bones[0], y: 0.18 * S, z: -0.46 * S, r: 0.044 * S },
        { bone: tailRes.bones[1], y: 0.13 * S, z: -0.22 * S, r: 0.036 * S },
        { bone: tailRes.bones[1], y: 0.10 * S, z: -0.48 * S, r: 0.028 * S }
    ];
    tailScuteSpec.forEach((sp, idx) => {
        const tg = makeSmoothBlob(sp.r * L.crestScale, { wSeg: 8, hSeg: 6, scaleX: 0.44, scaleY: 1.15, scaleZ: 1.45, seed: 90 + idx });
        const tm = makeMesh(`trex_tail_scute_${idx}`, tg, matStripe);
        tm.position.set(0, sp.y, sp.z);
        tm.rotation.x = -0.32;
        sp.bone.add(tm);
        tg.dispose();
    });
    const tipGeo = makeSmoothBlob(0.034 * S * L.crestScale, { wSeg: 8, hSeg: 6, scaleX: 0.55, scaleY: 0.72, scaleZ: 1.75, seed: 99 });
    const tipMesh = makeMesh('trex_tail_tip_blade', tipGeo, matStripe);
    tipMesh.position.set(0, 0, 0);
    tailRes.tipBone.add(tipMesh);
    tipGeo.dispose();

    // Tier 1+: Tribal bone-tooth trophy collar around neck base
    if (armorTier >= 1) {
        const collarPts = [];
        const rCollar = L.chestRy * 0.65;
        for (let i = 0; i <= 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            collarPts.push([Math.sin(ang) * rCollar * 0.92, Math.cos(ang) * rCollar * 0.96, -0.02 * S]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.028 * S, 14, 6, { closed: true, profile: 'strap' });
        const collar = makeMesh('trex_trophy_collar', collarGeo, matLeather);
        collar.position.set(0, 0.04 * S, 0.08 * S);
        collar.rotation.x = 0.42;
        neckRes.bones[0].add(collar);
        collarGeo.dispose();

        for (let t = -2; t <= 2; t++) {
            const fangAng = Math.PI + t * 0.28;
            const fx = Math.sin(fangAng) * (rCollar * 0.96);
            const fy = Math.cos(fangAng) * (rCollar * 0.98);
            const fangGeo = makeTaperedTube([[0, 0, 0], [0, -0.065 * S, 0.02 * S], [0, -0.11 * S, 0.01 * S]], [0.016 * S, 0.011 * S, 0.002 * S], 6, 6);
            const fang = makeMesh(`trex_collar_fang_${t + 2}`, fangGeo, matBone);
            fang.position.set(fx, fy + 0.02 * S, 0.09 * S);
            fang.rotation.z = -t * 0.16;
            neckRes.bones[0].add(fang);
            fangGeo.dispose();
        }
    }

    // Tier 2+: Conformed tribal war-saddle, flank bedroll, totem medallion & stirrups
    if (armorTier >= 2) {
        const padGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.30 * S, L.saddleZ + 0.26 * S, {
            thickness: 0.028 * S, clearance: 0.010 * S, spanAngleDeg: 118
        });
        bodyPivot.add(markNamedPart(makeMesh('trex_war_saddle', padGeo, matLeather)));
        padGeo.dispose();

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.26 * S, 0, 0.045 * S);
        const cantleGeo = makeRoundedBox(0.32 * S, 0.11 * S, 0.08 * S, 0.026 * S, 2, 2.4);
        const cantle = makeMesh('trex_saddle_cantle', cantleGeo, matCloth);
        cantle.position.set(cantlePt[0], cantlePt[1] + 0.03 * S, cantlePt[2]);
        cantle.rotation.x = -0.22;
        bodyPivot.add(cantle);
        cantleGeo.dispose();

        // Hero Asymmetric Accent #2: Rolled expedition bedroll on right flank
        buildSaddleBedroll('trex_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matArmor }, {
            scale: S, zCenter: L.saddleZ - 0.34 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        // Left flank tribal trophy shield medallion with circular decal
        const flankFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ + 0.02 * S, Math.PI * 0.44, 0.026 * S);
        const badgeGeo = makeRoundedBox(0.032 * S, 0.22 * S, 0.22 * S, 0.012 * S, 2, 2.5);
        const badge = makeMesh('trex_flank_shield_l', badgeGeo, matArmor);
        badge.position.set(...flankFrame.pos);
        badge.rotation.set(0, 0, -0.18);
        bodyPivot.add(badge);
        badgeGeo.dispose();
        mountSurfaceDecal('trex_flank_emblem_l', badge, matTribalDecal, [0.18 * S, 0.18 * S], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045
        });

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.03 * S), sMid.cy + 0.04 * S, L.saddleZ + 0.06 * S], {
                role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
            });
            const strapGeo = makeRoundedBox(0.034 * S, 0.38 * S, 0.075 * S, 0.010 * S, 1, 2.6);
            const strap = makeMesh(`trex_stirrup_${side}`, strapGeo, matArmor);
            strap.position.set(0, -0.20 * S, 0);
            stPivot.add(strap);
            strapGeo.dispose();
            addSocket(`stirrup_${side}`, stPivot, [0, -0.38 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        }
    }

    // Tier 3: Conformed skull chamfron + localized war-totem brow gem + shoulder plates
    if (armorTier >= 3) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.16, tEnd: 0.86, clearance: 0.014 * S, thickness: 0.018 * S, spanAngleDeg: 72, crestHeight: 0.022 * S
        });
        headOffset.add(markNamedPart(makeMesh('trex_skull_chamfron', chamfronGeo, matArmor)));
        chamfronGeo.dispose();

        const gemPt = evalCreatureHeadPoint(headSpec, 0.30, 0, 0.062 * S);
        const gemGeo = makeSmoothBlob(0.044 * S, { wSeg: 8, hSeg: 6, scaleX: 0.85, scaleY: 0.72, scaleZ: 1.25 });
        const browGem = makeMesh('trex_brow_totem_gem', gemGeo, matGlow);
        browGem.position.set(...gemPt);
        headOffset.add(browGem);
        gemGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const shFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ - 0.04 * S, sgn * Math.PI * 0.36, 0.022 * S);
            const shGeo = makeCurvedPatch(0.32 * S, 0.24 * S, 0.026 * S, 1.4 / S, 0.8 / S, { segX: 6, segY: 4, oval: 0.35 });
            const shPlate = makeMesh(`trex_shoulder_armor_${side}`, shGeo, matArmor);
            shPlate.position.set(...shFrame.pos);
            shPlate.rotation.set(0, sgn * Math.PI * 0.5, -sgn * 0.25);
            bodyPivot.add(shPlate);
            shGeo.dispose();
        }
    } else {
        // Subtle localized tribal war-gem clasp on neck collar or brow in nightMode
        const gemPt = evalCreatureHeadPoint(headSpec, 0.24, 0, 0.012 * S);
        const gemGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, scaleX: 0.9, scaleY: 0.65, scaleZ: 1.1 });
        const crestGem = makeMesh('trex_crest_totem_gem', gemGeo, matGlow);
        crestGem.position.set(...gemPt);
        headOffset.add(crestGem);
        gemGeo.dispose();
    }

    // Standard Strongly-Bound Sockets
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, armorTier >= 2 ? 0.048 * S : 0.018 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    const headTopPt = evalCreatureHeadPoint(headSpec, 0.22, 0, 0.035 * S);
    addSocket('head_top', headOffset, headTopPt, [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthHost = (faceRes && faceRes.jawPivot) ? faceRes.jawPivot : headOffset;
    const mouthPos = (faceRes && faceRes.jawMouthAnchorLocal) ? faceRes.jawMouthAnchorLocal : [0, -0.08 * S, L.headLen * 0.78];
    addSocket('mouth_fx', mouthHost, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('saddlebag_l', bodyPivot, [sMid.rx + 0.04 * S, sMid.cy, L.saddleZ - 0.14 * S], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('saddlebag_r', bodyPivot, [-(sMid.rx + 0.04 * S), sMid.cy, L.saddleZ - 0.14 * S], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });

    // Analytical Physics Colliders (3 primitives)
    addAutoCollider(torsoMesh, { name: 'col_trex_torso', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_trex_head', type: 'box', parentNode: headPivot, layer: 'creature' });
    addAutoCollider(tailRes.mesh, { name: 'col_trex_tail', type: 'capsule', parentNode: tailRes.bones[0], layer: 'creature', axis: 'z' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.hipY - 0.095 * S).toFixed(4)),
            frontLegLength: Number((armUpperLen + armLowerLen).toFixed(4)),
            rearLegLength: Number((L.hipY - 0.095 * S).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            hockHeight: Number((rearDrop * 0.22).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.38 * S).toFixed(4)),
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}