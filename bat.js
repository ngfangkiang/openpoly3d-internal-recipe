// Asset: bat | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Vinyl-chibi cave bat with 3-stage Z-fold skinned bat_dragon wings, articulated ears, jaw & roosting claws.
// Rig: aquatic_flyer | Pivot: center (locked) | 4-view polished nocturnal silhouette.

export const meta = {
    id: 'bat',
    name: 'Cave Bat',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'echolocation', 'nocturnal'],
    sceneTags: ['bat', 'flyer', 'nocturnal', 'cave', 'animal_wild', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'midnight_plum', options: ['midnight_plum', 'fruit_ochre', 'albino_moon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 1.65, min: 1.25, max: 2.15, step: 0.10 },
        earStyle: { type: 'select', group: 'structure', default: 'long_eared', options: ['long_eared', 'leaf_nosed', 'vampire_crest'] },
        foldAmount: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 0.85, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Midnight Cave Bat', values: { colorway: 'midnight_plum', accentColor: '', wingSpan: 1.65, earStyle: 'long_eared', foldAmount: 0.15, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tucked Fruit Bat', values: { colorway: 'fruit_ochre', accentColor: '', wingSpan: 1.25, earStyle: 'leaf_nosed', foldAmount: 0.65, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Vampire Lord', values: { colorway: 'midnight_plum', accentColor: '#FF3B6B', wingSpan: 2.15, earStyle: 'vampire_crest', foldAmount: 0.05, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Nocturnal Echohunt', values: { colorway: 'midnight_plum', accentColor: '#FF3B6B', wingSpan: 1.75, earStyle: 'vampire_crest', foldAmount: 0.10, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Moonlit Ghost Bat', values: { colorway: 'albino_moon', accentColor: '#00E5FF', wingSpan: 1.55, earStyle: 'leaf_nosed', foldAmount: 0.35, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['cave_owl', 'glowing_cave_crystal', 'hanging_stalactite_cluster', 'nocturnal_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        makeTaperedTube, makeCurvedPatch, makeSmoothBlob, makeBeveledExtrude, makeFaceted,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
        buildCreatureFacialFeatures, buildCreatureNeck, buildCreatureTail,
        makeBackMountWingChain, makeSkinnedWingMembrane,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['midnight_plum', 'fruit_ochre', 'albino_moon'], 'midnight_plum');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 1.25, 2.15, 1.65);
    const earStyle = pick(options.earStyle, ['long_eared', 'leaf_nosed', 'vampire_crest'], 'long_eared');
    const foldAmount = clamp(options.foldAmount, 0.0, 0.85, 0.15);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, earStyle, foldAmount, nightMode, scale: S });

    const PALETTES = {
        midnight_plum: { fur: '#3A314A', belly: '#5C4F70', membrane: '#251E33', innerEar: '#C97B8A', nose: '#4A2B38', claw: '#E6DCC8', brass: '#D4A24C', glow: '#FF9E2C' },
        fruit_ochre: { fur: '#6E4726', belly: '#C9935B', membrane: '#3B281B', innerEar: '#E09A84', nose: '#472B1C', claw: '#EFE6D5', brass: '#D4A24C', glow: '#FF9E2C' },
        albino_moon: { fur: '#E6E9F2', belly: '#FFF6E5', membrane: '#B8C4D9', innerEar: '#F2A6B8', nose: '#D98C9E', claw: '#F5EDE0', brass: '#D4A24C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.midnight_plum;
    const glowHex = resolveHex(accentColor, pal.glow);

    const chestRxRaw = 0.145 * S;
    const halfSpanRaw = wingSpan * 0.5 * S;
    const armTotalRaw = Math.max(0.42 * S, halfSpanRaw - chestRxRaw * 0.78);

    const L = strictLayout({
        S,
        bodyLen: 0.54 * S,
        halfL: 0.27 * S,
        chestRx: chestRxRaw,
        chestRy: 0.165 * S,
        headLen: 0.28 * S,
        craniumW: 0.23 * S,
        craniumH: 0.21 * S,
        wingSpan: wingSpan * S,
        humerusLen: armTotalRaw * 0.24,
        radiusLen: armTotalRaw * 0.34,
        manusLen: armTotalRaw * 0.42,
        earLen: (earStyle === 'long_eared' ? 0.24 : earStyle === 'vampire_crest' ? 0.21 : 0.17) * S,
        earW: (earStyle === 'leaf_nosed' ? 0.115 : 0.088) * S,
        tailLen: 0.20 * S,
        rHumerus: 0.022 * S,
        rRadius: 0.017 * S,
        rManus: 0.012 * S,
        rSpar: 0.0085 * S,
        rRing: 0.018 * S,
        rGem: 0.014 * S
    });

    const matFur = makeMat('mat_bat_fur', 'organic_skin', { color: pal.fur, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matBelly = makeMat('mat_bat_belly', 'organic_skin', { color: pal.belly, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matMembrane = makeMat('mat_bat_membrane', 'secondary_trim', { color: pal.membrane, roughness: 0.56, metalness: 0.04, microKind: 'leather', side: THREE.DoubleSide });
    const matInnerEar = makeMat('mat_bat_inner_ear', 'organic_skin', { color: pal.innerEar, roughness: 0.48, metalness: 0.02 });
    const matNose = makeMat('mat_bat_nose', 'organic_skin', { color: pal.nose, roughness: 0.42, metalness: 0.04 });
    const matClaw = makeMat('mat_bat_claw', 'secondary_trim', { color: pal.claw, roughness: 0.34, metalness: 0.08, microKind: 'horn_bone' });
    const matBrass = makeMat('mat_bat_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_bat_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.midnight_plum;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bat_fur) matByName.mat_bat_fur.color.set(p.fur);
        if (matByName.mat_bat_belly) matByName.mat_bat_belly.color.set(p.belly);
        if (matByName.mat_bat_membrane) matByName.mat_bat_membrane.color.set(p.membrane);
        if (matByName.mat_bat_inner_ear) matByName.mat_bat_inner_ear.color.set(p.innerEar);
        if (matByName.mat_bat_nose) matByName.mat_bat_nose.color.set(p.nose);
        if (matByName.mat_bat_claw) matByName.mat_bat_claw.color.set(p.claw);
        if (matByName.mat_bat_glow) {
            matByName.mat_bat_glow.color.set(g);
            setDayEmissive(matByName.mat_bat_glow, g, 0.30);
            setNightEmissive(matByName.mat_bat_glow, g, 1.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-25, 25] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.24, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.chestRx, L.chestRy, 0.78, 0.56, 0.025 * S, {
        dorsalRidge: 0.06, sternalKeel: 0.16, bellyFlat: 0.04
    });
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.30);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.65);

    const torsoMesh = markNamedPart(makeMesh('bat_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 14 }), matFur));
    bodyOffset.add(torsoMesh);

    const bellyMesh = makeMesh('bat_belly_patch', makeCurvedPatch(sMid.rx * 1.24, L.bodyLen * 0.54, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.88 }), matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, 0.01 * S);
    bodyOffset.add(bellyMesh);

    const chestRuff = makeMesh('bat_chest_ruff', makeSmoothBlob(0.11 * S, { wSeg: 12, hSeg: 10, amp: 0.08, scaleX: 1.28, scaleY: 0.88, scaleZ: 0.92, seed: 11 }), matBelly);
    chestRuff.position.set(0, sFront.cy - 0.02 * S, L.halfL * 0.54);
    bodyOffset.add(chestRuff);

    for (let i = 0; i < 3; i++) {
        const ang = (i - 1) * 0.48;
        const tuft = makeMesh(`bat_mane_tuft_${i + 1}`, makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.09, scaleX: 0.85, scaleY: 0.75, scaleZ: 1.35, seed: 20 + i }), matBelly);
        tuft.position.set(Math.sin(ang) * 0.085 * S, sFront.topY - 0.015 * S, L.halfL * 0.42 - Math.abs(i - 1) * 0.025 * S);
        tuft.rotation.set(0.28, ang * 0.5, -ang * 0.35);
        bodyOffset.add(tuft);
    }

    for (let i = 0; i < 2; i++) {
        const zPos = (0.04 - i * 0.11) * S;
        const sl = torsoSpec.evalAtZ(zPos);
        const dorsalTuft = makeMesh(`bat_back_tuft_${i + 1}`, makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 0.72, scaleY: 0.65, scaleZ: 1.55, seed: 35 + i }), matFur);
        dorsalTuft.position.set(0, sl.topY - 0.008 * S, zPos);
        dorsalTuft.rotation.x = 0.22;
        bodyOffset.add(dorsalTuft);
    }

    const neckRes = buildCreatureNeck(torsoSpec, bodyOffset, matFur, {
        scale: S, zNeck: L.halfL * 0.76, neckH: 0.085 * S, neckFwd: 0.075 * S,
        rBase: L.chestRy * 0.64, rMid: L.chestRy * 0.56, rTip: L.chestRy * 0.50,
        craniumW: L.craniumW, craniumH: L.craniumH, boneCount: 2,
        name: 'bat_neck', pivotName: 'neck_pivot', bonePrefix: 'neck'
    });
    markNamedPart(neckRes.neckPivot);

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, neckRes.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-40, 40], z: [-20, 20] }
    }));

    const headSpec = {
        headProfile: 'feline', headLen: L.headLen,
        craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: L.craniumW * 0.52, snoutH: L.craniumH * 0.44,
        snoutDrop: 0.014 * S, browRidge: 0.016 * S, cheekFullness: 0.14
    };
    const headMesh = markNamedPart(makeMesh('bat_head', makeCreatureHeadLoft(headSpec), matFur));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(
        headSpec, headMesh, headPivot,
        { skin: matFur, trim: matInnerEar, nostril: matNose, teeth: matClaw, gum: matInnerEar },
        { archetypeRole: 'feline', irisColor: glowHex, pupilShape: 'slit', hasArticulatedJaw: true, fangPairs: 1 }
    );

    const foreheadPt = evalCreatureHeadPoint(headSpec, 0.34, 8, -0.010 * S);
    const foreheadTuft = makeMesh('bat_forehead_tuft', makeTaperedTube(
        [[0, 0, 0], [0.012 * S, 0.036 * S, 0.018 * S], [0.022 * S, 0.058 * S, 0.032 * S]],
        [0.020 * S, 0.014 * S, 0.004 * S], 8, 6
    ), matBelly);
    foreheadTuft.position.set(foreheadPt[0], foreheadPt[1], foreheadPt[2]);
    headPivot.add(foreheadTuft);

    const earOutline = [
        [-L.earW * 0.44, 0],
        [-L.earW * 0.56, L.earLen * 0.36],
        [-L.earW * 0.34, L.earLen * 0.78],
        [0, L.earLen],
        [L.earW * 0.34, L.earLen * 0.76],
        [L.earW * 0.54, L.earLen * 0.34],
        [L.earW * 0.42, 0]
    ];
    const innerEarOutline = [
        [-L.earW * 0.28, L.earLen * 0.08],
        [-L.earW * 0.36, L.earLen * 0.36],
        [-L.earW * 0.20, L.earLen * 0.72],
        [0, L.earLen * 0.86],
        [L.earW * 0.20, L.earLen * 0.70],
        [L.earW * 0.34, L.earLen * 0.34],
        [L.earW * 0.26, L.earLen * 0.08]
    ];

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalCreatureHeadPoint(headSpec, 0.26, sgn * 50, -0.016 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headPivot, earPt, {
            role: 'ear_swivel', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 20], z: [-22, 22] }
        }));
        const earOff = makeBoneOffset(earPivot, `ear_${side}_offset`, [-0.14, sgn * 0.22, -sgn * 0.36], [0, 0, 0], { isPreview: false });

        const outerEar = makeMesh(`bat_ear_outer_${side}`, makeBeveledExtrude(earOutline, 0.016 * S, 0.005 * S, { cornerRadius: 0.012 * S }), matFur);
        earOff.add(outerEar);

        const innerEar = makeMesh(`bat_ear_inner_${side}`, makeBeveledExtrude(innerEarOutline, 0.008 * S, 0.002 * S, { cornerRadius: 0.008 * S }), matInnerEar);
        innerEar.position.set(0, 0, 0.009 * S);
        earOff.add(innerEar);

        if (earStyle === 'long_eared' || earStyle === 'vampire_crest') {
            const tragus = makeMesh(`bat_ear_tragus_${side}`, makeTaperedTube(
                [[0, 0.015 * S, 0.014 * S], [sgn * 0.006 * S, L.earLen * 0.34, 0.020 * S]],
                [0.011 * S, 0.0035 * S], 6, 6
            ), matInnerEar);
            earOff.add(tragus);
        }

        if (side === 'l') {
            const ring = makeMesh('bat_ear_ring_l', new THREE.TorusGeometry(L.rRing, 0.0045 * S, 8, 16), matBrass);
            ring.position.set(L.earW * 0.38, L.earLen * 0.52, 0.004 * S);
            ring.rotation.set(0, Math.PI * 0.45, 0.25);
            earOff.add(ring);

            const gem = makeMesh('bat_ear_gem_l', makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), matGlow, false);
            gem.position.set(L.earW * 0.44, L.earLen * 0.52 - L.rRing * 0.72, 0.006 * S);
            earOff.add(gem);
        }
    }

    if (earStyle === 'leaf_nosed') {
        const nosePt = evalCreatureHeadPoint(headSpec, 0.86, 0, -0.006 * S);
        const leafPts = [
            [-0.022 * S, 0], [-0.032 * S, 0.028 * S], [-0.016 * S, 0.068 * S],
            [0, 0.092 * S], [0.016 * S, 0.068 * S], [0.032 * S, 0.028 * S], [0.022 * S, 0]
        ];
        const noseLeaf = makeMesh('bat_nose_leaf', makeBeveledExtrude(leafPts, 0.010 * S, 0.003 * S, { cornerRadius: 0.006 * S }), matNose);
        noseLeaf.position.set(nosePt[0], nosePt[1], nosePt[2]);
        noseLeaf.rotation.x = -0.22;
        headPivot.add(noseLeaf);
    } else if (earStyle === 'vampire_crest') {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const browPt = evalCreatureHeadPoint(headSpec, 0.54, sgn * 30, -0.008 * S);
            const crest = makeMesh(`bat_brow_crest_${side}`, makeTaperedTube(
                [[0, 0, 0], [sgn * 0.034 * S, 0.028 * S, -0.014 * S], [sgn * 0.064 * S, 0.044 * S, -0.042 * S]],
                [0.015 * S, 0.010 * S, 0.0035 * S], 8, 6
            ), matBelly);
            crest.position.set(browPt[0], browPt[1], browPt[2]);
            headPivot.add(crest);
        }
    } else {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const cheekPt = evalCreatureHeadPoint(headSpec, 0.52, sgn * 84, -0.012 * S);
            const cheekTuft = makeMesh(`bat_cheek_tuft_${side}`, makeTaperedTube(
                [[0, 0, 0], [sgn * 0.036 * S, -0.008 * S, -0.018 * S], [sgn * 0.056 * S, -0.018 * S, -0.036 * S]],
                [0.018 * S, 0.012 * S, 0.004 * S], 6, 6
            ), matBelly);
            cheekTuft.position.set(cheekPt[0], cheekPt[1], cheekPt[2]);
            headPivot.add(cheekTuft);
        }
    }

    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body',
            wingType: 'bat_dragon',
            scale: S,
            scapulaPos: [sgn * sFront.rx * 0.78, sFront.topY - 0.055 * S, L.halfL * 0.24],
            flankAnchorInHub: [sgn * sRear.rx * 0.74, sRear.cy - 0.025 * S, -L.halfL * 0.66],
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount
        });
        wingChains[side] = chain;
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);

        const shoulderCap = makeMesh(`bat_wing_shoulder_cap_${side}`, makeSmoothBlob(L.rHumerus * 1.45, { wSeg: 8, hSeg: 6, amp: 0.06, seed: 40 + (sgn > 0 ? 1 : 2) }), matFur);
        chain.shoulderHost.add(shoulderCap);

        const humerusMesh = makeMesh(`bat_wing_humerus_${side}`, makeTaperedTube(
            [[-sgn * 0.018 * S, 0, 0], chain.humerusEndLocal],
            [L.rHumerus * 1.15, L.rHumerus * 0.85], 8, 8
        ), matFur);
        chain.shoulderHost.add(humerusMesh);

        const elbowCap = makeMesh(`bat_wing_elbow_cap_${side}`, makeSmoothBlob(L.rRadius * 1.35, { wSeg: 8, hSeg: 6, amp: 0.05, seed: 50 + (sgn > 0 ? 1 : 2) }), matFur);
        chain.elbowHost.add(elbowCap);

        const radiusMesh = makeMesh(`bat_wing_radius_${side}`, makeTaperedTube(
            [[0, 0, 0], chain.radiusEndLocal],
            [L.rRadius * 1.10, L.rRadius * 0.82], 10, 8
        ), matFur);
        chain.elbowHost.add(radiusMesh);

        const wristCap = makeMesh(`bat_wing_wrist_cap_${side}`, makeSmoothBlob(L.rManus * 1.45, { wSeg: 8, hSeg: 6, amp: 0.05, seed: 60 + (sgn > 0 ? 1 : 2) }), matFur);
        chain.wristHost.add(wristCap);

        const thumbMesh = makeMesh(`bat_wing_thumb_${side}`, makeTaperedTube(
            [[0, 0, 0], [sgn * 0.012 * S, 0.032 * S, 0.038 * S]],
            [0.011 * S, 0.007 * S], 6, 6
        ), matFur);
        chain.wristHost.add(thumbMesh);

        const thumbClaw = makeMesh(`bat_wing_claw_${side}`, makeTaperedTube(
            [[sgn * 0.010 * S, 0.028 * S, 0.034 * S], [sgn * 0.014 * S, 0.044 * S, 0.056 * S], [sgn * 0.014 * S, 0.032 * S, 0.072 * S]],
            [0.0065 * S, 0.0045 * S, 0.0018 * S], 8, 6
        ), matClaw);
        chain.wristHost.add(thumbClaw);

        const manusLead = makeMesh(`bat_wing_manus_lead_${side}`, makeTaperedTube(
            [[0, 0, 0], chain.manusEndLocal],
            [L.rManus * 1.05, L.rManus * 0.42], 10, 6
        ), matFur);
        chain.wristHost.add(manusLead);

        let sparIdx = 0;
        for (const spar of chain.fingerSparsInWrist) {
            if (spar.isLeadingEdge) continue;
            sparIdx++;
            const sparMesh = makeMesh(`bat_wing_spar_${side}_${sparIdx}`, makeTaperedTube(
                [spar.start, spar.end],
                [L.rSpar * 1.05, L.rSpar * 0.40], 8, 6
            ), matFur);
            chain.wristHost.add(sparMesh);
        }

        const memRes = makeSkinnedWingMembrane(`bat_wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matMembrane, {
            parent: bodyOffset,
            segU: 16,
            segV: 7,
            scallopDepth: 0.22,
            camber: 0.028 * S,
            expectedNormal: chain.wingPlaneNormal,
            receiveShadow: false
        });
        if (memRes && memRes.mesh) {
            memRes.mesh.receiveShadow = false;
            markNamedPart(memRes.mesh);
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hipPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.62, sgn * (138 * Math.PI / 180), -0.014 * S);
        const legPivot = markNamedPart(mountPivotAtLocal(`foot_${side}_pivot`, bodyOffset, hipPt, {
            role: 'hind_foot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-20, 20] }
        }));
        const legMesh = makeMesh(`bat_hindleg_${side}`, makeTaperedTube(
            [[0, 0.010 * S, 0.010 * S], [sgn * 0.018 * S, -0.045 * S, -0.048 * S], [sgn * 0.020 * S, -0.088 * S, -0.072 * S]],
            [0.024 * S, 0.016 * S, 0.011 * S], 8, 6
        ), matFur);
        legPivot.add(legMesh);

        for (let c = -1; c <= 1; c++) {
            const claw = makeMesh(`bat_toe_claw_${side}_${c + 2}`, makeTaperedTube(
                [
                    [sgn * 0.020 * S + c * 0.008 * S, -0.084 * S, -0.068 * S],
                    [sgn * 0.022 * S + c * 0.012 * S, -0.106 * S, -0.084 * S],
                    [sgn * 0.022 * S + c * 0.014 * S, -0.118 * S, -0.066 * S]
                ],
                [0.0045 * S, 0.0032 * S, 0.0014 * S], 6, 6
            ), matClaw);
            legPivot.add(claw);
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matFur, {
        scale: S, style: 'terrestrial', name: 'bat_tail',
        length: L.tailLen, rMid: 0.018 * S, rTip: 0.007 * S, boneCount: 2, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-30, 30] } });
    }
    const tailVanePts = [
        [-0.046 * S, 0], [-0.028 * S, -0.042 * S], [0, -0.068 * S], [0.028 * S, -0.042 * S], [0.046 * S, 0]
    ];
    const tailVane = makeMesh('bat_tail_vane', makeBeveledExtrude(tailVanePts, 0.006 * S, 0.002 * S, { cornerRadius: 0.005 * S }), matMembrane);
    tailVane.rotation.x = Math.PI * 0.5;
    tailVane.position.set(0, 0, 0.012 * S);
    tailRes.tipBone.add(tailVane);

    addSocket('head_top', headPivot, [0, L.craniumH * 0.54, L.headLen * 0.16], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.02 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider([torsoMesh, headMesh], { name: 'col_bat_body', type: 'capsule', axis: 'z', parentNode: bodyOffset, layer: 'creature' });
    addAutoCollider(wingChains.l.elbowHost, { name: 'col_bat_wing_l', type: 'box', parentNode: wingChains.l.elbowPivot, layer: 'creature' });
    addAutoCollider(wingChains.r.elbowHost, { name: 'col_bat_wing_r', type: 'box', parentNode: wingChains.r.elbowPivot, layer: 'creature' });

    const foldedWidth = L.chestRx * 2.4 + L.humerusLen * 0.65;

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(L.wingSpan.toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            foldedWidth: Number(foldedWidth.toFixed(4))
        }
    });
}