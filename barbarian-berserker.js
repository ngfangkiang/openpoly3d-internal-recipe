// Asset: barbarian_berserker | Pack: character_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'barbarian_berserker',
    name: 'Barbarian Berserker',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'barbarian', 'warrior', 'fantasy', 'vinyl_chibi', 'nordic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'frost_clan', options: ['frost_clan', 'crimson_raider', 'ash_berserker'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.16, min: 0.98, max: 1.30, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'horned_helm', options: ['mohawk_bare', 'horned_helm', 'war_crown'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Frost Clan Berserker', values: { colorway: 'frost_clan', accentColor: '', buildWidth: 1.16, pauldronsTier: 2, headgearStyle: 'horned_helm', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Agile Raider', values: { colorway: 'frost_clan', accentColor: '', buildWidth: 0.98, pauldronsTier: 1, headgearStyle: 'mohawk_bare', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Crimson Warlord', values: { colorway: 'crimson_raider', accentColor: '', buildWidth: 1.30, pauldronsTier: 3, headgearStyle: 'horned_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Ember Rune Fury', values: { colorway: 'ash_berserker', accentColor: '#FF5A1F', buildWidth: 1.16, pauldronsTier: 2, headgearStyle: 'war_crown', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bareheaded Ravager', values: { colorway: 'crimson_raider', accentColor: '#FF9E2C', buildWidth: 1.10, pauldronsTier: 3, headgearStyle: 'mohawk_bare', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['nordic_great_axe', 'fur_lined_war_shield', 'viking_longhouse', 'war_horn_pickup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeVinylHead, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeHelmetShell, evalVinylHeadPoint, makeSkinnedLimb, makeConformedLimbCuff,
        buildVinylMittenHand, buildStylizedBoot, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['frost_clan', 'crimson_raider', 'ash_berserker'], 'frost_clan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.98, 1.30, 1.16);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['mohawk_bare', 'horned_helm', 'war_crown'], 'horned_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        frost_clan: { cloth: '#2F6FD6', leather: '#5A3A22', fur: '#D8CFC2', iron: '#4B5461', brass: '#D4A24C', skin: '#EAB694', hair: '#3B2820', bone: '#EDE4D0', rune: '#00E5FF' },
        crimson_raider: { cloth: '#B8383B', leather: '#4D2C1E', fur: '#685446', iron: '#3E444F', brass: '#E2AC48', skin: '#E3A986', hair: '#6A2E1E', bone: '#EFE5CE', rune: '#FF9E2C' },
        ash_berserker: { cloth: '#46505E', leather: '#3A322E', fur: '#434852', iron: '#343A44', brass: '#C99642', skin: '#DBA68C', hair: '#262A34', bone: '#E5DCC8', rune: '#FF5A1F' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.frost_clan;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.35 * S * buildWidth, torsoD: 0.25 * S,
        hipY: 0.67 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth, upperLegLen: 0.315 * S, lowerLegLen: 0.315 * S, soleH: 0.046 * S
    });

    const matSkin = makeMat('mat_char_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matCloth = makeMat('mat_char_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matFur = makeMat('mat_char_fur', 'cloth_accent', { color: pal.fur, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_char_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matIron = makeMat('mat_char_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_char_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.30 });
    const matHair = makeMat('mat_char_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matBone = makeMat('mat_char_bone', 'primary_surface', { color: pal.bone, roughness: 0.54, metalness: 0.02, microKind: 'horn_bone' });
    const matRune = makeMat('mat_char_rune', 'emissive_core', {
        color: runeHex, roughness: 0.12, metalness: 0.12,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.28, nightEmissive: runeHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_belt_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#333942';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.07;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = w * 0.065;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.22);
        ctx.lineTo(w * 0.5, h * 0.78);
        ctx.moveTo(w * 0.34, h * 0.38);
        ctx.lineTo(w * 0.5, h * 0.24);
        ctx.lineTo(w * 0.66, h * 0.38);
        ctx.moveTo(w * 0.36, h * 0.62);
        ctx.lineTo(w * 0.64, h * 0.44);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.28, metalness: 0.45,
        emissive: runeHex, emissiveIntensity: nightMode ? 0.85 : 0.14,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.14, nightEmissive: runeHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.frost_clan;
        const g = rHex(applied.accentColor, p.rune);
        if (matByName.mat_char_cloth) matByName.mat_char_cloth.color.set(p.cloth);
        if (matByName.mat_char_fur) matByName.mat_char_fur.color.set(p.fur);
        if (matByName.mat_char_leather) matByName.mat_char_leather.color.set(p.leather);
        if (matByName.mat_char_iron) matByName.mat_char_iron.color.set(p.iron);
        if (matByName.mat_char_brass) matByName.mat_char_brass.color.set(p.brass);
        if (matByName.mat_char_skin) matByName.mat_char_skin.color.set(p.skin);
        if (matByName.mat_char_hair) matByName.mat_char_hair.color.set(p.hair);
        if (matByName.mat_char_bone) matByName.mat_char_bone.color.set(p.bone);
        if (matByName.mat_char_rune) {
            matByName.mat_char_rune.color.set(g);
            setDayEmissive(matByName.mat_char_rune, g, 0.28);
            setNightEmissive(matByName.mat_char_rune, g, 1.45);
        }
        if (matByName.mat_belt_rune_decal) {
            setDayEmissive(matByName.mat_belt_rune_decal, g, 0.14);
            setNightEmissive(matByName.mat_belt_rune_decal, g, 0.85);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matCloth);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const frontTassetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.19 * S, 0.024 * S, 0.009 * S, 2, 2.3, 1.15), 0.10);
    const frontTasset = markNamedPart(makeMesh('kilt_tasset_front', frontTassetGeo, matLeather));
    frontTasset.position.set(0, -0.04 * S, pelvisD * 0.5 + 0.008 * S);
    frontTasset.rotation.x = -0.10;
    trunk.hipsPivot.add(frontTasset);
    frontTassetGeo.dispose();

    const rearTassetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.21 * S, 0.028 * S, 0.010 * S, 2, 2.3, 1.18), 0.10);
    const rearTasset = markNamedPart(makeMesh('kilt_tasset_back', rearTassetGeo, matFur));
    rearTasset.position.set(0, -0.045 * S, -(pelvisD * 0.5 + 0.010 * S));
    rearTasset.rotation.x = 0.14;
    trunk.hipsPivot.add(rearTasset);
    rearTassetGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hipFlapGeo = makeRoundedBox(0.026 * S, 0.16 * S, 0.13 * S, 0.008 * S, 2, 2.3, 1.12);
        const hipFlap = makeMesh(`hip_tasset_${side}`, hipFlapGeo, matLeather);
        hipFlap.position.set(sgn * (pelvisW * 0.5 + 0.006 * S), -0.02 * S, 0);
        hipFlap.rotation.z = sgn * 0.14;
        trunk.hipsPivot.add(hipFlap);
        hipFlapGeo.dispose();
    }

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const waistWrapGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.36, { clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.024 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_waist_wrap', waistWrapGeo, matCloth)));
    waistWrapGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.16 * S, { overOuterGarment: true, thickness: 0.020 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_champion_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const rBuckle = 0.056 * S;
    const buckleGeo = makeLatheProfile([
        [0, 0], [rBuckle, 0], [rBuckle, 0.014 * S], [rBuckle * 0.88, 0.022 * S], [0, 0.022 * S]
    ], 16, null, 35);
    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.105 * S, 0, -0.004 * S);
    const buckleMesh = markNamedPart(makeMesh('char_belt_buckle', buckleGeo, matBrass));
    buckleMesh.rotation.x = Math.PI * 0.5;
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    mountSurfaceDecal('decal_belt_rune', buckleMesh, matRuneDecal, [rBuckle * 1.56, rBuckle * 1.56], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false
    });

    const rStud = 0.011 * S;
    const studGeo = new THREE.SphereGeometry(rStud, 8, 6);
    for (const deg of [-55, -30, 30, 55, 130, 180, -130]) {
        const sp = torsoSpec.evalOuterSurfaceAt(0.105 * S, deg * Math.PI / 180, 0.002 * S);
        const stud = makeMesh(`belt_stud_${deg}`, studGeo, matBrass, false);
        stud.position.set(sp[0], sp[1], sp[2]);
        trunk.torsoPivot.add(stud);
    }
    studGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -78 * Math.PI / 180, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.078 * S, 0.072 * S, 0.014 * S, 2, 2.4);
    const pouchMesh = markNamedPart(makeMesh('hip_trophy_pouch_r', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.z = -0.14;
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const hornBackPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, -148 * Math.PI / 180, 0.020 * S);
    const backHornGeo = makeTaperedTube([
        [0, 0.03 * S, 0], [0.025 * S, -0.02 * S, -0.025 * S], [0.06 * S, -0.07 * S, -0.035 * S], [0.10 * S, -0.095 * S, -0.01 * S]
    ], [0.010 * S, 0.018 * S, 0.026 * S, 0.032 * S], 10, 8, { capEnds: true });
    const backHornMesh = markNamedPart(makeMesh('belt_war_horn', backHornGeo, matBone));
    backHornMesh.position.set(hornBackPos[0], hornBackPos[1], hornBackPos[2]);
    trunk.torsoPivot.add(backHornMesh);
    backHornGeo.dispose();

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.90, 0.02 * S],
        [-L.torsoW * 0.42, 0.12 * S, 0.04 * S],
        { mode: 'cross_chest', inBackMountSpace: false, clearance: 0.014 * S, strapWidth: 0.044 * S, strapThick: 0.013 * S }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('chest_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const talismanPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 22 * Math.PI / 180, 0.018 * S);
    const talismanFrameGeo = makeRoundedBox(0.044 * S, 0.052 * S, 0.018 * S, 0.008 * S, 2, 2.4);
    const talismanFrame = makeMesh('chest_talisman_frame', talismanFrameGeo, matIron, false);
    talismanFrame.position.set(talismanPos[0], talismanPos[1], talismanPos[2]);
    talismanFrame.rotation.y = 0.36;
    trunk.torsoPivot.add(talismanFrame);
    talismanFrameGeo.dispose();

    const talismanGemGeo = makeRoundedBox(0.022 * S, 0.030 * S, 0.016 * S, 0.005 * S, 2, 2.2);
    const talismanGem = makeMesh('chest_talisman_rune', talismanGemGeo, matRune, false);
    talismanGem.position.set(0, 0, 0.006 * S);
    talismanFrame.add(talismanGem);
    talismanGemGeo.dispose();

    const furMantleY = trunk.toUpperTorsoY(L.torsoH * 0.86);
    const backSlice = torsoSpec.evalAtY(L.torsoH * 0.86);
    const mantleGeo = makeTaperedTube([
        [-L.shoulderHalfW * 0.92, furMantleY + 0.01 * S, 0.03 * S],
        [-L.shoulderHalfW * 0.56, furMantleY + 0.025 * S, -(backSlice.rz + 0.026 * S)],
        [0, furMantleY + 0.032 * S, -(backSlice.rz + 0.042 * S)],
        [L.shoulderHalfW * 0.56, furMantleY + 0.025 * S, -(backSlice.rz + 0.026 * S)],
        [L.shoulderHalfW * 0.92, furMantleY + 0.01 * S, 0.03 * S]
    ], [0.034 * S, 0.054 * S, 0.062 * S, 0.054 * S, 0.034 * S], 14, 8, { capEnds: true });
    trunk.upperTorsoHost.add(markNamedPart(makeMesh('fur_shoulder_mantle', mantleGeo, matFur)));
    mantleGeo.dispose();

    const backPeltGeo = makeRoundedBox(L.torsoW * 0.82, 0.18 * S, 0.046 * S, 0.018 * S, 2, 2.3, 0.82);
    const backPelt = makeMesh('back_wolf_pelt', backPeltGeo, matFur);
    backPelt.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.64), -(backSlice.rz + 0.022 * S));
    backPelt.rotation.x = 0.12;
    trunk.upperTorsoHost.add(backPelt);
    backPeltGeo.dispose();

    const backBuckleGeo = makeRoundedBox(0.068 * S, 0.054 * S, 0.020 * S, 0.008 * S, 2, 2.4);
    const backBuckle = makeMesh('back_harness_clasp', backBuckleGeo, matBrass, false);
    backBuckle.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.62), -(backSlice.rz + 0.044 * S));
    trunk.upperTorsoHost.add(backBuckle);
    backBuckleGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.060 * S, 0.066 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: runeHex, pupilShape: 'round', highlightStyle: 'single', showLash: false, showEyelid: true, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
    }

    const extraFeatures = [];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bp = evalVinylHeadPoint(L.headH, sgn * 22, 13, 0.006 * S);
        const browGeo = makeRoundedBox(0.064 * S, 0.020 * S, 0.022 * S, 0.007 * S, 2, 2.2);
        const brow = makeMesh(`brow_${side}`, browGeo, matHair, false);
        brow.position.set(bp[0], headCenterY + bp[1], bp[2]);
        brow.rotation.set(0.08, sgn * 0.34, -sgn * 0.22);
        trunk.headPivot.add(brow);
        browGeo.dispose();
        extraFeatures.push({ mesh: brow, partRole: `brow_${side}` });
    }

    const chinPt = evalVinylHeadPoint(L.headH, 0, -44, 0.008 * S);
    const beardGeo = makeSmoothBlob(0.085 * S, { wSeg: 12, hSeg: 10, amp: 0.08, freq: 3.2, scaleX: 1.25, scaleY: 0.92, scaleZ: 0.72, seed: 41 });
    const beardMain = markNamedPart(makeMesh('barbarian_beard', beardGeo, matHair));
    beardMain.position.set(0, headCenterY + chinPt[1] - 0.014 * S, chinPt[2] + 0.010 * S);
    trunk.headPivot.add(beardMain);
    beardGeo.dispose();
    extraFeatures.push({ mesh: beardMain, partRole: 'beard' });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const braidLen = side === 'l' ? 0.115 * S : 0.095 * S;
        const braidGeo = makeTaperedTube([
            [sgn * 0.042 * S, headCenterY + chinPt[1] - 0.02 * S, chinPt[2] + 0.015 * S],
            [sgn * 0.050 * S, headCenterY + chinPt[1] - 0.02 * S - braidLen * 0.55, chinPt[2] + 0.026 * S],
            [sgn * 0.044 * S, headCenterY + chinPt[1] - 0.02 * S - braidLen, chinPt[2] + 0.022 * S]
        ], [0.020 * S, 0.016 * S, 0.008 * S], 8, 7, { capEnds: true });
        trunk.headPivot.add(makeMesh(`beard_braid_${side}`, braidGeo, matHair));
        braidGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.017 * S, 0.0045 * S, 6, 10);
        const ring = makeMesh(`beard_ring_${side}`, ringGeo, matBrass, false);
        ring.rotation.x = Math.PI * 0.5;
        ring.position.set(sgn * 0.048 * S, headCenterY + chinPt[1] - 0.02 * S - braidLen * 0.62, chinPt[2] + 0.025 * S);
        trunk.headPivot.add(ring);
        ringGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'broad_veteran', mouthStyle: 'stoic_line', extraFeatureMeshes: extraFeatures
    });

    const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, {
        underHelmet: headgearStyle === 'horned_helm', hasTail: true, claspMat: matBrass
    });
    hair.group.position.set(0, headCenterY, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'horned_helm') {
        const helmCfg = {
            style: 'open_face', faceOpenHalfWDeg: 58, faceTopElevDeg: 22, faceBotElevDeg: -38,
            crownRidge: 0.020 * S, wallThick: 0.015 * S, expand: 1.09, crownExpand: 1.12
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.14);
        const helmMesh = markNamedPart(makeMesh('barbarian_helm', helmGeo, matIron));
        helmMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const rimPts = [];
        for (let i = -4; i <= 4; i++) {
            const p = evalVinylHeadPoint(L.headH, i * 16, 22, 0.024 * S);
            rimPts.push([p[0], headCenterY + p[1], p[2]]);
        }
        const browRimGeo = makeTaperedTube(rimPts, 0.012 * S, 12, 7, { capEnds: true });
        trunk.headPivot.add(makeMesh('helm_brow_rim', browRimGeo, matBrass));
        browRimGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const hBase = evalVinylHeadPoint(L.headH, sgn * 68, 28, 0.010 * S);
            const isShort = side === 'r';
            const hornPts = isShort
                ? [
                    [hBase[0], headCenterY + hBase[1], hBase[2]],
                    [hBase[0] + sgn * 0.068 * S, headCenterY + hBase[1] + 0.024 * S, hBase[2] + 0.024 * S],
                    [hBase[0] + sgn * 0.105 * S, headCenterY + hBase[1] + 0.072 * S, hBase[2] + 0.044 * S]
                ]
                : [
                    [hBase[0], headCenterY + hBase[1], hBase[2]],
                    [hBase[0] + sgn * 0.075 * S, headCenterY + hBase[1] + 0.028 * S, hBase[2] + 0.026 * S],
                    [hBase[0] + sgn * 0.125 * S, headCenterY + hBase[1] + 0.095 * S, hBase[2] + 0.056 * S],
                    [hBase[0] + sgn * 0.118 * S, headCenterY + hBase[1] + 0.165 * S, hBase[2] + 0.072 * S]
                ];
            const hornRadii = isShort ? [0.032 * S, 0.024 * S, 0.015 * S] : [0.032 * S, 0.025 * S, 0.016 * S, 0.005 * S];
            const hornGeo = makeTaperedTube(hornPts, hornRadii, 12, 9, { capEnds: true });
            trunk.headPivot.add(markNamedPart(makeMesh(`helm_horn_${side}`, hornGeo, matBone)));
            hornGeo.dispose();

            const collarGeo = new THREE.CylinderGeometry(0.035 * S, 0.039 * S, 0.024 * S, 10);
            const collar = makeMesh(`helm_horn_collar_${side}`, collarGeo, matBrass);
            collar.position.set(hBase[0] + sgn * 0.012 * S, headCenterY + hBase[1] + 0.004 * S, hBase[2] + 0.004 * S);
            collar.rotation.z = -sgn * 1.25;
            trunk.headPivot.add(collar);
            collarGeo.dispose();

            if (side === 'l') {
                const bandGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 6, 10);
                const band = makeMesh('helm_horn_band_l', bandGeo, matBrass, false);
                band.position.set(hornPts[1][0], hornPts[1][1], hornPts[1][2]);
                band.rotation.y = Math.PI * 0.42;
                trunk.headPivot.add(band);
                bandGeo.dispose();
            }
        }
    } else if (headgearStyle === 'war_crown') {
        const crownPts = [];
        for (let i = 0; i <= 12; i++) {
            const ang = (i / 12) * 360 - 180;
            const p = evalVinylHeadPoint(L.headH, ang, 26, 0.014 * S);
            crownPts.push([p[0], headCenterY + p[1], p[2]]);
        }
        const circletGeo = makeTaperedTube(crownPts, 0.016 * S, 20, 8, { closed: true });
        trunk.headPivot.add(markNamedPart(makeMesh('war_crown_band', circletGeo, matIron)));
        circletGeo.dispose();

        for (const [idx, ang] of [-56, -28, 0, 28, 56].entries()) {
            const sp = evalVinylHeadPoint(L.headH, ang, 29, 0.016 * S);
            const spikeH = ang === 0 ? 0.072 * S : 0.052 * S;
            const spikeGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.010 * S, spikeH * 0.5], [0, spikeH]], 8);
            const spike = makeMesh(`war_crown_spike_${idx}`, spikeGeo, ang === 0 ? matBrass : matIron);
            spike.position.set(sp[0], headCenterY + sp[1] - 0.006 * S, sp[2]);
            spike.rotation.y = ang * Math.PI / 180;
            spike.rotation.x = 0.22;
            trunk.headPivot.add(spike);
            spikeGeo.dispose();
        }
    } else {
        const bandPts = [];
        for (let i = 0; i <= 12; i++) {
            const ang = (i / 12) * 360 - 180;
            const p = evalVinylHeadPoint(L.headH, ang, 24, 0.008 * S);
            bandPts.push([p[0], headCenterY + p[1], p[2]]);
        }
        const headbandGeo = makeTaperedTube(bandPts, 0.011 * S, 18, 7, { closed: true });
        trunk.headPivot.add(makeMesh('war_headband', headbandGeo, matLeather));
        headbandGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.064 * S, rJoint: 0.052 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bicepBandGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.40, yEndFrac: 0.62, clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        arm.upperAttachFrame.add(makeMesh(`bicep_band_${side}`, bicepBandGeo, side === 'l' ? matBrass : matLeather));
        bicepBandGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.78, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        const bracerPlateGeo = makeRoundedBox(0.032 * S, 0.085 * S, 0.022 * S, 0.006 * S, 2, 2.2);
        const bracerPlate = makeMesh(`bracer_plate_${side}`, bracerPlateGeo, matIron, false);
        bracerPlate.position.set(sgn * 0.052 * S, -L.lowerArmLen * 0.45, 0.010 * S);
        arm.lowerAttachFrame.add(bracerPlate);
        bracerPlateGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const isHeavy = pauldronsTier === 3 || side === 'l';
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = isHeavy ? 0.145 * S * (0.92 + pauldronsTier * 0.08) : 0.11 * S;
            const pH = isHeavy ? 0.15 * S : 0.115 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.74 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, isHeavy ? matIron : matLeather));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (isHeavy) {
                for (const [spIdx, zOff] of [-0.032 * S, 0, 0.032 * S].entries()) {
                    const rSpike = spIdx === 1 ? 0.016 * S : 0.012 * S;
                    const spikeH = spIdx === 1 ? 0.064 * S : 0.048 * S;
                    const spikeGeo = makeLatheProfile([[0, 0], [rSpike, 0], [rSpike * 0.65, spikeH * 0.55], [0, spikeH]], 8);
                    const spike = makeMesh(`pauldron_spike_${side}_${spIdx}`, spikeGeo, matBone);
                    spike.position.set(sgn * (pW * 0.42), 0.038 * S, zOff);
                    spike.rotation.z = -sgn * 0.58;
                    pPivot.add(spike);
                    spikeGeo.dispose();
                }
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matCloth, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.072 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const furCuffGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.44, clearance: 0.018 * S, flareTop: 0.015 * S, flareBot: 0.008 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`boot_fur_cuff_${side}`, furCuffGeo, matFur));
        furCuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matIron, hardware: matBrass }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.56)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.54, 0.02 * S, -0.02 * S], [0.22, 0, -0.18], {
        accepts: ['weapon_melee']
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