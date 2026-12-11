// Asset: savanna_spotted_hyena | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Blueprint: Sloping-back spotted hyena with shaggy dorsal mane, rounded ears, articulated jaw, and scavenger collar tiers.
// Rig: quadruped_creature (hybrid unified skeleton, digitigrade 3-bone legs, 3-bone neck, 3-bone tail, jaw + ear pivots).

export const meta = {
    id: 'savanna_spotted_hyena',
    name: 'Savanna Spotted Hyena',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wild_predator', 'articulated_jaw', 'equippable_sockets'],
    sceneTags: ['hyena', 'savanna', 'predator', 'wild_animal', 'quadruped', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'savanna_ochre', options: ['savanna_ochre', 'dusk_striped', 'ash_cackle'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.94, min: 0.84, max: 1.04, step: 0.04 },
        maneCrestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        collarTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 2, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Savanna Laugher', values: { colorway: 'savanna_ochre', accentColor: '', bodyLength: 0.94, maneCrestScale: 1.0, collarTier: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Scavenger', values: { colorway: 'savanna_ochre', accentColor: '', bodyLength: 0.84, maneCrestScale: 0.75, collarTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Alpha Matriarch', values: { colorway: 'ash_cackle', accentColor: '', bodyLength: 1.04, maneCrestScale: 1.35, collarTier: 2, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Moonlit Stalker', values: { colorway: 'dusk_striped', accentColor: '#FF9E2C', bodyLength: 0.96, maneCrestScale: 1.15, collarTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild Dusk Mane', values: { colorway: 'dusk_striped', accentColor: '#00E5FF', bodyLength: 0.90, maneCrestScale: 1.20, collarTier: 0, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['savanna_acacia_tree', 'savanna_lioness', 'savanna_watering_hole', 'tribal_bone_totem'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, blendSeamNormals, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, makeCurvedPatch, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeRoundedBox, makeLatheProfile,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['savanna_ochre', 'dusk_striped', 'ash_cackle'], 'savanna_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.84, 1.04, 0.94);
    const maneCrestScale = clamp(options.maneCrestScale, 0.75, 1.35, 1.0);
    const collarTier = clampInt(options.collarTier, 0, 2, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, maneCrestScale, collarTier, nightMode, scale: S });

    const PALETTES = {
        savanna_ochre: {
            coat: '#C9965B', belly: '#EAD4B0', spot: '#462D1D', mane: '#3B2518',
            mask: '#2E221C', earInner: '#B87C68', leather: '#5A3A22', metal: '#D4A24C',
            bone: '#EFE6D2', eye: '#D98E2B', glow: '#FF9E2C'
        },
        dusk_striped: {
            coat: '#9E856E', belly: '#D6C4B0', spot: '#342B26', mane: '#251F1D',
            mask: '#231E1D', earInner: '#9C7368', leather: '#473124', metal: '#B8C4D0',
            bone: '#E6DEC8', eye: '#E07A2E', glow: '#FF9E2C'
        },
        ash_cackle: {
            coat: '#7D7772', belly: '#C7BFB6', spot: '#2C292A', mane: '#1F1D20',
            mask: '#1C1B1E', earInner: '#8E6D6B', leather: '#3D2B22', metal: '#D4A24C',
            bone: '#F2EAD9', eye: '#E6A23C', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.savanna_ochre;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.205 * S,
        chestRy: 0.228 * S,
        hipY: 0.55 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.31 * S,
        headLen: 0.34 * S,
        craniumW: 0.205 * S,
        craniumH: 0.195 * S,
        neckH: 0.26 * S,
        neckFwd: 0.24 * S,
        maneScale: maneCrestScale,
        collarTier
    });

    const matCoat = makeMat('mat_hyena_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.58, metalness: 0.02, microKind: 'hide_wrinkle',
        aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matBelly = makeMat('mat_hyena_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.62, metalness: 0.02,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matSpot = makeMat('mat_hyena_spot', 'organic_skin', {
        color: pal.spot, roughness: 0.64, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matMane = makeMat('mat_hyena_mane', 'cloth_accent', {
        color: pal.mane, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMask = makeMat('mat_hyena_mask', 'organic_skin', {
        color: pal.mask, roughness: 0.52, metalness: 0.03, microKind: 'hide_wrinkle'
    });
    const matEarInner = makeMat('mat_hyena_ear_inner', 'organic_skin', {
        color: pal.earInner, roughness: 0.54, metalness: 0.02
    });
    const matBone = makeMat('mat_hyena_bone', 'stone_mineral', {
        color: pal.bone, roughness: 0.38, metalness: 0.04, microKind: 'horn_bone'
    });
    const matGum = makeMat('mat_hyena_gum', 'organic_skin', {
        color: '#6E363A', roughness: 0.42, metalness: 0.02
    });
    const matTongue = makeMat('mat_hyena_tongue', 'organic_skin', {
        color: '#B85A60', roughness: 0.36, metalness: 0.02
    });
    const matLeather = makeMat('mat_hyena_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matMetal = makeMat('mat_hyena_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_hyena_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.savanna_ochre;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hyena_coat) matByName.mat_hyena_coat.color.set(p.coat);
        if (matByName.mat_hyena_belly) matByName.mat_hyena_belly.color.set(p.belly);
        if (matByName.mat_hyena_spot) matByName.mat_hyena_spot.color.set(p.spot);
        if (matByName.mat_hyena_mane) matByName.mat_hyena_mane.color.set(p.mane);
        if (matByName.mat_hyena_mask) matByName.mat_hyena_mask.color.set(p.mask);
        if (matByName.mat_hyena_ear_inner) matByName.mat_hyena_ear_inner.color.set(p.earInner);
        if (matByName.mat_hyena_leather) matByName.mat_hyena_leather.color.set(p.leather);
        if (matByName.mat_hyena_metal) matByName.mat_hyena_metal.color.set(p.metal);
        if (matByName.mat_hyena_bone) matByName.mat_hyena_bone.color.set(p.bone);
        if (matByName.mat_hyena_glow) {
            matByName.mat_hyena_glow.color.set(g);
            setDayEmissive(matByName.mat_hyena_glow, g, 0.18);
            setNightEmissive(matByName.mat_hyena_glow, g, 1.40);
        }
    });

    // ---- 1. Torso & Sloping Forequarter Musculature ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-16, 16] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.84, 0.78, 0.052 * S, {
        dorsalRidge: 0.08,
        sternalKeel: 0.14,
        bellyFlat: 0.06,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.06, flankTuck: 0.12, haunchFlare: 0.08 }
    });
    const torsoMesh = markNamedPart(makeMesh('hyena_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.38, L.len * 0.64, 0.008 * S, 1 / (sMid.rx * 1.04), 0, { segX: 6, segY: 3, oval: 0.86 });
    const bellyPatch = makeMesh('hyena_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.004 * S, 0.02 * S);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    // Sculpted static shoulder hump & rear haunches (blended into torso)
    const shoulderGeo = makeSmoothBlob(0.115 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.68, scaleY: 1.18, scaleZ: 1.24, seed: 11 });
    const haunchGeo = makeSmoothBlob(0.092 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.64, scaleY: 1.06, scaleZ: 1.18, seed: 23 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sh = makeMesh(`hyena_scapula_${side}`, shoulderGeo, matCoat);
        sh.position.set(sgn * (sFront.rx * 0.72), sFront.cy + sFront.ry * 0.24, L.frontZ - 0.02 * S);
        sh.rotation.set(0.16, sgn * 0.12, -sgn * 0.18);
        bodyPivot.add(sh);
        blendSeamNormals(sh, null, torsoMesh, null, 0.06 * S);

        const ha = makeMesh(`hyena_haunch_${side}`, haunchGeo, matCoat);
        ha.position.set(sgn * (sRear.rx * 0.74), sRear.cy - 0.02 * S, L.rearZ + 0.02 * S);
        ha.rotation.set(-0.18, -sgn * 0.10, -sgn * 0.12);
        bodyPivot.add(ha);
        blendSeamNormals(ha, null, torsoMesh, null, 0.05 * S);
    }
    shoulderGeo.dispose();
    haunchGeo.dispose();

    // Signature spotted hyena flank markings (strictly inside [-0.76*halfL, +0.76*halfL])
    const spotDefs = [
        [0.54, 0.85, 0.044], [0.30, 1.18, 0.052], [0.06, 0.76, 0.048],
        [-0.18, 1.24, 0.054], [-0.42, 0.88, 0.046], [-0.64, 1.14, 0.038]
    ];
    const spotBaseGeo = makeSmoothBlob(1.0, { wSeg: 6, hSeg: 5, amp: 0.06, scaleX: 0.92, scaleY: 0.34, scaleZ: 1.16, seed: 37 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (let i = 0; i < spotDefs.length; i++) {
            const [zFrac, angBase, rSpot] = spotDefs[i];
            const zSpot = clamp(zFrac * L.halfL + (side === 'r' ? 0.028 * S : 0), -L.halfL * 0.76, L.halfL * 0.76, 0);
            const ang = sgn * (angBase + (side === 'r' ? 0.08 : 0));
            const frame = torsoSpec.evalSurfaceFrameAt(zSpot, ang, -0.002 * S);
            const spotMesh = makeMesh(`hyena_spot_${side}_${i}`, spotBaseGeo, matSpot, false);
            spotMesh.userData.aoOccluder = false;
            spotMesh.position.set(...frame.pos);
            spotMesh.rotation.set(...frame.rotLongitudinal);
            const rScaled = rSpot * S;
            spotMesh.scale.set(rScaled, rScaled, rScaled * (i % 2 === 0 ? 1.15 : 0.88));
            bodyPivot.add(spotMesh);
        }
    }
    spotBaseGeo.dispose();

    // ---- 2. Thick Muscular Neck & Erect Dorsal Mane ----
    const headSpec = {
        headProfile: 'canine_fox',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: 0.118 * S,
        snoutH: 0.114 * S,
        snoutDrop: 0.022 * S,
        browRidge: 0.024 * S,
        cheekboneFlare: 0.028 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        name: 'hyena_neck',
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

    // Shaggy dorsal mane tufts along neck + high withers
    const maneTuftGeo = makeBeveledExtrude(
        [[-0.044 * S, 0], [0.048 * S, 0], [0.026 * S, 0.092 * S * L.maneScale], [-0.032 * S, 0.068 * S * L.maneScale]],
        0.048 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S }
    );
    for (let i = 0; i < 3; i++) {
        const u = 0.20 + i * 0.26;
        const info = neckRes.evalNeckAt(u, -0.018 * S);
        const tuft = makeMesh(`hyena_neck_mane_${i}`, maneTuftGeo, matMane);
        tuft.position.set(...info.localPos);
        tuft.rotation.set(-0.28 + i * 0.08, 0, (i % 2 === 0 ? 1 : -1) * 0.04);
        const sc = (1.06 - i * 0.10);
        tuft.scale.set(sc, sc, sc);
        info.bone.add(tuft);
    }
    const backManeZs = [L.halfL * 0.62, L.halfL * 0.36, L.halfL * 0.08, -L.halfL * 0.20];
    for (let i = 0; i < backManeZs.length; i++) {
        const zM = backManeZs[i];
        const frame = torsoSpec.evalSurfaceFrameAt(zM, 0, -0.014 * S);
        const tuft = makeMesh(`hyena_spine_mane_${i}`, maneTuftGeo, matMane);
        tuft.position.set(...frame.pos);
        tuft.rotation.set(-0.18 - i * 0.06, 0, (i % 2 === 0 ? -1 : 1) * 0.05);
        const taper = 1.0 - i * 0.16;
        tuft.scale.set(taper, taper, taper);
        bodyPivot.add(tuft);
    }
    maneTuftGeo.dispose();

    // ---- 3. Broad Skull, Dark Muzzle Mask, Articulated Jaw & Rounded Ears ----
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 34], y: [-45, 45], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.18, 0, 0], [0, 0, 0], { isPreview: false });

    const headGeo = makeCreatureHeadLoft(headSpec);
    const headMesh = markNamedPart(makeMesh('hyena_head', headGeo, matCoat));
    headOffset.add(headMesh);
    headGeo.dispose();

    // Conformed dark muzzle mask (signature black hyena snout)
    const maskGeo = makeConformedHeadArmor(headSpec, {
        tStart: 0.56, tEnd: 0.96, segZ: 6, segA: 10, spanAngleDeg: 84,
        thickness: 0.004 * S, clearance: 0.0012 * S, crestHeight: 0
    });
    const maskMesh = makeMesh('hyena_muzzle_mask', maskGeo, matMask);
    maskMesh.userData.aoOccluder = false;
    headOffset.add(maskMesh);
    maskGeo.dispose();

    const faceRes = buildCreatureFacialFeatures(
        headSpec, headMesh, headPivot,
        {
            skin: matCoat, trim: matMask, horn: matBone, nostril: matMask,
            trimDark: matMask, gum: matGum, teeth: matBone, tongue: matTongue
        },
        {
            faceHost: headOffset,
            archetypeRole: 'canine_fox',
            irisColor: pal.eye,
            pupilShape: 'round',
            browFierceness: 0.65,
            hasArticulatedJaw: true,
            jawOpenRatio: 0.10,
            fangPairs: 2
        }
    );

    // Broad rounded dish-like ears (left ear tilted with battle scar notch for hero asymmetry)
    const earOuterGeo = makeBeveledExtrude(
        [[-0.036 * S, 0], [0.036 * S, 0], [0.044 * S, 0.068 * S], [0.022 * S, 0.106 * S], [-0.022 * S, 0.106 * S], [-0.044 * S, 0.068 * S]],
        0.015 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.022 * S }
    );
    const earInnerGeo = makeBeveledExtrude(
        [[-0.022 * S, 0.012 * S], [0.022 * S, 0.012 * S], [0.026 * S, 0.060 * S], [0, 0.084 * S], [-0.026 * S, 0.060 * S]],
        0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.014 * S }
    );
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalCreatureHeadPoint(headSpec, 0.24, sgn * 56, -0.012 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headOffset, earPt, {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 22], z: [-24, 24] }
        });
        const cantZ = side === 'l' ? -0.34 : 0.20;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [-0.10, sgn * 0.24, cantZ], [0, 0, 0], { isPreview: false });
        const earOuter = makeMesh(`hyena_ear_${side}`, earOuterGeo, matMask);
        earOuter.position.set(0, -0.012 * S, 0);
        const earInner = makeMesh(`hyena_ear_inner_${side}`, earInnerGeo, matEarInner, false);
        earInner.position.set(0, -0.010 * S, 0.006 * S);
        earOff.add(earOuter, earInner);

        // Asymmetric brass ear-tag cuff on right ear
        if (side === 'r' && collarTier >= 1) {
            const cuffGeo = makeRoundedBox(0.018 * S, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.4);
            const earCuff = makeMesh('hyena_ear_cuff_r', cuffGeo, matMetal);
            earCuff.position.set(-0.036 * S, 0.052 * S, 0.002 * S);
            earOff.add(earCuff);
            cuffGeo.dispose();
        }
    }
    earOuterGeo.dispose();
    earInnerGeo.dispose();

    // ---- 4. Digitigrade Quadruped Legs (Front Taller than Sloping Rear, All 4 Flat at y = 0) ----
    const deg = Math.PI / 180;
    const legLens = { f: L.hipY, r: L.hipY };
    let hockHeightVal = 0.20 * S;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -20;
        const lowerX = isFront ? -14 : 40;
        const ankleX = isFront ? 4 : -20;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = isFront ? (sLeg.cy - sLeg.ry * 0.16) : (sLeg.cy - sLeg.ry * 0.28);
        const pawClearY = 0.044 * S;
        const totalDrop = (L.hipY + originY - pawClearY) / Math.max(0.6, cosSum);
        legLens[prefix] = totalDrop;
        if (!isFront) hockHeightVal = totalDrop * 0.22 * Math.cos(a3) + pawClearY;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.072 : 0.078) * S,
                rJoint: (isFront ? 0.048 : 0.046) * S,
                rEnd: 0.036 * S,
                chubbyFlare: 0.18,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.70), originY, zPos],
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

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'canine_paw', {
                primary: matMask, claw: matBone, pad: matMask
            }, { scale: S * 0.88 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);
        }
    }

    // ---- 5. Bushy Dark-Tipped Tail ----
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        style: 'terrestrial',
        name: 'hyena_tail',
        zAttach: -L.halfL * 0.80,
        points: [[0, 0, 0], [0, -0.08 * S, -0.15 * S], [0, -0.22 * S, -0.25 * S]],
        radii: [0.036 * S, 0.044 * S, 0.022 * S],
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 35], y: [-40, 40] } });
    }
    const tailBrushGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0.02 * S], [0.044 * S, 0.07 * S], [0.036 * S, 0.13 * S], [0, 0.18 * S]
    ], 10);
    const tailBrush = makeMesh('hyena_tail_brush', tailBrushGeo, matMane);
    tailBrush.rotation.x = -Math.PI * 0.68;
    tailBrush.position.set(0, 0.015 * S, 0.015 * S);
    tailRes.tipBone.add(tailBrush);
    tailBrushGeo.dispose();

    // ---- 6. Structure Tiers: Scavenger Bone Collar & Alpha Harness (Asymmetric Focal Accents) ----
    if (collarTier >= 1) {
        const collarPts = [];
        const sNeckBase = torsoSpec.evalAtZ(L.halfL * 0.72);
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            collarPts.push([
                Math.sin(a) * (sNeckBase.rx * 0.82),
                sNeckBase.cy + 0.035 * S + Math.cos(a) * (sNeckBase.ry * 0.78),
                L.halfL * 0.74 - Math.cos(a) * 0.065 * S
            ]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.020 * S, 18, 8, { closed: true, profile: 'strap', aspect: 1.35 });
        bodyPivot.add(markNamedPart(makeMesh('hyena_scavenger_collar', collarGeo, matLeather)));
        collarGeo.dispose();

        // Carved bone fang pendants + glowing spirit-bead totem (off-center asymmetric)
        const fangGeo = makeLatheProfile([
            [0, 0], [0.012 * S, 0.01 * S], [0.010 * S, 0.038 * S], [0, 0.068 * S]
        ], 8);
        const fangAngles = [-0.42, 0.0, 0.42];
        for (let i = 0; i < fangAngles.length; i++) {
            const a = fangAngles[i];
            const fang = makeMesh(`hyena_collar_fang_${i}`, fangGeo, matBone);
            fang.position.set(
                Math.sin(a) * (sNeckBase.rx * 0.78),
                sNeckBase.cy - sNeckBase.ry * 0.74,
                L.halfL * 0.74 + 0.068 * S + Math.cos(a) * 0.015 * S
            );
            fang.rotation.set(Math.PI + 0.16, 0, -a * 0.45);
            bodyPivot.add(fang);
        }
        fangGeo.dispose();

        const beadRingGeo = makeRoundedBox(0.044 * S, 0.044 * S, 0.024 * S, 0.014 * S, 2, 2.4);
        const beadRing = makeMesh('hyena_totem_frame', beadRingGeo, matMetal);
        beadRing.position.set(0.055 * S, sNeckBase.cy - sNeckBase.ry * 0.66, L.halfL * 0.74 + 0.074 * S);
        beadRing.rotation.set(0.24, 0.28, 0.14);
        bodyPivot.add(beadRing);
        beadRingGeo.dispose();

        const orbGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0 });
        const orb = makeMesh('hyena_totem_orb', orbGeo, matGlow, false);
        orb.position.set(0, 0, 0.008 * S);
        beadRing.add(orb);
        orbGeo.dispose();
    }

    if (collarTier >= 2) {
        // Alpha Pack leather shoulder harness + asymmetric right-flank scavenger pouch
        const harnessGeo = makeConformedSaddlePad(torsoSpec, L.frontZ - 0.11 * S, L.frontZ + 0.09 * S, {
            segZ: 5, segA: 12, spanAngleDeg: 140, thickness: 0.014 * S, clearance: 0.004 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('hyena_alpha_harness', harnessGeo, matLeather)));
        harnessGeo.dispose();

        const pouchFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ - 0.02 * S, -1.22, 0.018 * S);
        const pouchGeo = makeRoundedBox(0.052 * S, 0.105 * S, 0.125 * S, 0.018 * S, 2, 2.35);
        const pouch = makeMesh('hyena_flank_pouch_r', pouchGeo, matLeather);
        pouch.position.set(...pouchFrame.pos);
        pouch.rotation.set(...pouchFrame.rotLongitudinal);
        bodyPivot.add(pouch);
        pouchGeo.dispose();

        const claspGeo = makeRoundedBox(0.022 * S, 0.026 * S, 0.032 * S, 0.006 * S, 1, 2.4);
        const clasp = makeMesh('hyena_pouch_clasp_r', claspGeo, matMetal);
        clasp.position.set(0, 0.018 * S, 0.048 * S);
        pouch.add(clasp);
        claspGeo.dispose();

        // Forehead bone crest charm
        const browPt = evalCreatureHeadPoint(headSpec, 0.36, 0, 0.006 * S);
        const charmGeo = makeRoundedBox(0.032 * S, 0.022 * S, 0.032 * S, 0.008 * S, 1, 2.4);
        const charm = makeMesh('hyena_brow_totem', charmGeo, matGlow, false);
        charm.position.set(...browPt);
        charm.rotation.x = 0.25;
        headOffset.add(charm);
        charmGeo.dispose();
    }

    // ---- 7. Sockets, Colliders & Finalization ----
    addSocket('head_top', headOffset, [0, L.craniumH * 0.52, L.headLen * 0.14], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const jawTarget = (faceRes && faceRes.jawPivot) ? faceRes.jawPivot : headOffset;
    const mouthAnchor = (faceRes && faceRes.jawMouthAnchorLocal) ? faceRes.jawMouthAnchorLocal : [0, -0.045 * S, L.headLen * 0.72];
    addSocket('mouth_fx', jawTarget, mouthAnchor, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(bodyPivot, { name: 'col_hyena_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headOffset, { name: 'col_hyena_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((legLens.f + legLens.r) * 0.5).toFixed(4)),
            frontLegLength: Number(legLens.f.toFixed(4)),
            rearLegLength: Number(legLens.r.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            hockHeight: Number(hockHeightVal.toFixed(4))
        }
    });
}