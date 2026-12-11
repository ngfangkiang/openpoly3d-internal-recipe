// Asset: fae_pixie_sprite | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Style: vinyl_chibi
// Features: 4-lobe articulated gossamer wings, pointed fae ears, petal overskirt, 3 headgear variants

export const meta = {
    id: 'fae_pixie_sprite',
    name: 'Fae Pixie Sprite',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'articulated_wings'],
    sceneTags: ['character', 'mage', 'fairy', 'pixie', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'meadow_bloom', options: ['meadow_bloom', 'moonlit_fae', 'autumn_pixie'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.06 },
        wingTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'flower_crown', options: ['flower_crown', 'mushroom_cap', 'antennae_tiara'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Meadow Bloom', values: { colorway: 'meadow_bloom', accentColor: '', buildWidth: 1.0, wingTier: 2, headgearStyle: 'flower_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sprout Pixie', values: { colorway: 'meadow_bloom', accentColor: '', buildWidth: 0.88, wingTier: 1, headgearStyle: 'antennae_tiara', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Monarch Fae', values: { colorway: 'autumn_pixie', accentColor: '', buildWidth: 1.12, wingTier: 3, headgearStyle: 'flower_crown', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Sprite', values: { colorway: 'moonlit_fae', accentColor: '#00E5FF', buildWidth: 1.0, wingTier: 3, headgearStyle: 'antennae_tiara', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Toadstool Sprite', values: { colorway: 'autumn_pixie', accentColor: '#FF9E2C', buildWidth: 0.94, wingTier: 2, headgearStyle: 'mushroom_cap', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['dewdrop_fae_wand', 'luminous_pollen_lantern', 'toadstool_fairy_house', 'gossamer_wing_cloak'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeCurvedPatch, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead,
        makeBonePivot, makeOffsetGroup, inferHumanoidRoleProfile, buildHumanoidRigTrunk,
        createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle, evalVinylHeadPoint,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['meadow_bloom', 'moonlit_fae', 'autumn_pixie'], 'meadow_bloom');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.12, 1.0);
    const wingTier = clampInt(options.wingTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['flower_crown', 'mushroom_cap', 'antennae_tiara'], 'flower_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, wingTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        meadow_bloom: {
            tunic: '#49A36B', leaf: '#2E7D4E', leather: '#6D4C33', metal: '#E2B857',
            skin: '#F6CCB0', hair: '#5A3A6E', petal: '#FF7EA8', cream: '#FFF6E5',
            wing: '#A6F4E8', gem: '#6BFFB8'
        },
        moonlit_fae: {
            tunic: '#384B8C', leaf: '#283668', leather: '#342B48', metal: '#C6D4E8',
            skin: '#EED0C4', hair: '#2B3252', petal: '#B988FF', cream: '#EEF4FF',
            wing: '#8FD8FF', gem: '#00E5FF'
        },
        autumn_pixie: {
            tunic: '#C9633B', leaf: '#8E3E26', leather: '#5A3A22', metal: '#DFAA46',
            skin: '#F4C6A8', hair: '#4A2B1D', petal: '#E84A5F', cream: '#FFF2DA',
            wing: '#FFD08A', gem: '#FF9E2C'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.meadow_bloom;
    const gemHex = resolveHex(accentColor, pal.gem);

    const wingScaleMult = wingTier === 1 ? 0.62 : wingTier === 2 ? 1.0 : 1.32;
    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.32 * S * buildWidth, torsoD: 0.23 * S,
        pelvisD: 0.21 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.185 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.092 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        wingForeLen: 0.48 * S * wingScaleMult,
        wingForeH: 0.30 * S * wingScaleMult,
        wingHindLen: 0.34 * S * wingScaleMult,
        wingHindH: 0.24 * S * wingScaleMult,
        wingSpan: 1.04 * S * wingScaleMult
    });

    const matSkin = makeMat('mat_pixie_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matTunic = makeMat('mat_pixie_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeaf = makeMat('mat_pixie_leaf', 'primary_surface', { color: pal.leaf, roughness: 0.72, metalness: 0.03, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_pixie_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_pixie_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_pixie_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matPetal = makeMat('mat_pixie_petal', 'cloth_accent', { color: pal.petal, roughness: 0.56, metalness: 0.02 });
    const matCream = makeMat('mat_pixie_cream', 'secondary_trim', { color: pal.cream, roughness: 0.78, metalness: 0.02 });
    const matBlush = makeMat('mat_pixie_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.02 });
    const matWing = makeMat('mat_pixie_wing', 'glass_clear', {
        color: pal.wing, roughness: 0.14, metalness: 0.12,
        transparent: true, opacity: 0.72, depthWrite: false, side: THREE.FrontSide,
        emissive: gemHex, emissiveIntensity: nightMode ? 0.38 : 0.08,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.08, nightEmissive: gemHex, nightEmissiveIntensity: 0.38, nightUseAccent: true
    });
    const matGem = makeMat('mat_pixie_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30, nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_pixie_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.42;
        ctx.fillStyle = '#243038';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = gemHex;
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) / 2;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(a);
            ctx.beginPath();
            ctx.moveTo(0, -r * 0.66);
            ctx.quadraticCurveTo(r * 0.22, -r * 0.22, 0, 0);
            ctx.quadraticCurveTo(-r * 0.22, -r * 0.22, 0, -r * 0.66);
            ctx.fill();
            ctx.restore();
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.28, metalness: 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.18, nightEmissive: gemHex, nightEmissiveIntensity: 0.90, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.meadow_bloom;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_pixie_tunic) matByName.mat_pixie_tunic.color.set(p.tunic);
        if (matByName.mat_pixie_leaf) matByName.mat_pixie_leaf.color.set(p.leaf);
        if (matByName.mat_pixie_leather) matByName.mat_pixie_leather.color.set(p.leather);
        if (matByName.mat_pixie_metal) matByName.mat_pixie_metal.color.set(p.metal);
        if (matByName.mat_pixie_hair) matByName.mat_pixie_hair.color.set(p.hair);
        if (matByName.mat_pixie_petal) matByName.mat_pixie_petal.color.set(p.petal);
        if (matByName.mat_pixie_cream) matByName.mat_pixie_cream.color.set(p.cream);
        if (matByName.mat_pixie_skin) matByName.mat_pixie_skin.color.set(p.skin);
        if (matByName.mat_pixie_wing) {
            matByName.mat_pixie_wing.color.set(p.wing);
            setDayEmissive(matByName.mat_pixie_wing, g, 0.08);
            setNightEmissive(matByName.mat_pixie_wing, g, 0.38);
        }
        if (matByName.mat_pixie_gem) {
            matByName.mat_pixie_gem.color.set(g);
            setDayEmissive(matByName.mat_pixie_gem, g, 0.30);
            setNightEmissive(matByName.mat_pixie_gem, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.064 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, L.pelvisD);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeaf);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeaf));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, { clearance: 0.014 * S, thickness: 0.015 * S, hemFlare: 0.026 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const bodiceGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.88, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.014 * S });
    const bodiceMesh = markNamedPart(makeMesh('char_leaf_bodice', bodiceGeo, matLeaf));
    bodiceMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(bodiceMesh);
    bodiceGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.13 * S, { overOuterGarment: true, thickness: 0.015 * S });
    trunk.torsoPivot.add(makeMesh('char_vine_belt', beltGeo, matLeather));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.003 * S);
    const buckleGeo = makeRoundedBox(0.064 * S, 0.064 * S, 0.022 * S, 0.014 * S, 2, 2.5);
    const buckleBase = makeMesh('char_belt_buckle', buckleGeo, matMetal);
    buckleBase.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleBase);
    buckleGeo.dispose();
    mountSurfaceDecal('decal_belt_crest', buckleBase, matCrestDecal, [0.050 * S, 0.050 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.torsoPivot
    });

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, -0.45, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, 1.38, 0.006 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.016 * S, strapWidth: 0.028 * S, strapThick: 0.009 * S
    });
    trunk.torsoPivot.add(makeMesh('char_vine_bandolier', strapGeo, matLeather));
    strapGeo.dispose();

    const broochPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, -0.26, 0.012 * S);
    const broochMesh = makeMesh('char_chest_brooch', makeRoundedBox(0.044 * S, 0.044 * S, 0.020 * S, 0.012 * S, 2, 2.5), matGem, false);
    broochMesh.position.set(broochPos[0], trunk.toUpperTorsoY(broochPos[1]), broochPos[2]);
    trunk.upperTorsoHost.add(broochMesh);

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.075 * S, 1.48, 0.018 * S);
    const pouchBody = makeMesh('hip_pollen_pouch', makeRoundedBox(0.068 * S, 0.088 * S, 0.052 * S, 0.018 * S, 2, 2.4), matLeather);
    pouchBody.position.set(pouchPos[0] + 0.018 * S, 0.02 * S, pouchPos[2]);
    pouchBody.rotation.z = -0.14;
    trunk.hipsPivot.add(pouchBody);
    const pouchFlap = makeMesh('hip_pouch_flap', makeRoundedBox(0.072 * S, 0.036 * S, 0.056 * S, 0.010 * S, 2, 2.4), matLeaf);
    pouchFlap.position.set(0, 0.032 * S, 0.004 * S);
    pouchBody.add(pouchFlap);
    const pouchClasp = makeMesh('hip_pouch_gem', new THREE.OctahedronGeometry(0.014 * S, 0), matGem, false);
    pouchClasp.position.set(0.034 * S, 0.014 * S, 0.008 * S);
    pouchBody.add(pouchClasp);

    const petalCount = 6;
    for (let i = 0; i < petalCount; i++) {
        const ang = (i / petalCount) * Math.PI * 2 + 0.25;
        const pRadX = pelvisW * 0.52;
        const pRadZ = pelvisD * 0.52;
        const petalGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.115 * S, 0.165 * S, 0.014 * S, 1.8 / (0.115 * S), 1.4 / (0.165 * S), { oval: 0.78 }), 0.10);
        const petalMat = i % 2 === 0 ? matTunic : matLeaf;
        const petal = makeMesh(`skirt_petal_${i + 1}`, petalGeo, petalMat);
        petal.position.set(Math.sin(ang) * pRadX, 0.035 * S, Math.cos(ang) * pRadZ);
        petal.rotation.set(0.24, ang, (rand() - 0.5) * 0.06);
        trunk.hipsPivot.add(petal);
        petalGeo.dispose();
    }

    const sashPivot = makeBonePivot('sash_pivot', trunk.hipsPivot, [0, 0.055 * S, -(pelvisD * 0.5 + 0.016 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 45], y: [-20, 20], z: [-18, 18] }
    });
    const sashGeo = makeSubdividedSheet(0.18 * S, 0.34 * S, 0.010 * S, {
        segX: 6, segY: 8, topWidthRatio: 0.72, bottomWidthRatio: 1.30,
        curveZ: -0.058 * S, wrapCurvX: 1.1, pleatAmp: 0.007 * S, pleatCount: 3, centered: false
    });
    const sashRig = bindAutoSkinByAxis('rear_petal_sash', sashGeo, matPetal, {
        boneCount: 3, bonePrefix: 'sash', axis: 'y', invert: true, pinRoot: true, parent: sashPivot
    });
    sashRig.mesh.receiveShadow = false;
    sashGeo.dispose();
    for (let bi = 0; bi < sashRig.bones.length; bi++) {
        registerJoint(sashRig.bones[bi], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-14, 38], y: [-18, 18], z: [-15, 15] }
        });
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.054 * S, 0.060 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarPetalCount = 5;
    for (let i = 0; i < collarPetalCount; i++) {
        const ang = (i / collarPetalCount) * Math.PI * 2 + 0.3;
        const cGeo = makeCurvedPatch(0.068 * S, 0.052 * S, 0.010 * S, 2.2 / (0.068 * S), 1.6 / (0.052 * S), { oval: 0.8 });
        const cLeaf = makeMesh(`collar_petal_${i + 1}`, cGeo, i % 2 === 0 ? matPetal : matCream);
        cLeaf.position.set(Math.sin(ang) * 0.068 * S, trunk.toUpperTorsoY(L.torsoH - 0.008 * S), Math.cos(ang) * 0.068 * S);
        cLeaf.rotation.set(0.85, ang, 0);
        trunk.upperTorsoHost.add(cLeaf);
        cGeo.dispose();
    }

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'star',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.044 * S, 0.022 * S, 0.010 * S, 0.005 * S, 2, 2.4);
        const blush = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, 'twin_tails', matHair, { hasAhoge: true, claspMat: matMetal });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalVinylHeadPoint(L.headH, sgn * 88, -2, -0.010 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, trunk.headPivot, [earPt[0], earPt[1] + L.headH * 0.46, earPt[2]], {
            role: 'ear_emote', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: side === 'l' ? { y: [-20, 20], z: [-18, 22] } : { y: [-20, 20], z: [-22, 18] }
        });
        const earGeo = makeTaperedTube(
            [[0, 0, 0], [sgn * 0.055 * S, 0.018 * S, -0.016 * S], [sgn * 0.125 * S, 0.044 * S, -0.040 * S]],
            [0.028 * S, 0.022 * S, 0.005 * S], 10, 8, { profile: 'blade_lock', aspect: 0.55, widthHint: [0, 1, 0] }
        );
        earPivot.add(markNamedPart(makeMesh(`fae_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();
        if (side === 'l') {
            const cuffGeo = new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 8, 12);
            const cuff = makeMesh('ear_gold_cuff_l', cuffGeo, matMetal);
            cuff.position.set(0.052 * S, 0.018 * S, -0.016 * S);
            cuff.rotation.set(0.2, Math.PI * 0.45, 0.25);
            earPivot.add(cuff);
            cuffGeo.dispose();
        }
    }

    const headCenterY = L.headH * 0.46;
    if (headgearStyle === 'flower_crown') {
        const crownGroup = makeOffsetGroup(trunk.headPivot, 'flower_crown_offset', [0.08, 0, 0.06], [0, headCenterY + L.headH * 0.43, 0.01 * S]);
        const vineRingGeo = new THREE.TorusGeometry(L.headRx * 0.88, 0.016 * S, 8, 22);
        const vineRing = markNamedPart(makeMesh('crown_vine_band', vineRingGeo, matLeaf));
        vineRing.rotation.x = Math.PI * 0.5;
        crownGroup.add(vineRing);
        vineRingGeo.dispose();

        const bloomAngles = [-1.15, -0.45, 0.35, 1.05, 2.25];
        for (let i = 0; i < bloomAngles.length; i++) {
            const a = bloomAngles[i];
            const isHero = i === 2;
            const bScale = isHero ? 1.38 : 0.92;
            const bx = Math.sin(a) * L.headRx * 0.88;
            const bz = Math.cos(a) * L.headRx * 0.88;
            const bloomBase = makeOffsetGroup(crownGroup, `crown_bloom_${i + 1}`, [0.22, a, 0], [bx, 0.014 * S, bz]);
            for (let p = 0; p < 5; p++) {
                const pa = (p / 5) * Math.PI * 2;
                const pGeo = makeRoundedBox(0.022 * S * bScale, 0.010 * S * bScale, 0.032 * S * bScale, 0.004 * S, 2, 2.4);
                const pMesh = makeMesh(`crown_petal_${i + 1}_${p + 1}`, pGeo, isHero ? matCream : matPetal);
                pMesh.position.set(Math.sin(pa) * 0.018 * S * bScale, 0, Math.cos(pa) * 0.018 * S * bScale);
                pMesh.rotation.y = pa;
                bloomBase.add(pMesh);
                pGeo.dispose();
            }
            const coreGeo = new THREE.SphereGeometry(0.012 * S * bScale, 10, 8);
            bloomBase.add(makeMesh(`crown_pollen_${i + 1}`, coreGeo, matGem, false));
            coreGeo.dispose();
        }
        const moteA = makeMesh('crown_firefly_mote_l', new THREE.OctahedronGeometry(0.014 * S, 0), matGem, false);
        moteA.position.set(0.18 * S, 0.11 * S, 0.08 * S);
        moteA.userData.allowFloat = true;
        crownGroup.add(moteA);
        const moteB = makeMesh('crown_firefly_mote_r', new THREE.OctahedronGeometry(0.011 * S, 0), matGem, false);
        moteB.position.set(-0.16 * S, 0.14 * S, -0.04 * S);
        moteB.userData.allowFloat = true;
        crownGroup.add(moteB);
    } else if (headgearStyle === 'mushroom_cap') {
        const capGroup = makeOffsetGroup(trunk.headPivot, 'mushroom_cap_offset', [-0.08, 0, 0.14], [0.02 * S, headCenterY + L.headH * 0.42, -0.01 * S]);
        const capProfile = [
            [0, 0.0], [0.16 * S, 0.006 * S], [0.27 * S, 0.024 * S],
            [0.285 * S, 0.048 * S], [0.24 * S, 0.105 * S], [0.14 * S, 0.155 * S], [0, 0.172 * S]
        ];
        const capGeo = makeLatheProfile(capProfile, 22);
        capGroup.add(markNamedPart(makeMesh('mushroom_beret_cap', capGeo, matPetal)));
        capGeo.dispose();

        const gillProfile = [[0, -0.012 * S], [0.19 * S, -0.006 * S], [0.255 * S, 0.016 * S], [0, 0.018 * S]];
        const gillGeo = makeLatheProfile(gillProfile, 20);
        capGroup.add(makeMesh('mushroom_beret_gills', gillGeo, matCream));
        gillGeo.dispose();

        const spotSpecs = [
            [0.0, 0.162 * S, 0.055 * S, 0.028 * S],
            [0.14 * S, 0.118 * S, 0.095 * S, 0.024 * S],
            [-0.15 * S, 0.112 * S, 0.082 * S, 0.022 * S],
            [0.16 * S, 0.095 * S, -0.11 * S, 0.025 * S],
            [-0.12 * S, 0.125 * S, -0.12 * S, 0.021 * S],
            [0.02 * S, 0.092 * S, 0.21 * S, 0.020 * S]
        ];
        for (let i = 0; i < spotSpecs.length; i++) {
            const [sx, sy, sz, rSpot] = spotSpecs[i];
            const sGeo = new THREE.SphereGeometry(rSpot, 10, 8);
            const spot = makeMesh(`mushroom_spot_${i + 1}`, sGeo, matCream, false);
            spot.scale.set(1.15, 0.55, 1.15);
            spot.position.set(sx, sy, sz);
            capGroup.add(spot);
            sGeo.dispose();
        }
    } else {
        const tiaraGroup = makeOffsetGroup(trunk.headPivot, 'antennae_tiara_offset', [0.06, 0, 0], [0, headCenterY + L.headH * 0.41, 0.02 * S]);
        const bandGeo = new THREE.TorusGeometry(L.headRx * 0.85, 0.011 * S, 8, 20, Math.PI * 1.45);
        const band = markNamedPart(makeMesh('tiara_filigree_band', bandGeo, matMetal));
        band.rotation.set(Math.PI * 0.5, 0, -Math.PI * 0.225);
        tiaraGroup.add(band);
        bandGeo.dispose();

        const tiaraGem = makeMesh('tiara_center_gem', new THREE.OctahedronGeometry(0.028 * S, 0), matGem, false);
        tiaraGem.position.set(0, 0.032 * S, L.headRx * 0.86);
        tiaraGroup.add(tiaraGem);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const antPts = [
                [sgn * 0.055 * S, 0.008 * S, 0.09 * S],
                [sgn * 0.088 * S, 0.088 * S, 0.08 * S],
                [sgn * 0.145 * S, 0.155 * S, 0.02 * S],
                [sgn * 0.180 * S, 0.142 * S, -0.025 * S]
            ];
            const antGeo = makeTaperedTube(antPts, [0.0085 * S, 0.0065 * S, 0.005 * S, 0.004 * S], 12, 8);
            tiaraGroup.add(makeMesh(`fae_antenna_${side}`, antGeo, matMetal));
            antGeo.dispose();
            const tipOrb = makeMesh(`fae_antenna_orb_${side}`, new THREE.SphereGeometry(0.016 * S, 10, 8), matGem, false);
            tipOrb.position.set(sgn * 0.180 * S, 0.142 * S, -0.025 * S);
            tiaraGroup.add(tipOrb);
        }
    }

    const wingHubPivot = makeBonePivot('wing_hub_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), -L.torsoD * 0.48], {
        role: 'wing_hub', kind: 'skinned_bone', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-12, 12] }
    });
    const hubClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.098 * S, 0.036 * S, 0.016 * S, 2, 2.4), 0.12);
    wingHubPivot.add(markNamedPart(makeMesh('wing_back_clasp', hubClaspGeo, matMetal)));
    hubClaspGeo.dispose();
    const hubGem = makeMesh('wing_hub_gem', new THREE.OctahedronGeometry(0.022 * S, 0), matGem, false);
    hubGem.position.set(0, 0, -0.020 * S);
    wingHubPivot.add(hubGem);

    const fL = L.wingForeLen, fH = L.wingForeH;
    const forePtsL = [
        [0.0, 0.0],
        [fL * 0.34, fH * 0.46],
        [fL * 0.78, fH * 0.68],
        [fL * 1.00, fH * 0.44],
        [fL * 0.90, fH * 0.04],
        [fL * 0.56, -fH * 0.20],
        [fL * 0.18, -fH * 0.16]
    ];
    const hL = L.wingHindLen, hH = L.wingHindH;
    const hindPtsL = [
        [0.0, -0.02 * S],
        [hL * 0.54, -hH * 0.06],
        [hL * 0.94, -hH * 0.36],
        [hL * 0.78, -hH * 0.88],
        [hL * 0.34, -hH * 0.98],
        [hL * 0.06, -hH * 0.52]
    ];

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wPivot = makeBonePivot(`wing_${side}_pivot`, wingHubPivot, [sgn * 0.030 * S, 0.012 * S, -0.012 * S], {
            role: 'wing_flap', kind: 'skinned_bone', order: 'YXZ', axes: ['y', 'z'],
            limitsDeg: side === 'l' ? { y: [-35, 55], z: [-22, 32] } : { y: [-55, 35], z: [-32, 22] }
        });
        const wOff = makeOffsetGroup(wPivot, `wing_${side}_offset`, [0.06, sgn * 0.42, sgn * 0.08], [0, 0, 0]);

        const fPts = side === 'l' ? forePtsL : forePtsL.map(([x, y]) => [-x, y]).reverse();
        const foreGeo = makeBeveledExtrude(fPts, 0.008 * S, 0.003 * S, { axis: 'z', bevelSegments: 2, cornerRadius: 0.024 * S });
        const foreMesh = markNamedPart(makeMesh(`wing_fore_${side}`, foreGeo, matWing, false));
        foreMesh.receiveShadow = false;
        wOff.add(foreMesh);
        foreGeo.dispose();

        const leadRimGeo = makeTaperedTube(
            [[0, 0, 0], [sgn * fL * 0.38, fH * 0.46, 0], [sgn * fL * 0.82, fH * 0.66, 0], [sgn * fL * 0.98, fH * 0.42, 0]],
            [0.011 * S, 0.0085 * S, 0.0065 * S, 0.004 * S], 12, 6
        );
        wOff.add(makeMesh(`wing_fore_rim_${side}`, leadRimGeo, matMetal));
        leadRimGeo.dispose();

        const midVeinGeo = makeTaperedTube(
            [[0, 0, 0], [sgn * fL * 0.46, fH * 0.14, 0], [sgn * fL * 0.84, fH * 0.08, 0]],
            [0.0075 * S, 0.0055 * S, 0.0035 * S], 10, 6
        );
        wOff.add(makeMesh(`wing_fore_vein_${side}`, midVeinGeo, matMetal));
        midVeinGeo.dispose();

        if (wingTier >= 2) {
            const hPts = side === 'l' ? hindPtsL : hindPtsL.map(([x, y]) => [-x, y]).reverse();
            const hindGeo = makeBeveledExtrude(hPts, 0.008 * S, 0.003 * S, { axis: 'z', bevelSegments: 2, cornerRadius: 0.020 * S });
            const hindMesh = markNamedPart(makeMesh(`wing_hind_${side}`, hindGeo, matWing, false));
            hindMesh.position.set(0, 0, -0.008 * S);
            hindMesh.receiveShadow = false;
            wOff.add(hindMesh);
            hindGeo.dispose();

            const hindRimGeo = makeTaperedTube(
                [[0, -0.02 * S, -0.008 * S], [sgn * hL * 0.56, -hH * 0.12, -0.008 * S], [sgn * hL * 0.88, -hH * 0.46, -0.008 * S]],
                [0.008 * S, 0.006 * S, 0.004 * S], 10, 6
            );
            wOff.add(makeMesh(`wing_hind_rim_${side}`, hindRimGeo, matMetal));
            hindRimGeo.dispose();
        }

        if (wingTier >= 3) {
            const eyeGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
            const eyeSpot = makeMesh(`wing_eyelet_${side}`, eyeGeo, matGem, false);
            eyeSpot.scale.set(1.2, 1.0, 0.35);
            eyeSpot.position.set(sgn * fL * 0.64, fH * 0.32, 0.006 * S);
            wOff.add(eyeSpot);
            eyeGeo.dispose();

            const tailGeo = makeTaperedTube(
                [
                    [sgn * hL * 0.36, -hH * 0.86, -0.008 * S],
                    [sgn * hL * 0.28, -hH * 1.32, -0.022 * S],
                    [sgn * hL * 0.18, -hH * 1.62, -0.036 * S]
                ],
                [0.012 * S, 0.008 * S, 0.004 * S], 10, 6, { profile: 'ribbon', aspect: 0.5, normalHint: [0, 0, 1] }
            );
            wOff.add(makeMesh(`wing_swallowtail_${side}`, tailGeo, matPetal));
            tailGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.054 * S, rJoint: 0.044 * S, rEnd: 0.039 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.08, yEndFrac: 0.58, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.014 * S });
        arm.upperAttachFrame.add(makeMesh(`sleeve_puff_${side}`, sleeveGeo, matTunic));
        sleeveGeo.dispose();

        const cuffGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.35, yEndFrac: 0.88, clearance: 0.013 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`vine_bracer_${side}`, cuffGeo, matLeaf));
        cuffGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matCream, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.064 * S, rJoint: 0.052 * S, rEnd: 0.045 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matMetal, trim: matLeaf
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: 1, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0] + 0.02 * S, 0.02 * S, pouchPos[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.92, trunk.toUpperTorsoY(L.shoulderLocalY + 0.09 * S), 0.02 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.upperLegLen + L.lowerLegLen + L.soleH).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4)),
            wingSpan: Number(L.wingSpan.toFixed(4))
        }
    });
}