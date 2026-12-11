// Asset: catfolk_chief | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Catfolk Chief with articulated feline ears, skinned S-curve tail, tiered tribal pauldrons & feathered crown.
export const meta = {
    id: 'catfolk_chief',
    name: 'Catfolk Chief',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'catfolk', 'chief', 'beastkin', 'tribal', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sun_mane', options: ['sun_mane', 'snow_lynx', 'shadow_panther'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.94, max: 1.22, step: 0.07 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'feathered_crown', options: ['feathered_crown', 'bone_circlet', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sun Mane Chief', values: { colorway: 'sun_mane', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'feathered_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Agile Hunter', values: { colorway: 'sun_mane', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Warlord', values: { colorway: 'snow_lynx', accentColor: '', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'feathered_crown', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Spirit Caller', values: { colorway: 'shadow_panther', accentColor: '#00E5FF', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'bone_circlet', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Frost Elder', values: { colorway: 'snow_lynx', accentColor: '#FF9E2C', buildWidth: 1.01, pauldronsTier: 1, headgearStyle: 'bone_circlet', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tribal_sun_spear', 'feather_totem_shield', 'catfolk_scout', 'savanna_totem_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeFeatherGeo, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeBonePivot, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sun_mane', 'snow_lynx', 'shadow_panther'], 'sun_mane');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.22, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['feathered_crown', 'bone_circlet', 'none'], 'feathered_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        sun_mane: { fur: '#D99348', muzzle: '#F5DEC2', tunic: '#B83B3B', leather: '#4E311E', bone: '#E8DEC8', metal: '#D4A24C', mane: '#5A331C', feather: '#C93B4B', gem: '#2BD4C5' },
        snow_lynx: { fur: '#D8DEE6', muzzle: '#F3F6FA', tunic: '#2F5FA8', leather: '#3B4250', bone: '#EDE7DA', metal: '#B8C4D0', mane: '#4A5568', feather: '#2F6FD6', gem: '#FF9E2C' },
        shadow_panther: { fur: '#433F54', muzzle: '#847F96', tunic: '#332645', leather: '#26202C', bone: '#D6CEBE', metal: '#C98A42', mane: '#262333', feather: '#7A3E8C', gem: '#00E5FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.sun_mane;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.245 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.096 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        tailLength: 0.56 * S,
        rMedallion: 0.044 * S
    });

    const matFur = makeMat('mat_cat_fur', 'organic_skin', { color: pal.fur, roughness: 0.46, metalness: 0.02 });
    const matMuzzle = makeMat('mat_cat_muzzle', 'organic_skin', { color: pal.muzzle, roughness: 0.44, metalness: 0.02 });
    const matTunic = makeMat('mat_cat_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_cat_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBone = makeMat('mat_cat_bone', 'primary_surface', { color: pal.bone, roughness: 0.62, metalness: 0.04, microKind: 'horn_bone' });
    const matMetal = makeMat('mat_cat_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matMane = makeMat('mat_cat_mane', 'primary_surface', { color: pal.mane, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matFeather = makeMat('mat_cat_feather', 'cloth_accent', { color: pal.feather, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matBlush = makeMat('mat_cat_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.01 });
    const matGem = makeMat('mat_cat_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28, nightEmissive: gemHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    const matTotemDecal = makeCanvasDecal('mat_cat_totem_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#3B2416';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = w * 0.03;
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * w * 0.24, cy + Math.sin(ang) * h * 0.24);
            ctx.lineTo(cx + Math.cos(ang) * w * 0.36, cy + Math.sin(ang) * h * 0.36);
            ctx.stroke();
        }
        ctx.fillStyle = pal.bone;
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.22);
        ctx.lineTo(cx + w * 0.18, cy + h * 0.14);
        ctx.lineTo(cx, cy + h * 0.06);
        ctx.lineTo(cx - w * 0.18, cy + h * 0.14);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.02, w * 0.065, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 512, clipCircle: true, roughness: 0.32, metalness: 0.24 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sun_mane;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_cat_fur) matByName.mat_cat_fur.color.set(p.fur);
        if (matByName.mat_cat_muzzle) matByName.mat_cat_muzzle.color.set(p.muzzle);
        if (matByName.mat_cat_tunic) matByName.mat_cat_tunic.color.set(p.tunic);
        if (matByName.mat_cat_leather) matByName.mat_cat_leather.color.set(p.leather);
        if (matByName.mat_cat_bone) matByName.mat_cat_bone.color.set(p.bone);
        if (matByName.mat_cat_metal) matByName.mat_cat_metal.color.set(p.metal);
        if (matByName.mat_cat_mane) matByName.mat_cat_mane.color.set(p.mane);
        if (matByName.mat_cat_feather) matByName.mat_cat_feather.color.set(p.feather);
        if (matByName.mat_cat_gem) {
            matByName.mat_cat_gem.color.set(g);
            setDayEmissive(matByName.mat_cat_gem, g, 0.28);
            setNightEmissive(matByName.mat_cat_gem, g, 1.4);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.205 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matFur));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 28, lapelFlare: 0.014 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('chief_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const pectoralGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.56, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    });
    const pectoralMesh = markNamedPart(makeMesh('chief_pectoral_plate', pectoralGeo, matBone));
    pectoralMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(pectoralMesh);
    pectoralGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('chief_sash_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const medallionPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.006 * S);
    const medallionGeo = makeLatheProfile([
        [0, 0], [L.rMedallion, 0], [L.rMedallion * 1.04, 0.006 * S],
        [L.rMedallion * 0.94, 0.016 * S], [0, 0.016 * S]
    ], 16);
    const medallionMesh = markNamedPart(makeMesh('chief_chest_medallion', medallionGeo, matMetal));
    medallionMesh.rotation.x = Math.PI * 0.5;
    medallionMesh.position.set(medallionPos[0], trunk.toUpperTorsoY(medallionPos[1]), medallionPos[2]);
    trunk.upperTorsoHost.add(medallionMesh);
    medallionGeo.dispose();
    mountSurfaceDecal('chest_totem_emblem', medallionMesh, matTotemDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.058 * S, 0.024 * S, 0.009 * S, 2, 2.5), 0.12);
    const buckleMesh = makeMesh('chief_belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.016 * S, 0.007 * S, 2, 2.4);
    const buckleGem = makeMesh('chief_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.011 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const tabardGeo = makeSubdividedSheet(0.145 * S, 0.22 * S, 0.014 * S, {
        segX: 6, segY: 6, topWidthRatio: 0.92, bottomWidthRatio: 1.08, curveZ: 0.026 * S, wrapCurvX: 1.1, centered: false
    });
    const tabardMesh = markNamedPart(makeMesh('chief_front_tabard', tabardGeo, matTunic));
    tabardMesh.position.set(0, 0.065 * S, hipSlice.rz + 0.032 * S);
    trunk.hipsPivot.add(tabardMesh);
    tabardGeo.dispose();

    const tabardTrimGeo = makeRoundedBox(0.148 * S, 0.024 * S, 0.022 * S, 0.006 * S, 2, 2.4);
    const tabardTrim = makeMesh('chief_tabard_hem', tabardTrimGeo, matMetal);
    tabardTrim.position.set(0, -0.142 * S, hipSlice.rz + 0.056 * S);
    trunk.hipsPivot.add(tabardTrim);
    tabardTrimGeo.dispose();

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.40, L.torsoH * 0.88, 0.02 * S],
        [-L.torsoW * 0.38, 0.12 * S, 0.02 * S],
        { inBackMountSpace: false, clearance: 0.024 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S }
    );
    const bandolierMesh = markNamedPart(makeMesh('chief_bandolier_strap', bandolierGeo, matLeather));
    trunk.torsoPivot.add(bandolierMesh);
    bandolierGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const u = 0.25 + i * 0.25;
        const beadY = L.torsoH * (0.80 - u * 0.56);
        const beadAng = (0.36 - u * 0.72);
        const beadPos = torsoSpec.evalOuterSurfaceAt(beadY, beadAng, 0.018 * S);
        const rBead = 0.014 * S;
        const beadGeo = makeLatheProfile([[0, -rBead], [rBead, -rBead * 0.4], [rBead, rBead * 0.4], [0, rBead]], 10);
        const beadMesh = makeMesh(`bandolier_bead_${i + 1}`, beadGeo, i === 1 ? matMetal : matBone);
        beadMesh.position.set(beadPos[0], beadPos[1], beadPos[2]);
        beadMesh.rotation.z = 0.58;
        trunk.torsoPivot.add(beadMesh);
        beadGeo.dispose();
    }

    const hipPouchGeo = makeRoundedBox(0.068 * S, 0.095 * S, 0.088 * S, 0.018 * S, 2, 2.4);
    const hipPouch = markNamedPart(makeMesh('chief_hip_pouch_l', hipPouchGeo, matLeather));
    hipPouch.position.set(pelvisW * 0.5 + 0.018 * S, 0.02 * S, 0.025 * S);
    hipPouch.rotation.z = -0.14;
    trunk.hipsPivot.add(hipPouch);
    hipPouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.020 * S, 0.024 * S, 0.030 * S, 0.005 * S, 2, 2.5);
    const pouchClasp = makeMesh('chief_pouch_clasp_l', pouchClaspGeo, matMetal);
    pouchClasp.position.set(pelvisW * 0.5 + 0.046 * S, 0.032 * S, 0.025 * S);
    trunk.hipsPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const backYokePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, Math.PI, 0.008 * S);
    const backYokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S * buildWidth, 0.18 * S, 0.042 * S, 0.014 * S, 2, 2.4), 0.10);
    const backYoke = markNamedPart(makeMesh('chief_back_totem_plate', backYokeGeo, matLeather));
    backYoke.position.set(0, trunk.toUpperTorsoY(backYokePos[1]), backYokePos[2] - 0.012 * S);
    trunk.upperTorsoHost.add(backYoke);
    backYokeGeo.dispose();

    for (const sgn of [-1, 1]) {
        const boneTotemGeo = makeTaperedTube(
            [[0, -0.095 * S, 0], [sgn * 0.012 * S, 0, 0], [0, 0.095 * S, 0]],
            [0.014 * S, 0.010 * S, 0.014 * S], 8, 8
        );
        const boneTotem = makeMesh(`back_totem_bone_${sgn > 0 ? 'l' : 'r'}`, boneTotemGeo, matBone);
        boneTotem.position.set(0, trunk.toUpperTorsoY(backYokePos[1]), backYokePos[2] - 0.030 * S);
        boneTotem.rotation.z = sgn * 0.68;
        trunk.upperTorsoHost.add(boneTotem);
        boneTotemGeo.dispose();
    }

    const corePivot = makeBonePivot('core_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(backYokePos[1]), backYokePos[2] - 0.038 * S], {
        role: 'energy_core', kind: 'skinned_bone', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const coreGemGeo = makeLatheProfile([
        [0, -0.036 * S], [0.024 * S, -0.008 * S], [0.024 * S, 0.008 * S], [0, 0.036 * S]
    ], 6);
    const coreGem = markNamedPart(makeMesh('totem_spirit_core', coreGemGeo, matGem, false));
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.025 * S, -(hipSlice.rz + 0.008 * S)], {
        role: 'tail_base', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 35], y: [-45, 45] }
    });
    const tailPts = [
        [0, 0, 0.025 * S],
        [0, -0.06 * S, -0.14 * S],
        [0, -0.04 * S, -0.28 * S],
        [0, 0.06 * S, -0.40 * S],
        [0, 0.17 * S, -0.46 * S]
    ];
    const tailRadii = [0.034 * S, 0.031 * S, 0.028 * S, 0.025 * S, 0.020 * S];
    const tailRig = makeSkinnedTube('cat_tail', tailPts, tailRadii, matFur, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 16, radialSeg: 10
    });
    for (let i = 0; i < tailRig.bones.length; i++) {
        registerJoint(tailRig.bones[i], {
            role: 'tail_chain', kind: 'skinned_bone', order: 'YXZ',
            axes: ['x', 'y'], limitsDeg: { x: [-22, 22], y: [-35, 35] }
        });
    }
    const tailTipGeo = makeLatheProfile([
        [0, -0.015 * S], [0.022 * S, 0.010 * S], [0.026 * S, 0.035 * S], [0.014 * S, 0.065 * S], [0, 0.082 * S]
    ], 10);
    const tailTip = makeMesh('cat_tail_tuft', tailTipGeo, matMuzzle);
    tailTip.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2]);
    tailRig.tipBone.add(tailTip);
    tailTipGeo.dispose();

    const tailRingGeo = new THREE.TorusGeometry(0.026 * S, 0.006 * S, 8, 14);
    const tailRing = makeMesh('cat_tail_ring', tailRingGeo, matMetal);
    tailRing.rotation.x = Math.PI * 0.5;
    tailRing.position.set(0, 0.01 * S, -0.02 * S);
    tailRig.tipBone.add(tailRing);
    tailRingGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12), matFur);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarRingPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        collarRingPts.push([Math.sin(a) * 0.082 * S, trunk.toUpperTorsoY(L.torsoH - 0.008 * S) - Math.cos(a) * 0.014 * S, Math.cos(a) * 0.078 * S]);
    }
    const collarGeo = makeTaperedTube(collarRingPts, 0.016 * S, 16, 8, { closed: true });
    trunk.upperTorsoHost.add(markNamedPart(makeMesh('chief_fang_necklace', collarGeo, matLeather)));
    collarGeo.dispose();

    for (let i = -2; i <= 2; i++) {
        const a = i * 0.28;
        const fangLen = (i === 0 ? 0.044 : 0.034) * S;
        const fangGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.006 * S, -fangLen * 0.55], [0, -fangLen]], 8);
        const fang = makeMesh(`necklace_fang_${i + 3}`, fangGeo, i === 0 ? matMetal : matBone);
        fang.position.set(Math.sin(a) * 0.086 * S, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), Math.cos(a) * 0.084 * S);
        fang.rotation.x = -0.25;
        fang.rotation.z = -a * 0.35;
        trunk.upperTorsoHost.add(fang);
        fangGeo.dispose();
    }

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matFur));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.fur, skinMat: matFur
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeLatheProfile([[0, -0.004 * S], [0.022 * S, -0.002 * S], [0.022 * S, 0.002 * S], [0, 0.004 * S]], 10);
        const blushMesh = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        blushMesh.rotation.x = Math.PI * 0.5;
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();

        const tuftBase = evalVinylHeadPoint(L.headH, sgn * 68, -16, -0.008 * S);
        const tuftGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.042 * S, -0.012 * S, 0.012 * S],
            [sgn * 0.072 * S, -0.026 * S, 0.004 * S]
        ], [0.024 * S, 0.016 * S, 0.004 * S], 8, 8, { profile: 'blade_lock', widthHint: [0, 1, 0] });
        const tuftMesh = makeMesh(`cheek_fur_tuft_${sgn > 0 ? 'l' : 'r'}`, tuftGeo, matMuzzle);
        tuftMesh.position.set(tuftBase[0], tuftBase[1] + L.headH * 0.46, tuftBase[2]);
        trunk.headPivot.add(tuftMesh);
        tuftGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matMuzzle, nose: matLeather, lip: matLeather
    }, {
        headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'cat_omega'
    });

    const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matMane, {
        hasAhoge: false, underHelmet: headgearStyle !== 'none'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 48, 52, -0.014 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, trunk.headPivot, [earAnchor[0], earAnchor[1] + L.headH * 0.46, earAnchor[2]], {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'YXZ',
            axes: ['x', 'z'], limitsDeg: { x: [-18, 22], z: [-22, 22] }
        });
        const earOuterGeo = makeTaperedTube([
            [0, -0.015 * S, 0],
            [sgn * 0.032 * S, 0.055 * S, 0.008 * S],
            [sgn * 0.052 * S, 0.125 * S, 0.012 * S]
        ], [0.044 * S, 0.032 * S, 0.007 * S], 8, 10, { profile: 'd_trim', dFlat: 0.35, normalHint: [0, 0, 1] });
        const earOuter = markNamedPart(makeMesh(`cat_ear_${side}`, earOuterGeo, matFur));
        earPivot.add(earOuter);
        earOuterGeo.dispose();

        const earInnerGeo = makeTaperedTube([
            [sgn * 0.005 * S, 0.005 * S, 0.016 * S],
            [sgn * 0.028 * S, 0.052 * S, 0.022 * S],
            [sgn * 0.044 * S, 0.102 * S, 0.020 * S]
        ], [0.024 * S, 0.017 * S, 0.004 * S], 6, 8);
        const earInner = makeMesh(`cat_ear_inner_${side}`, earInnerGeo, matMuzzle);
        earPivot.add(earInner);
        earInnerGeo.dispose();

        const earTuftGeo = makeLatheProfile([[0, 0], [0.012 * S, 0.006 * S], [0.007 * S, 0.028 * S], [0, 0.044 * S]], 8);
        const earTuft = makeMesh(`cat_ear_tuft_${side}`, earTuftGeo, matMane);
        earTuft.position.set(sgn * 0.050 * S, 0.118 * S, 0.012 * S);
        earTuft.rotation.z = -sgn * 0.32;
        earPivot.add(earTuft);
        earTuftGeo.dispose();

        if (side === 'l') {
            const earRingGeo = new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 8, 14);
            const earRing = makeMesh('chief_ear_ring_l', earRingGeo, matMetal);
            earRing.position.set(0.056 * S, 0.052 * S, 0.012 * S);
            earRing.rotation.y = Math.PI * 0.4;
            earPivot.add(earRing);
            earRingGeo.dispose();
        }
    }

    if (headgearStyle !== 'none') {
        const bandPts = [];
        for (let i = 0; i < 16; i++) {
            const az = (i / 16) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 34, 0.014 * S);
            bandPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.016 * S, 20, 8, { closed: true, profile: 'strap', aspect: 1.6, normalHint: [0, 1, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('chief_crown_band', bandGeo, headgearStyle === 'feathered_crown' ? matMetal : matBone)));
        bandGeo.dispose();

        const browGemPt = evalVinylHeadPoint(L.headH, 0, 35, 0.026 * S);
        const browBezelGeo = makeRoundedBox(0.052 * S, 0.052 * S, 0.022 * S, 0.010 * S, 2, 2.5);
        const browBezel = makeMesh('chief_brow_bezel', browBezelGeo, matMetal);
        browBezel.position.set(browGemPt[0], browGemPt[1] + L.headH * 0.46, browGemPt[2]);
        browBezel.rotation.z = Math.PI * 0.25;
        trunk.headPivot.add(browBezel);
        browBezelGeo.dispose();

        const browGemGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.016 * S, 0.006 * S, 2, 2.4);
        const browGem = makeMesh('chief_brow_gem', browGemGeo, matGem, false);
        browGem.position.set(browGemPt[0], browGemPt[1] + L.headH * 0.46, browGemPt[2] + 0.010 * S);
        browGem.rotation.z = Math.PI * 0.25;
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();

        if (headgearStyle === 'feathered_crown') {
            const featherSpecs = [
                { az: -46, el: 58, len: 0.16 * S, rotZ: 0.46, mat: matBone },
                { az: -22, el: 66, len: 0.19 * S, rotZ: 0.22, mat: matFeather },
                { az: 0, el: 72, len: 0.22 * S, rotZ: 0.0, mat: matFeather },
                { az: 24, el: 66, len: 0.24 * S, rotZ: -0.24, mat: matFeather },
                { az: 48, el: 58, len: 0.17 * S, rotZ: -0.48, mat: matBone }
            ];
            for (let i = 0; i < featherSpecs.length; i++) {
                const fs = featherSpecs[i];
                const fPt = evalVinylHeadPoint(L.headH, fs.az, fs.el, 0.008 * S);
                const fGeo = makeFeatherGeo(fs.len, 0.044 * S, 0.008 * S, { droop: 0.18, style: 'plume_phoenix', side: fs.az >= 0 ? 'l' : 'r' });
                const fMesh = makeMesh(`chief_crown_feather_${i + 1}`, fGeo, fs.mat);
                fMesh.position.set(fPt[0], fPt[1] + L.headH * 0.46, fPt[2]);
                fMesh.rotation.set(-Math.PI * 0.44, (fs.az * Math.PI) / 180, fs.rotZ);
                trunk.headPivot.add(fMesh);
                fGeo.dispose();
            }
        } else {
            for (const sgn of [-1, 1]) {
                const hPt = evalVinylHeadPoint(L.headH, sgn * 36, 42, 0.012 * S);
                const hornGeo = makeTaperedTube([
                    [0, 0, 0],
                    [sgn * 0.042 * S, 0.045 * S, 0.020 * S],
                    [sgn * 0.068 * S, 0.105 * S, 0.006 * S]
                ], [0.020 * S, 0.014 * S, 0.004 * S], 10, 8);
                const hornMesh = makeMesh(`circlet_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matBone);
                hornMesh.position.set(hPt[0], hPt[1] + L.headH * 0.46, hPt[2]);
                trunk.headPivot.add(hornMesh);
                hornGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matFur, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.060 * S, rJoint: 0.049 * S, rEnd: 0.043 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bicepRingGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.36, yEndFrac: 0.56, clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        arm.upperAttachFrame.add(makeMesh(`bicep_band_${side}`, bicepRingGeo, matMetal));
        bicepRingGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.20, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, bracerGeo, matLeather));
        bracerGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matFur, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = makeBonePivot(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', kind: 'skinned_bone', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matBone));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRimGeo = makeRoundedBox(pW * 0.92, 0.024 * S, 0.11 * S, 0.008 * S, 2, 2.4);
            const pRim = makeMesh(`pauldron_trim_${side}`, pRimGeo, matMetal);
            pRim.position.set(sgn * (pW * 0.42), 0.006 * S, 0);
            pRim.rotation.z = -sgn * 0.42;
            pPivot.add(pRim);
            pRimGeo.dispose();

            if (pauldronsTier >= 3) {
                const tuskGeo = makeTaperedTube([
                    [0, 0, 0], [sgn * 0.032 * S, 0.038 * S, 0.012 * S], [sgn * 0.048 * S, 0.088 * S, 0.022 * S]
                ], [0.018 * S, 0.013 * S, 0.004 * S], 8, 8);
                const tuskMesh = makeMesh(`pauldron_horn_${side}`, tuskGeo, matBone);
                tuskMesh.position.set(sgn * (pW * 0.36), 0.034 * S, 0.018 * S);
                pPivot.add(tuskMesh);
                tuskGeo.dispose();
            }
        }
    }

    const legLimitScale = roleProfile.limitsScale ?? 1.0;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matTunic, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [Math.round(-42 * legLimitScale), Math.round(42 * legLimitScale)], z: [-25, 25] }
        });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.10, yEndFrac: 0.56, clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.005 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`shin_guard_${side}`, greaveGeo, matBone));
        greaveGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matMane, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.54, 0.02 * S, -0.04 * S], [0.25, 0, 0], {
        accepts: ['weapon_melee']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.56, 0.02 * S, 0.03 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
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
            tailLength: Number(L.tailLength.toFixed(4))
        }
    });
}