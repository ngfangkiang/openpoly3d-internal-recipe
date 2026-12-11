// Asset: orc_archer | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Orc Archer · Hybrid Soft-Rigging (biped_humanoid) · 4-View Polish

export const meta = {
    id: 'orc_archer',
    name: 'Orc Archer',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'orc', 'archer', 'ranger', 'monster', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ironjaw_moss', options: ['ironjaw_moss', 'blood_tusk', 'ash_stalker'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.14, min: 0.96, max: 1.28, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'mohawk', options: ['mohawk', 'ranger_hood', 'war_helm'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ironjaw Scout', values: { colorway: 'ironjaw_moss', accentColor: '', buildWidth: 1.14, pauldronsTier: 2, headgearStyle: 'mohawk', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lean Skirmisher', values: { colorway: 'ironjaw_moss', accentColor: '', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'ranger_hood', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Warlord Marksman', values: { colorway: 'blood_tusk', accentColor: '', buildWidth: 1.28, pauldronsTier: 3, headgearStyle: 'war_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Ash Stalker', values: { colorway: 'ash_stalker', accentColor: '#FF9E2C', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'ranger_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Raider', values: { colorway: 'blood_tusk', accentColor: '#FF3B6B', buildWidth: 1.20, pauldronsTier: 1, headgearStyle: 'war_helm', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['orc_recurve_warbow', 'bone_fletched_quiver', 'orc_watch_brazier', 'tribal_war_totem'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeVinylHead, makeHelmetShell, makeHoodShell, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeBonePivot, makeOffsetGroup,
        evalVinylHeadPoint, inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures,
        buildStylizedHairstyle, makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand,
        buildStylizedBoot, bindAutoSkinByAxis, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ironjaw_moss', 'blood_tusk', 'ash_stalker'], 'ironjaw_moss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.96, 1.28, 1.14);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['mohawk', 'ranger_hood', 'war_helm'], 'mohawk');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        ironjaw_moss: { skin: '#5E8A47', cloth: '#7A3B2E', leather: '#5A3A22', leatherDark: '#3E2818', iron: '#3E4650', brass: '#D4A24C', bone: '#E8DEC8', hair: '#262A34', eye: '#FF9E2C', rune: '#FF9E2C' },
        blood_tusk: { skin: '#4D7840', cloth: '#9E2A32', leather: '#4D2F1E', leatherDark: '#331F14', iron: '#343A42', brass: '#C9963E', bone: '#EDE2CC', hair: '#1E2028', eye: '#FF3B4E', rune: '#FF3B6B' },
        ash_stalker: { skin: '#68756C', cloth: '#2F3B47', leather: '#3C322B', leatherDark: '#26201C', iron: '#4A5462', brass: '#BFA060', bone: '#DDD8CE', hair: '#232732', eye: '#00E5FF', rune: '#00E5FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.ironjaw_moss;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.205 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.245 * S,
        pelvisD: 0.215 * S,
        hipY: 0.67 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth, upperLegLen: 0.315 * S, lowerLegLen: 0.315 * S, soleH: 0.044 * S,
        rNeck: 0.060 * S, rQuiver: 0.056 * S, quiverLen: 0.34 * S
    });

    const matSkin = makeMat('mat_orc_skin', 'organic_skin', { color: pal.skin, roughness: 0.46, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matCloth = makeMat('mat_orc_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_orc_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matLeatherDark = makeMat('mat_orc_leather_dark', 'secondary_trim', { color: pal.leatherDark, roughness: 0.76, metalness: 0.04, microKind: 'leather' });
    const matIron = makeMat('mat_orc_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_orc_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, hdrClearcoat: 0.32 });
    const matBone = makeMat('mat_orc_bone', 'primary_surface', { color: pal.bone, roughness: 0.58, metalness: 0.02, microKind: 'horn_bone' });
    const matHair = makeMat('mat_orc_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matWood = makeMat('mat_orc_wood', 'wood_natural', { color: '#9C6B3F', roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matRune = makeMat('mat_orc_rune', 'emissive_core', {
        color: runeHex, roughness: 0.12, metalness: 0.12,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const decalClan = makeCanvasDecal('decal_orc_clan', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#2A221E';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.05;
        ctx.stroke();
        ctx.fillStyle = pal.bone;
        for (const sgn of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(cx + sgn * r * 0.52, cy + r * 0.36);
            ctx.quadraticCurveTo(cx + sgn * r * 0.62, cy - r * 0.12, cx + sgn * r * 0.24, cy - r * 0.52);
            ctx.quadraticCurveTo(cx + sgn * r * 0.32, cy - r * 0.06, cx + sgn * r * 0.24, cy + r * 0.32);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = runeHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.28);
        ctx.lineTo(cx + r * 0.16, cy + r * 0.04);
        ctx.lineTo(cx, cy + r * 0.28);
        ctx.lineTo(cx - r * 0.16, cy + r * 0.04);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.50, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ironjaw_moss;
        const g = rHex(applied.accentColor, p.rune);
        if (matByName.mat_orc_skin) matByName.mat_orc_skin.color.set(p.skin);
        if (matByName.mat_orc_cloth) matByName.mat_orc_cloth.color.set(p.cloth);
        if (matByName.mat_orc_leather) matByName.mat_orc_leather.color.set(p.leather);
        if (matByName.mat_orc_leather_dark) matByName.mat_orc_leather_dark.color.set(p.leatherDark);
        if (matByName.mat_orc_iron) matByName.mat_orc_iron.color.set(p.iron);
        if (matByName.mat_orc_brass) matByName.mat_orc_brass.color.set(p.brass);
        if (matByName.mat_orc_bone) matByName.mat_orc_bone.color.set(p.bone);
        if (matByName.mat_orc_hair) matByName.mat_orc_hair.color.set(p.hair);
        if (matByName.mat_orc_rune) {
            matByName.mat_orc_rune.color.set(g);
            setDayEmissive(matByName.mat_orc_rune, g, 0.22);
            setNightEmissive(matByName.mat_orc_rune, g, 1.40);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // 1. Pelvis, Torso & Layered Garments (<= 3 stacked shells)
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, L.pelvisD);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.044 * S, 2, 2.3, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeatherDark);
    pelvisWrap.position.set(0, 0.032 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 26, lapelFlare: 0.014 * S, hemFlare: 0.020 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('orc_scout_vest', vestGeo, matLeather)));
    vestGeo.dispose();

    const chestArmorGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.50, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.009 * S, thickness: 0.017 * S
    });
    const chestArmor = markNamedPart(makeMesh('orc_chest_cuirass', chestArmorGeo, matIron));
    chestArmor.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestArmor);
    chestArmorGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.017 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('orc_war_belt', beltGeo, matLeatherDark)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.062 * S, 0.026 * S, 0.010 * S, 2, 2.5), 0.12);
    const buckle = makeMesh('orc_belt_buckle', buckleGeo, matBrass);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const runeGemGeo = makeLatheProfile([[0, -0.012 * S], [0.016 * S, 0], [0, 0.012 * S]], 8);
    const runeGem = makeMesh('belt_rune_gem', runeGemGeo, matRune, false);
    runeGem.rotation.x = Math.PI * 0.5;
    runeGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.011 * S);
    trunk.torsoPivot.add(runeGem);
    runeGemGeo.dispose();

    const rivetGeo = new THREE.CylinderGeometry(0.008 * S, 0.009 * S, 0.012 * S, 8);
    for (const angDeg of [-62, -32, 32, 62]) {
        const angRad = angDeg * Math.PI / 180;
        const rp = torsoSpec.evalOuterSurfaceAt(0.10 * S, angRad, 0.002 * S);
        const rv = makeMesh(`belt_rivet_${angDeg > 0 ? 'l' : 'r'}_${Math.abs(angDeg)}`, rivetGeo, matBrass, false);
        rv.position.set(rp[0], rp[1], rp[2]);
        rv.rotation.set(Math.PI * 0.5, 0, -angRad);
        trunk.torsoPivot.add(rv);
    }
    rivetGeo.dispose();

    // Asymmetric Diagonal Quiver Bandolier Strap + Brass Clasp
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, -0.58, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.12 * S, 1.32, 0.006 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.044 * S, strapThick: 0.014 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('quiver_bandolier', strapGeo, matLeatherDark)));
    strapGeo.dispose();

    const chestMedallionPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0.24, 0.008 * S);
    const medallionGeo = makeLatheProfile([[0, -0.008 * S], [0.036 * S, -0.008 * S], [0.038 * S, 0.006 * S], [0.032 * S, 0.010 * S], [0, 0.010 * S]], 16);
    const medallion = makeMesh('clan_medallion', medallionGeo, matIron);
    medallion.rotation.set(Math.PI * 0.5, 0, -0.24);
    medallion.position.set(chestMedallionPos[0], trunk.toUpperTorsoY(chestMedallionPos[1]), chestMedallionPos[2]);
    trunk.upperTorsoHost.add(medallion);
    medallionGeo.dispose();

    mountSurfaceDecal('clan_crest_decal', medallion, decalClan, [0.056 * S, 0.056 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Asymmetric Hip Pouch (Left) & Bone Trophy Fang (Right)
    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.06 * S, 1.48, 0.010 * S);
    const pouchGroup = makeGroup('hip_pouch_group');
    pouchGroup.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchGroup.rotation.set(0, 1.48, -0.08);
    const pouchBodyGeo = makeRoundedBox(0.066 * S, 0.084 * S, 0.044 * S, 0.014 * S, 2, 2.4);
    pouchGroup.add(makeMesh('hip_pouch_l', pouchBodyGeo, matLeather));
    pouchBodyGeo.dispose();
    const pouchFlapGeo = makeRoundedBox(0.072 * S, 0.032 * S, 0.048 * S, 0.010 * S, 2, 2.3);
    const pouchFlap = makeMesh('hip_pouch_flap_l', pouchFlapGeo, matLeatherDark);
    pouchFlap.position.set(0, 0.028 * S, 0.004 * S);
    pouchGroup.add(pouchFlap);
    pouchFlapGeo.dispose();
    const pouchClaspGeo = makeRoundedBox(0.018 * S, 0.020 * S, 0.012 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp_l', pouchClaspGeo, matBrass, false);
    pouchClasp.position.set(0, 0.006 * S, 0.025 * S);
    pouchGroup.add(pouchClasp);
    pouchClaspGeo.dispose();
    trunk.torsoPivot.add(pouchGroup);

    const trophyPos = torsoSpec.evalOuterSurfaceAt(0.05 * S, -1.35, 0.008 * S);
    const trophyGeo = makeTaperedTube([[0, 0, 0], [-0.018 * S, -0.045 * S, 0.012 * S], [-0.006 * S, -0.085 * S, 0.024 * S]], [0.014 * S, 0.010 * S, 0.003 * S], 8, 8);
    const trophy = makeMesh('hip_bone_trophy_r', trophyGeo, matBone);
    trophy.position.set(trophyPos[0], trophyPos[1], trophyPos[2]);
    trunk.torsoPivot.add(trophy);
    trophyGeo.dispose();

    // Skinned Rear War-Sash / Coattail (Bone -> Bone under hipsPivot)
    const tabardPivot = makeBonePivot('tabard_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.014 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 42], z: [-18, 18] }
    });
    const tabardGeo = makeSubdividedSheet(0.20 * S, 0.28 * S, 0.012 * S, {
        segX: 6, segY: 8, topWidthRatio: 0.84, bottomWidthRatio: 1.12, curveZ: -0.045 * S, wrapCurvX: 1.2, pleatAmp: 0.007 * S, pleatCount: 3, centered: false
    });
    bindAutoSkinByAxis('orc_back_sash', tabardGeo, matCloth, { boneCount: 2, bonePrefix: 'tabard', axis: 'y', invert: true, pinRoot: true, parent: tabardPivot });
    tabardGeo.dispose();

    // 2. Neck, Head, Feral Snout/Tusked Jaw, Articulated Ears & Headgear
    const neckGeo = new THREE.CylinderGeometry(L.rNeck * 0.94, L.rNeck * 1.06, 0.11 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const collarGeo = makeLatheProfile([
        [L.rNeck * 0.96, -0.018 * S], [L.rNeck * 1.38, -0.018 * S], [L.rNeck * 1.44, 0.0], [L.rNeck * 1.24, 0.022 * S], [L.rNeck * 0.96, 0.020 * S], [L.rNeck * 0.96, -0.018 * S]
    ], 16);
    const collarMesh = makeMesh('neck_leather_collar', collarGeo, matLeatherDark);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.eye, pupilShape: roleProfile.pupilShape || 'slit',
            highlightStyle: 'single', showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -3, normalOffset: -rEye * 0.22 });
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matSkin, nose: matSkin, lip: matLeatherDark, teeth: matBone
    }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    // Articulated Pointed Orc Ears (Asymmetric brass hoop on Left ear)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalVinylHeadPoint(L.headH, sgn * 88, 2, -0.014 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [earPt[0], L.headH * 0.46 + earPt[1], earPt[2]], {
            role: 'ear_twitch', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-18, 18], z: [-15, 15] }
        });
        const earGeo = makeTaperedTube([
            [0, 0, 0], [sgn * 0.048 * S, 0.014 * S, -0.016 * S], [sgn * 0.095 * S, 0.036 * S, -0.036 * S]
        ], [0.026 * S, 0.018 * S, 0.004 * S], 10, 8, { profile: 'blade_lock', widthHint: [0, 1, 0] });
        earPivot.add(makeMesh(`orc_ear_${side}`, earGeo, matSkin));
        earGeo.dispose();

        if (side === 'l') {
            const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 14);
            const earRing = makeMesh('ear_ring_l', ringGeo, matBrass, false);
            earRing.position.set(0.056 * S, -0.002 * S, -0.016 * S);
            earRing.rotation.set(0.2, Math.PI * 0.5, 0);
            earPivot.add(earRing);
            ringGeo.dispose();
        }
    }

    // Headgear Structure Knob: 'mohawk' | 'ranger_hood' | 'war_helm'
    if (headgearStyle === 'mohawk') {
        const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBone });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);
    } else if (headgearStyle === 'ranger_hood') {
        const hairUnder = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hairUnder.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairUnder.group);

        const hoodGeo = makeHoodShell(L.headH, { style: 'ranger_pointed', browPeak: 0.022 * S, tailLength: 0.14 * S, foldAmp: 0.006 * S });
        const hoodMesh = markNamedPart(makeMesh('orc_ranger_hood', hoodGeo, matCloth));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();
    } else {
        const hairUnder = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hairUnder.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairUnder.group);

        const helmCfg = { style: 'combat_helm', crownRidge: 0.020 * S, browOverhang: 0.016 * S, cheekDropDeg: 18 };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.14);
        const helmMesh = markNamedPart(makeMesh('orc_war_helm', helmGeo, matIron));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        for (const sgn of [-1, 1]) {
            const hBase = evalVinylHeadPoint(L.headH, sgn * 56, 46, 0.016 * S);
            const hornGeo = makeTaperedTube([
                [0, 0, 0], [sgn * 0.036 * S, 0.026 * S, 0.014 * S], [sgn * 0.056 * S, 0.068 * S, 0.034 * S]
            ], [0.020 * S, 0.013 * S, 0.004 * S], 10, 8);
            const horn = makeMesh(`helm_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matBone);
            horn.position.set(hBase[0], L.headH * 0.46 + hBase[1], hBase[2]);
            trunk.headPivot.add(horn);
            hornGeo.dispose();
        }
    }

    // 3. Arms, Archery Bracer, Mitten Hands & Tiered Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.064 * S, rJoint: 0.052 * S, rEnd: 0.045 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        if (side === 'l') {
            const bracerGeo = makeConformedLimbCuff(arm, { yStartFrac: 0.24, yEndFrac: 0.90, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
            arm.lowerAttachFrame.add(markNamedPart(makeMesh('archer_bracer_l', bracerGeo, matLeatherDark)));
            bracerGeo.dispose();
            const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.lowerArmLen * 0.56, 0.024 * S, 0.007 * S, 2, 2.4), 0.12);
            const plate = makeMesh('bracer_iron_guard_l', plateGeo, matIron);
            plate.position.set(0.052 * S, -L.lowerArmLen * 0.56, 0.010 * S);
            arm.lowerAttachFrame.add(plate);
            plateGeo.dispose();
        } else {
            const wrapGeo = makeConformedLimbCuff(arm, { yStartFrac: 0.48, yEndFrac: 0.88, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.005 * S });
            arm.lowerAttachFrame.add(makeMesh('draw_wrist_wrap_r', wrapGeo, matCloth));
            wrapGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mittenMat = side === 'r' ? matLeather : matSkin;
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, mittenMat, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'weapon_ranged', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0], weapon_ranged: [-Math.PI / 2, 0, 0] }
        });

        const showPauldron = (pauldronsTier >= 2 && side === 'l') || pauldronsTier >= 3;
        if (showPauldron) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.13 * S * (0.88 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.145 * S, 0.024 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.145 * S), { oval: 0.74 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const spikeGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.011 * S, 0.028 * S], [0, 0.064 * S]], 8);
            const spike = makeMesh(`pauldron_spike_${side}`, spikeGeo, matBone);
            spike.position.set(sgn * (pW * 0.52), 0.052 * S, 0);
            spike.rotation.z = -sgn * 0.52;
            pPivot.add(spike);
            spikeGeo.dispose();
        }
    }

    // 4. Legs, Knee Guards & Heavy Boots
    let rightLeg = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matCloth, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.072 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        if (side === 'r') rightLeg = leg;

        const kneeGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.02, yEndFrac: 0.24, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        leg.lowerAttachFrame.add(makeMesh(`knee_guard_${side}`, kneeGeo, matIron));
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeatherDark, sole: matIron, hardware: matBrass }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // 5. Back-View Hero Focal Anchor: Tilted Archer Quiver with Bone-Tipped Arrows
    const quiverGroup = makeGroup('orc_back_quiver');
    quiverGroup.position.set(-0.02 * S, trunk.toUpperTorsoY(L.torsoH * 0.56), -(L.torsoD * 0.54 + 0.036 * S));
    quiverGroup.rotation.set(0.10, 0, -0.34);
    trunk.upperTorsoHost.add(quiverGroup);

    const qBodyGeo = makeLatheProfile([
        [0, -L.quiverLen * 0.5], [L.rQuiver * 0.72, -L.quiverLen * 0.5], [L.rQuiver * 0.84, -L.quiverLen * 0.22],
        [L.rQuiver, L.quiverLen * 0.36], [L.rQuiver * 1.12, L.quiverLen * 0.5], [0, L.quiverLen * 0.5]
    ], 14, [1.0, 1.0, 0.82]);
    quiverGroup.add(markNamedPart(makeMesh('quiver_body', qBodyGeo, matLeather)));
    qBodyGeo.dispose();

    const qBandGeo = new THREE.CylinderGeometry(L.rQuiver * 1.08, L.rQuiver * 1.04, 0.026 * S, 14);
    for (const [idx, by] of [-0.08 * S, 0.11 * S].entries()) {
        const band = makeMesh(`quiver_band_${idx}`, qBandGeo, matBrass);
        band.scale.set(1.0, 1.0, 0.84);
        band.position.set(0, by, 0);
        quiverGroup.add(band);
    }
    qBandGeo.dispose();

    const shaftGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.16 * S, 6);
    const fletchGeo = makeRoundedBox(0.004 * S, 0.056 * S, 0.026 * S, 0.0015 * S, 1, 2.2);
    const nockGeo = new THREE.CylinderGeometry(0.007 * S, 0.006 * S, 0.014 * S, 6);
    const arrowOffsets = [[-0.020, 0.008], [0.018, 0.010], [-0.004, -0.012], [0.022, -0.010]];
    for (const [i, [ax, az]] of arrowOffsets.entries()) {
        const aGroup = makeGroup(`quiver_arrow_${i}`);
        aGroup.position.set(ax * S, L.quiverLen * 0.54 + (i % 2) * 0.016 * S, az * S);
        aGroup.rotation.set((rand() - 0.5) * 0.12, i * 0.9, (rand() - 0.5) * 0.14);
        aGroup.add(makeMesh(`arrow_shaft_${i}`, shaftGeo, matWood, false));
        const nock = makeMesh(`arrow_nock_${i}`, nockGeo, matBone, false);
        nock.position.y = 0.082 * S;
        aGroup.add(nock);
        const f1 = makeMesh(`arrow_fletch_${i}`, fletchGeo, matCloth, false);
        f1.position.set(0, 0.048 * S, 0.011 * S);
        aGroup.add(f1);
        quiverGroup.add(aGroup);
    }
    shaftGeo.dispose();
    fletchGeo.dispose();
    nockGeo.dispose();

    // 6. Standard & Role-Specific Sockets + Capsule Collider
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('quiver_slot', trunk.upperTorsoHost, [-0.02 * S, trunk.toUpperTorsoY(L.torsoH * 0.56), -(L.torsoD * 0.54 + 0.036 * S)], [0, Math.PI, 0], {
        accepts: ['ammo_quiver']
    });
    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, -0.01 * S, 0.13 * S], [0, 0, 0], {
            accepts: ['vfx_breath']
        });
    }
    if (rightLeg) {
        addSocket('thigh_holster_r', rightLeg.upperBone, [-0.075 * S, -L.upperLegLen * 0.42, 0.01 * S], [0, -Math.PI * 0.5, 0], {
            accepts: ['weapon_melee']
        });
    }

    addAutoCollider(animGroup, { name: 'col_orc_archer_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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