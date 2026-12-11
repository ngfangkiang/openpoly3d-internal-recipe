// Asset: cave_troll | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: orc_monster | Vinyl Chibi Hybrid-Skinned Cave Troll (biped_humanoid)
export const meta = {
    id: 'cave_troll',
    name: 'Cave Troll',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'enemy_boss', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'troll', 'monster', 'orc', 'cave', 'dungeon', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_hide', options: ['granite_hide', 'moss_cavern', 'magma_deep'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.22, min: 1.04, max: 1.34, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'cavern_crest', options: ['cavern_crest', 'iron_jaw_helm', 'crystal_crown'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Granite Brute', values: { colorway: 'granite_hide', accentColor: '', buildWidth: 1.22, pauldronsTier: 2, headgearStyle: 'cavern_crest', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cavern Grunt', values: { colorway: 'moss_cavern', accentColor: '', buildWidth: 1.04, pauldronsTier: 1, headgearStyle: 'cavern_crest', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Ironclad Chieftain', values: { colorway: 'granite_hide', accentColor: '', buildWidth: 1.34, pauldronsTier: 3, headgearStyle: 'iron_jaw_helm', nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Magma Crystal Troll', values: { colorway: 'magma_deep', accentColor: '#00E5FF', buildWidth: 1.22, pauldronsTier: 2, headgearStyle: 'crystal_crown', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Moss Crystal Shaman', values: { colorway: 'moss_cavern', accentColor: '#FF9E2C', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'crystal_crown', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['troll_stone_maul', 'cavern_crystal_lantern', 'dungeon_spike_barricade', 'mossy_cave_archway'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeSubdividedSheet,
        makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_hide', 'moss_cavern', 'magma_deep'], 'granite_hide');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.04, 1.34, 1.22);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['cavern_crest', 'iron_jaw_helm', 'crystal_crown'], 'cavern_crest');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        granite_hide: { skin: '#7A867C', leather: '#5A3A22', cloth: '#4C4338', iron: '#3E4650', bone: '#DFD3B8', stone: '#6D747E', hair: '#262A34', crystal: '#00E5FF' },
        moss_cavern: { skin: '#627B61', leather: '#4E3624', cloth: '#3B4C38', iron: '#485159', bone: '#E4D7BC', stone: '#5C6961', hair: '#252C26', crystal: '#64FF8A' },
        magma_deep: { skin: '#5B525A', leather: '#3B2822', cloth: '#472B27', iron: '#323842', bone: '#D8C7B0', stone: '#4E474E', hair: '#222028', crystal: '#FF7A2F' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.granite_hide;
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const L = strictLayout({
        S, buildWidth, pauldronsTier,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.36 * S * buildWidth, torsoD: 0.26 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.24 * S, lowerArmLen: 0.23 * S,
        hipSpreadX: 0.105 * S * buildWidth, upperLegLen: 0.31 * S, lowerLegLen: 0.32 * S, soleH: 0.046 * S
    });

    const matSkin = makeMat('mat_troll_skin', 'organic_skin', { color: pal.skin, roughness: 0.48, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matLeather = makeMat('mat_troll_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_troll_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matIron = makeMat('mat_troll_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.25 });
    const matBone = makeMat('mat_troll_bone', 'primary_surface', { color: pal.bone, roughness: 0.56, metalness: 0.04, microKind: 'horn_bone' });
    const matStone = makeMat('mat_troll_stone', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matHair = makeMat('mat_troll_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matCrystal = makeMat('mat_troll_crystal', 'emissive_core', {
        color: crystalHex, roughness: 0.12, metalness: 0.14,
        emissive: crystalHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.22,
        nightEmissive: crystalHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_troll_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B3038';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = crystalHex;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.18);
        ctx.lineTo(w * 0.5, h * 0.82);
        ctx.moveTo(w * 0.30, h * 0.40);
        ctx.lineTo(w * 0.5, h * 0.24);
        ctx.lineTo(w * 0.70, h * 0.40);
        ctx.moveTo(w * 0.34, h * 0.64);
        ctx.lineTo(w * 0.66, h * 0.64);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.34, metalness: 0.12,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.18,
        nightEmissive: crystalHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_hide;
        const c = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_troll_skin) matByName.mat_troll_skin.color.set(p.skin);
        if (matByName.mat_troll_leather) matByName.mat_troll_leather.color.set(p.leather);
        if (matByName.mat_troll_cloth) matByName.mat_troll_cloth.color.set(p.cloth);
        if (matByName.mat_troll_iron) matByName.mat_troll_iron.color.set(p.iron);
        if (matByName.mat_troll_bone) matByName.mat_troll_bone.color.set(p.bone);
        if (matByName.mat_troll_stone) matByName.mat_troll_stone.color.set(p.stone);
        if (matByName.mat_troll_hair) matByName.mat_troll_hair.color.set(p.hair);
        if (matByName.mat_troll_crystal) {
            matByName.mat_troll_crystal.color.set(c);
            setDayEmissive(matByName.mat_troll_crystal, c, 0.22);
            setNightEmissive(matByName.mat_troll_crystal, c, 1.35);
        }
        if (matByName.mat_troll_rune_decal) {
            setDayEmissive(matByName.mat_troll_rune_decal, c, 0.18);
            setNightEmissive(matByName.mat_troll_rune_decal, c, 1.15);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.082 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.23 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.15 * S, pelvisD, 0.044 * S, 2, 2.35, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('troll_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.62, { clearance: 0.012 * S, thickness: 0.016 * S, openFrontDeg: 118, hemFlare: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('troll_hide_vest', vestGeo, matCloth)));
    vestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.020 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('troll_war_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.092 * S, 0, 0.004 * S);
    const medallionGeo = makeRoundedBox(0.072 * S, 0.072 * S, 0.024 * S, 0.010 * S, 2, 2.4);
    const beltMedallion = markNamedPart(makeMesh('troll_belt_medallion', medallionGeo, matIron));
    beltMedallion.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(beltMedallion);
    medallionGeo.dispose();
    mountSurfaceDecal('belt_rune_decal', beltMedallion, matRuneDecal, [0.052 * S, 0.052 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const frontFlapGeo = makeSubdividedSheet(0.16 * S, 0.22 * S, 0.014 * S, { centered: false, topWidthRatio: 1.0, bottomWidthRatio: 0.78, wrapCurvX: 1.1, curveZ: 0.025 * S });
    const frontFlap = makeMesh('loincloth_front', frontFlapGeo, matCloth);
    frontFlap.position.set(0, 0.06 * S, pelvisD * 0.5 + 0.006 * S);
    trunk.hipsPivot.add(frontFlap);
    frontFlapGeo.dispose();

    const backFlapGeo = makeSubdividedSheet(0.20 * S, 0.24 * S, 0.014 * S, { centered: false, topWidthRatio: 1.0, bottomWidthRatio: 0.88, wrapCurvX: -1.0, curveZ: -0.028 * S });
    const backFlap = makeMesh('loincloth_back', backFlapGeo, matCloth);
    backFlap.position.set(0, 0.06 * S, -(pelvisD * 0.5 + 0.006 * S));
    trunk.hipsPivot.add(backFlap);
    backFlapGeo.dispose();

    const strapGeo = makeTorsoConformedStrap(torsoSpec, [L.torsoW * 0.34, L.torsoH * 0.90, 0.02 * S], [-L.torsoW * 0.36, 0.12 * S, 0.02 * S], {
        inBackMountSpace: false, clearance: 0.016 * S, strapWidth: 0.052 * S, strapThick: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('troll_bandolier', strapGeo, matLeather)));
    strapGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const u = 0.25 + i * 0.25;
        const yF = 0.15 * S + u * (L.torsoH * 0.68);
        const az = (-0.52 + u * 1.02);
        const pF = torsoSpec.evalOuterSurfaceAt(yF, az, 0.018 * S);
        const fangGeo = makeTaperedTube([[0, 0, 0], [0, -0.022 * S, 0.014 * S], [0, -0.044 * S, 0.008 * S]], [0.011 * S, 0.008 * S, 0.002 * S], 6, 8);
        const fangMesh = makeMesh(`bandolier_fang_${i}`, fangGeo, matBone, false);
        fangMesh.position.set(pF[0], pF[1], pF[2]);
        fangMesh.rotation.z = (rand() - 0.5) * 0.14;
        trunk.torsoPivot.add(fangMesh);
        fangGeo.dispose();
    }

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.44, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.095 * S, 0.078 * S, 0.018 * S, 2, 2.3);
    const hipPouch = markNamedPart(makeMesh('hip_trophy_pouch_l', pouchGeo, matLeather));
    hipPouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    hipPouch.rotation.z = -0.14;
    trunk.torsoPivot.add(hipPouch);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.026 * S, 0.024 * S, 0.028 * S, 0.006 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp', pouchClaspGeo, matBone, false);
    pouchClasp.position.set(0.026 * S, 0.012 * S, 0);
    hipPouch.add(pouchClasp);
    pouchClaspGeo.dispose();

    const backPlateGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.20 * S, 0.22 * S, 0.048 * S, 0.014 * S, 2, 2.2, 1.12)), 0.12);
    const backPlate = markNamedPart(makeMesh('back_stone_plate', backPlateGeo, matStone));
    backPlate.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.64), -(L.torsoD * 0.50 + 0.004 * S));
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), -(L.torsoD * 0.50 + 0.032 * S)], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)), 0.14);
    const coreCrystal = markNamedPart(makeMesh('back_crystal_core', coreGeo, matCrystal, false));
    coreCrystal.scale.set(0.78, 1.35, 0.62);
    corePivot.add(coreCrystal);
    coreGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const ySp = L.torsoH * (0.34 + i * 0.24);
        const sSp = 1.0 - Math.abs(i - 1) * 0.22;
        const pSp = torsoSpec.evalOuterSurfaceAt(ySp, Math.PI, -0.006 * S);
        const ridgeGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube([[0, 0, 0], [0, 0.015 * S, -0.044 * S * sSp], [0, 0.028 * S, -0.072 * S * sSp]], [0.026 * S * sSp, 0.016 * S * sSp, 0.004 * S], 5, 6)), 0.10);
        const ridgeMesh = makeMesh(`dorsal_stone_ridge_${i}`, ridgeGeo, matStone);
        ridgeMesh.position.set(pSp[0], trunk.toUpperTorsoY(pSp[1]), pSp[2]);
        trunk.upperTorsoHost.add(ridgeMesh);
        ridgeGeo.dispose();
    }

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.02 * S, -(pelvisD * 0.44)], {
        role: 'tail_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 35], y: [-35, 35] }
    });
    const tailRig = makeSkinnedTube('troll_tail', [
        [0, 0, 0.02 * S],
        [0, -0.04 * S, -0.08 * S],
        [0, -0.09 * S, -0.18 * S],
        [0, -0.07 * S, -0.27 * S]
    ], [0.048 * S, 0.036 * S, 0.024 * S, 0.012 * S], matSkin, { boneCount: 3, bonePrefix: 'tail', parent: tailPivot });
    for (const b of tailRig.bones) {
        registerJoint(b, { role: 'tail_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 25], y: [-30, 30] } });
    }
    const tailTipGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube([[0, 0, 0], [0, 0.010 * S, -0.042 * S]], [0.015 * S, 0.003 * S], 4, 6)), 0.10);
    const tailTip = makeMesh('tail_bone_tip', tailTipGeo, matBone, false);
    tailTip.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2]);
    tailRig.tipBone.add(tailTip);
    tailTipGeo.dispose();

    const neckGeo = new THREE.CylinderGeometry(0.062 * S, 0.074 * S, 0.12 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const collarGeo = makeTaperedTube([
        [-0.078 * S, 0, 0.012 * S], [-0.056 * S, -0.012 * S, 0.068 * S], [0, -0.018 * S, 0.082 * S],
        [0.056 * S, -0.012 * S, 0.068 * S], [0.078 * S, 0, 0.012 * S], [0.058 * S, 0.006 * S, -0.062 * S],
        [0, 0.008 * S, -0.076 * S], [-0.058 * S, 0.006 * S, -0.062 * S]
    ], 0.018 * S, 20, 8, { closed: true });
    const collarMesh = makeMesh('troll_iron_collar', collarGeo, matIron);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.006 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('troll_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.062 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: crystalHex, pupilShape: 'slit', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
    }

    const browPts = [-36, -18, 0, 18, 36].map((az, idx) => {
        const el = idx === 2 ? 9 : (idx === 1 || idx === 3 ? 13 : 11);
        const p = evalVinylHeadPoint(L.headH, az, el, 0.008 * S);
        return [p[0], p[1] + headCenterY, p[2]];
    });
    const browGeo = makeTaperedTube(browPts, [0.012 * S, 0.022 * S, 0.020 * S, 0.022 * S, 0.012 * S], 14, 8);
    trunk.headPivot.add(makeMesh('troll_brow_ridge', browGeo, matSkin));
    browGeo.dispose();

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin, teeth: matBone }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });
    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, -0.02 * S, 0.14 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 86, -2, -0.012 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [earAnchor[0], earAnchor[1] + headCenterY, earAnchor[2]], {
            role: 'ear_twitch', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-20, 20], z: [-18, 18] }
        });
        const earGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.055 * S, 0.016 * S, -0.012 * S],
            [sgn * 0.115 * S, 0.046 * S, -0.028 * S]
        ], [0.028 * S, 0.020 * S, 0.005 * S], 8, 8);
        earPivot.add(markNamedPart(makeMesh(`troll_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();
        if (side === 'l') {
            const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 8, 14);
            const earRing = makeMesh('troll_ear_ring_l', ringGeo, matIron, false);
            earRing.position.set(0.068 * S, -0.002 * S, -0.014 * S);
            earRing.rotation.y = Math.PI * 0.35;
            earPivot.add(earRing);
            ringGeo.dispose();
        }
    }

    if (headgearStyle === 'cavern_crest') {
        const mohawk = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBone });
        mohawk.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(mohawk.group);

        const pHorn = evalVinylHeadPoint(L.headH, -46, 44, -0.008 * S);
        const templeHornGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube([[0, 0, 0], [-0.024 * S, 0.032 * S, 0.016 * S], [-0.036 * S, 0.062 * S, 0.028 * S]], [0.022 * S, 0.014 * S, 0.004 * S], 6, 7)), 0.10);
        const templeHorn = makeMesh('troll_temple_horn_r', templeHornGeo, matBone);
        templeHorn.position.set(pHorn[0], pHorn[1] + headCenterY, pHorn[2]);
        trunk.headPivot.add(templeHorn);
        templeHornGeo.dispose();
    } else if (headgearStyle === 'iron_jaw_helm') {
        const helmCfg = { style: 'combat_helm', expand: 1.07, browOverhang: 0.016 * S, crownRidge: 0.016 * S, cheekDropDeg: 20 };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('troll_iron_helm', helmGeo, matIron));
        helmMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const underHair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { underHelmet: true, hasTail: true, claspMat: matIron });
        underHair.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(underHair.group);

        for (const [idx, sgn] of [-1, 1].entries()) {
            const pH = evalVinylHeadPoint(L.headH, sgn * 56, 36, 0.018 * S);
            const hLen = idx === 0 ? 0.075 * S : 0.115 * S;
            const hGeo = makeTaperedTube([[0, 0, 0], [sgn * hLen * 0.55, hLen * 0.48, 0.014 * S], [sgn * hLen * 0.92, hLen, 0.028 * S]], [0.026 * S, 0.018 * S, 0.005 * S], 8, 8);
            const hMesh = makeMesh(`helm_horn_${sgn > 0 ? 'l' : 'r'}`, hGeo, matBone);
            hMesh.position.set(pH[0], pH[1] + headCenterY, pH[2]);
            trunk.headPivot.add(hMesh);
            hGeo.dispose();
        }
    } else {
        const topknot = buildStylizedHairstyle(L.headH, 'topknot', matHair, { claspMat: matIron });
        topknot.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(topknot.group);

        const crownSpecs = [
            { az: 0, el: 56, h: 0.105 * S, r: 0.022 * S },
            { az: 42, el: 50, h: 0.082 * S, r: 0.018 * S },
            { az: -42, el: 50, h: 0.078 * S, r: 0.017 * S },
            { az: 85, el: 48, h: 0.064 * S, r: 0.015 * S },
            { az: -85, el: 48, h: 0.068 * S, r: 0.015 * S }
        ];
        for (let i = 0; i < crownSpecs.length; i++) {
            const cs = crownSpecs[i];
            const pC = evalVinylHeadPoint(L.headH, cs.az, cs.el, -0.008 * S);
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube([[0, 0, 0], [0, cs.h * 0.62, 0.008 * S], [0, cs.h, 0.012 * S]], [cs.r, cs.r * 0.72, 0.003 * S], 5, 6)), 0.14);
            const cMesh = makeMesh(`crown_crystal_${i}`, cGeo, i < 3 ? matCrystal : matStone, false);
            cMesh.position.set(pC[0], pC[1] + headCenterY, pC[2]);
            cMesh.rotation.z = -(cs.az * Math.PI / 180) * 0.28;
            trunk.headPivot.add(cMesh);
            cGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.072 * S, rJoint: 0.062 * S, rEnd: 0.054 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        for (let st = 0; st < 2; st++) {
            const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), 0.10);
            const stud = makeMesh(`bracer_stud_${side}_${st}`, studGeo, matIron, false);
            stud.position.set(sgn * (0.066 * S), -(0.06 * S + st * 0.075 * S), 0.012 * S);
            arm.lowerAttachFrame.add(stud);
            studGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.145 * S * (0.88 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.155 * S, 0.026 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.155 * S), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, side === 'l' ? matStone : matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.36), 0.026 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                for (let sp = 0; sp < 2; sp++) {
                    const spGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube([[0, 0, 0], [sgn * 0.024 * S, 0.068 * S, (sp - 0.5) * 0.024 * S]], [0.018 * S, 0.004 * S], 5, 6)), 0.12);
                    const spMesh = makeMesh(`pauldron_spike_${side}_${sp}`, spGeo, sp === 0 ? matBone : matCrystal, false);
                    spMesh.position.set(sgn * (pW * 0.46), 0.042 * S, (sp - 0.5) * 0.044 * S);
                    pPivot.add(spMesh);
                    spGeo.dispose();
                }
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSkin, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.082 * S, rJoint: 0.068 * S, rEnd: 0.058 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const shinWrapGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.72, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        leg.lowerAttachFrame.add(makeMesh(`shin_wrap_${side}`, shinWrapGeo, matCloth));
        shinWrapGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.088 * S, 0.082 * S, 0.036 * S, 0.012 * S, 2, 2.3)), 0.10);
        const kneeGuard = makeMesh(`knee_guard_${side}`, kneeGeo, matStone);
        kneeGuard.position.set(0, -0.025 * S, 0.064 * S);
        leg.lowerAttachFrame.add(kneeGuard);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matStone, hardware: matIron }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), -(L.torsoD * 0.54)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.52, 0.04 * S, -0.02 * S], [0, 0, 0.24], {
        accepts: ['weapon_melee', 'pickup']
    });
    addAutoCollider(animGroup, { name: 'col_troll_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.upperLegLen + L.lowerLegLen + L.soleH).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}