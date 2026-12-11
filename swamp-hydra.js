// Asset: swamp_hydra | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Multi-segmented serpentine-necked Swamp Hydra (Quadruped Kaiju Beast)
export const meta = {
    id: 'swamp_hydra',
    name: 'Swamp Hydra with Multi-Segmented Necks',
    pack: 'mecha_kaiju',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['boss_creature', 'multi_head_breath', 'equippable_sockets'],
    sceneTags: ['hydra', 'swamp', 'kaiju', 'dragon', 'monster', 'reptile', 'boss'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'marsh_emerald', options: ['marsh_emerald', 'peat_ochre', 'abyssal_bog'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        neckCount: { type: 'number', group: 'structure', default: 3, min: 3, max: 5, step: 2 },
        crestTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 2, step: 1 },
        neckLength: { type: 'number', group: 'proportion', default: 0.86, min: 0.72, max: 1.04, step: 0.04 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Marsh Emerald Hydra', values: { colorway: 'marsh_emerald', accentColor: '', neckCount: 3, crestTier: 2, neckLength: 0.86, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Bog Hatchling', values: { colorway: 'peat_ochre', accentColor: '', neckCount: 3, crestTier: 0, neckLength: 0.72, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Five-Headed Elder Hydra', values: { colorway: 'marsh_emerald', accentColor: '', neckCount: 5, crestTier: 2, neckLength: 1.04, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Abyssal Venom Hydra', values: { colorway: 'abyssal_bog', accentColor: '#00E5FF', neckCount: 3, crestTier: 2, neckLength: 0.90, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Peat Quinquephalus', values: { colorway: 'peat_ochre', accentColor: '#FF9E2C', neckCount: 5, crestTier: 1, neckLength: 0.82, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['swamp_cypress_tree', 'bog_witch_cauldron', 'marsh_hunter_harpoon', 'toxic_slime_pool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, makeStrutBetween,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
        buildCreatureFacialFeatures, buildCreatureNeck, buildCreatureTail,
        makeSkinnedLimb, makeSkinnedTube, makeSculptedPawOrHoof, blendSeamNormals,
        makeRoundedBox, makeBeveledExtrude, makeCurvedPatch, makeSmoothBlob, makeTaperedTube, makeLatheProfile,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['marsh_emerald', 'peat_ochre', 'abyssal_bog'], 'marsh_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rawNeckCount = clampInt(options.neckCount, 3, 5, 3);
    const neckCount = rawNeckCount >= 4 ? 5 : 3;
    const crestTier = clampInt(options.crestTier, 0, 2, 2);
    const neckLength = clamp(options.neckLength, 0.72, 1.04, 0.86);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, neckCount, crestTier, neckLength, nightMode, scale: S });

    const PALETTES = {
        marsh_emerald: { scales: '#2F5B43', belly: '#B8B07C', horn: '#3E3A2F', moss: '#4C7A34', bronze: '#9E7A42', venom: '#7CFF3B' },
        peat_ochre: { scales: '#5C4A2F', belly: '#D4BE8D', horn: '#342A21', moss: '#5E7330', bronze: '#B07B3C', venom: '#FF9E2C' },
        abyssal_bog: { scales: '#243447', belly: '#7E8E9B', horn: '#232730', moss: '#2E5B55', bronze: '#82909E', venom: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.marsh_emerald;
    const venomHex = resolveHex(accentColor, pal.venom);

    const L = strictLayout({
        S,
        len: 1.66 * S,
        halfL: 0.83 * S,
        chestRx: 0.37 * S,
        chestRy: 0.33 * S,
        hipY: 0.72 * S,
        frontZ: 0.48 * S,
        rearZ: -0.50 * S,
        saddleZ: 0.04 * S,
        neckH: neckLength * S,
        neckFwd: neckLength * 0.56 * S,
        headLen: 0.44 * S,
        tailLen: 1.48 * S,
        neckCount,
        crestTier
    });

    const matScales = makeMat('mat_hydra_scales', 'organic_skin', {
        color: pal.scales, roughness: 0.48, metalness: 0.04, microKind: 'scales', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_hydra_belly', 'secondary_trim', {
        color: pal.belly, roughness: 0.64, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matHorn = makeMat('mat_hydra_horn', 'stone_mineral', {
        color: pal.horn, roughness: 0.72, metalness: 0.04, microKind: 'horn_bone'
    });
    const matMoss = makeMat('mat_hydra_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.88, metalness: 0.0, microKind: 'bark'
    });
    const matBronze = makeMat('mat_hydra_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matVenom = makeMat('mat_hydra_venom', 'emissive_core', {
        color: venomHex, roughness: 0.12, metalness: 0.08,
        emissive: venomHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: venomHex, dayEmissiveIntensity: 0.28,
        nightEmissive: venomHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.marsh_emerald;
        const v = rHex(applied.accentColor, p.venom);
        if (matByName.mat_hydra_scales) matByName.mat_hydra_scales.color.set(p.scales);
        if (matByName.mat_hydra_belly) matByName.mat_hydra_belly.color.set(p.belly);
        if (matByName.mat_hydra_horn) matByName.mat_hydra_horn.color.set(p.horn);
        if (matByName.mat_hydra_moss) matByName.mat_hydra_moss.color.set(p.moss);
        if (matByName.mat_hydra_bronze) matByName.mat_hydra_bronze.color.set(p.bronze);
        if (matByName.mat_hydra_venom) {
            matByName.mat_hydra_venom.color.set(v);
            setDayEmissive(matByName.mat_hydra_venom, v, 0.28);
            setNightEmissive(matByName.mat_hydra_venom, v, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-35, 35], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.90, 0.96, 0.03 * S, {
        dorsalRidge: 0.10,
        sternalKeel: 0.06,
        bellyFlat: 0.18,
        muscleProfile: { pectoralBulge: 0.16, ribFluting: 0.08, flankTuck: 0.10, haunchFlare: 0.18 }
    });
    const torsoMesh = markNamedPart(makeMesh('hydra_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 14, radialSeg: 12 }), matScales));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Ventral armored belly scutes along torso
    const scuteCount = 6;
    for (let i = 0; i < scuteCount; i++) {
        const u = i / (scuteCount - 1);
        const zPos = -L.halfL * 0.68 + u * (L.halfL * 1.36);
        const sl = torsoSpec.evalAtZ(zPos);
        const scuteGeo = makeCurvedPatch(sl.rx * 1.18, 0.17 * S, 0.022 * S, 1.35 / S, 0.25 / S, { segX: 6, segY: 3, oval: 0.35 });
        const scute = makeMesh(`hydra_belly_scute_${i}`, scuteGeo, matBelly);
        scute.position.set(0, sl.botY + 0.012 * S, zPos);
        scute.rotation.x = Math.PI * 0.5;
        bodyPivot.add(scute);
        scuteGeo.dispose();
    }

    // Muscular shoulder and haunch mounds blended into torso
    bodyPivot.updateMatrixWorld(true);
    for (const [tag, zMound, slMound, rMound] of [['sh', L.frontZ * 0.94, sFront, 0.185 * S], ['hp', L.rearZ * 0.94, sRear, 0.205 * S]]) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const mGeo = makeSmoothBlob(rMound, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.2, scaleX: 0.82, scaleY: 1.05, scaleZ: 1.18, seed: sgn * 13 + (tag === 'sh' ? 5 : 19) });
            const mound = makeMesh(`hydra_muscle_${tag}_${side}`, mGeo, matScales);
            mound.position.set(sgn * (slMound.rx * 0.72), slMound.cy - slMound.ry * 0.14, zMound);
            bodyPivot.add(mound);
            mound.updateMatrixWorld(true);
            blendSeamNormals(mound, mound.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.08 * S);
            mGeo.dispose();
        }
    }

    // Dorsal swamp osteoderm ridge plates (strictly respecting rider_seat clearance |z - saddleZ| > 0.14 * S)
    if (crestTier >= 1) {
        const plateZs = [-0.62, -0.44, -0.26, 0.30, 0.48, 0.64];
        const finPts = [[0, 0], [0.068 * S, 0.018 * S], [0.036 * S, 0.105 * S], [-0.052 * S, 0.072 * S], [-0.078 * S, 0]];
        const finGeo = makeBeveledExtrude(finPts, 0.026 * S, 0.006 * S, { axis: 'x', bevelSegments: 2 });
        for (let i = 0; i < plateZs.length; i++) {
            const zP = plateZs[i] * L.halfL;
            if (Math.abs(zP - L.saddleZ) <= 0.15 * S) continue;
            const topPt = torsoSpec.evalSurfaceAt(zP, 0, -0.014 * S);
            const pScale = 0.85 + 0.25 * Math.sin((i / (plateZs.length - 1)) * Math.PI);
            const plate = makeMesh(`hydra_dorsal_plate_${i}`, finGeo, matHorn);
            plate.position.set(topPt[0], topPt[1], topPt[2]);
            plate.scale.set(pScale, pScale, pScale);
            plate.rotation.y = (rand() - 0.5) * 0.06;
            bodyPivot.add(plate);
        }
        finGeo.dispose();
    }

    // Helper: attach segmented collar rings, venom sacs, and dorsal frill fins along a neck bone
    const addNeckSegmentDetails = (bone, segIdx, prefix, rSeg, segLen, isCenter) => {
        const ringProfile = [
            [0, -0.024 * S], [rSeg * 1.10, -0.024 * S], [rSeg * 1.24, -0.008 * S],
            [rSeg * 1.26, 0.010 * S], [rSeg * 1.08, 0.026 * S], [0, 0.026 * S]
        ];
        const ringGeo = makeLatheProfile(ringProfile, 10, [1.0, 1.0, 1.08]);
        const ring = makeMesh(`${prefix}_collar_${segIdx}`, ringGeo, matHorn);
        ring.position.set(0, segLen * 0.45, 0);
        ring.rotation.x = 0.24;
        bone.add(ring);
        ringGeo.dispose();

        // Ventral bioluminescent venom gland node
        const sacGeo = makeSmoothBlob(rSeg * 0.34, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.25, scaleY: 0.78, scaleZ: 0.72, seed: 31 + segIdx });
        const sac = makeMesh(`${prefix}_venom_sac_${segIdx}`, sacGeo, matVenom);
        sac.position.set(0, segLen * 0.32, rSeg * 0.92);
        bone.add(sac);
        sacGeo.dispose();

        // Dorsal swamp fin crest on neck segment
        if (crestTier >= 1) {
            const hFin = (isCenter ? 0.095 : 0.078) * S;
            const cPts = [[0, 0], [0.045 * S, 0.015 * S], [0.022 * S, hFin], [-0.042 * S, hFin * 0.65], [-0.056 * S, 0]];
            const cGeo = makeBeveledExtrude(cPts, 0.018 * S, 0.004 * S, { axis: 'x', bevelSegments: 2 });
            const cFin = makeMesh(`${prefix}_fin_${segIdx}`, cGeo, crestTier >= 2 ? matMoss : matHorn);
            cFin.position.set(0, segLen * 0.56, -rSeg * 0.84);
            cFin.rotation.x = -0.35;
            bone.add(cFin);
            cGeo.dispose();
        }
    };

    // Helper: sculpt draconic horns and brow crests on any hydra head
    const addHydraHeadHorns = (hSpec, hOffset, tag, scaleMult) => {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const basePt = evalCreatureHeadPoint(hSpec, 0.26, sgn * 36, -0.012 * S);
            const hornPts = [
                basePt,
                [basePt[0] + sgn * 0.075 * S * scaleMult, basePt[1] + 0.085 * S * scaleMult, basePt[2] - 0.11 * S * scaleMult],
                [basePt[0] + sgn * 0.115 * S * scaleMult, basePt[1] + 0.155 * S * scaleMult, basePt[2] - 0.23 * S * scaleMult]
            ];
            const hornGeo = makeTaperedTube(hornPts, [0.032 * S * scaleMult, 0.020 * S * scaleMult, 0.005 * S * scaleMult], 8, 6);
            hOffset.add(makeMesh(`hydra_horn_${tag}_${side}`, hornGeo, matHorn));
            hornGeo.dispose();

            if (crestTier >= 1) {
                const cheekPt = evalCreatureHeadPoint(hSpec, 0.36, sgn * 72, -0.010 * S);
                const frillPts = [
                    cheekPt,
                    [cheekPt[0] + sgn * 0.062 * S * scaleMult, cheekPt[1] - 0.018 * S * scaleMult, cheekPt[2] - 0.075 * S * scaleMult],
                    [cheekPt[0] + sgn * 0.095 * S * scaleMult, cheekPt[1] - 0.028 * S * scaleMult, cheekPt[2] - 0.145 * S * scaleMult]
                ];
                const frillGeo = makeTaperedTube(frillPts, [0.022 * S * scaleMult, 0.014 * S * scaleMult, 0.004 * S * scaleMult], 6, 6);
                hOffset.add(makeMesh(`hydra_cheek_spine_${tag}_${side}`, frillGeo, matHorn));
                frillGeo.dispose();
            }
        }
        // Subtle glowing brow venom gland
        const browPt = evalCreatureHeadPoint(hSpec, 0.44, 0, 0.004 * S);
        const gemGeo = makeRoundedBox(0.032 * S * scaleMult, 0.022 * S * scaleMult, 0.042 * S * scaleMult, 0.008 * S, 1, 2.4);
        const gem = makeMesh(`hydra_brow_gland_${tag}`, gemGeo, matVenom);
        gem.position.set(browPt[0], browPt[1], browPt[2]);
        hOffset.add(gem);
        gemGeo.dispose();
    };

    // 1. CENTER HERO NECK & HEAD (Canonical neck_pivot -> head_pivot -> jaw_pivot)
    const centerHeadSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: 0.22 * S,
        craniumH: 0.20 * S,
        snoutW: 0.125 * S,
        snoutH: 0.11 * S,
        snoutDrop: 0.018 * S,
        browRidge: 0.024 * S
    };
    const centerNeckRes = buildCreatureNeck(torsoSpec, bodyPivot, matScales, {
        scale: S,
        name: 'hydra_neck_c',
        pivotName: 'neck_pivot',
        bonePrefix: 'neck',
        zNeck: L.halfL * 0.78,
        neckH: L.neckH * 1.12,
        neckFwd: L.neckFwd,
        rBase: 0.165 * S,
        rMid: 0.125 * S,
        rTip: 0.092 * S,
        craniumW: centerHeadSpec.craniumW,
        craniumH: centerHeadSpec.craniumH,
        boneCount: 3,
        limitsDeg: { x: [-30, 35], y: [-45, 45], z: [-25, 25] }
    });

    // Center neck segmented collars, ventral throat plates, and dorsal fins via evalNeckAt / evalNeckSurfaceAt
    for (let sIdx = 0; sIdx < 3; sIdx++) {
        const u = 0.20 + sIdx * 0.28;
        const nDorsal = centerNeckRes.evalNeckAt(u, -0.008 * S);
        const nVentral = centerNeckRes.evalNeckSurfaceAt(u, Math.PI, -0.006 * S);

        const ringProfile = [
            [0, -0.022 * S], [nDorsal.radius * 1.08, -0.022 * S], [nDorsal.radius * 1.24, 0],
            [nDorsal.radius * 1.08, 0.022 * S], [0, 0.022 * S]
        ];
        const ringGeo = makeLatheProfile(ringProfile, 10, [1.02, 1.0, 1.06]);
        const ring = makeMesh(`neck_c_ring_${sIdx}`, ringGeo, matHorn);
        ring.position.set(nDorsal.localPos[0], nDorsal.localPos[1], nDorsal.localPos[2]);
        ring.rotation.x = nVentral.rotX * 0.45;
        nDorsal.bone.add(ring);
        ringGeo.dispose();

        const throatGeo = makeCurvedPatch(nVentral.radius * 1.32, 0.12 * S, 0.018 * S, 1.5 / S, 0.2 / S, { segX: 6, segY: 3, oval: 0.3 });
        const throat = makeMesh(`neck_c_throat_${sIdx}`, throatGeo, matBelly);
        throat.position.set(nVentral.localPos[0], nVentral.localPos[1], nVentral.localPos[2]);
        throat.rotation.x = nVentral.rotX;
        nVentral.bone.add(throat);
        throatGeo.dispose();

        const sacGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.3, scaleY: 0.72, scaleZ: 0.68, seed: 40 + sIdx });
        const sac = makeMesh(`neck_c_venom_${sIdx}`, sacGeo, matVenom);
        sac.position.set(nVentral.localPos[0], nVentral.localPos[1] - 0.012 * S, nVentral.localPos[2] + 0.014 * S);
        nVentral.bone.add(sac);
        sacGeo.dispose();

        if (crestTier >= 1) {
            const fPts = [[0, 0], [0.048 * S, 0.014 * S], [0.020 * S, 0.105 * S], [-0.044 * S, 0.068 * S], [-0.058 * S, 0]];
            const fGeo = makeBeveledExtrude(fPts, 0.020 * S, 0.004 * S, { axis: 'x', bevelSegments: 2 });
            const fin = makeMesh(`neck_c_dorsal_fin_${sIdx}`, fGeo, crestTier >= 2 ? matMoss : matHorn);
            fin.position.set(nDorsal.localPos[0], nDorsal.localPos[1], nDorsal.localPos[2]);
            fin.rotation.x = -0.28;
            nDorsal.bone.add(fin);
            fGeo.dispose();
        }
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', centerNeckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-45, 45], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('hydra_head_c', makeCreatureHeadLoft(centerHeadSpec), matScales));
    headOffset.add(headMesh);
    const centerFaceRes = buildCreatureFacialFeatures(centerHeadSpec, headMesh, headPivot, {
        skin: matScales, trim: matHorn, teeth: matBelly
    }, {
        faceHost: headOffset, archetypeRole: 'draconic', irisColor: venomHex,
        pupilShape: 'slit', hasArticulatedJaw: true, fangPairs: 3
    });
    addHydraHeadHorns(centerHeadSpec, headOffset, 'c', 1.0);

    // 2. FLANKING MULTI-SEGMENTED SERPENTINE NECKS (l1/r1 always; l2/r2 when neckCount === 5)
    const flankConfigs = [
        { tag: 'l1', sgn: 1, zFrac: 0.72, xFrac: 0.56, yFrac: 0.24, spreadX: 0.44, riseY: 0.88, reachZ: 0.58, yawDeg: 26, pitchDeg: 14, rollDeg: -10, headScale: 0.90 },
        { tag: 'r1', sgn: -1, zFrac: 0.72, xFrac: 0.56, yFrac: 0.24, spreadX: 0.44, riseY: 0.84, reachZ: 0.54, yawDeg: -28, pitchDeg: 18, rollDeg: 12, headScale: 0.90 }
    ];
    if (neckCount >= 5) {
        flankConfigs.push(
            { tag: 'l2', sgn: 1, zFrac: 0.58, xFrac: 0.78, yFrac: 0.08, spreadX: 0.74, riseY: 0.56, reachZ: 0.42, yawDeg: 46, pitchDeg: 10, rollDeg: -14, headScale: 0.80 },
            { tag: 'r2', sgn: -1, zFrac: 0.58, xFrac: 0.78, yFrac: 0.08, spreadX: 0.74, riseY: 0.52, reachZ: 0.46, yawDeg: -48, pitchDeg: 14, rollDeg: 14, headScale: 0.80 }
        );
    }

    const deg = Math.PI / 180;
    for (const cfg of flankConfigs) {
        const zRoot = L.halfL * cfg.zFrac;
        const slRoot = torsoSpec.evalAtZ(zRoot);
        const rootPos = [cfg.sgn * slRoot.rx * cfg.xFrac, slRoot.cy + slRoot.ry * cfg.yFrac, zRoot - 0.04 * S];
        const fNeckPivot = markNamedPart(makeBonePivot(`neck_${cfg.tag}_pivot`, bodyPivot, rootPos, {
            role: 'neck_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-28, 32], y: [-45, 45], z: [-25, 25] }
        }));

        const nH = L.neckH * cfg.riseY;
        const nX = cfg.sgn * L.neckH * cfg.spreadX;
        const nZ = L.neckH * cfg.reachZ;
        const sCurvePts = [
            [0, -0.02 * S, -0.04 * S],
            [nX * 0.45, nH * 0.34, nZ * 0.28],
            [nX * 0.88, nH * 0.76, nZ * 0.52],
            [nX * 1.02, nH * 0.96, nZ * 0.96]
        ];
        const rBase = 0.132 * S * cfg.headScale;
        const rMid = 0.098 * S * cfg.headScale;
        const rTip = 0.074 * S * cfg.headScale;
        const fNeckRig = makeSkinnedTube(`hydra_neck_${cfg.tag}`, sCurvePts, [rBase, rMid, rMid * 0.90, rTip], matScales, {
            boneCount: 3, bonePrefix: `neck_${cfg.tag}`, parent: fNeckPivot,
            tubularSeg: 12, radialSeg: 8, normalHint: [0, 1, 0]
        });
        for (const b of fNeckRig.bones) {
            registerJoint(b, { role: 'neck_segment', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-22, 22], y: [-28, 28], z: [-18, 18] } });
        }

        // Segmented neck collars & venom sacs on bones[0] and bones[1]
        const segLen = Math.hypot(nX, nH, nZ) / 3.0;
        addNeckSegmentDetails(fNeckRig.bones[0], 0, `neck_${cfg.tag}`, rBase * 0.95, segLen, false);
        addNeckSegmentDetails(fNeckRig.bones[1], 1, `neck_${cfg.tag}`, rMid * 0.96, segLen, false);

        const fHeadSpec = {
            headProfile: 'draconic',
            headLen: L.headLen * cfg.headScale,
            craniumW: 0.21 * S * cfg.headScale,
            craniumH: 0.19 * S * cfg.headScale,
            snoutW: 0.118 * S * cfg.headScale,
            snoutH: 0.105 * S * cfg.headScale,
            snoutDrop: 0.016 * S * cfg.headScale,
            browRidge: 0.022 * S * cfg.headScale
        };
        const fHeadPivot = markNamedPart(makeBonePivot(`head_${cfg.tag}_pivot`, fNeckRig.tipBone, [0, 0, 0], {
            role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-28, 30], y: [-40, 40], z: [-20, 20] }
        }));
        const fHeadOffset = makeBoneOffset(
            fHeadPivot,
            `head_${cfg.tag}_offset`,
            [cfg.pitchDeg * deg, cfg.yawDeg * deg, cfg.rollDeg * deg],
            [0, 0, 0],
            { isPreview: false }
        );
        const fHeadMesh = makeMesh(`hydra_head_${cfg.tag}`, makeCreatureHeadLoft({ ...fHeadSpec, tubularSeg: 10, radialSeg: 10 }), matScales);
        fHeadOffset.add(fHeadMesh);
        buildCreatureFacialFeatures(fHeadSpec, fHeadMesh, fHeadPivot, {
            skin: matScales, trim: matHorn, teeth: matBelly
        }, {
            faceHost: fHeadOffset, archetypeRole: 'draconic', irisColor: venomHex,
            pupilShape: 'slit', hasArticulatedJaw: false, fangPairs: 2
        });
        addHydraHeadHorns(fHeadSpec, fHeadOffset, cfg.tag, cfg.headScale);

        if (cfg.tag === 'l1' || cfg.tag === 'r1') {
            addSocket(`mouth_fx_${cfg.tag}`, fHeadOffset, [0, -0.045 * S * cfg.headScale, fHeadSpec.headLen * 0.84], [0, 0, 0], { accepts: ['vfx_breath'] });
        }
    }

    // 3. QUADRUPED AMPHIBIOUS LEGS (Strict Front +X/-X and Rear -X/+X/-X Sign Law)
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 12 : -18;
        const lowerX = isFront ? -14 : 38;
        const ankleX = isFront ? -4 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.055 * S) / Math.max(0.6, cosSum);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matScales, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.135 : 0.148) * S,
                rJoint: 0.092 * S,
                rEnd: 0.070 * S,
                chubbyFlare: 0.20,
                radialSeg: 8,
                rings: 10,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.78), originY, zPos],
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

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'reptile_talon', {
                primary: matScales, claw: matHorn, pad: matBelly
            }, { scale: S * 1.15 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);
        }
    }

    // 4. SEGMENTED SWAMP TAIL WITH DORSAL FIN CREST & VENOM LURE
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matScales, {
        scale: S,
        style: 'terrestrial',
        name: 'hydra_tail',
        zAttach: -L.halfL * 0.80,
        points: [
            [0, 0, 0],
            [0.08 * S, -0.10 * S, -0.52 * S],
            [-0.14 * S, -0.16 * S, -1.04 * S],
            [0.06 * S, -0.06 * S, -L.tailLen]
        ],
        radii: [0.175 * S, 0.125 * S, 0.072 * S, 0.028 * S],
        boneCount: 3,
        bonePrefix: 'tail',
        tubularSeg: 14,
        radialSeg: 8
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-22, 26], y: [-40, 40] } });
    }
    if (crestTier >= 1) {
        const tFinPts = [[0, 0], [0.09 * S, 0.02 * S], [0.04 * S, 0.12 * S], [-0.08 * S, 0.08 * S], [-0.11 * S, 0]];
        const tFinGeo = makeBeveledExtrude(tFinPts, 0.022 * S, 0.004 * S, { axis: 'x', bevelSegments: 2 });
        for (let i = 0; i < 2; i++) {
            const tf = makeMesh(`hydra_tail_fin_${i}`, tFinGeo, matHorn);
            tf.position.set(0, 0.085 * S * (1 - i * 0.25), -0.18 * S);
            tailRes.bones[i].add(tf);
        }
        tFinGeo.dispose();
    }
    const tailBulbGeo = makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 0.85, scaleY: 0.95, scaleZ: 1.45, seed: 77 });
    const tailBulb = makeMesh('hydra_tail_venom_bulb', tailBulbGeo, matVenom);
    tailBulb.position.set(0, 0, 0);
    tailRes.tipBone.add(tailBulb);
    tailBulbGeo.dispose();

    // 5. HERO ASYMMETRY ACCENTS (crestTier >= 2): Lodged Broken Harpoon (Left Shoulder) + Bog Mushroom Cluster (Right Haunch)
    if (crestTier >= 2) {
        // Asymmetric Accent 1: Battle-scarred broken marsh-hunter harpoon lodged in left shoulder flank
        const shFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ * 0.65, 0.92, -0.02 * S);
        const hTip = [shFrame.pos[0] + shFrame.normal[0] * 0.34 * S, shFrame.pos[1] + shFrame.normal[1] * 0.34 * S + 0.14 * S, shFrame.pos[2] - 0.12 * S];
        const harpoonShaft = makeStrutBetween('hydra_lodged_harpoon_shaft', shFrame.pos, hTip, [0.014 * S, 0.011 * S], matBronze, { embed: 0.03 * S, radialSeg: 8, parent: bodyPivot });
        const collarGeo = makeRoundedBox(0.055 * S, 0.042 * S, 0.055 * S, 0.010 * S, 1, 2.3);
        const collar = makeMesh('hydra_harpoon_collar', collarGeo, matHorn);
        collar.position.set(shFrame.pos[0] + shFrame.normal[0] * 0.04 * S, shFrame.pos[1] + shFrame.normal[1] * 0.04 * S, shFrame.pos[2]);
        bodyPivot.add(collar);
        collarGeo.dispose();
        void harpoonShaft;

        // Asymmetric Accent 2: Overgrown swamp moss & glowing bog-mushroom cluster on right haunch
        const haunchFrame = torsoSpec.evalSurfaceFrameAt(L.rearZ * 0.72, -0.68, -0.012 * S);
        const mossPadGeo = makeSmoothBlob(0.115 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.2, scaleY: 0.42, scaleZ: 1.35, seed: 91 });
        const mossPad = makeMesh('hydra_haunch_moss_pad', mossPadGeo, matMoss);
        mossPad.position.set(...haunchFrame.pos);
        mossPad.rotation.set(...haunchFrame.rotLongitudinal);
        bodyPivot.add(mossPad);
        mossPadGeo.dispose();

        const mushOffsets = [[0, 0.075 * S, 0, 0.046 * S], [0.05 * S, 0.055 * S, 0.045 * S, 0.032 * S], [-0.04 * S, 0.048 * S, -0.04 * S, 0.028 * S]];
        for (let m = 0; m < mushOffsets.length; m++) {
            const [ox, oy, oz, rCap] = mushOffsets[m];
            const baseM = [haunchFrame.pos[0] + ox * 0.5, haunchFrame.pos[1] - 0.01 * S, haunchFrame.pos[2] + oz * 0.5];
            const topM = [haunchFrame.pos[0] + ox, haunchFrame.pos[1] + oy, haunchFrame.pos[2] + oz];
            makeStrutBetween(`hydra_bog_stalk_${m}`, baseM, topM, [rCap * 0.28, rCap * 0.18], matBelly, { embed: 0.01 * S, radialSeg: 6, parent: bodyPivot });
            const capGeo = makeSmoothBlob(rCap, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.15, scaleY: 0.55, scaleZ: 1.15, seed: 105 + m });
            const cap = makeMesh(`hydra_bog_cap_${m}`, capGeo, m === 0 ? matVenom : matMoss);
            cap.position.set(...topM);
            bodyPivot.add(cap);
            capGeo.dispose();
        }
    }

    // 6. CANONICAL SOCKETS & ANALYTICAL COLLIDERS
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.025 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, 0.125 * S, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', (centerFaceRes && centerFaceRes.jawPivot) || headOffset, [0, -0.05 * S, L.headLen * 0.85], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_hydra_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_hydra_head_c', type: 'sphere', parentNode: headPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.hipY - 0.06 * S).toFixed(4)),
            frontLegLength: Number((L.hipY - 0.06 * S).toFixed(4)),
            rearLegLength: Number((L.hipY - 0.06 * S).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4))
        }
    });
}