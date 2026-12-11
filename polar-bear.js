// Asset: polar_bear | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2B quadruped_mount) | Rig: quadruped_creature | Vinyl Chibi Style

export const meta = {
    id: 'polar_bear',
    name: 'Arctic Polar Bear',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['bear', 'polar_bear', 'arctic', 'wild', 'mount', 'quadruped', 'tundra'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacial_ivory', options: ['glacial_ivory', 'tundra_frost', 'aurora_guardian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.56, min: 1.38, max: 1.76, step: 0.06 },
        hornOrCrestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.65, max: 1.45, step: 0.1 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Glacial Vanguard Bear',
            values: { colorway: 'glacial_ivory', accentColor: '', bodyLength: 1.56, hornOrCrestScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Wild Tundra Cub-Bear',
            values: { colorway: 'glacial_ivory', accentColor: '', bodyLength: 1.38, hornOrCrestScale: 0.65, armorTier: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Armored War Grizzly of the North',
            values: { colorway: 'tundra_frost', accentColor: '', bodyLength: 1.76, hornOrCrestScale: 1.45, armorTier: 3, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Aurora Borealis Spirit Bear',
            values: { colorway: 'aurora_guardian', accentColor: '#00E5FF', bodyLength: 1.60, hornOrCrestScale: 1.25, armorTier: 2, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Expedition Pack Bear',
            values: { colorway: 'tundra_frost', accentColor: '#FF9E2C', bodyLength: 1.64, hornOrCrestScale: 0.85, armorTier: 1, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['arctic_ice_cavern', 'viking_frost_warrior', 'glacial_rune_greataxe', 'expedition_supply_sled'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll,
        makeSkinnedLimb, makeConformedLimbCuff, makeSculptedPawOrHoof,
        makeRoundedBox, makeSmoothBlob, makeCurvedPatch, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        blendSeamNormals, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacial_ivory', 'tundra_frost', 'aurora_guardian'], 'glacial_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.38, 1.76, 1.56);
    const hornOrCrestScale = clamp(options.hornOrCrestScale, 0.65, 1.45, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornOrCrestScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        glacial_ivory: {
            coat: '#EEF5FB', underbelly: '#FFF6E5', ruff: '#DCE8F5', nose: '#2E333B',
            leather: '#5A3A22', cloth: '#2F6FD6', armor: '#B8C4D0', brass: '#D4A24C', crystal: '#00E5FF'
        },
        tundra_frost: {
            coat: '#DCE6F2', underbelly: '#EEF5FB', ruff: '#B8CCE0', nose: '#262B33',
            leather: '#6E4726', cloth: '#C93B4B', armor: '#7A828E', brass: '#D4A24C', crystal: '#FF9E2C'
        },
        aurora_guardian: {
            coat: '#E3F0FC', underbelly: '#F4F9FF', ruff: '#B2D8F7', nose: '#1F2630',
            leather: '#3A414A', cloth: '#3B8C5A', armor: '#D4A24C', brass: '#B8C4D0', crystal: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.glacial_ivory;
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const L = strictLayout({
        S,
        armorTier,
        crestS: hornOrCrestScale * S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.36 * S,
        chestRy: 0.39 * S,
        hipY: 0.86 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.32 * S,
        saddleZ: 0.02 * S,
        headLen: 0.44 * S,
        craniumW: 0.25 * S,
        craniumH: 0.23 * S,
        snoutW: 0.14 * S,
        snoutH: 0.13 * S,
        neckH: 0.42 * S,
        neckFwd: 0.32 * S,
        rMedallion: 0.052 * S
    });

    const matCoat = makeMat('mat_bear_coat', 'primary_surface', {
        color: pal.coat, roughness: 0.82, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matUnderbelly = makeMat('mat_bear_underbelly', 'organic_skin', {
        color: pal.underbelly, roughness: 0.86, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matRuff = makeMat('mat_bear_ruff', 'cloth_accent', {
        color: pal.ruff, roughness: 0.78, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matNose = makeMat('mat_bear_nose', 'organic_skin', {
        color: pal.nose, roughness: 0.38, metalness: 0.06, microKind: 'leather'
    });
    const matLeather = makeMat('mat_bear_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_bear_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matArmor = makeMat('mat_bear_armor', 'metal_hardware', {
        color: pal.armor, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_bear_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matCrystal = makeMat('mat_bear_crystal', 'emissive_core', {
        color: crystalHex, roughness: 0.12, metalness: 0.14,
        emissive: crystalHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.22,
        nightEmissive: crystalHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const decalCompassMat = makeCanvasDecal('decal_bear_compass', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#1E2631';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.05;
        ctx.stroke();
        ctx.fillStyle = '#00E5FF';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.72);
        ctx.lineTo(cx + r * 0.22, cy);
        ctx.lineTo(cx, cy + r * 0.72);
        ctx.lineTo(cx - r * 0.22, cy);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = `bold ${Math.round(w * 0.16)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('N', cx, cy - r * 0.52, w * 0.35);
    }, { size: 256, clipCircle: true, roughness: 0.24, metalness: 0.20 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacial_ivory;
        const cHex = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_bear_coat) matByName.mat_bear_coat.color.set(p.coat);
        if (matByName.mat_bear_underbelly) matByName.mat_bear_underbelly.color.set(p.underbelly);
        if (matByName.mat_bear_ruff) matByName.mat_bear_ruff.color.set(p.ruff);
        if (matByName.mat_bear_leather) matByName.mat_bear_leather.color.set(p.leather);
        if (matByName.mat_bear_cloth) matByName.mat_bear_cloth.color.set(p.cloth);
        if (matByName.mat_bear_armor) matByName.mat_bear_armor.color.set(p.armor);
        if (matByName.mat_bear_brass) matByName.mat_bear_brass.color.set(p.brass);
        if (matByName.mat_bear_crystal) {
            matByName.mat_bear_crystal.color.set(cHex);
            setDayEmissive(matByName.mat_bear_crystal, cHex, 0.22);
            setNightEmissive(matByName.mat_bear_crystal, cHex, 1.45);
        }
    });

    // 1. Root Body Pivot & 3-Zone Anatomical Torso
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.94, 0.98, 0.05 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.06,
        sternalKeel: 0.14,
        bellyFlat: 0.12,
        muscleProfile: { pectoralBulge: 0.16, ribFluting: 0.04, flankTuck: 0.06, haunchFlare: 0.18 }
    });
    const torsoMesh = markNamedPart(makeMesh('bear_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Ventral Countershading Fur Plates (strictly inside [-0.85*halfL, +0.85*halfL])
    for (const [idx, zFrac] of [-0.52, 0.0, 0.52].entries()) {
        const zVal = L.halfL * zFrac;
        const sl = torsoSpec.evalAtZ(zVal);
        const bellyGeo = makeCurvedPatch(sl.rx * 1.15, L.len * 0.24, 0.018 * S, 1.6 / S, 0.35 / S, { segX: 6, segY: 3, oval: 0.65 });
        const bellyPatch = makeMesh(`bear_belly_fur_${idx + 1}`, bellyGeo, matUnderbelly);
        bellyPatch.position.set(0, sl.botY + 0.006 * S, zVal);
        bellyPatch.rotation.x = Math.PI * 0.5;
        bodyPivot.add(bellyPatch);
    }

    // Static Scapula & Haunch Musculature Masses with Seam Blending
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, scaleX: 0.72, scaleY: 1.12, scaleZ: 1.05, amp: 0.04, seed: side === 'l' ? 11 : 12 });
        const scapMesh = makeMesh(`bear_scapula_mass_${side}`, scapGeo, matCoat);
        scapMesh.position.set(sgn * (sFront.rx * 0.76), sFront.cy + 0.04 * S, L.frontZ + 0.02 * S);
        bodyPivot.add(scapMesh);
        blendSeamNormals(scapMesh, null, torsoMesh, null, 0.06 * S);

        const haunchGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, scaleX: 0.76, scaleY: 1.15, scaleZ: 1.12, amp: 0.04, seed: side === 'l' ? 21 : 22 });
        const haunchMesh = makeMesh(`bear_haunch_mass_${side}`, haunchGeo, matCoat);
        haunchMesh.position.set(sgn * (sRear.rx * 0.78), sRear.cy + 0.03 * S, L.rearZ - 0.02 * S);
        bodyPivot.add(haunchMesh);
        blendSeamNormals(haunchMesh, null, torsoMesh, null, 0.06 * S);
    }

    // Dorsal Frost-Fur Crest Tufts (strictly outside |z - L.saddleZ| <= 0.14 * S to guarantee zero seat obstruction)
    for (const [idx, zPos] of [L.frontZ + 0.12 * S, L.frontZ - 0.04 * S, L.rearZ + 0.08 * S, L.rearZ - 0.10 * S].entries()) {
        const sl = torsoSpec.evalAtZ(zPos);
        const tuftGeo = makeRoundedBox(0.08 * L.crestS, 0.055 * L.crestS, 0.11 * L.crestS, 0.022 * L.crestS, 2, 2.4, 0.65);
        const tuft = makeMesh(`bear_dorsal_tuft_${idx + 1}`, tuftGeo, matRuff);
        tuft.position.set(0, sl.topY - 0.010 * S, zPos);
        tuft.rotation.x = -0.22;
        bodyPivot.add(tuft);
    }

    // Hero Asymmetric Accent #1: Left Shoulder Frost-Crystal Cluster (present across all presets)
    const shardFlFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.04 * S, 0.68, -0.008 * S);
    const shardHost = makeOffsetGroup(bodyPivot, 'bear_frost_cluster_l_offset', { rot: shardFlFrame.rotLongitudinal, pos: shardFlFrame.pos });
    const mainShardGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.048 * L.crestS, 0.11 * L.crestS, 0.048 * L.crestS, 0.010 * L.crestS, 1, 2.2, 0.45)), 0.18);
    const mainShard = markNamedPart(makeMesh('bear_shoulder_crystal_l', mainShardGeo, matCrystal));
    mainShard.position.set(0, 0.038 * L.crestS, 0);
    mainShard.rotation.set(0.18, 0.12, 0.28);
    shardHost.add(mainShard);

    const subShardGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.034 * L.crestS, 0.075 * L.crestS, 0.034 * L.crestS, 0.008 * L.crestS, 1, 2.2, 0.5)), 0.18);
    const subShard = makeMesh('bear_shoulder_crystal_sub_l', subShardGeo, matCrystal);
    subShard.position.set(0.024 * L.crestS, 0.022 * L.crestS, -0.028 * L.crestS);
    subShard.rotation.set(-0.22, 0.25, 0.42);
    shardHost.add(subShard);

    // Hero Asymmetric Accent #2: Right Shoulder Arctic Brass Wayfinder Tag & Collar Strap
    const tagFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.08 * S, -0.78, -0.006 * S);
    const tagHost = makeOffsetGroup(bodyPivot, 'bear_wayfinder_tag_r_offset', { rot: tagFrame.rotLongitudinal, pos: tagFrame.pos });
    const tagMount = makeMesh('bear_wayfinder_bracket_r', makeRoundedBox(0.042 * S, 0.026 * S, 0.064 * S, 0.008 * S, 1, 2.3), matLeather);
    tagHost.add(tagMount);
    const tagPlate = makeMesh('bear_wayfinder_plate_r', makeRoundedBox(0.032 * S, 0.032 * S, 0.046 * S, 0.008 * S, 1, 2.4), matBrass);
    tagPlate.position.set(0, 0.010 * S, 0);
    tagHost.add(tagPlate);

    // 2. Muscular Neck & Ruff
    const headSpec = {
        headProfile: 'canine_fox',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.028 * S,
        browRidge: 0.018 * S,
        cheekboneFlare: 0.024 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        name: 'bear_neck',
        zNeck: L.halfL * 0.82,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.21 * S,
        rMid: 0.18 * S,
        rTip: 0.14 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    for (const [idx, uVal] of [0.22, 0.50, 0.74].entries()) {
        const dInfo = neckRes.evalNeckAt(uVal, -0.008 * S);
        const maneTuft = makeMesh(
            `bear_neck_crest_${idx + 1}`,
            makeRoundedBox(0.095 * L.crestS, 0.052 * L.crestS, 0.095 * L.crestS, 0.020 * L.crestS, 2, 2.4, 0.65),
            matRuff
        );
        maneTuft.position.set(...dInfo.localPos);
        maneTuft.rotation.x = -0.28;
        dInfo.bone.add(maneTuft);
    }

    for (const [idx, uVal] of [0.28, 0.62].entries()) {
        const vInfo = neckRes.evalNeckSurfaceAt(uVal, Math.PI, -0.006 * S);
        const throatPlate = makeMesh(
            `bear_throat_ruff_${idx + 1}`,
            makeRoundedBox(0.12 * S, 0.036 * S, 0.09 * S, 0.014 * S, 2, 2.4, 0.75),
            matUnderbelly
        );
        throatPlate.position.set(...vInfo.localPos);
        throatPlate.rotation.x = vInfo.rotX;
        vInfo.bone.add(throatPlate);
    }

    // 3. Head, Craniofacial Features, Ears & Brow Gem / Armor
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-42, 42], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.24, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('bear_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matCoat,
        primary: matCoat,
        trim: matNose,
        nostril: matNose,
        trimDark: matNose
    }, {
        faceHost: headOffset,
        archetypeRole: 'canine_fox',
        irisColor: crystalHex,
        pupilShape: 'round',
        eyeRadius: 0.021 * S,
        browFierceness: 0.35,
        hasArticulatedJaw: true,
        fangPairs: 2
    });

    // Cheek Ruff Tufts on Head
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheekPt = evalCreatureHeadPoint(headSpec, 0.24, sgn * 102, -0.006 * S);
        const cheekTuft = makeMesh(
            `bear_cheek_ruff_${side}`,
            makeRoundedBox(0.052 * L.crestS, 0.078 * L.crestS, 0.068 * L.crestS, 0.018 * L.crestS, 2, 2.4, 0.65),
            matRuff
        );
        cheekTuft.position.set(...cheekPt);
        cheekTuft.rotation.set(0.12, sgn * 0.32, sgn * -0.24);
        headOffset.add(cheekTuft);

        // Articulated Rounded Polar Bear Ears
        const earPt = evalCreatureHeadPoint(headSpec, 0.18, sgn * 42, -0.006 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earPt, {
            role: 'ear_swivel', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 25], z: [-22, 22] }
        }));
        const earCup = makeMesh(
            `bear_ear_outer_${side}`,
            makeRoundedBox(0.062 * S, 0.068 * S, 0.016 * S, 0.022 * S, 2, 2.5, 0.82),
            matCoat
        );
        earCup.position.set(0, 0.026 * S, 0);
        earPivot.add(earCup);

        const earInner = makeMesh(
            `bear_ear_inner_${side}`,
            makeRoundedBox(0.036 * S, 0.040 * S, 0.012 * S, 0.012 * S, 1, 2.4, 0.80),
            matNose
        );
        earInner.position.set(0, 0.024 * S, 0.006 * S);
        earPivot.add(earInner);
    }

    // Forehead Frost Gem (normalOffset accounts for chamfron when armorTier >= 2 so it never clips)
    const gemNormalOffset = (armorTier >= 2 ? 0.044 : 0.014) * S;
    const browGemPt = evalCreatureHeadPoint(headSpec, 0.34, 0, gemNormalOffset);
    const browGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.040 * S, 0.040 * S, 0.026 * S, 0.009 * S, 1, 2.3)), 0.2);
    const browGem = markNamedPart(makeMesh('bear_brow_gem', browGemGeo, matCrystal));
    browGem.position.set(...browGemPt);
    headOffset.add(browGem);

    if (armorTier >= 2) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.16, tEnd: 0.76, clearance: 0.012 * S, thickness: 0.014 * S, crestHeight: 0.010 * S, spanAngleDeg: 72
        });
        headOffset.add(markNamedPart(makeMesh('bear_chamfron', chamfronGeo, matArmor)));
    }

    // 4. Four Plantigrade-Stylized Digitigrade Legs with Conformed Fetlock Cuffs & Sculpted Paws
    const deg = Math.PI / 180;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 38;
        const ankleX = isFront ? -4 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.06 * S) / Math.max(0.6, cosSum);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.135 : 0.145) * S,
                rJoint: 0.095 * S,
                rEnd: 0.078 * S,
                chubbyFlare: 0.22,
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

            const cuffMat = armorTier >= 2 ? matArmor : matRuff;
            const cuffGeo = makeConformedLimbCuff(leg, {
                segment: 'lower', yStartFrac: 0.25, yEndFrac: 0.72,
                clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.018 * S
            });
            const legCuff = makeMesh(`bear_leg_cuff_${prefix}${side}`, cuffGeo, cuffMat);
            leg.lowerAttachFrame.add(legCuff);

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'canine_paw', {
                primary: matCoat, skin: matUnderbelly, claw: matNose, pad: matNose
            }, { scale: S * 1.18 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);
        }
    }

    // 5. Stubby Arctic Tail & Fluffy Tip Pom
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        style: 'terrestrial',
        name: 'bear_tail',
        points: [[0, 0, 0], [0, -0.08 * S, -0.11 * S], [0, -0.18 * S, -0.16 * S]],
        radii: [0.068 * S, 0.058 * S, 0.036 * S],
        boneCount: 2,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 25], y: [-28, 28] } });
    }
    const tailPom = makeMesh(
        'bear_tail_pom',
        makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.15, amp: 0.05, seed: 33 }),
        matRuff
    );
    tailRes.tipBone.add(tailPom);

    // 6. Saddle Tack, Bedroll, Stirrups & Tiered Barding
    if (armorTier >= 1) {
        const saddlePadGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.24 * S, L.saddleZ + 0.22 * S, {
            thickness: 0.024 * S, clearance: 0.010 * S, spanAngleDeg: 108
        });
        bodyPivot.add(markNamedPart(makeMesh('bear_saddle_pad', saddlePadGeo, matLeather)));

        const trimPadGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.19 * S, L.saddleZ + 0.17 * S, {
            thickness: 0.018 * S, clearance: 0.028 * S, spanAngleDeg: 88
        });
        bodyPivot.add(makeMesh('bear_saddle_cloth', trimPadGeo, matCloth));

        buildSaddleBedroll('bear_bedroll_r', torsoSpec, {
            cloth: matCloth, strap: matLeather, buckle: matBrass
        }, {
            scale: S, zCenter: L.saddleZ - 0.26 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        // Left Flank Conformed Expedition Satchel
        const bagFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.18 * S, 1.18, 0.032 * S);
        const bagHost = makeOffsetGroup(bodyPivot, 'bear_satchel_l_offset', { rot: bagFrame.rotLongitudinal, pos: bagFrame.pos });
        const bagBody = markNamedPart(makeMesh('bear_satchel_bag_l', makeRoundedBox(0.095 * S, 0.16 * S, 0.18 * S, 0.024 * S, 2, 2.4), matLeather));
        bagHost.add(bagBody);
        const bagFlap = makeMesh('bear_satchel_flap_l', makeRoundedBox(0.105 * S, 0.068 * S, 0.19 * S, 0.018 * S, 2, 2.4), matCloth);
        bagFlap.position.set(0.006 * S, 0.056 * S, 0);
        bagHost.add(bagFlap);
        const bagBuckle = makeMesh('bear_satchel_buckle_l', makeRoundedBox(0.024 * S, 0.042 * S, 0.038 * S, 0.006 * S, 1, 2.3), matBrass);
        bagBuckle.position.set(0.052 * S, 0.012 * S, 0);
        bagHost.add(bagBuckle);
    }

    if (armorTier >= 2) {
        // Chest Harness & Arctic Compass Medallion with Circular Decal
        const chestPt = torsoSpec.evalSurfaceAt(L.halfL * 0.88, 0, 0.012 * S);
        const medallionGeo = makeLatheProfile([
            [0, -0.016 * S],
            [L.rMedallion, -0.016 * S],
            [L.rMedallion, 0.012 * S],
            [L.rMedallion * 0.88, 0.018 * S],
            [0, 0.018 * S]
        ], 16);
        medallionGeo.rotateX(Math.PI * 0.5);
        const medallionMesh = markNamedPart(makeMesh('bear_chest_medallion', medallionGeo, matBrass));
        medallionMesh.position.set(0, sFront.cy - 0.02 * S, chestPt[2] + 0.012 * S);
        bodyPivot.add(medallionMesh);

        mountSurfaceDecal('bear_compass_decal', medallionMesh, decalCompassMat, [L.rMedallion * 1.55, L.rMedallion * 1.55], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    if (armorTier >= 3) {
        // Heavy Shoulder & Croup Barding Plates
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const shFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.02 * S, sgn * 1.05, 0.018 * S);
            const shGroup = makeOffsetGroup(bodyPivot, `bear_pauldron_${side}_offset`, { rot: shFrame.rotLongitudinal, pos: shFrame.pos });
            const pauldronGeo = makeCurvedPatch(0.22 * S, 0.26 * S, 0.022 * S, 1.8 / S, 0.8 / S, { segX: 6, segY: 4, oval: 0.45 });
            const pauldronMesh = markNamedPart(makeMesh(`bear_pauldron_plate_${side}`, pauldronGeo, matArmor));
            pauldronMesh.rotation.y = sgn * Math.PI * 0.5;
            shGroup.add(pauldronMesh);

            const crFrame = torsoSpec.evalSurfaceFrameAt(L.rearZ + 0.04 * S, sgn * 0.95, 0.018 * S);
            const crGroup = makeOffsetGroup(bodyPivot, `bear_croup_plate_${side}_offset`, { rot: crFrame.rotLongitudinal, pos: crFrame.pos });
            const croupGeo = makeCurvedPatch(0.20 * S, 0.24 * S, 0.020 * S, 1.6 / S, 0.7 / S, { segX: 6, segY: 4, oval: 0.45 });
            const croupMesh = makeMesh(`bear_croup_plate_${side}`, croupGeo, matArmor);
            croupMesh.rotation.y = sgn * Math.PI * 0.5;
            crGroup.add(croupMesh);
        }
    }

    // Swinging Stirrup Pivots & Sockets
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, (armorTier >= 1 ? 0.038 : 0.018) * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = markNamedPart(mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.022 * S), sMid.cy + 0.04 * S, L.saddleZ + 0.05 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        }));
        const strapMesh = makeMesh(`bear_stirrup_strap_${side}`, makeRoundedBox(0.018 * S, 0.24 * S, 0.036 * S, 0.005 * S, 1, 2.2), matLeather);
        strapMesh.position.set(0, -0.12 * S, 0);
        stPivot.add(strapMesh);

        const ironMesh = makeMesh(`bear_stirrup_iron_${side}`, makeRoundedBox(0.032 * S, 0.10 * S, 0.088 * S, 0.010 * S, 1, 2.6), matBrass);
        ironMesh.position.set(0, -0.28 * S, 0);
        stPivot.add(ironMesh);

        addSocket(`stirrup_${side}`, stPivot, [0, -0.32 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.082 * S, -0.035 * S, L.headLen * 0.68], [0, 0, 0], { accepts: ['reins_anchor'] });
    }

    addSocket('head_top', headOffset, [0, 0.14 * S, 0.08 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthHost = (faceRes && faceRes.jawPivot) ? faceRes.jawPivot : headOffset;
    const mouthPos = (faceRes && faceRes.jawMouthAnchorLocal) ? faceRes.jawMouthAnchorLocal : [0, -0.05 * S, L.headLen * 0.82];
    addSocket('mouth_fx', mouthHost, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('saddlebag_l', bodyPivot, [sMid.rx + 0.04 * S, sMid.cy + 0.02 * S, L.saddleZ - 0.18 * S], [0, Math.PI * 0.5, 0], { accepts: ['backpack', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_polar_bear_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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
            stirrupDropY: Number((0.32 * S).toFixed(4))
        }
    });
}