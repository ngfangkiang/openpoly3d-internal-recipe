// Asset: spinosaurus | Pack: dinosaur | OpenPoly3D V1.0 Recipe
// Semi-aquatic bipedal theropod with iconic neural dorsal sail, crocodilian snout, hooked fishing claws & vertical paddle tail.
// Hybrid skinned rig (quadruped_creature): 3-bone digitigrade hind legs, 2-bone clawed forelimbs, 3-bone neck, articulated jaw & 3-bone paddle tail.

export const meta = {
    id: 'spinosaurus',
    name: 'Spinosaurus',
    pack: 'dinosaur',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_sockets', 'articulated_jaw', 'aquatic_predator'],
    sceneTags: ['dinosaur', 'spinosaurus', 'theropod', 'prehistoric', 'swamp', 'predator', 'river'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'river_emerald', options: ['river_emerald', 'amber_canyon', 'abyssal_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        sailHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.72, max: 1.32, step: 0.06 },
        bodyLength: { type: 'number', group: 'proportion', default: 1.56, min: 1.38, max: 1.76, step: 0.06 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'River Apex Spinosaurus', values: { colorway: 'river_emerald', accentColor: '', sailHeight: 1.0, bodyLength: 1.56, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Juvenile Hatchling', values: { colorway: 'river_emerald', accentColor: '', sailHeight: 0.75, bodyLength: 1.38, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Canyon Alpha Titan', values: { colorway: 'amber_canyon', accentColor: '', sailHeight: 1.30, bodyLength: 1.74, armorTier: 3, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Abyssal Bio-Stalker', values: { colorway: 'abyssal_slate', accentColor: '#00E5FF', sailHeight: 1.08, bodyLength: 1.60, armorTier: 2, nightMode: true, scale: 1.02 } },
        alt_silhouette: { label: 'High-Sail Sunbasker', values: { colorway: 'amber_canyon', accentColor: '#FF9E2C', sailHeight: 1.20, bodyLength: 1.48, armorTier: 1, nightMode: false, scale: 0.96 } }
    },
    relatedAssets: ['velociraptor_pack_hunter', 'triceratops_charger', 'swamp_cypress_tree', 'prehistoric_fern_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeConformedLimbCuff, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeBeveledExtrude, makeTaperedTube, makeCurvedPatch, makeSmoothBlob, makeRoundedBox,
        blendSeamNormals, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['river_emerald', 'amber_canyon', 'abyssal_slate'], 'river_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const sailHeight = clamp(options.sailHeight, 0.72, 1.32, 1.0);
    const bodyLength = clamp(options.bodyLength, 1.38, 1.76, 1.56);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.82, 1.22, 1.0);

    setAppliedOptions({ colorway, accentColor, sailHeight, bodyLength, armorTier, nightMode, scale: S });

    const PALETTES = {
        river_emerald: {
            skin: '#366858', belly: '#DFCFA8', sail: '#C8553D', sailRib: '#27473D',
            osteo: '#4A5D52', claw: '#2D2A26', crest: '#D97B38', eye: '#FFB300', glow: '#FF9E2C'
        },
        amber_canyon: {
            skin: '#8C4D30', belly: '#E8D5B0', sail: '#D98A36', sailRib: '#592E1C',
            osteo: '#6E4C3A', claw: '#2E251F', crest: '#C93B4B', eye: '#FFD54F', glow: '#FF7043'
        },
        abyssal_slate: {
            skin: '#2E3B4E', belly: '#9EB0BE', sail: '#3B6E8C', sailRib: '#1C2633',
            osteo: '#455466', claw: '#22262E', crest: '#4F9BB8', eye: '#00E5FF', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.river_emerald;
    const accentHex = resolveHex(accentColor, pal.glow);
    const eyeHex = resolveHex(accentColor, pal.eye);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.31 * S,
        chestRy: 0.34 * S,
        hipY: 1.06 * S,
        rearZ: -bodyLength * 0.16 * S,
        frontZ: bodyLength * 0.32 * S,
        neckH: 0.44 * S,
        neckFwd: 0.42 * S,
        headLen: 0.72 * S,
        tailLen: 1.54 * S,
        sailH: 0.66 * sailHeight * S,
        sailZMin: -bodyLength * 0.35 * S,
        sailZMax: bodyLength * 0.27 * S,
        riderSeatZ: bodyLength * 0.39 * S
    });

    const matSkin = makeMat('mat_spino_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.52, metalness: 0.03, microKind: 'scales', normalScale: 0.65
    });
    const matBelly = makeMat('mat_spino_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.64, metalness: 0.02, microKind: 'hide_wrinkle', normalScale: 0.45
    });
    const matSail = makeMat('mat_spino_sail', 'cloth_accent', {
        color: pal.sail, roughness: 0.46, metalness: 0.04, microKind: 'hide_wrinkle', normalScale: 0.5
    });
    const matSailRib = makeMat('mat_spino_sail_rib', 'secondary_trim', {
        color: pal.sailRib, roughness: 0.58, metalness: 0.04, microKind: 'horn_bone', normalScale: 0.6
    });
    const matOsteo = makeMat('mat_spino_osteo', 'stone_mineral', {
        color: pal.osteo, roughness: 0.82, metalness: 0.04, microKind: 'horn_bone', normalScale: 0.7
    });
    const matCrest = makeMat('mat_spino_crest', 'secondary_trim', {
        color: pal.crest, roughness: 0.42, metalness: 0.05, microKind: 'horn_bone', normalScale: 0.5
    });
    const matClaw = makeMat('mat_spino_claw', 'secondary_trim', {
        color: pal.claw, roughness: 0.32, metalness: 0.08, microKind: 'horn_bone', normalScale: 0.4
    });
    const matGum = makeMat('mat_spino_gum', 'organic_skin', {
        color: '#6E323A', roughness: 0.24, metalness: 0.02
    });
    const matTeeth = makeMat('mat_spino_teeth', 'secondary_trim', {
        color: '#F3ECD8', roughness: 0.22, metalness: 0.06
    });
    const matGlow = makeMat('mat_spino_glow', 'emissive_core', {
        color: accentHex, roughness: 0.14, metalness: 0.12,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.12,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.river_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spino_skin) matByName.mat_spino_skin.color.set(p.skin);
        if (matByName.mat_spino_belly) matByName.mat_spino_belly.color.set(p.belly);
        if (matByName.mat_spino_sail) matByName.mat_spino_sail.color.set(p.sail);
        if (matByName.mat_spino_sail_rib) matByName.mat_spino_sail_rib.color.set(p.sailRib);
        if (matByName.mat_spino_osteo) matByName.mat_spino_osteo.color.set(p.osteo);
        if (matByName.mat_spino_crest) matByName.mat_spino_crest.color.set(p.crest);
        if (matByName.mat_spino_glow) {
            matByName.mat_spino_glow.color.set(g);
            setDayEmissive(matByName.mat_spino_glow, g, 0.12);
            setNightEmissive(matByName.mat_spino_glow, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.86, 1.06, 0.045 * S, {
        dorsalRidge: 0.12,
        sternalKeel: 0.14,
        bellyFlat: 0.10,
        muscleProfile: { pectoralBulge: 0.16, ribFluting: 0.08, flankTuck: 0.10, haunchFlare: 0.18 }
    });
    const torsoMesh = markNamedPart(makeMesh('spino_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 24, radialSeg: 18 }), matSkin));
    bodyPivot.add(torsoMesh);

    const sRear = torsoSpec.evalAtZ(L.rearZ);
    const sFront = torsoSpec.evalAtZ(L.frontZ);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const haunchGeo = makeSmoothBlob(0.19 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.78, scaleY: 1.12, scaleZ: 1.24, seed: side === 'l' ? 11 : 23 });
        const haunch = makeMesh(`spino_haunch_${side}`, haunchGeo, matSkin);
        haunch.position.set(sgn * (sRear.rx * 0.74), sRear.cy - sRear.ry * 0.06, L.rearZ + 0.02 * S);
        bodyPivot.add(haunch);
        blendSeamNormals(haunch, null, torsoMesh, null, 0.09 * S);

        const scapGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.72, scaleY: 1.05, scaleZ: 1.15, seed: side === 'l' ? 37 : 49 });
        const scap = makeMesh(`spino_scapula_${side}`, scapGeo, matSkin);
        scap.position.set(sgn * (sFront.rx * 0.72), sFront.cy - sFront.ry * 0.12, L.frontZ);
        bodyPivot.add(scap);
        blendSeamNormals(scap, null, torsoMesh, null, 0.07 * S);
    }

    const bellyCount = 5;
    for (let i = 0; i < bellyCount; i++) {
        const u = i / (bellyCount - 1);
        const zVal = -L.halfL * 0.72 + u * (L.halfL * 1.44);
        const s = torsoSpec.evalAtZ(zVal);
        const wPatch = s.rx * 1.28;
        const hPatch = (L.len * 0.74) / bellyCount + 0.024 * S;
        const scuteGeo = makeCurvedPatch(wPatch, hPatch, 0.018 * S, 1.35 / Math.max(0.2, s.rx), 0.12, { segX: 6, segY: 3, oval: 0.35 });
        const scute = makeMesh(`spino_belly_scute_${i}`, scuteGeo, matBelly);
        scute.position.set(0, s.botY + 0.008 * S, zVal);
        scute.rotation.x = Math.PI * 0.5;
        bodyPivot.add(scute);
    }

    const sailSpineCount = armorTier >= 2 ? 9 : 7;
    const sailPts = [];
    const sailSpanZ = L.sailZMax - L.sailZMin;
    const sailProfileH = (u) => Math.sin(Math.pow(u, 0.88) * Math.PI) * (0.86 + 0.18 * Math.sin(u * Math.PI * 2.1));

    for (let i = 0; i <= 12; i++) {
        const u = i / 12;
        const zVal = L.sailZMin + u * sailSpanZ;
        const s = torsoSpec.evalAtZ(zVal);
        const scallop = 0.018 * S * Math.abs(Math.sin(u * (sailSpineCount - 1) * Math.PI));
        const peakY = s.topY + Math.max(0.05 * S, L.sailH * sailProfileH(u)) - scallop;
        sailPts.push([zVal, peakY]);
    }
    for (let i = 12; i >= 0; i--) {
        const u = i / 12;
        const zVal = L.sailZMin + u * sailSpanZ;
        const s = torsoSpec.evalAtZ(zVal);
        sailPts.push([zVal, s.topY - 0.065 * S]);
    }

    const sailThick = 0.036 * S;
    const sailGeo = makeBeveledExtrude(sailPts, sailThick, 0.012 * S, {
        axis: 'x', cornerRadius: 0.022 * S, cornerSegments: 2, bevelSegments: 2
    });
    const sailMesh = markNamedPart(makeMesh('spino_dorsal_sail', sailGeo, matSail));
    bodyPivot.add(sailMesh);

    const sailBandPts = [];
    for (let i = 0; i <= 10; i++) {
        const u = i / 10;
        const zVal = L.sailZMin + (0.08 + u * 0.84) * sailSpanZ;
        const s = torsoSpec.evalAtZ(zVal);
        const hBand = L.sailH * sailProfileH(0.08 + u * 0.84);
        sailBandPts.push([zVal, s.topY + hBand * 0.74]);
    }
    for (let i = 10; i >= 0; i--) {
        const u = i / 10;
        const zVal = L.sailZMin + (0.08 + u * 0.84) * sailSpanZ;
        const s = torsoSpec.evalAtZ(zVal);
        const hBand = L.sailH * sailProfileH(0.08 + u * 0.84);
        sailBandPts.push([zVal, s.topY + hBand * 0.44]);
    }
    const sailBandGeo = makeBeveledExtrude(sailBandPts, sailThick + 0.016 * S, 0.006 * S, {
        axis: 'x', cornerRadius: 0.015 * S, cornerSegments: 2, bevelSegments: 2
    });
    bodyPivot.add(makeMesh('spino_sail_band', sailBandGeo, matCrest));

    for (let i = 0; i < sailSpineCount; i++) {
        const u = (i + 0.5) / sailSpineCount;
        const zVal = L.sailZMin + u * sailSpanZ;
        const s = torsoSpec.evalAtZ(zVal);
        const isNotchedTip = i === Math.floor(sailSpineCount * 0.62);
        const tipScale = isNotchedTip ? 0.88 : 1.03;
        const topY = s.topY + L.sailH * sailProfileH(u) * tipScale;
        const leanZ = (u - 0.5) * 0.06 * S + (rand() - 0.5) * 0.01 * S;
        const rBase = 0.028 * S;
        const rTip = isNotchedTip ? 0.014 * S : 0.008 * S;
        const ribGeo = makeTaperedTube(
            [[0, s.topY - 0.045 * S, zVal], [0, (s.topY + topY) * 0.52, zVal + leanZ * 0.5], [0, topY, zVal + leanZ]],
            [rBase, rBase * 0.72, rTip], 8, 7, { capEnds: true }
        );
        bodyPivot.add(makeMesh(`spino_sail_spine_${i}`, ribGeo, matSailRib));

        if ((armorTier >= 2 || nightMode) && i > 0 && i < sailSpineCount - 1) {
            const nodeY = s.topY + L.sailH * sailProfileH(u) * 0.60;
            const nodeGeo = makeRoundedBox(sailThick + 0.026 * S, 0.036 * S, 0.036 * S, 0.012 * S, 1, 2.3);
            const node = makeMesh(`spino_sail_node_${i}`, nodeGeo, matGlow);
            node.position.set(0, nodeY, zVal + leanZ * 0.55);
            bodyPivot.add(node);
        }
    }

    if (armorTier >= 1) {
        const plateCount = armorTier >= 3 ? 5 : 3;
        for (let i = 0; i < plateCount; i++) {
            const u = (i + 0.5) / plateCount;
            const zVal = L.sailZMin + u * sailSpanZ;
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const ang = sgn * 0.62;
                const frame = torsoSpec.evalSurfaceFrameAt(zVal, ang, -0.010 * S);
                const plateGeo = makeRoundedBox(0.032 * S, 0.048 * S, 0.11 * S, 0.012 * S, 1, 2.2);
                const plate = makeMesh(`spino_osteo_${side}_${i}`, plateGeo, matOsteo);
                plate.position.set(...frame.pos);
                plate.rotation.set(frame.rotLongitudinal[0], frame.rotLongitudinal[1], frame.rotLongitudinal[2] + (rand() - 0.5) * 0.05);
                bodyPivot.add(plate);
            }
        }
    }

    if (armorTier >= 3) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const fHip = torsoSpec.evalSurfaceFrameAt(L.rearZ + 0.04 * S, sgn * 0.95, -0.012 * S);
            const hipPlate = makeMesh(`spino_alpha_hip_plate_${side}`, makeRoundedBox(0.042 * S, 0.12 * S, 0.22 * S, 0.016 * S, 1, 2.2), matOsteo);
            hipPlate.position.set(...fHip.pos);
            hipPlate.rotation.set(...fHip.rotLongitudinal);
            bodyPivot.add(hipPlate);
        }
    }

    const scarFrame = torsoSpec.evalSurfaceFrameAt(0.06 * S, -1.15, -0.008 * S);
    const scarGeo = makeRoundedBox(0.018 * S, 0.022 * S, 0.24 * S, 0.007 * S, 1, 2.4);
    const scarMesh = makeMesh('spino_battle_scar_r', scarGeo, matCrest);
    scarMesh.position.set(...scarFrame.pos);
    scarMesh.rotation.set(scarFrame.rotLongitudinal[0] + 0.28, scarFrame.rotLongitudinal[1], scarFrame.rotLongitudinal[2]);
    bodyPivot.add(scarMesh);

    const headSpec = {
        headProfile: 'theropod',
        headLen: L.headLen,
        craniumW: 0.24 * S,
        craniumH: 0.23 * S,
        snoutW: 0.098 * S,
        snoutH: 0.108 * S,
        snoutDrop: 0.012 * S,
        browRidge: 0.16,
        orbitIndent: 0.14,
        cheekboneFlare: 0.14
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matSkin, {
        scale: S,
        name: 'spino_neck',
        zNeck: L.halfL * 0.82,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.52,
        rMid: L.chestRy * 0.39,
        rTip: 0.112 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    if (armorTier >= 1) {
        for (let i = 0; i < 3; i++) {
            const u = 0.22 + i * 0.26;
            const dorsalInfo = neckRes.evalNeckAt(u, 0.008 * S);
            const spineGeo = makeTaperedTube([[0, -0.015 * S, 0], [0, 0.085 * S, -0.022 * S]], [0.024 * S, 0.007 * S], 5, 6, { capEnds: true });
            const cSpine = makeMesh(`spino_neck_spine_${i}`, spineGeo, matSailRib);
            cSpine.position.set(...dorsalInfo.localPos);
            dorsalInfo.bone.add(cSpine);
        }
    }

    if (armorTier >= 2) {
        for (let i = 0; i < 3; i++) {
            const u = 0.20 + i * 0.26;
            const throatInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, -0.006 * S);
            const throatGeo = makeRoundedBox(0.11 * S, 0.022 * S, 0.095 * S, 0.008 * S, 1, 2.3);
            const throatPlate = makeMesh(`spino_throat_scute_${i}`, throatGeo, matBelly);
            throatPlate.position.set(...throatInfo.localPos);
            throatPlate.rotation.x = throatInfo.rotX;
            throatInfo.bone.add(throatPlate);
        }
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-45, 45], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.08, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('spino_head', makeCreatureHeadLoft(headSpec), matSkin));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matSkin, primary: matSkin, trim: matBelly, horn: matClaw,
        nostril: matClaw, trimDark: matSailRib, gum: matGum, teeth: matTeeth, tongue: matGum
    }, {
        faceHost: headOffset,
        archetypeRole: 'theropod',
        irisColor: eyeHex,
        pupilShape: 'slit',
        hasArticulatedJaw: true,
        fangPairs: 5,
        jawOpenRatio: 0.0,
        attachCorrectives: true
    });

    const crestStart = evalCreatureHeadPoint(headSpec, 0.26, 0, -0.014 * S);
    const crestMid = evalCreatureHeadPoint(headSpec, 0.44, 0, 0.048 * S);
    const crestEnd = evalCreatureHeadPoint(headSpec, 0.64, 0, -0.010 * S);
    const nasalCrestPts = [
        [crestStart[2], crestStart[1]],
        [crestMid[2], crestMid[1]],
        [crestEnd[2], crestEnd[1]],
        [crestEnd[2], crestEnd[1] - 0.032 * S],
        [crestStart[2], crestStart[1] - 0.025 * S]
    ];
    const nasalCrestGeo = makeBeveledExtrude(nasalCrestPts, 0.024 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 });
    headOffset.add(markNamedPart(makeMesh('spino_nasal_crest', nasalCrestGeo, matCrest)));

    if (armorTier >= 2) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const browPt = evalCreatureHeadPoint(headSpec, 0.24, sgn * 38, -0.008 * S);
            const hornLen = side === 'l' ? 0.075 * S : 0.095 * S;
            const browHornGeo = makeTaperedTube(
                [[0, 0, 0], [sgn * 0.022 * S, 0.038 * S, -hornLen]],
                [0.024 * S, 0.007 * S], 6, 6, { capEnds: true }
            );
            const browHorn = makeMesh(`spino_brow_horn_${side}`, browHornGeo, matCrest);
            browHorn.position.set(...browPt);
            headOffset.add(browHorn);
        }
    }

    const deg = Math.PI / 180;
    const rearRestX = -22, rearLowerX = 44, rearAnkleX = -22;
    const a1 = rearRestX * deg;
    const a2 = (rearRestX + rearLowerX) * deg;
    const a3 = (rearRestX + rearLowerX + rearAnkleX) * deg;
    const rearCosSum = Math.cos(a1) * 0.44 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.20;
    const rearOriginY = sRear.cy - sRear.ry * 0.22;
    const rearTotalDrop = (L.hipY + rearOriginY - 0.065 * S) / Math.max(0.6, rearCosSum);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_r${side}`, matSkin, {
            digitigrade: true,
            upperLen: rearTotalDrop * 0.44,
            lowerLen: rearTotalDrop * 0.36,
            tarsusLen: rearTotalDrop * 0.20,
            rTop: 0.175 * S,
            chubbyFlare: 0.22,
            rJoint: 0.105 * S,
            rEnd: 0.072 * S,
            profile: 'anatomical_leg',
            isLeg: true,
            origin: [sgn * (sRear.rx * 0.74), rearOriginY, L.rearZ],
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
            primary: matSkin, claw: matClaw, pad: matBelly
        }, { scale: S * 1.18 });
        foot.position.set(...leg.footLocalPos);
        foot.rotation.set(...leg.footWorldFlatRot);
        leg.ankleBone.add(foot);

        if (armorTier >= 2) {
            const cuffGeo = makeConformedLimbCuff(leg, {
                segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.68,
                clearance: 0.012 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
            });
            leg.lowerAttachFrame.add(makeMesh(`spino_shin_armor_${side}`, cuffGeo, matOsteo));
        }
    }

    const frontOriginY = sFront.cy - sFront.ry * 0.34;
    const armUpperLen = 0.34 * S;
    const armLowerLen = 0.28 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`leg_f${side}`, matSkin, {
            digitigrade: false,
            upperLen: armUpperLen,
            lowerLen: armLowerLen,
            rTop: 0.105 * S,
            chubbyFlare: 0.16,
            rJoint: 0.072 * S,
            rEnd: 0.052 * S,
            profile: 'round',
            isLeg: false,
            origin: [sgn * (sFront.rx * 0.78), frontOriginY, L.frontZ],
            restAngleXDeg: 18,
            restAngleZDeg: sgn * 10,
            lowerBendXDeg: -62,
            upperBoneName: `leg_f${side}_pivot`,
            lowerBoneName: `shin_f${side}_pivot`,
            parent: bodyPivot
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const clawHand = makeSculptedPawOrHoof(`hand_f${side}`, 'reptile_talon', {
            primary: matSkin, claw: matClaw, pad: matBelly
        }, { scale: S * 0.90 });
        clawHand.position.set(...arm.endLocalPos);
        clawHand.rotation.set(...arm.endRestRot);
        arm.lowerBone.add(clawHand);

        const fishingClawGeo = makeTaperedTube(
            [[0, 0, 0], [sgn * -0.025 * S, -0.04 * S, 0.075 * S], [sgn * -0.045 * S, -0.105 * S, 0.12 * S]],
            [0.022 * S, 0.015 * S, 0.004 * S], 7, 6, { capEnds: true }
        );
        const fishingClaw = makeMesh(`spino_fishing_claw_${side}`, fishingClawGeo, matClaw);
        fishingClaw.position.set(sgn * -0.032 * S, 0.01 * S, 0.025 * S);
        clawHand.add(fishingClaw);
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matSkin, {
        scale: S,
        style: 'ribbon_vertical',
        name: 'spino_tail',
        zAttach: -L.halfL * 0.80,
        length: L.tailLen,
        droopY: -0.04 * S,
        rBase: L.chestRy * 0.56,
        rMid: 0.13 * S,
        rTip: 0.040 * S,
        aspect: 1.55,
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 20], y: [-38, 38] } });
    }

    const paddleMidPts = [
        [0.04 * S, 0.02 * S], [-0.22 * S, 0.24 * S], [-0.48 * S, 0.22 * S], [-0.52 * S, 0.02 * S],
        [-0.48 * S, -0.16 * S], [-0.22 * S, -0.17 * S], [0.04 * S, -0.02 * S]
    ];
    const paddleMidGeo = makeBeveledExtrude(paddleMidPts, 0.034 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.02 * S, bevelSegments: 2 });
    const paddleMid = makeMesh('spino_tail_paddle_mid', paddleMidGeo, matSail);
    tailRes.bones[1].add(paddleMid);

    const paddleTipPts = [
        [0.04 * S, 0.02 * S], [-0.22 * S, 0.20 * S], [-0.46 * S, 0.15 * S], [-0.56 * S, 0.0 * S],
        [-0.46 * S, -0.14 * S], [-0.22 * S, -0.15 * S], [0.04 * S, -0.02 * S]
    ];
    const paddleTipGeo = makeBeveledExtrude(paddleTipPts, 0.026 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.02 * S, bevelSegments: 2 });
    const paddleTip = makeMesh('spino_tail_paddle_tip', paddleTipGeo, matSail);
    tailRes.bones[2].add(paddleTip);

    const seatPt = torsoSpec.evalSurfaceAt(L.riderSeatZ, 0, 0.026 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, 0.16 * S, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const jawHost = faceRes && faceRes.jawPivot ? faceRes.jawPivot : headOffset;
    const mouthPos = faceRes && faceRes.jawMouthAnchorLocal ? faceRes.jawMouthAnchorLocal : [0, -0.04 * S, L.headLen * 0.78];
    addSocket('mouth_fx', jawHost, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_spino_torso', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_spino_head', type: 'box', parentNode: headOffset, layer: 'creature' });

    const sMid = torsoSpec.evalAtZ(L.riderSeatZ);
    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.hipY - 0.065 * S).toFixed(4)),
            frontLegLength: Number((armUpperLen + armLowerLen).toFixed(4)),
            rearLegLength: Number(rearTotalDrop.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            hockHeight: Number((rearTotalDrop * 0.20 + 0.065 * S).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4))
        }
    });
}