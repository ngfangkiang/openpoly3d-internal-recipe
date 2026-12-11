// Asset: sasquatch | Pack: character_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'sasquatch',
    name: 'Forest Sasquatch',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.54, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'sasquatch', 'cryptid', 'monster', 'forest', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pine_brown', options: ['pine_brown', 'alpine_yeti', 'moss_elder'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.22, min: 1.04, max: 1.36, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'shaggy_mane', options: ['shaggy_mane', 'antler_crown', 'moss_hood'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forest Sasquatch', values: { colorway: 'pine_brown', accentColor: '', buildWidth: 1.22, pauldronsTier: 2, headgearStyle: 'shaggy_mane', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Bigfoot', values: { colorway: 'pine_brown', accentColor: '', buildWidth: 1.04, pauldronsTier: 1, headgearStyle: 'shaggy_mane', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Alpha Yeti', values: { colorway: 'alpine_yeti', accentColor: '', buildWidth: 1.36, pauldronsTier: 3, headgearStyle: 'antler_crown', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Cryptid', values: { colorway: 'moss_elder', accentColor: '#00E5FF', buildWidth: 1.22, pauldronsTier: 2, headgearStyle: 'antler_crown', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Moss Hermit', values: { colorway: 'moss_elder', accentColor: '#FF9E2C', buildWidth: 1.16, pauldronsTier: 1, headgearStyle: 'moss_hood', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['driftwood_totem_club', 'mossy_camp_lantern', 'forest_trail_signpost', 'pine_log_cabin'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, makeGroup,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeSmoothBlob, makeTaperedTube,
        makeLatheProfile, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHoodShell,
        mountPivotAtLocal, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pine_brown', 'alpine_yeti', 'moss_elder'], 'pine_brown');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.04, 1.36, 1.22);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['shaggy_mane', 'antler_crown', 'moss_hood'], 'shaggy_mane');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        pine_brown: { fur: '#5E3E29', furLight: '#875F42', skin: '#C89472', moss: '#3F8748', bark: '#6E4726', leather: '#4A311E', bone: '#EAE0CC', metal: '#D4A24C', gem: '#FF9E2C' },
        alpine_yeti: { fur: '#DCE6F0', furLight: '#B7CAE0', skin: '#9EB2C8', moss: '#4A829E', bark: '#5D6C7D', leather: '#3F4B5A', bone: '#F4F7FA', metal: '#B8C4D0', gem: '#00E5FF' },
        moss_elder: { fur: '#474B36', furLight: '#6B744C', skin: '#B48E6D', moss: '#56A846', bark: '#5C4328', leather: '#3E2D1E', bone: '#E2D8C0', metal: '#C99A44', gem: '#3FB950' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.pine_brown;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.222 * S,
        headRz: 0.206 * S,
        torsoH: 0.46 * S,
        torsoW: 0.36 * S * buildWidth,
        torsoD: 0.26 * S,
        hipY: 0.65 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.47 * S,
        shoulderLocalY: 0.39 * S,
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.24 * S,
        lowerArmLen: 0.23 * S,
        hipSpreadX: 0.102 * S * buildWidth,
        upperLegLen: 0.30 * S,
        lowerLegLen: 0.30 * S,
        soleH: 0.048 * S
    });

    const matFur = makeMat('mat_sasq_fur', 'primary_surface', { color: pal.fur, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', aoBottom: 0.72 });
    const matFurLight = makeMat('mat_sasq_fur_light', 'secondary_trim', { color: pal.furLight, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', aoBottom: 0.76 });
    const matSkin = makeMat('mat_sasq_skin', 'organic_skin', { color: pal.skin, roughness: 0.46, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matMoss = makeMat('mat_sasq_moss', 'cloth_accent', { color: pal.moss, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matBark = makeMat('mat_sasq_bark', 'wood_natural', { color: pal.bark, roughness: 0.74, metalness: 0.03, microKind: 'bark' });
    const matLeather = makeMat('mat_sasq_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matBone = makeMat('mat_sasq_bone', 'stone_mineral', { color: pal.bone, roughness: 0.54, metalness: 0.03, microKind: 'horn_bone' });
    const matMetal = makeMat('mat_sasq_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matGem = makeMat('mat_sasq_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.26,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.26, nightEmissive: gemHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('decal_sasq_rune', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#3A2618';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.39, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = w * 0.055;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.24);
        ctx.lineTo(cx, cy + h * 0.24);
        ctx.moveTo(cx - w * 0.16, cy - h * 0.06);
        ctx.lineTo(cx, cy - h * 0.22);
        ctx.lineTo(cx + w * 0.16, cy - h * 0.06);
        ctx.moveTo(cx - w * 0.13, cy + h * 0.12);
        ctx.lineTo(cx + w * 0.13, cy + h * 0.12);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.35, dayEmissive: gemHex, dayEmissiveIntensity: 0.18, nightEmissive: gemHex, nightEmissiveIntensity: 0.95, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pine_brown;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_sasq_fur) matByName.mat_sasq_fur.color.set(p.fur);
        if (matByName.mat_sasq_fur_light) matByName.mat_sasq_fur_light.color.set(p.furLight);
        if (matByName.mat_sasq_skin) matByName.mat_sasq_skin.color.set(p.skin);
        if (matByName.mat_sasq_moss) matByName.mat_sasq_moss.color.set(p.moss);
        if (matByName.mat_sasq_bark) matByName.mat_sasq_bark.color.set(p.bark);
        if (matByName.mat_sasq_leather) matByName.mat_sasq_leather.color.set(p.leather);
        if (matByName.mat_sasq_bone) matByName.mat_sasq_bone.color.set(p.bone);
        if (matByName.mat_sasq_metal) matByName.mat_sasq_metal.color.set(p.metal);
        if (matByName.mat_sasq_gem) {
            matByName.mat_sasq_gem.color.set(g);
            setDayEmissive(matByName.mat_sasq_gem, g, 0.26);
            setNightEmissive(matByName.mat_sasq_gem, g, 1.4);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5, waistTuck: 0.08 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.076 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.15 * S, Math.max(hipSlice.rz * 2, 0.22 * S), 0.048 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matFur);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matFur));
    trunk.torsoPivot.add(torsoMesh);

    const bellyPos = torsoSpec.evalSurfaceAt(L.torsoH * 0.44, 0, -0.008 * S);
    const bellyGeo = makeSmoothBlob(0.115 * S, { wSeg: 14, hSeg: 10, amp: 0.06, scaleX: 1.08 * buildWidth * 0.85, scaleY: 1.35, scaleZ: 0.52, seed: 11 });
    const bellyMesh = makeMesh('belly_fur_patch', bellyGeo, matFurLight);
    bellyMesh.position.set(0, bellyPos[1], bellyPos[2]);
    trunk.torsoPivot.add(bellyMesh);
    bellyGeo.dispose();

    const mantleGeo = makeConformedGarmentShell(torsoSpec, 0.06 * S, L.torsoH * 0.94, { clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 86, lapelFlare: 0.014 * S, hemFlare: 0.022 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('moss_mantle', mantleGeo, matMoss)));
    mantleGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const rBuckle = 0.038 * S;
    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.092 * S, 0, 0.003 * S);
    const buckleGeo = makeLatheProfile([[0, -0.009 * S], [rBuckle * 0.92, -0.009 * S], [rBuckle, 0], [rBuckle * 0.92, 0.009 * S], [0, 0.009 * S]], 16);
    const buckleBase = makeMesh('belt_buckle_base', buckleGeo, matBark);
    buckleBase.rotation.x = Math.PI * 0.5;
    buckleBase.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleBase);
    buckleGeo.dispose();
    mountSurfaceDecal('belt_rune_decal', buckleBase, matRuneDecal, [rBuckle * 1.68, rBuckle * 1.68], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 });

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.55, 0.004 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.12 * S, -1.25, 0.004 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, { mode: 'cross_chest', inBackMountSpace: false, strapWidth: 0.042 * S, strapThick: 0.014 * S, clearance: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('chest_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const hipPouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 1.38, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.095 * S, 0.082 * S, 0.018 * S, 2, 2.3);
    const hipPouch = markNamedPart(makeMesh('hip_pouch_l', pouchGeo, matLeather));
    hipPouch.position.set(hipPouchPos[0], hipPouchPos[1] - 0.015 * S, hipPouchPos[2]);
    hipPouch.rotation.z = -0.14;
    trunk.hipsPivot.add(hipPouch);
    pouchGeo.dispose();

    const flapGeo = makeRoundedBox(0.072 * S, 0.036 * S, 0.086 * S, 0.012 * S, 2, 2.3);
    const hipFlap = makeMesh('hip_pouch_flap_l', flapGeo, matBark);
    hipFlap.position.set(0.004 * S, 0.032 * S, 0);
    hipPouch.add(hipFlap);
    flapGeo.dispose();

    const claspGeo = makeRoundedBox(0.016 * S, 0.022 * S, 0.020 * S, 0.004 * S, 2, 2.4);
    const hipClasp = makeMesh('hip_pouch_clasp_l', claspGeo, matMetal);
    hipClasp.position.set(0.034 * S, 0.012 * S, 0);
    hipPouch.add(hipClasp);
    claspGeo.dispose();

    const backTotemGroup = makeGroup('back_totem_bundle');
    const backAnchorZ = -(L.torsoD * 0.5 + 0.032 * S);
    backTotemGroup.position.set(-0.025 * S, trunk.toUpperTorsoY(L.torsoH * 0.58), backAnchorZ);
    backTotemGroup.rotation.z = 0.22;
    trunk.upperTorsoHost.add(backTotemGroup);

    const logLGeo = makeTaperedTube([[0, -0.15 * S, 0], [0.008 * S, 0, -0.006 * S], [-0.006 * S, 0.16 * S, 0.004 * S]], [0.028 * S, 0.032 * S, 0.024 * S], 10, 8);
    const logL = markNamedPart(makeMesh('back_totem_log_l', logLGeo, matBark));
    logL.position.set(-0.036 * S, 0, -0.01 * S);
    backTotemGroup.add(logL);
    logLGeo.dispose();

    const logRGeo = makeTaperedTube([[0, -0.13 * S, 0], [-0.005 * S, 0.01 * S, -0.005 * S], [0.008 * S, 0.14 * S, 0.005 * S]], [0.024 * S, 0.028 * S, 0.022 * S], 10, 8);
    const logR = makeMesh('back_totem_log_r', logRGeo, matBark);
    logR.position.set(0.034 * S, -0.01 * S, -0.008 * S);
    backTotemGroup.add(logR);
    logRGeo.dispose();

    for (const [idx, by] of [-0.065 * S, 0.065 * S].entries()) {
        const bandGeo = makeRoundedBox(0.132 * S, 0.024 * S, 0.072 * S, 0.008 * S, 2, 2.4);
        const band = makeMesh(`back_totem_band_${idx}`, bandGeo, matLeather);
        band.position.set(0, by, -0.006 * S);
        backTotemGroup.add(band);
        bandGeo.dispose();
    }

    const totemGemGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 0.9, scaleY: 1.25, scaleZ: 0.72, seed: 23 });
    const totemGem = markNamedPart(makeMesh('back_totem_gem', totemGemGeo, matGem, false));
    totemGem.position.set(0, 0.005 * S, -0.036 * S);
    backTotemGroup.add(totemGem);
    totemGemGeo.dispose();

    const totemMossGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.18, scaleX: 1.4, scaleY: 0.75, scaleZ: 0.95, seed: 31 });
    const totemMoss = makeMesh('back_totem_moss', totemMossGeo, matMoss);
    totemMoss.position.set(-0.028 * S, 0.135 * S, -0.012 * S);
    backTotemGroup.add(totemMoss);
    totemMossGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.062 * S, 0.068 * S, 0.115 * S, 12), matFur);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const ruffGeo = makeLatheProfile([
        [0.056 * S, 0], [0.118 * S, 0.012 * S], [0.134 * S, 0.036 * S],
        [0.105 * S, 0.064 * S], [0.062 * S, 0.072 * S], [0.056 * S, 0.052 * S]
    ], 14, [1.14, 1.0, 1.02]);
    const neckRuff = makeMesh('neck_fur_ruff', ruffGeo, matFurLight);
    neckRuff.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.028 * S), 0.006 * S);
    trunk.upperTorsoHost.add(neckRuff);
    ruffGeo.dispose();

    const headCenter = makeGroup('head_center_frame');
    headCenter.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headCenter);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.062 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 21, elevationDeg: -3, normalOffset: -rEye * 0.22 });

        const browPts = [
            evalVinylHeadPoint(L.headH, sgn * 7, 13, 0.008 * S),
            evalVinylHeadPoint(L.headH, sgn * 22, 16, 0.012 * S),
            evalVinylHeadPoint(L.headH, sgn * 38, 10, 0.006 * S)
        ];
        const browGeo = makeTaperedTube(browPts, [0.017 * S, 0.024 * S, 0.014 * S], 10, 8);
        headCenter.add(makeMesh(`brow_ridge_${sgn > 0 ? 'l' : 'r'}`, browGeo, matFur));
        browGeo.dispose();

        const cheekAnchor = evalVinylHeadPoint(L.headH, sgn * 58, -16, 0.004 * S);
        const cheekGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 0.72, scaleY: 1.25, scaleZ: 0.95, seed: sgn > 0 ? 41 : 47 });
        const cheekMesh = makeMesh(`cheek_tuft_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matFur);
        cheekMesh.position.set(cheekAnchor[0], cheekAnchor[1], cheekAnchor[2]);
        cheekMesh.rotation.z = -sgn * 0.25;
        headCenter.add(cheekMesh);
        cheekGeo.dispose();

        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 90, -2, -0.006 * S);
        const earPivot = mountPivotAtLocal(`ear_${sgn > 0 ? 'l' : 'r'}_pivot`, trunk.headPivot, [earAnchor[0], earAnchor[1] + L.headH * 0.46, earAnchor[2]], {
            role: 'ear_twitch', order: 'XYZ', axes: ['z', 'y'],
            limitsDeg: { z: [-18, 18], y: [-15, 15] }
        });
        const earGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 0.56, scaleY: 1.18, scaleZ: 0.85, seed: sgn > 0 ? 53 : 59 });
        const earMesh = makeMesh(`ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, matSkin);
        earMesh.position.set(sgn * 0.018 * S, 0.008 * S, 0);
        earPivot.add(earMesh);
        earGeo.dispose();
    }

    const beardPts = [
        evalVinylHeadPoint(L.headH, -36, -34, 0.004 * S),
        evalVinylHeadPoint(L.headH, -16, -54, 0.014 * S),
        evalVinylHeadPoint(L.headH, 0, -64, 0.020 * S),
        evalVinylHeadPoint(L.headH, 16, -54, 0.014 * S),
        evalVinylHeadPoint(L.headH, 36, -34, 0.004 * S)
    ];
    const beardGeo = makeTaperedTube(beardPts, [0.026 * S, 0.044 * S, 0.056 * S, 0.044 * S, 0.026 * S], 14, 10);
    const beardMesh = makeMesh('chin_beard', beardGeo, matFurLight);
    headCenter.add(beardMesh);
    beardGeo.dispose();

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matSkin, nose: matLeather, lip: matLeather, teeth: matBone
    }, {
        headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw',
        extraFeatureMeshes: [{ mesh: beardMesh, partRole: 'beard' }]
    });

    const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matFur, {
        hasAhoge: false, underHelmet: headgearStyle === 'moss_hood', crownExpand: 1.16, sideExpand: 1.14, backExpand: 1.16
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'shaggy_mane') {
        const twigBase = evalVinylHeadPoint(L.headH, 74, 48, 0.002 * S);
        const twigGeo = makeTaperedTube([
            twigBase,
            [twigBase[0] + 0.048 * S, twigBase[1] + 0.052 * S, twigBase[2] - 0.018 * S],
            [twigBase[0] + 0.072 * S, twigBase[1] + 0.095 * S, twigBase[2] - 0.032 * S]
        ], [0.010 * S, 0.007 * S, 0.004 * S], 8, 6);
        headCenter.add(makeMesh('mane_twig', twigGeo, matBark));
        twigGeo.dispose();

        for (const [i, off] of [[0.046 * S, 0.068 * S, -0.014 * S], [0.074 * S, 0.102 * S, -0.034 * S]].entries()) {
            const leafGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.4, scaleY: 0.55, scaleZ: 0.85, seed: 61 + i });
            const leaf = makeMesh(`mane_leaf_${i}`, leafGeo, matMoss);
            leaf.position.set(twigBase[0] + off[0], twigBase[1] + off[1], twigBase[2] + off[2]);
            leaf.rotation.set(0.2, 0.35 * (i === 0 ? 1 : -1), 0.55);
            headCenter.add(leaf);
            leafGeo.dispose();
        }
    } else if (headgearStyle === 'antler_crown') {
        for (const sgn of [-1, 1]) {
            const rootPt = evalVinylHeadPoint(L.headH, sgn * 38, 60, -0.004 * S);
            const midPt = [rootPt[0] + sgn * 0.065 * S, rootPt[1] + 0.088 * S, rootPt[2] - 0.012 * S];
            const tipPt = [rootPt[0] + sgn * (sgn > 0 ? 0.125 : 0.098) * S, rootPt[1] + (sgn > 0 ? 0.178 : 0.148) * S, rootPt[2] - 0.038 * S];
            const antlerGeo = makeTaperedTube([rootPt, midPt, tipPt], [0.022 * S, 0.015 * S, 0.006 * S], 10, 8);
            headCenter.add(markNamedPart(makeMesh(`antler_main_${sgn > 0 ? 'l' : 'r'}`, antlerGeo, matBone)));
            antlerGeo.dispose();

            const tineTip = [midPt[0] + sgn * 0.018 * S, midPt[1] + 0.072 * S, midPt[2] + 0.042 * S];
            const tineGeo = makeTaperedTube([midPt, tineTip], [0.012 * S, 0.005 * S], 6, 6);
            headCenter.add(makeMesh(`antler_tine_${sgn > 0 ? 'l' : 'r'}`, tineGeo, matBone));
            tineGeo.dispose();
        }
        const vinePts = [
            evalVinylHeadPoint(L.headH, -48, 52, 0.012 * S),
            evalVinylHeadPoint(L.headH, 0, 56, 0.016 * S),
            evalVinylHeadPoint(L.headH, 48, 52, 0.012 * S)
        ];
        const vineGeo = makeTaperedTube(vinePts, [0.014 * S, 0.018 * S, 0.014 * S], 10, 6);
        headCenter.add(makeMesh('antler_moss_vine', vineGeo, matMoss));
        vineGeo.dispose();
    } else if (headgearStyle === 'moss_hood') {
        const hoodGeo = makeHoodShell(L.headH, { style: 'nomad_drape', expand: 1.16, faceOpenHalfWDeg: 56 });
        const hoodMesh = markNamedPart(makeMesh('moss_hood_shell', hoodGeo, matMoss));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();
    }

    const limScale = roleProfile.limitsScale || 1.0;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matFur, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.050 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { yStartFrac: 0.36, yEndFrac: 0.84, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, bracerGeo, matBark));
        bracerGeo.dispose();

        const ringGeo = makeConformedLimbCuff(arm, { yStartFrac: 0.56, yEndFrac: 0.68, clearance: 0.020 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_ring_${side}`, ringGeo, matMetal));
        ringGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S * 1.12 });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.018 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.135 * S * (0.88 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.145 * S, 0.026 * S, 2.6 / Math.max(0.05, pW), 1.35 / Math.max(0.05, 0.145 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matBark));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pMossGeo = makeSmoothBlob(0.038 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.3, scaleY: 0.65, scaleZ: 1.1, seed: sgn > 0 ? 71 : 73 });
            const pMoss = makeMesh(`pauldron_moss_${side}`, pMossGeo, matMoss);
            pMoss.position.set(sgn * (pW * 0.28), 0.044 * S, 0.012 * S);
            pPivot.add(pMoss);
            pMossGeo.dispose();

            if (pauldronsTier >= 3) {
                const spikeGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.014 * S, 0.042 * S], [0, 0.088 * S]], 8);
                const spike = makeMesh(`pauldron_spike_${side}`, spikeGeo, matBone);
                spike.position.set(sgn * (pW * 0.44), 0.036 * S, -0.008 * S);
                spike.rotation.z = -sgn * 0.48;
                pPivot.add(spike);
                spikeGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matFur, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.076 * S, rJoint: 0.064 * S, rEnd: 0.056 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const upperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [Math.round(-45 * limScale), Math.round(45 * limScale)], z: side === 'l' ? [-10, 35] : [-35, 10] } };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const ankleRuffGeo = makeConformedLimbCuff(leg, { yStartFrac: 0.56, yEndFrac: 0.94, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.018 * S });
        leg.lowerAttachFrame.add(makeMesh(`ankle_ruff_${side}`, ankleRuffGeo, matFurLight));
        ankleRuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        const footHost = footPivot ?? leg.lowerAttachFrame;
        const footGroup = makeGroup(`bigfoot_foot_${side}`);
        footGroup.position.set(0, footPivot ? 0 : -L.lowerLegLen, 0);
        footHost.add(footGroup);

        const footSoleGeo = makeRoundedBox(0.148 * S, L.soleH, 0.235 * S, 0.018 * S, 2, 2.3);
        const footSole = markNamedPart(makeMesh(`foot_sole_${side}`, footSoleGeo, matSkin));
        footSole.position.set(0, -L.soleH * 0.5, 0.048 * S);
        footGroup.add(footSole);
        footSoleGeo.dispose();

        const instepGeo = makeSmoothBlob(0.076 * S, { wSeg: 12, hSeg: 8, amp: 0.08, scaleX: 1.02, scaleY: 0.62, scaleZ: 1.28, seed: sgn > 0 ? 83 : 89 });
        const instep = makeMesh(`foot_instep_${side}`, instepGeo, matFur);
        instep.position.set(0, -L.soleH * 0.16, 0.034 * S);
        footGroup.add(instep);
        instepGeo.dispose();

        const toeOffsets = [-0.048, -0.016, 0.016, 0.048];
        for (const [tIdx, tx] of toeOffsets.entries()) {
            const isBigToe = (side === 'l' && tIdx === 0) || (side === 'r' && tIdx === 3);
            const rToe = (isBigToe ? 0.022 : 0.017) * S;
            const toeGeo = makeSmoothBlob(rToe, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.96, scaleY: 0.88, scaleZ: 1.32, seed: 97 + tIdx });
            const toeMesh = makeMesh(`foot_toe_${side}_${tIdx}`, toeGeo, matSkin);
            toeMesh.position.set(tx * S, -L.soleH * 0.52, 0.160 * S + (isBigToe ? 0.008 : 0) * S);
            toeMesh.rotation.y = (rand() - 0.5) * 0.08;
            footGroup.add(toeMesh);
            toeGeo.dispose();

            const nailGeo = makeRoundedBox(rToe * 0.95, rToe * 0.36, rToe * 0.72, rToe * 0.12, 2, 2.4);
            const nailMesh = makeMesh(`foot_nail_${side}_${tIdx}`, nailGeo, matBone);
            nailMesh.position.set(tx * S, -L.soleH * 0.28, 0.176 * S + (isBigToe ? 0.008 : 0) * S);
            footGroup.add(nailMesh);
            nailGeo.dispose();
        }
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.95, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.16 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.52 + 0.065 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('mouth_fx', faceRes?.jawPivot ?? trunk.headPivot, [0, 0, 0.12 * S], [0, 0, 0], {
        accepts: ['vfx_breath']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [hipPouchPos[0] + 0.03 * S, hipPouchPos[1], hipPouchPos[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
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
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}