// Asset: ankylosaurus | Pack: dinosaur | OpenPoly3D V1.0 Recipe
// Armored quadrupedal dinosaur with conformed carapace, osteoderms, horned skull & club tail.

export const meta = {
    id: 'ankylosaurus',
    name: 'Ankylosaurus',
    pack: 'dinosaur',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['dinosaur', 'ankylosaurus', 'prehistoric', 'armored', 'quadruped', 'herbivore'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moss_obsidian', options: ['moss_obsidian', 'ochre_canyon', 'volcanic_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 2.10, min: 1.80, max: 2.40, step: 0.10 },
        spikeScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.70, max: 1.35, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Armored Moss Titan', values: { colorway: 'moss_obsidian', accentColor: '', bodyLength: 2.10, spikeScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Juvenile Canyon Anky', values: { colorway: 'ochre_canyon', accentColor: '', bodyLength: 1.80, spikeScale: 0.75, armorTier: 1, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'War-Saddled Behemoth', values: { colorway: 'moss_obsidian', accentColor: '#FF9E2C', bodyLength: 2.40, spikeScale: 1.30, armorTier: 3, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Volcanic Ember Anky', values: { colorway: 'volcanic_ash', accentColor: '#FF9E2C', bodyLength: 2.15, spikeScale: 1.05, armorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Smooth-Backed Grazier', values: { colorway: 'ochre_canyon', accentColor: '#00E5FF', bodyLength: 2.00, spikeScale: 1.20, armorTier: 0, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['triceratops', 'stegosaurus', 'tyrannosaurus_rex', 'prehistoric_fern_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff, buildSaddleBedroll,
        makeSkinnedLimb, makeSculptedPawOrHoof,
        makeCurvedPatch, makeSmoothBlob, makeTaperedTube, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moss_obsidian', 'ochre_canyon', 'volcanic_ash'], 'moss_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.80, 2.40, 2.10);
    const spikeScale = clamp(options.spikeScale, 0.70, 1.35, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, spikeScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        moss_obsidian: { hide: '#4A5D3B', belly: '#B8AD8A', osteo: '#5A5546', horn: '#C9BA96', leather: '#5A3A22', brass: '#D4A24C', core: '#FF9E2C' },
        ochre_canyon: { hide: '#8C5230', belly: '#DEC59E', osteo: '#6B4229', horn: '#DFCFAF', leather: '#4B2E1B', brass: '#C89B45', core: '#00E5FF' },
        volcanic_ash: { hide: '#3A3E46', belly: '#7B7E85', osteo: '#292C33', horn: '#9CA3AF', leather: '#3B2820', brass: '#B68A42', core: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.moss_obsidian;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.62 * S,
        chestRy: 0.44 * S,
        hipY: 0.74 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        saddleZ: 0.04 * S,
        headLen: 0.56 * S,
        neckH: 0.22 * S,
        neckFwd: 0.34 * S,
        tailLen: 1.54 * S,
        rClub: 0.19 * S * spikeScale
    });

    const matHide = makeMat('mat_anky_hide', 'organic_skin', { color: pal.hide, roughness: 0.54, metalness: 0.02, microKind: 'scales' });
    const matBelly = makeMat('mat_anky_belly', 'organic_skin', { color: pal.belly, roughness: 0.62, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matOsteo = makeMat('mat_anky_osteoderm', 'stone_mineral', { color: pal.osteo, roughness: 0.84, metalness: 0.04, microKind: 'horn_bone' });
    const matHorn = makeMat('mat_anky_horn', 'secondary_trim', { color: pal.horn, roughness: 0.66, metalness: 0.04, microKind: 'horn_bone' });
    const matLeather = makeMat('mat_anky_leather', 'cloth_accent', { color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_anky_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_anky_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.18,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moss_obsidian;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_anky_hide) matByName.mat_anky_hide.color.set(p.hide);
        if (matByName.mat_anky_belly) matByName.mat_anky_belly.color.set(p.belly);
        if (matByName.mat_anky_osteoderm) matByName.mat_anky_osteoderm.color.set(p.osteo);
        if (matByName.mat_anky_horn) matByName.mat_anky_horn.color.set(p.horn);
        if (matByName.mat_anky_leather) matByName.mat_anky_leather.color.set(p.leather);
        if (matByName.mat_anky_brass) matByName.mat_anky_brass.color.set(p.brass);
        if (matByName.mat_anky_core) {
            matByName.mat_anky_core.color.set(cHex);
            setDayEmissive(matByName.mat_anky_core, cHex, 0.18);
            setNightEmissive(matByName.mat_anky_core, cHex, 1.35);
        }
    });

    const deg = Math.PI / 180;
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-14, 14], y: [-28, 28], z: [-10, 10] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.98, 0.88, 0.05 * S, {
        dorsalRidge: 0.06,
        sternalKeel: 0.08,
        bellyFlat: 0.28,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.08, flankTuck: 0.05, haunchFlare: 0.16 }
    });
    const torsoMesh = markNamedPart(makeMesh('anky_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 18 }), matHide));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const carapaceGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.72, L.halfL * 0.70, {
        segZ: 10, segA: 14, spanAngleDeg: 142, thickness: 0.032 * S, clearance: 0.008 * S
    });
    const carapaceMesh = markNamedPart(makeMesh('anky_carapace_shell', carapaceGeo, matOsteo));
    bodyPivot.add(carapaceMesh);

    for (let i = 0; i < 4; i++) {
        const zB = (-0.54 + i * 0.36) * L.halfL;
        const sB = torsoSpec.evalAtZ(zB);
        const bellyGeo = makeCurvedPatch(sB.rx * 1.15, L.halfL * 0.34, 0.020 * S, 0.85, 0.15, { segX: 6, segY: 3, oval: 0.25 });
        const bellyPatch = makeMesh(`anky_belly_scute_${i + 1}`, bellyGeo, matBelly);
        bellyPatch.position.set(0, sB.botY + 0.012 * S, zB);
        bellyPatch.rotation.x = Math.PI * 0.5;
        bodyPivot.add(bellyPatch);
    }

    for (const [tag, sSlice, zPos, rScale] of [['front', sFront, L.frontZ, 1.0], ['rear', sRear, L.rearZ, 1.12]]) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const muscleGeo = makeSmoothBlob(0.22 * S * rScale, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.72, scaleY: 1.05, scaleZ: 1.18, seed: iHash(tag, side) });
            const muscleMesh = makeMesh(`anky_${tag}_haunch_${side}`, muscleGeo, matHide);
            muscleMesh.position.set(sgn * (sSlice.rx * 0.74), sSlice.cy - sSlice.ry * 0.12, zPos);
            bodyPivot.add(muscleMesh);
        }
    }

    function iHash(a, b) {
        return a.length * 17 + b.charCodeAt(0);
    }

    if (armorTier >= 1) {
        const zRows = [-0.62, -0.34, 0.32, 0.58];
        const rowAnglesDeg = [24, 54];
        let scuteIdx = 0;
        for (const zFrac of zRows) {
            const zS = zFrac * L.halfL;
            for (const angDeg of rowAnglesDeg) {
                for (const side of ['l', 'r']) {
                    const sgn = side === 'l' ? 1 : -1;
                    if (Math.abs(zS - L.saddleZ) <= 0.18 * S && angDeg < 40) continue;
                    scuteIdx++;
                    const frame = torsoSpec.evalSurfaceFrameAt(zS, sgn * angDeg * deg, 0.022 * S);
                    const isInner = angDeg < 35;
                    const rScute = (isInner ? 0.075 : 0.092) * S * (0.85 + 0.20 * spikeScale);
                    const scuteGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rScute, {
                        wSeg: 6, hSeg: 5, amp: 0.08, scaleX: 0.92, scaleY: 0.68 * spikeScale, scaleZ: 1.38, seed: 30 + scuteIdx
                    })), 0.16);
                    const scuteMesh = makeMesh(`anky_osteoderm_${scuteIdx}`, scuteGeo, matOsteo);
                    scuteMesh.position.set(...frame.pos);
                    scuteMesh.rotation.set(frame.rotLongitudinal[0] + (rand() - 0.5) * 0.06, frame.rotLongitudinal[1], frame.rotLongitudinal[2] - sgn * angDeg * deg * 0.78);
                    bodyPivot.add(scuteMesh);
                }
            }
        }

        const flankZFracs = [-0.56, -0.22, 0.16, 0.50];
        for (let i = 0; i < flankZFracs.length; i++) {
            const zF = flankZFracs[i] * L.halfL;
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const isChipped = side === 'r' && i === 1;
                const spLen = (isChipped ? 0.14 : 0.25 + (i === 1 || i === 2 ? 0.05 : 0)) * S * spikeScale;
                const frame = torsoSpec.evalSurfaceFrameAt(zF, sgn * 84 * deg, -0.022 * S);
                const pts = [
                    [0, 0, 0],
                    [sgn * spLen * 0.52, spLen * 0.10, -spLen * 0.18],
                    [sgn * spLen, spLen * 0.16, -spLen * 0.42]
                ];
                const spikeGeo = makeTaperedTube(pts, [0.068 * S, 0.042 * S, isChipped ? 0.026 * S : 0.010 * S], 6, 6, { capEnds: true });
                const spikeMesh = makeMesh(`anky_flank_spike_${side}_${i + 1}`, spikeGeo, matHorn);
                spikeMesh.position.set(...frame.pos);
                bodyPivot.add(spikeMesh);
            }
        }
    }

    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: 0.42 * S,
        craniumH: 0.28 * S,
        snoutW: 0.25 * S,
        snoutH: 0.15 * S,
        snoutDrop: 0.04 * S,
        browRidge: 0.16,
        cheekboneFlare: 0.18
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matHide, {
        scale: S,
        name: 'anky_neck',
        zNeck: L.halfL * 0.80,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: Math.max(0.22 * S, L.chestRy * 0.50),
        rMid: 0.19 * S,
        rTip: 0.15 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    if (armorTier >= 2) {
        for (const [idx, uNeck] of [[1, 0.26], [2, 0.60]]) {
            const nTop = neckRes.evalNeckAt(uNeck, 0.010 * S);
            const ringGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.32 * S, 0.065 * S * spikeScale, 0.11 * S, 0.022 * S, 1, 2.2)), 0.14);
            const ringMesh = makeMesh(`anky_neck_ring_${idx}`, ringGeo, matOsteo);
            ringMesh.position.set(...nTop.localPos);
            nTop.bone.add(ringMesh);
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const nSpikeGeo = makeTaperedTube(
                    [[0, 0, 0], [sgn * 0.10 * S * spikeScale, 0.04 * S * spikeScale, -0.05 * S]],
                    [0.036 * S, 0.008 * S], 5, 6, { capEnds: true }
                );
                const nSpike = makeMesh(`anky_neck_spike_${idx}_${side}`, nSpikeGeo, matHorn);
                nSpike.position.set(nTop.localPos[0] + sgn * 0.13 * S, nTop.localPos[1], nTop.localPos[2]);
                nTop.bone.add(nSpike);
            }
            const nBot = neckRes.evalNeckSurfaceAt(uNeck, Math.PI, 0.004 * S);
            const throatGeo = makeRoundedBox(0.20 * S, 0.032 * S, 0.095 * S, 0.012 * S, 1, 2.3);
            const throatPlate = makeMesh(`anky_throat_plate_${idx}`, throatGeo, matBelly);
            throatPlate.position.set(...nBot.localPos);
            throatPlate.rotation.x = nBot.rotX;
            nBot.bone.add(throatPlate);
        }
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 26], y: [-38, 38], z: [-15, 15] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('anky_head', makeCreatureHeadLoft(headSpec), matHide));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(
        headSpec, headMesh, headPivot,
        { skin: matHide, trim: matOsteo, horn: matHorn, trimDark: matOsteo },
        { faceHost: headOffset, archetypeRole: 'draconic', irisColor: coreHex, pupilShape: 'slit', hasArticulatedJaw: true, jawOpenRatio: 0.0, fangPairs: 0 }
    );

    const skullArmorGeo = makeConformedHeadArmor(headSpec, {
        tStart: 0.08, tEnd: 0.88, spanAngleDeg: 74, thickness: 0.022 * S, clearance: 0.012 * S, crestHeight: 0.018 * S
    });
    headOffset.add(markNamedPart(makeMesh('anky_skull_armor', skullArmorGeo, matOsteo)));

    const browPt = evalCreatureHeadPoint(headSpec, 0.42, 0, 0.058 * S);
    const browGemGeo = makeRoundedBox(0.052 * S, 0.032 * S, 0.068 * S, 0.012 * S, 1, 2.4);
    const browGem = makeMesh('anky_brow_crest_gem', browGemGeo, matCore);
    browGem.position.set(...browPt);
    headOffset.add(browGem);

    if (armorTier >= 2) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const asymLen = side === 'l' ? 1.12 : 0.94;
            const sqPt = evalCreatureHeadPoint(headSpec, 0.16, sgn * 52, -0.018 * S);
            const sqLen = 0.22 * S * spikeScale * asymLen;
            const sqGeo = makeTaperedTube(
                [[0, 0, 0], [sgn * sqLen * 0.55, sqLen * 0.34, -sqLen * 0.45], [sgn * sqLen * 0.96, sqLen * 0.46, -sqLen * 0.82]],
                [0.062 * S, 0.038 * S, 0.010 * S], 6, 6, { capEnds: true }
            );
            const sqHorn = makeMesh(`anky_squamosal_horn_${side}`, sqGeo, matHorn);
            sqHorn.position.set(...sqPt);
            headOffset.add(sqHorn);

            const jgPt = evalCreatureHeadPoint(headSpec, 0.24, sgn * 84, -0.016 * S);
            const jgLen = 0.16 * S * spikeScale;
            const jgGeo = makeTaperedTube(
                [[0, 0, 0], [sgn * jgLen * 0.65, -jgLen * 0.18, -jgLen * 0.38], [sgn * jgLen, -jgLen * 0.24, -jgLen * 0.62]],
                [0.052 * S, 0.030 * S, 0.009 * S], 5, 6, { capEnds: true }
            );
            const jgHorn = makeMesh(`anky_jugal_horn_${side}`, jgGeo, matHorn);
            jgHorn.position.set(...jgPt);
            headOffset.add(jgHorn);
        }
    }

    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 38;
        const ankleX = isFront ? 4 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.20;
        const totalDrop = (L.hipY + originY - 0.055 * S) / Math.max(0.6, cosSum);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matHide, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.155 : 0.172) * S,
                rJoint: (isFront ? 0.112 : 0.122) * S,
                rEnd: 0.092 * S,
                chubbyFlare: 0.22,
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

            const foot = makeSculptedPawOrHoof(`foot_${prefix}${side}`, 'dino_three_toe', {
                primary: matHide, claw: matHorn, pad: matBelly
            }, { scale: S * 1.25 });
            foot.position.set(...leg.footLocalPos);
            foot.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(foot);

            if (armorTier >= 2) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.80,
                    clearance: 0.012 * S, flareTop: 0.010 * S, flareBot: 0.006 * S, radialSeg: 10
                });
                const greave = makeMesh(`anky_greave_${prefix}${side}`, greaveGeo, matOsteo);
                leg.lowerAttachFrame.add(greave);
            }
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matHide, {
        scale: S,
        style: 'terrestrial',
        name: 'anky_tail',
        zAttach: -L.halfL * 0.80,
        points: [
            [0, 0, 0],
            [0, -0.05 * S, -L.tailLen * 0.34],
            [0, -0.07 * S, -L.tailLen * 0.68],
            [0, -0.01 * S, -L.tailLen]
        ],
        radii: [0.22 * S, 0.145 * S, 0.095 * S, 0.076 * S],
        boneCount: 3,
        bonePrefix: 'tail',
        limitsDeg: { x: [-15, 18], y: [-45, 45] }
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-15, 18], y: [-45, 45] } });
    }

    if (armorTier >= 1) {
        for (let i = 0; i < 2; i++) {
            const tBone = tailRes.bones[i];
            const tPlateGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox((0.20 - i * 0.05) * S, 0.055 * S * spikeScale, 0.14 * S, 0.018 * S, 1, 2.2)), 0.15);
            const tPlate = makeMesh(`anky_tail_scute_${i + 1}`, tPlateGeo, matOsteo);
            tPlate.position.set(0, (0.12 - i * 0.03) * S, -0.18 * S);
            tBone.add(tPlate);
        }
    }

    const clubGroup = tailRes.tipBone;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const lobeGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rClub, {
            wSeg: 9, hSeg: 7, amp: 0.09, scaleX: 0.84, scaleY: 0.72, scaleZ: 1.42, seed: side === 'l' ? 71 : 83
        })), 0.18);
        const lobeMesh = markNamedPart(makeMesh(`anky_tail_club_${side}`, lobeGeo, matHorn));
        lobeMesh.position.set(sgn * (L.rClub * 0.56), 0.01 * S, -L.rClub * 0.72);
        clubGroup.add(lobeMesh);
    }
    const clubKeelGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rClub * 0.72, {
        wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.92, scaleY: 0.65, scaleZ: 1.55, seed: 97
    })), 0.16);
    const clubKeel = makeMesh('anky_tail_club_keel', clubKeelGeo, matOsteo);
    clubKeel.position.set(0, 0.02 * S, -L.rClub * 0.85);
    clubGroup.add(clubKeel);

    const clubBandGeo = makeRoundedBox(0.19 * S, 0.16 * S, 0.075 * S, 0.026 * S, 1, 2.4);
    const clubBand = makeMesh('anky_tail_club_band', clubBandGeo, matBrass);
    clubBand.position.set(0, 0, 0.04 * S);
    clubBand.rotation.z = 0.12;
    clubGroup.add(clubBand);

    const clubStudGeo = makeRoundedBox(0.064 * S, 0.042 * S, 0.088 * S, 0.014 * S, 1, 2.3);
    const clubStud = makeMesh('anky_tail_club_core', clubStudGeo, matCore);
    clubStud.position.set(0, L.rClub * 0.56, -L.rClub * 0.78);
    clubGroup.add(clubStud);

    if (armorTier >= 3) {
        const saddlePadGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.26 * S, L.saddleZ + 0.24 * S, {
            segZ: 8, segA: 10, spanAngleDeg: 108, thickness: 0.024 * S, clearance: 0.046 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('anky_war_saddle', saddlePadGeo, matLeather)));

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.22 * S, 0, 0.076 * S);
        const cantleGeo = makeRoundedBox(0.36 * S, 0.09 * S, 0.065 * S, 0.022 * S, 1, 2.3);
        const cantleMesh = makeMesh('anky_saddle_cantle', cantleGeo, matBrass);
        cantleMesh.position.set(...cantlePt);
        bodyPivot.add(cantleMesh);

        buildSaddleBedroll('anky_bedroll_r', torsoSpec, { cloth: matLeather, strap: matHorn, buckle: matBrass }, {
            scale: S, zCenter: L.saddleZ - 0.30 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, (armorTier >= 3 ? 0.078 : 0.048) * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bagPt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.14 * S, sgn * 66 * deg, 0.042 * S);
        addSocket(`saddlebag_${side}`, bodyPivot, bagPt, [0, sgn * Math.PI * 0.5, 0], { accepts: ['pickup', 'prop_small'] });
    }
    const headTopPt = evalCreatureHeadPoint(headSpec, 0.34, 0, 0.056 * S);
    addSocket('head_top', headOffset, headTopPt, [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthParent = (faceRes && faceRes.jawHost) ? faceRes.jawHost : headOffset;
    const mouthPos = (faceRes && faceRes.jawMouthAnchorLocal) ? faceRes.jawMouthAnchorLocal : [0, -0.05 * S, L.headLen * 0.78];
    addSocket('mouth_fx', mouthParent, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_anky_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headOffset, { name: 'col_anky_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });
    addAutoCollider(clubGroup, { name: 'col_anky_club', type: 'sphere', parentNode: tailRes.tipBone, layer: 'creature' });

    const frontLegLen = Number((L.hipY + (sFront.cy - sFront.ry * 0.20) - 0.055 * S).toFixed(4));
    const rearLegLen = Number((L.hipY + (sRear.cy - sRear.ry * 0.20) - 0.055 * S).toFixed(4));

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
            frontLegLength: frontLegLen,
            rearLegLength: rearLegLen,
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}