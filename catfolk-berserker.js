// Asset: catfolk_berserker | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Feline Berserker with Articulated Ears, Skinned Tail, Feral Jaw & Tiered Pauldrons

export const meta = {
    id: 'catfolk_berserker',
    name: 'Catfolk Berserker',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'catfolk', 'berserker', 'beastkin', 'warrior', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_tiger', options: ['crimson_tiger', 'snow_lynx', 'obsidian_panther'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.96, max: 1.26, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'wild_mane', options: ['wild_mane', 'war_bandana', 'bone_circlet'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Tiger', values: { colorway: 'crimson_tiger', accentColor: '', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'wild_mane', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Agile Lynx', values: { colorway: 'snow_lynx', accentColor: '', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'war_bandana', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Alpha Warlord', values: { colorway: 'crimson_tiger', accentColor: '#FF9E2C', buildWidth: 1.26, pauldronsTier: 3, headgearStyle: 'bone_circlet', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Rage Awakened', values: { colorway: 'obsidian_panther', accentColor: '#FF3B6B', buildWidth: 1.14, pauldronsTier: 2, headgearStyle: 'wild_mane', nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tundra Raider', values: { colorway: 'snow_lynx', accentColor: '#00E5FF', buildWidth: 1.08, pauldronsTier: 3, headgearStyle: 'war_bandana', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['berserker_greataxe', 'spiked_war_buckler', 'tribal_war_drum', 'frostfang_wolf_mount'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        mountPivotAtLocal, makeBonePivot, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_tiger', 'snow_lynx', 'obsidian_panther'], 'crimson_tiger');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.96, 1.26, 1.12);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['wild_mane', 'war_bandana', 'bone_circlet'], 'wild_mane');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crimson_tiger: {
            fur: '#D97834', furLight: '#F4E3C8', earInner: '#E89A90',
            cloth: '#C93B4B', leather: '#5A3A22', metal: '#4B5360',
            brass: '#D4A24C', bone: '#E8DEC8', hair: '#3B2820', rune: '#FF9E2C'
        },
        snow_lynx: {
            fur: '#D6DCE6', furLight: '#F4F7FC', earInner: '#E4A8A8',
            cloth: '#2E7D8C', leather: '#4D433C', metal: '#92A0B0',
            brass: '#C6CFD9', bone: '#EDE7DA', hair: '#2E3440', rune: '#00E5FF'
        },
        obsidian_panther: {
            fur: '#3A404E', furLight: '#606878', earInner: '#B8727E',
            cloth: '#A82848', leather: '#2E2A2B', metal: '#3B424D',
            brass: '#C28A42', bone: '#DCD2BC', hair: '#232732', rune: '#FF3B6B'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crimson_tiger;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.35 * S * buildWidth, torsoD: 0.25 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rBuckler: 0.135 * S,
        tailLen: 0.56 * S
    });

    const matFur = makeMat('mat_cat_fur', 'organic_skin', { color: pal.fur, roughness: 0.50, metalness: 0.02 });
    const matFurLight = makeMat('mat_cat_fur_light', 'primary_surface', { color: pal.furLight, roughness: 0.54, metalness: 0.02 });
    const matEarInner = makeMat('mat_cat_ear_inner', 'organic_skin', { color: pal.earInner, roughness: 0.46, metalness: 0.02 });
    const matCloth = makeMat('mat_cat_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_cat_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_cat_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88, hdrClearcoat: 0.25 });
    const matBrass = makeMat('mat_cat_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matBone = makeMat('mat_cat_bone', 'stone_mineral', { color: pal.bone, roughness: 0.78, metalness: 0.02, microKind: 'horn_bone' });
    const matHair = makeMat('mat_cat_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matRune = makeMat('mat_cat_rune', 'emissive_core', {
        color: runeHex, roughness: 0.12, metalness: 0.10,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.28,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matBucklerDecal = makeCanvasDecal('decal_clan_totem', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#2B2420';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = w * 0.065;
        ctx.lineCap = 'round';
        for (const ox of [-0.22, 0, 0.22]) {
            ctx.beginPath();
            ctx.moveTo(cx + ox * w, cy - 0.24 * h);
            ctx.quadraticCurveTo(cx + (ox + 0.05) * w, cy, cx + (ox - 0.03) * w, cy + 0.26 * h);
            ctx.stroke();
        }
    }, {
        size: 256, clipCircle: true, roughness: 0.42, metalness: 0.15,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.12,
        nightEmissive: runeHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_tiger;
        const g = rHex(applied.accentColor, p.rune);
        if (matByName.mat_cat_fur) matByName.mat_cat_fur.color.set(p.fur);
        if (matByName.mat_cat_fur_light) matByName.mat_cat_fur_light.color.set(p.furLight);
        if (matByName.mat_cat_ear_inner) matByName.mat_cat_ear_inner.color.set(p.earInner);
        if (matByName.mat_cat_cloth) matByName.mat_cat_cloth.color.set(p.cloth);
        if (matByName.mat_cat_leather) matByName.mat_cat_leather.color.set(p.leather);
        if (matByName.mat_cat_metal) matByName.mat_cat_metal.color.set(p.metal);
        if (matByName.mat_cat_brass) matByName.mat_cat_brass.color.set(p.brass);
        if (matByName.mat_cat_bone) matByName.mat_cat_bone.color.set(p.bone);
        if (matByName.mat_cat_hair) matByName.mat_cat_hair.color.set(p.hair);
        if (matByName.mat_cat_rune) {
            matByName.mat_cat_rune.color.set(g);
            setDayEmissive(matByName.mat_cat_rune, g, 0.28);
            setNightEmissive(matByName.mat_cat_rune, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matFur));
    trunk.torsoPivot.add(torsoMesh);

    const chestTuftGeo = makeRoundedBox(L.torsoW * 0.42, 0.15 * S, 0.055 * S, 0.022 * S, 2, 2.3, 1.15);
    const chestTuftPos = torsoSpec.evalSurfaceAt(L.torsoH * 0.64, 0, -0.012 * S);
    const chestTuft = makeMesh('chest_fur_patch', chestTuftGeo, matFurLight);
    chestTuft.position.set(chestTuftPos[0], chestTuftPos[1], chestTuftPos[2]);
    trunk.torsoPivot.add(chestTuft);
    chestTuftGeo.dispose();

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, L.torsoH * 0.90, {
        clearance: 0.013 * S, thickness: 0.015 * S, openFrontDeg: 76, lapelFlare: 0.014 * S, hemFlare: 0.020 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('berserker_vest', vestGeo, matLeather)));
    vestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('war_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.082 * S, 0, 0.004 * S);
    const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.068 * S, 0.024 * S, 0.010 * S, 2, 2.4), 0.12);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matBrass);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.torsoPivot, [bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const coreGemGeo = makeLatheProfile([
        [0, -0.022 * S], [0.020 * S, -0.008 * S], [0.024 * S, 0.004 * S], [0.016 * S, 0.018 * S], [0, 0.024 * S]
    ], 8);
    const coreGem = markNamedPart(makeMesh('rage_core_gem', coreGemGeo, matRune, false));
    coreGem.rotation.x = Math.PI * 0.5;
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    const kiltFrontGeo = makeSubdividedSheet(0.16 * S * buildWidth, 0.21 * S, 0.014 * S, {
        segX: 6, segY: 5, topWidthRatio: 0.85, bottomWidthRatio: 1.15, wrapCurvX: 1.1, curveZ: 0.025 * S, centered: false
    });
    const kiltFront = makeMesh('war_kilt_front', kiltFrontGeo, matCloth);
    kiltFront.position.set(0, 0.045 * S, hipSlice.rz + 0.020 * S);
    trunk.hipsPivot.add(kiltFront);
    kiltFrontGeo.dispose();

    const kiltBackGeo = makeSubdividedSheet(0.18 * S * buildWidth, 0.22 * S, 0.014 * S, {
        segX: 6, segY: 5, topWidthRatio: 0.88, bottomWidthRatio: 1.18, wrapCurvX: -1.1, curveZ: -0.028 * S, centered: false
    });
    const kiltBack = makeMesh('war_kilt_back', kiltBackGeo, matCloth);
    kiltBack.position.set(0, 0.045 * S, -(hipSlice.rz + 0.020 * S));
    trunk.hipsPivot.add(kiltBack);
    kiltBackGeo.dispose();

    const bandolierStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, Math.PI * 0.34, 0.008 * S);
    const bandolierEnd = torsoSpec.evalOuterSurfaceAt(0.09 * S, -Math.PI * 0.42, 0.008 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, bandolierStart, bandolierEnd, {
        mode: 'cross_chest', clearance: 0.010 * S, strapWidth: 0.046 * S, strapThick: 0.014 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('war_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const t = 0.24 + i * 0.26;
        const yS = L.torsoH * (0.82 - t * 0.56);
        const angS = Math.PI * (0.28 - t * 0.62);
        const pS = torsoSpec.evalOuterSurfaceAt(yS, angS, 0.016 * S);
        const fangGeo = makeTaperedTube([[0, 0, 0], [0.008 * S, -0.028 * S, 0.010 * S], [0.002 * S, -0.048 * S, 0.004 * S]], [0.009 * S, 0.006 * S, 0.0015 * S], 6, 6);
        const fangMesh = makeMesh(`bandolier_fang_${i + 1}`, fangGeo, matBone);
        fangMesh.position.set(pS[0], pS[1], pS[2]);
        trunk.torsoPivot.add(fangMesh);
        fangGeo.dispose();
    }

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.06 * S, -Math.PI * 0.52, 0.010 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.088 * S, 0.072 * S, 0.016 * S, 2, 2.3);
    const pouchMesh = makeMesh('hip_trophy_pouch', pouchGeo, matLeather);
    pouchMesh.position.set(pouchPos[0] - 0.012 * S, pouchPos[1] - 0.015 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const backBucklerGeo = makeLatheProfile([
        [0, -0.024 * S], [L.rBuckler * 0.88, -0.020 * S], [L.rBuckler, -0.006 * S],
        [L.rBuckler, 0.012 * S], [L.rBuckler * 0.86, 0.024 * S], [L.rBuckler * 0.36, 0.032 * S], [0, 0.038 * S]
    ], 18);
    const backBuckler = markNamedPart(makeMesh('back_war_buckler', backBucklerGeo, matMetal));
    backBuckler.rotation.x = -Math.PI * 0.5;
    backBuckler.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.54), -(L.torsoD * 0.5 + 0.042 * S));
    trunk.upperTorsoHost.add(backBuckler);
    backBucklerGeo.dispose();

    const bucklerRimGeo = new THREE.TorusGeometry(L.rBuckler * 0.94, 0.014 * S, 8, 20);
    const bucklerRim = makeMesh('back_buckler_rim', bucklerRimGeo, matBrass);
    bucklerRim.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.54), -(L.torsoD * 0.5 + 0.046 * S));
    trunk.upperTorsoHost.add(bucklerRim);
    bucklerRimGeo.dispose();

    mountSurfaceDecal('back_buckler_totem', backBuckler, matBucklerDecal, [L.rBuckler * 1.48, L.rBuckler * 1.48], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.06 * S, -(L.torsoD * 0.44)], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 40], y: [-45, 45], z: [-25, 25] }
    });
    const tailPts = [
        [0, 0, 0.03 * S],
        [0, -0.04 * S, -0.14 * S],
        [0.02 * S, -0.02 * S, -0.32 * S],
        [0.04 * S, 0.09 * S, -0.46 * S],
        [0.02 * S, 0.22 * S, -L.tailLen]
    ];
    const tailRadii = [0.042 * S, 0.036 * S, 0.032 * S, 0.034 * S, 0.022 * S];
    const tailRig = makeSkinnedTube('catfolk_tail', tailPts, tailRadii, matFur, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, pinRoot: true, tubularSeg: 16, radialSeg: 10
    });
    const tailTipGeo = makeLatheProfile([[0, -0.012 * S], [0.028 * S, 0.010 * S], [0.022 * S, 0.036 * S], [0, 0.056 * S]], 10);
    const tailTip = makeMesh('catfolk_tail_tip', tailTipGeo, matFurLight);
    tailTip.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2]);
    tailTip.rotation.x = -0.35;
    tailRig.tipBone.add(tailTip);
    tailTipGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.058 * S, 0.066 * S, 0.115 * S, 12), matFur);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matFur));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: runeHex, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.fur, skinMat: matFur
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const cheekPos = evalVinylHeadPoint(L.headH, sgn * 54, -14, -0.010 * S);
        const cheekTuftGeo = makeTaperedTube([
            [0, 0, 0], [sgn * 0.034 * S, -0.008 * S, 0.008 * S], [sgn * 0.052 * S, -0.018 * S, 0.002 * S]
        ], [0.022 * S, 0.014 * S, 0.004 * S], 6, 6, { profile: 'blade_lock', widthHint: [0, 1, 0] });
        const cheekTuft = makeMesh(`cheek_tuft_${sgn > 0 ? 'l' : 'r'}`, cheekTuftGeo, matFurLight);
        cheekTuft.position.set(cheekPos[0], cheekPos[1] + L.headH * 0.46, cheekPos[2]);
        trunk.headPivot.add(cheekTuft);
        cheekTuftGeo.dispose();
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matFur, nose: matEarInner, lip: matLeather, teeth: matBone
    }, {
        headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw', accentColor: runeHex
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalVinylHeadPoint(L.headH, sgn * 48, 56, -0.016 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, trunk.headPivot, [earBase[0], earBase[1] + L.headH * 0.46, earBase[2]], {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 25], z: [-22, 22] }
        });
        const outerEarGeo = makeLatheProfile([
            [0, -0.010 * S], [0.048 * S, 0.004 * S], [0.040 * S, 0.068 * S], [0.020 * S, 0.125 * S], [0, 0.155 * S]
        ], 10, [1.0, 1.0, 0.56]);
        const outerEar = markNamedPart(makeMesh(`cat_ear_${side}`, outerEarGeo, matFur));
        outerEar.rotation.set(0.14, sgn * 0.22, -sgn * 0.36);
        earPivot.add(outerEar);
        outerEarGeo.dispose();

        const innerEarGeo = makeLatheProfile([
            [0, 0.006 * S], [0.028 * S, 0.016 * S], [0.020 * S, 0.068 * S], [0, 0.115 * S]
        ], 8, [0.95, 1.0, 0.32]);
        const innerEar = makeMesh(`cat_ear_inner_${side}`, innerEarGeo, matEarInner);
        innerEar.rotation.set(0.14, sgn * 0.22, -sgn * 0.36);
        innerEar.position.set(sgn * 0.006 * S, 0.004 * S, 0.016 * S);
        earPivot.add(innerEar);
        innerEarGeo.dispose();

        if (side === 'l') {
            for (let rIdx = 0; rIdx < 2; rIdx++) {
                const ringGeo = new THREE.TorusGeometry(0.014 * S, 0.0042 * S, 6, 12);
                const earRing = makeMesh(`ear_ring_l_${rIdx + 1}`, ringGeo, matBrass);
                earRing.position.set(0.046 * S + rIdx * 0.008 * S, 0.048 * S + rIdx * 0.024 * S, 0.008 * S);
                earRing.rotation.set(0, Math.PI * 0.4, 0.25);
                earPivot.add(earRing);
                ringGeo.dispose();
            }
        }
    }

    const hairStyleName = headgearStyle === 'wild_mane' ? 'spiky_hero' : 'mohawk';
    const hair = buildStylizedHairstyle(L.headH, hairStyleName, matHair, {
        hasAhoge: headgearStyle === 'wild_mane',
        hasTail: headgearStyle !== 'wild_mane',
        claspMat: matBrass
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'wild_mane') {
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2;
            const rCol = 0.095 * S;
            const tuftGeo = makeTaperedTube([
                [0, 0, 0],
                [Math.sin(ang) * 0.055 * S, -0.025 * S, Math.cos(ang) * 0.055 * S],
                [Math.sin(ang) * 0.088 * S, -0.072 * S, Math.cos(ang) * 0.088 * S]
            ], [0.032 * S, 0.022 * S, 0.006 * S], 6, 6, { profile: 'blade_lock', widthHint: [0, 1, 0] });
            const maneTuft = makeMesh(`mane_ruff_${i + 1}`, tuftGeo, matHair);
            maneTuft.position.set(Math.sin(ang) * rCol * 0.65, trunk.toUpperTorsoY(L.torsoH + 0.006 * S), Math.cos(ang) * rCol * 0.65);
            trunk.upperTorsoHost.add(maneTuft);
            tuftGeo.dispose();
        }
    } else if (headgearStyle === 'war_bandana') {
        const bandPts = [];
        for (let i = 0; i < 16; i++) {
            const az = (i / 16) * 360;
            const p = evalVinylHeadPoint(L.headH, az, 26, 0.008 * S);
            bandPts.push([p[0], p[1] + L.headH * 0.46, p[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.022 * S, 24, 8, { closed: true, profile: 'strap', aspect: 0.48, normalHint: [0, 1, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('war_bandana_wrap', bandGeo, matCloth)));
        bandGeo.dispose();

        const browPlatePos = evalVinylHeadPoint(L.headH, 0, 26, 0.018 * S);
        const browPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.036 * S, 0.016 * S, 0.006 * S, 2, 2.4), 0.12);
        const browPlate = makeMesh('bandana_brow_plate', browPlateGeo, matMetal);
        browPlate.position.set(browPlatePos[0], browPlatePos[1] + L.headH * 0.46, browPlatePos[2]);
        trunk.headPivot.add(browPlate);
        browPlateGeo.dispose();

        const knotPos = evalVinylHeadPoint(L.headH, 180, 22, 0.014 * S);
        for (const sgn of [-1, 1]) {
            const ribbonGeo = makeTaperedTube([
                [knotPos[0], knotPos[1] + L.headH * 0.46, knotPos[2]],
                [knotPos[0] + sgn * 0.045 * S, knotPos[1] + L.headH * 0.46 - 0.065 * S, knotPos[2] - 0.055 * S],
                [knotPos[0] + sgn * 0.075 * S, knotPos[1] + L.headH * 0.46 - 0.155 * S, knotPos[2] - 0.088 * S]
            ], [0.018 * S, 0.022 * S, 0.010 * S], 8, 6, { profile: 'ribbon', aspect: 0.35, widthHint: [1, 0, 0] });
            trunk.headPivot.add(makeMesh(`bandana_tail_${sgn > 0 ? 'l' : 'r'}`, ribbonGeo, matCloth));
            ribbonGeo.dispose();
        }
    } else if (headgearStyle === 'bone_circlet') {
        const circPts = [];
        for (let i = 0; i < 16; i++) {
            const az = (i / 16) * 360;
            const p = evalVinylHeadPoint(L.headH, az, 28, 0.010 * S);
            circPts.push([p[0], p[1] + L.headH * 0.46, p[2]]);
        }
        const circGeo = makeTaperedTube(circPts, 0.016 * S, 24, 8, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('bone_war_circlet', circGeo, matMetal)));
        circGeo.dispose();

        const gemPos = evalVinylHeadPoint(L.headH, 0, 30, 0.020 * S);
        const browGem = makeMesh('circlet_rage_gem', makeRoundedBox(0.032 * S, 0.042 * S, 0.020 * S, 0.008 * S, 2, 2.2), matRune, false);
        browGem.position.set(gemPos[0], gemPos[1] + L.headH * 0.46, gemPos[2]);
        trunk.headPivot.add(browGem);

        for (const sgn of [-1, 1]) {
            const hBase = evalVinylHeadPoint(L.headH, sgn * 32, 34, 0.006 * S);
            const hornGeo = makeTaperedTube([
                [0, 0, 0],
                [sgn * 0.042 * S, 0.036 * S, 0.028 * S],
                [sgn * 0.068 * S, 0.095 * S, 0.020 * S],
                [sgn * 0.048 * S, 0.145 * S, 0.006 * S]
            ], [0.020 * S, 0.016 * S, 0.010 * S, 0.003 * S], 10, 8);
            const hornMesh = makeMesh(`circlet_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matBone);
            hornMesh.position.set(hBase[0], hBase[1] + L.headH * 0.46, hBase[2]);
            trunk.headPivot.add(hornMesh);
            hornGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matFur, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.064 * S, rJoint: 0.052 * S, rEnd: 0.046 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const armBandGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.42, yEndFrac: 0.72, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.006 * S });
        arm.upperAttachFrame.add(makeMesh(`armband_${side}`, armBandGeo, matCloth));
        armBandGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.86, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        const bracerTrimGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.28, clearance: 0.020 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_trim_${side}`, bracerTrimGeo, matBrass));
        bracerTrimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matFur, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.135 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.145 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.74 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matMetal));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const spikeCount = pauldronsTier === 3 ? 3 : 1;
            for (let sp = 0; sp < spikeCount; sp++) {
                const zOff = spikeCount === 1 ? 0 : (sp - 1) * 0.044 * S;
                const spikeGeo = makeLatheProfile([[0, -0.008 * S], [0.016 * S, 0.004 * S], [0.008 * S, 0.046 * S], [0, 0.068 * S]], 8);
                const spikeMesh = makeMesh(`pauldron_spike_${side}_${sp + 1}`, spikeGeo, pauldronsTier === 3 && sp === 1 ? matBone : matBrass);
                spikeMesh.position.set(sgn * (pW * 0.44), 0.042 * S, zOff);
                spikeMesh.rotation.z = -sgn * 0.46;
                pPivot.add(spikeMesh);
                spikeGeo.dispose();
            }

            if (pauldronsTier === 3) {
                const pSubGeo = makeCurvedPatch(pW * 0.88, pH * 0.62, 0.018 * S, 2.5 / Math.max(0.05, pW), 1.2 / Math.max(0.05, pH), { oval: 0.72 });
                const pSub = makeMesh(`pauldron_lower_${side}`, pSubGeo, matLeather);
                pSub.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.56);
                pSub.position.set(sgn * (pW * 0.52), -0.026 * S, 0);
                pPivot.add(pSub);
                pSubGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matFur, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.072 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const thighWrapGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.20, yEndFrac: 0.82, clearance: 0.013 * S, flareTop: 0.010 * S, flareBot: 0.008 * S });
        leg.upperAttachFrame.add(makeMesh(`thigh_wrap_${side}`, thighWrapGeo, matCloth));
        thighWrapGeo.dispose();

        const kneePadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.068 * S, 0.032 * S, 0.014 * S, 2, 2.3), 0.12);
        const kneePad = makeMesh(`knee_pad_${side}`, kneePadGeo, matMetal);
        kneePad.position.set(0, -0.018 * S, 0.052 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneePadGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -(L.torsoD * 0.52 + 0.055 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.hipSpreadX + 0.095 * S, 0.04 * S, -0.02 * S], [0.25, 0, -0.18], {
        accepts: ['weapon_melee']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.hipSpreadX + 0.072 * S, 0.06 * S, 0.075 * S], [0, 0.4, 0], {
        accepts: ['pickup', 'prop_small']
    });
    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, -0.012 * S, 0.095 * S], [0, 0, 0], {
            accepts: ['vfx_breath']
        });
    }

    addAutoCollider(animGroup, { name: 'col_catfolk_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}