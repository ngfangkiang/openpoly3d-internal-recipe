// Asset: cougar | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (quadruped_creature) | Hero Wild Feline Predator

export const meta = {
    id: 'cougar',
    name: 'Mountain Cougar',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.92, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ambient_wildlife', 'equippable_sockets'],
    sceneTags: ['cougar', 'puma', 'mountain_lion', 'feline', 'predator', 'wildlife', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tawny_puma', options: ['tawny_puma', 'alpine_silver', 'shadow_panther'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.22, min: 1.08, max: 1.38, step: 0.06 },
        maneRuffScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        gearTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 2, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tawny Mountain Cougar', values: { colorway: 'tawny_puma', accentColor: '', bodyLength: 1.22, maneRuffScale: 1.0, gearTier: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Wild Puma', values: { colorway: 'tawny_puma', accentColor: '', bodyLength: 1.08, maneRuffScale: 0.75, gearTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Alpine Alpha Cougar', values: { colorway: 'alpine_silver', accentColor: '', bodyLength: 1.38, maneRuffScale: 1.30, gearTier: 2, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Nocturnal Shadow Stalker', values: { colorway: 'shadow_panther', accentColor: '#00E5FF', bodyLength: 1.24, maneRuffScale: 1.05, gearTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Untamed Silver Ridge', values: { colorway: 'alpine_silver', accentColor: '#FF9E2C', bodyLength: 1.30, maneRuffScale: 1.15, gearTier: 0, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['timber_wolf', 'alpine_elk', 'pine_tree_hero', 'camp_fire_pit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedSaddlePad, buildSaddleBedroll, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeCurvedPatch, makeSmoothBlob, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        blendSeamNormals, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tawny_puma', 'alpine_silver', 'shadow_panther'], 'tawny_puma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.08, 1.38, 1.22);
    const maneRuffScale = clamp(options.maneRuffScale, 0.75, 1.30, 1.0);
    const gearTier = clampInt(options.gearTier, 0, 2, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, maneRuffScale, gearTier, nightMode, scale: S });

    const PALETTES = {
        tawny_puma: {
            coat: '#B8844E', dorsal: '#7E542E', belly: '#EFE0C6', nose: '#4E3835',
            claw: '#E8DFC8', leather: '#5A3A22', brass: '#D4A24C', scar: '#9E5B48',
            iris: '#D99B26', gem: '#FF9E2C'
        },
        alpine_silver: {
            coat: '#9EA4AC', dorsal: '#676E78', belly: '#E5E7EB', nose: '#433A3F',
            claw: '#ECE7DC', leather: '#4B362A', brass: '#C8A86B', scar: '#8C5249',
            iris: '#5AB8A8', gem: '#FF9E2C'
        },
        shadow_panther: {
            coat: '#2E323C', dorsal: '#1B1E26', belly: '#565D6B', nose: '#1E2027',
            claw: '#DED9CE', leather: '#3B2820', brass: '#98A4B3', scar: '#7A4742',
            iris: '#3CE0C8', gem: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tawny_puma;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.215 * S,
        chestRy: 0.235 * S,
        hipY: 0.62 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.32 * S,
        headLen: 0.33 * S,
        neckH: 0.26 * S,
        neckFwd: 0.24 * S,
        ruffScale: maneRuffScale,
        footClearY: 0.048 * S
    });

    const matCoat = makeMat('mat_cougar_coat', 'organic_skin', { color: pal.coat, roughness: 0.56, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matDorsal = makeMat('mat_cougar_dorsal', 'primary_surface', { color: pal.dorsal, roughness: 0.64, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matBelly = makeMat('mat_cougar_belly', 'organic_skin', { color: pal.belly, roughness: 0.68, metalness: 0.02 });
    const matNose = makeMat('mat_cougar_nose', 'secondary_trim', { color: pal.nose, roughness: 0.42, metalness: 0.04 });
    const matClaw = makeMat('mat_cougar_claw', 'secondary_trim', { color: pal.claw, roughness: 0.34, metalness: 0.06, microKind: 'horn_bone' });
    const matLeather = makeMat('mat_cougar_leather', 'wood_natural', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_cougar_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matScar = makeMat('mat_cougar_scar', 'cloth_accent', { color: pal.scar, roughness: 0.76, metalness: 0.02 });
    const matGem = makeMat('mat_cougar_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const tagDecalMat = makeCanvasDecal('mat_cougar_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B2818';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E5BE67';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F2D28B';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.24);
        ctx.lineTo(w * 0.72, h * 0.62);
        ctx.lineTo(w * 0.28, h * 0.62);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF3D1';
        ctx.font = `bold ${Math.round(w * 0.17)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('M-04', w * 0.5, h * 0.76, w * 0.62);
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tawny_puma;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_cougar_coat) matByName.mat_cougar_coat.color.set(p.coat);
        if (matByName.mat_cougar_dorsal) matByName.mat_cougar_dorsal.color.set(p.dorsal);
        if (matByName.mat_cougar_belly) matByName.mat_cougar_belly.color.set(p.belly);
        if (matByName.mat_cougar_nose) matByName.mat_cougar_nose.color.set(p.nose);
        if (matByName.mat_cougar_leather) matByName.mat_cougar_leather.color.set(p.leather);
        if (matByName.mat_cougar_brass) matByName.mat_cougar_brass.color.set(p.brass);
        if (matByName.mat_cougar_scar) matByName.mat_cougar_scar.color.set(p.scar);
        if (matByName.mat_cougar_gem) {
            matByName.mat_cougar_gem.color.set(g);
            setDayEmissive(matByName.mat_cougar_gem, g, 0.18);
            setNightEmissive(matByName.mat_cougar_gem, g, 1.35);
        }
    });

    // ---- 1. Root & 3-Zone Muscular Feline Torso ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-38, 38], z: [-16, 16] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.76, 0.92, 0.032 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.025,
        sternalKeel: 0.09,
        bellyFlat: 0.10,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.05, flankTuck: 0.16, haunchFlare: 0.14 }
    });
    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const torsoMesh = markNamedPart(makeMesh('cougar_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const dorsalMantle = markNamedPart(makeMesh(
        'cougar_dorsal_mantle',
        makeConformedSaddlePad(torsoSpec, -L.halfL * 0.68, L.halfL * 0.64, { segZ: 12, segA: 10, spanAngleDeg: 52, thickness: 0.009 * S, clearance: 0.002 * S }),
        matDorsal
    ));
    bodyPivot.add(dorsalMantle);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.18, L.halfL * 1.24, 0.014 * S, 1.85, 0.25, { segX: 6, segY: 3, oval: 0.75 });
    const bellyPatch = makeMesh('cougar_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.012 * S, 0.02 * S);
    bodyPivot.add(bellyPatch);

    // Static muscular scapula & haunch masses blended into torso
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.115 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.68, scaleY: 1.16 * (0.9 + 0.1 * L.ruffScale), scaleZ: 1.05, seed: sgn > 0 ? 11 : 17 });
        const scap = makeMesh(`cougar_scapula_${side}`, scapGeo, matCoat);
        scap.position.set(sgn * (sFront.rx * 0.72), sFront.cy + 0.015 * S, L.frontZ - 0.02 * S);
        scap.rotation.z = -sgn * 0.14;
        bodyPivot.add(scap);
        blendSeamNormals(scap, null, torsoMesh, null, 0.055 * S);

        const haunchGeo = makeSmoothBlob(0.125 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.70, scaleY: 1.12, scaleZ: 1.18, seed: sgn > 0 ? 23 : 29 });
        const haunch = makeMesh(`cougar_haunch_${side}`, haunchGeo, matCoat);
        haunch.position.set(sgn * (sRear.rx * 0.70), sRear.cy + 0.008 * S, L.rearZ + 0.01 * S);
        haunch.rotation.x = -0.18;
        bodyPivot.add(haunch);
        blendSeamNormals(haunch, null, torsoMesh, null, 0.055 * S);
    }

    // ---- 2. Neck, Feline Head, Ears & Whiskers ----
    const headSpec = {
        headProfile: 'feline',
        headLen: L.headLen,
        craniumW: 0.195 * S,
        craniumH: 0.185 * S,
        snoutW: 0.102 * S,
        snoutH: 0.092 * S,
        snoutDrop: 0.020 * S,
        browRidge: 0.024,
        cheekboneFlare: 0.15
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        name: 'cougar_neck',
        zNeck: L.halfL * 0.80,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.132 * S,
        rMid: 0.114 * S,
        rTip: 0.094 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    const throatInfo = neckRes.evalNeckSurfaceAt(0.42, Math.PI, 0.004 * S);
    const throatPatch = makeMesh('cougar_throat_fur', makeCurvedPatch(0.105 * S, 0.16 * S, 0.012 * S, 2.2, 0.3, { segX: 6, segY: 3, oval: 0.8 }), matBelly);
    throatPatch.position.set(...throatInfo.localPos);
    throatPatch.rotation.set(throatInfo.rotX, 0, 0);
    throatInfo.bone.add(throatPatch);

    for (const [idx, uNeck] of [0.26, 0.56].entries()) {
        const ruffInfo = neckRes.evalNeckAt(uNeck, 0.006 * S);
        const ruffGeo = makeSmoothBlob(0.052 * S * L.ruffScale, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.05, scaleY: 0.58, scaleZ: 1.35, seed: 31 + idx * 7 });
        const ruffMesh = makeMesh(`cougar_neck_ruff_${idx + 1}`, ruffGeo, matDorsal);
        ruffMesh.position.set(...ruffInfo.localPos);
        ruffInfo.bone.add(ruffMesh);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-50, 50], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('cougar_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(
        headSpec,
        headMesh,
        headPivot,
        { skin: matCoat, primary: matCoat, trim: matDorsal, nostril: matNose, teeth: matClaw, trimDark: matNose },
        { faceHost: headOffset, archetypeRole: 'feline', irisColor: pal.iris, pupilShape: 'slit', browFierceness: 0.45, hasArticulatedJaw: true, fangPairs: 2 }
    );

    // Sculpted feline ears (asymmetric slight battle nick on right ear)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalCreatureHeadPoint(headSpec, 0.24, sgn * 48, -0.008 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earPt, {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 25], z: [-25, 25] }
        }));
        const isNotched = side === 'r' && gearTier >= 1;
        const earH = (isNotched ? 0.068 : 0.078) * S;
        const earOuterGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0.004 * S], [0.032 * S, earH * 0.48], [0.016 * S, earH * 0.88], [0, earH]
        ], 10, [1.0, 1.0, 0.46]);
        const earOuter = makeMesh(`cougar_ear_outer_${side}`, earOuterGeo, matDorsal);
        earOuter.rotation.set(0.18, sgn * 0.22, -sgn * (isNotched ? 0.42 : 0.32));
        earPivot.add(earOuter);

        const earInnerGeo = makeLatheProfile([
            [0, 0.006 * S], [0.022 * S, 0.010 * S], [0.018 * S, earH * 0.52], [0, earH * 0.82]
        ], 8, [0.95, 1.0, 0.34]);
        const earInner = makeMesh(`cougar_ear_inner_${side}`, earInnerGeo, matBelly);
        earInner.position.set(0, 0.002 * S, 0.006 * S);
        earInner.rotation.copy(earOuter.rotation);
        earPivot.add(earInner);
    }

    // Cheek ruffs, cream chin pad & tapered whiskers
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheekPt = evalCreatureHeadPoint(headSpec, 0.42, sgn * 78, -0.004 * S);
        const cheekRuff = makeMesh(
            `cougar_cheek_ruff_${side}`,
            makeSmoothBlob(0.044 * S * L.ruffScale, { wSeg: 8, hSeg: 6, amp: 0.07, scaleX: 0.85, scaleY: 0.78, scaleZ: 1.25, seed: sgn > 0 ? 41 : 47 }),
            matBelly
        );
        cheekRuff.position.set(...cheekPt);
        cheekRuff.rotation.y = sgn * 0.38;
        headOffset.add(cheekRuff);

        for (const [wIdx, wElev] of [[-0.006 * S, -0.06], [0.006 * S, 0.08]].entries()) {
            const wBase = evalCreatureHeadPoint(headSpec, 0.84, sgn * 64, -0.004 * S);
            const whiskerGeo = makeTaperedTube([
                [wBase[0], wBase[1] + wElev[0], wBase[2]],
                [wBase[0] + sgn * 0.045 * S, wBase[1] + wElev[0] + wElev[1] * 0.05 * S, wBase[2] + 0.010 * S],
                [wBase[0] + sgn * 0.092 * S, wBase[1] + wElev[0] - 0.008 * S, wBase[2] - 0.012 * S]
            ], [0.0032 * S, 0.0020 * S, 0.0008 * S], 6, 5);
            headOffset.add(makeMesh(`cougar_whisker_${side}_${wIdx + 1}`, whiskerGeo, matBelly, false));
        }
    }

    const chinPt = evalCreatureHeadPoint(headSpec, 0.84, 180, -0.005 * S);
    const chinFur = makeMesh('cougar_chin_fur', makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, scaleX: 1.08, scaleY: 0.56, scaleZ: 1.15 }), matBelly);
    chinFur.position.set(...chinPt);
    headOffset.add(chinFur);

    // ---- 3. Digitigrade Feline Legs (Front +X/-X, Rear -X/+X/-X Sign Law) ----
    const deg = Math.PI / 180;
    const legDrops = { f: 0, r: 0 };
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
        const totalDrop = (L.hipY + originY - L.footClearY) / Math.max(0.6, cosSum);
        legDrops[prefix] = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.088 : 0.096) * S,
                chubbyFlare: 0.18,
                rJoint: 0.056 * S,
                rEnd: 0.044 * S,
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

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'feline_paw', {
                primary: matCoat, claw: matClaw, pad: matNose
            }, { scale: S * 0.92 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);
        }
    }

    // ---- 4. Long Expressive Dark-Tipped Cougar Tail ----
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        style: 'terrestrial',
        name: 'cougar_tail',
        zAttach: -L.halfL * 0.80,
        points: [
            [0, 0, 0],
            [0, -0.14 * S, -0.24 * S],
            [0, -0.34 * S, -0.50 * S],
            [0, -0.28 * S, -0.76 * S]
        ],
        radii: [0.050 * S, 0.044 * S, 0.040 * S, 0.034 * S],
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-28, 32], y: [-40, 40] } });
    }
    const tailTipCap = makeMesh('cougar_tail_tip', makeSmoothBlob(0.038 * S, { wSeg: 8, hSeg: 6, scaleX: 0.92, scaleY: 0.92, scaleZ: 1.65 }), matDorsal);
    tailTipCap.position.set(0, 0, -0.024 * S);
    tailRes.tipBone.add(tailTipCap);

    // ---- 5. Structure Tiers (Tracker Collar, Battle Scar, Alpine Harness & Asymmetric Roll) ----
    if (gearTier >= 1) {
        const collarInfo = neckRes.evalNeckAt(0.16, 0);
        const rCollar = collarInfo.radius + 0.016 * S;
        const collarGeo = new THREE.TorusGeometry(rCollar, 0.018 * S, 8, 22);
        const collarMesh = markNamedPart(makeMesh('cougar_tracker_collar', collarGeo, matLeather));
        collarMesh.position.set(...collarInfo.localPos);
        collarMesh.rotation.x = Math.PI * 0.36;
        collarInfo.bone.add(collarMesh);

        const buckleMesh = makeMesh('cougar_collar_buckle', makeRoundedBox(0.046 * S, 0.036 * S, 0.022 * S, 0.008 * S, 1, 2.4), matBrass);
        buckleMesh.position.set(collarInfo.localPos[0], collarInfo.localPos[1] - rCollar * 0.82, collarInfo.localPos[2] + rCollar * 0.56);
        collarInfo.bone.add(buckleMesh);

        const rTag = 0.034 * S;
        const tagGeo = makeLatheProfile([
            [0, -0.006 * S], [rTag, -0.006 * S], [rTag, 0.006 * S], [0, 0.006 * S]
        ], 16);
        const tagMesh = makeMesh('cougar_ranger_tag', tagGeo, matBrass);
        tagMesh.position.set(collarInfo.localPos[0], collarInfo.localPos[1] - rCollar * 1.12, collarInfo.localPos[2] + rCollar * 0.62);
        tagMesh.rotation.x = Math.PI * 0.46;
        collarInfo.bone.add(tagMesh);
        mountSurfaceDecal('cougar_tag_emblem', tagMesh, tagDecalMat, [rTag * 1.72, rTag * 1.72], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });

        const collarGem = makeMesh('cougar_collar_beacon', makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6 }), matGem);
        collarGem.position.set(collarInfo.localPos[0] + 0.028 * S, collarInfo.localPos[1] - rCollar * 0.82, collarInfo.localPos[2] + rCollar * 0.58);
        collarInfo.bone.add(collarGem);

        // Hero Asymmetric Accent #1: Right shoulder veteran battle scar
        const scarFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ * 0.52, -0.86, 0.003 * S);
        const scarMesh = makeMesh('cougar_shoulder_scar_r', makeRoundedBox(0.012 * S, 0.088 * S, 0.018 * S, 0.004 * S, 1, 2.2), matScar);
        scarMesh.position.set(...scarFrame.pos);
        scarMesh.rotation.set(0.32, 0, -0.45);
        bodyPivot.add(scarMesh);
    }

    if (gearTier >= 2) {
        const harnessMesh = markNamedPart(makeMesh(
            'cougar_alpine_harness',
            makeConformedSaddlePad(torsoSpec, L.frontZ - 0.14 * S, L.frontZ + 0.08 * S, { segZ: 10, segA: 12, spanAngleDeg: 118, thickness: 0.016 * S, clearance: 0.008 * S }),
            matLeather
        ));
        bodyPivot.add(harnessMesh);

        const dorsalPlatePt = torsoSpec.evalSurfaceAt(L.frontZ - 0.03 * S, 0, 0.026 * S);
        const dorsalPlate = makeMesh('cougar_harness_clasp', makeRoundedBox(0.072 * S, 0.022 * S, 0.095 * S, 0.008 * S, 1, 2.4), matBrass);
        dorsalPlate.position.set(...dorsalPlatePt);
        bodyPivot.add(dorsalPlate);

        const runeCore = makeMesh('cougar_harness_rune', makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, scaleX: 0.9, scaleY: 0.55, scaleZ: 1.25 }), matGem);
        runeCore.position.set(dorsalPlatePt[0], dorsalPlatePt[1] + 0.012 * S, dorsalPlatePt[2]);
        bodyPivot.add(runeCore);

        // Hero Asymmetric Accent #2: Right flank expedition roll + left flank leather pouch
        buildSaddleBedroll('cougar_flank_roll_r', torsoSpec, { cloth: matScar, strap: matLeather, buckle: matBrass }, {
            scale: S * 0.68, zCenter: -0.06 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        const pouchFrame = torsoSpec.evalSurfaceFrameAt(-0.04 * S, 1.08, 0.012 * S);
        const leftPouch = makeMesh('cougar_flank_pouch_l', makeRoundedBox(0.056 * S, 0.095 * S, 0.115 * S, 0.016 * S, 2, 2.4), matLeather);
        leftPouch.position.set(...pouchFrame.pos);
        leftPouch.rotation.set(...pouchFrame.rotLongitudinal);
        bodyPivot.add(leftPouch);

        const pouchClasp = makeMesh('cougar_pouch_clasp_l', makeRoundedBox(0.018 * S, 0.026 * S, 0.032 * S, 0.005 * S, 1, 2.2), matBrass);
        pouchClasp.position.set(pouchFrame.pos[0] + 0.026 * S, pouchFrame.pos[1] - 0.012 * S, pouchFrame.pos[2]);
        bodyPivot.add(pouchClasp);
    }

    // ---- 6. Strongly-Bound Sockets & Colliders ----
    addSocket('head_top', headOffset, [0, 0.115 * S, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthHost = (faceRes && (faceRes.jawHost || faceRes.jawPivot)) || headOffset;
    const mouthAnchor = (faceRes && faceRes.jawMouthAnchorLocal) || [0, -0.042 * S, L.headLen * 0.80];
    addSocket('mouth_fx', mouthHost, mouthAnchor, [0, 0, 0], { accepts: ['vfx_breath'] });

    const backSlotPt = torsoSpec.evalSurfaceAt(0, 0, 0.026 * S);
    addSocket('rider_seat', bodyPivot, backSlotPt, [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('saddlebag_r', bodyPivot, torsoSpec.evalSurfaceAt(-0.06 * S, -1.05, 0.035 * S), [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_cougar_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_cougar_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.hipY - L.footClearY).toFixed(4)),
            frontLegLength: Number(legDrops.f.toFixed(4)),
            rearLegLength: Number(legDrops.r.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            hockHeight: Number((legDrops.r * 0.22 + L.footClearY).toFixed(4))
        }
    });
}