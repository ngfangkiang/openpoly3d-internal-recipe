// Asset: arcane_summoner | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid (vinyl_chibi)
// Features: Horned Diadem / Deep Mage Hood, Arcane Bandolier, Skinned Robe Coattail & Spinning Summoning Halo

export const meta = {
    id: 'arcane_summoner',
    name: 'Arcane Summoner',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'arcane_casting'],
    sceneTags: ['character', 'summoner', 'mage', 'fantasy', 'arcane', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'astral_indigo', options: ['astral_indigo', 'crimson_pact', 'emerald_druid'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.16, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'horn_crown', options: ['horn_crown', 'mage_hood', 'circlet_bare'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Astral Summoner', values: { colorway: 'astral_indigo', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'horn_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Novice Conjurer', values: { colorway: 'emerald_druid', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'circlet_bare', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Archsummoner', values: { colorway: 'crimson_pact', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'horn_crown', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Eclipse Channeler', values: { colorway: 'astral_indigo', accentColor: '#FF3B6B', buildWidth: 1.02, pauldronsTier: 3, headgearStyle: 'mage_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Verdant Oracle', values: { colorway: 'emerald_druid', accentColor: '#00E5FF', buildWidth: 0.96, pauldronsTier: 2, headgearStyle: 'mage_hood', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['arcane_grimoire_tome', 'summoner_crystal_staff', 'ethereal_spirit_familiar', 'astral_summoning_circle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
        makeStrutBetween, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHoodShell,
        makeBonePivot, mountPivotAtLocal, inferHumanoidRoleProfile, buildHumanoidRigTrunk,
        createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, bindAutoSkinByAxis, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['astral_indigo', 'crimson_pact', 'emerald_druid'], 'astral_indigo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.16, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['horn_crown', 'mage_hood', 'circlet_bare'], 'horn_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        astral_indigo: { robe: '#2D3B6E', under: '#EFE6D5', leather: '#4E3321', brass: '#D4A24C', skin: '#F4C6A8', hair: '#2A2E42', sole: '#262A34', gem: '#00E5FF' },
        crimson_pact: { robe: '#8E293B', under: '#F2E8DA', leather: '#3F281E', brass: '#E2B455', skin: '#F2C1A0', hair: '#2D2533', sole: '#24222B', gem: '#FF9E2C' },
        emerald_druid: { robe: '#2B684D', under: '#F0EAD8', leather: '#5A3A22', brass: '#CFA049', skin: '#F5C9AC', hair: '#3B2820', sole: '#2A2622', gem: '#5CE68A' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.astral_indigo;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.24 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        haloR: (pauldronsTier >= 3 ? 0.27 : 0.22) * S,
        haloZ: -(0.195 * S)
    });

    const matSkin = makeMat('mat_sum_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_sum_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.46, metalness: 0.02 });
    const matRobe = makeMat('mat_sum_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matUnder = makeMat('mat_sum_under', 'primary_surface', { color: pal.under, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_sum_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_sum_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_sum_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matSole = makeMat('mat_sum_sole', 'stone_mineral', { color: pal.sole, roughness: 0.88, metalness: 0.02 });
    const matGem = makeMat('mat_sum_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.32,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.32, nightEmissive: gemHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_sum_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.38;
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = w * 0.032;
        for (let i = 0; i < 6; i++) {
            const a0 = (i * Math.PI) / 3 - Math.PI * 0.5;
            const a1 = ((i + 2) * Math.PI) / 3 - Math.PI * 0.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a0) * rad * 0.68, cy + Math.sin(a0) * rad * 0.68);
            ctx.lineTo(cx + Math.cos(a1) * rad * 0.68, cy + Math.sin(a1) * rad * 0.68);
            ctx.stroke();
        }
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.35, metalness: 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.2, nightEmissive: gemHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.astral_indigo;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_sum_robe) matByName.mat_sum_robe.color.set(p.robe);
        if (matByName.mat_sum_under) matByName.mat_sum_under.color.set(p.under);
        if (matByName.mat_sum_leather) matByName.mat_sum_leather.color.set(p.leather);
        if (matByName.mat_sum_brass) matByName.mat_sum_brass.color.set(p.brass);
        if (matByName.mat_sum_hair) matByName.mat_sum_hair.color.set(p.hair);
        if (matByName.mat_sum_gem) {
            matByName.mat_sum_gem.color.set(g);
            setDayEmissive(matByName.mat_sum_gem, g, 0.32);
            setNightEmissive(matByName.mat_sum_gem, g, 1.4);
        }
        if (matByName.mat_sum_rune_decal) {
            setDayEmissive(matByName.mat_sum_rune_decal, g, 0.2);
            setNightEmissive(matByName.mat_sum_rune_decal, g, 0.95);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matRobe);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('summoner_under_tunic', torsoSpec.makeTorsoGeo(), matUnder));
    trunk.torsoPivot.add(torsoMesh);

    const robeGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 28, lapelFlare: 0.014 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('summoner_outer_robe', robeGeo, matRobe)));
    robeGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('summoner_sash_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleFrameGeo = makeRoundedBox(0.064 * S, 0.054 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matBrass);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.018 * S, 0.006 * S, 2, 2.2);
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.008 * S);
    buckleGem.rotation.z = Math.PI * 0.25;
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const bandolierStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, -0.58, 0.006 * S);
    const bandolierEnd = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0.92, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, bandolierStart, bandolierEnd, {
        mode: 'cross_chest', clearance: 0.026 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('arcane_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const vialAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, -0.18, 0.024 * S);
    const vialCapGeo = makeLatheProfile([[0, -0.026 * S], [0.016 * S, -0.026 * S], [0.018 * S, 0.018 * S], [0.012 * S, 0.032 * S], [0, 0.032 * S]], 12);
    const manaVial = makeMesh('chest_mana_vial', vialCapGeo, matGem, false);
    manaVial.position.set(vialAnchor[0], vialAnchor[1], vialAnchor[2]);
    manaVial.rotation.z = 0.42;
    trunk.torsoPivot.add(manaVial);
    vialCapGeo.dispose();

    const vialRingGeo = new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.012 * S, 10);
    const vialCollar = makeMesh('chest_vial_collar', vialRingGeo, matBrass);
    vialCollar.position.set(vialAnchor[0] - 0.006 * S, vialAnchor[1] + 0.016 * S, vialAnchor[2]);
    vialCollar.rotation.z = 0.42;
    trunk.torsoPivot.add(vialCollar);
    vialRingGeo.dispose();

    const tabardGeo = makeRoundedBox(0.115 * S, 0.24 * S, 0.018 * S, 0.007 * S, 2, 2.4, 0.86);
    const tabard = markNamedPart(makeMesh('front_rune_tabard', tabardGeo, matRobe));
    tabard.position.set(0, -0.095 * S, pelvisD * 0.5 + 0.012 * S);
    trunk.hipsPivot.add(tabard);
    tabardGeo.dispose();
    mountSurfaceDecal('tabard_arcane_sigil', tabard, matRuneDecal, [0.088 * S, 0.088 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, -0.02 * S]
    });

    const robeHemPivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.016 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-15, 42], z: [-18, 18] }
    });
    const coattailGeo = makeSubdividedSheet(0.32 * S * buildWidth, 0.44 * S, 0.016 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.78, bottomWidthRatio: 1.24, curveZ: -0.055 * S, wrapCurvX: 1.15, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const coattailRig = bindAutoSkinByAxis('summoner_coattail', coattailGeo, matRobe, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robeHemPivot, ignoreGroundAlign: true
    });
    coattailGeo.dispose();
    for (const b of coattailRig.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 38], z: [-16, 16] } });
    }

    const pouchGeo = makeRoundedBox(0.085 * S, 0.115 * S, 0.058 * S, 0.014 * S, 2, 2.3);
    const hipPouch = markNamedPart(makeMesh('grimoire_hip_pouch', pouchGeo, matLeather));
    hipPouch.position.set(pelvisW * 0.5 + 0.032 * S, 0.02 * S, 0.018 * S);
    hipPouch.rotation.z = -0.14;
    trunk.hipsPivot.add(hipPouch);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.032 * S, 0.036 * S, 0.016 * S, 0.005 * S, 2, 2.5);
    const pouchClasp = makeMesh('hip_pouch_clasp', pouchClaspGeo, matBrass);
    pouchClasp.position.set(pelvisW * 0.5 + 0.068 * S, 0.03 * S, 0.018 * S);
    trunk.hipsPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const scrollTubeGeo = makeLatheProfile([[0, -0.072 * S], [0.020 * S, -0.072 * S], [0.020 * S, 0.072 * S], [0, 0.072 * S]], 12);
    const scrollTube = makeMesh('hip_scroll_case', scrollTubeGeo, matUnder);
    scrollTube.position.set(pelvisW * 0.5 + 0.036 * S, 0.092 * S, -0.016 * S);
    scrollTube.rotation.set(0.18, 0, Math.PI * 0.42);
    trunk.hipsPivot.add(scrollTube);
    scrollTubeGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.064 * S, 0], [0.078 * S, 0.008 * S], [0.098 * S, 0.055 * S], [0.088 * S, 0.062 * S], [0.068 * S, 0.016 * S], [0.064 * S, 0]
    ], 18);
    const arcaneCollar = markNamedPart(makeMesh('summoner_high_collar', collarGeo, matRobe));
    arcaneCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), -0.006 * S);
    trunk.upperTorsoHost.add(arcaneCollar);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('summoner_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'star',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
        const blushGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.010 * S, 0.006 * S, 2, 2.2);
        const blushMesh = makeMesh(`cheek_blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const isHooded = headgearStyle === 'mage_hood';
    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, {
        hasAhoge: !isHooded, underHelmet: isHooded, claspMat: matBrass
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'mage_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', faceOpenHalfWDeg: 56, browPeak: 0.024 * S, browOverhang: 0.028 * S, tailLength: 0.22 * S
        });
        const hoodMesh = markNamedPart(makeMesh('summoner_deep_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const hoodGemPt = evalVinylHeadPoint(L.headH, 0, 36, 0.036 * S);
        const hoodClaspGeo = makeRoundedBox(0.034 * S, 0.042 * S, 0.018 * S, 0.006 * S, 2, 2.4);
        const hoodClasp = makeMesh('hood_brow_clasp', hoodClaspGeo, matBrass);
        hoodClasp.position.set(hoodGemPt[0], L.headH * 0.46 + hoodGemPt[1], hoodGemPt[2]);
        trunk.headPivot.add(hoodClasp);
        hoodClaspGeo.dispose();
    } else {
        const circletPts = [];
        for (let i = -4; i <= 4; i++) {
            const pt = evalVinylHeadPoint(L.headH, i * 20, 26, 0.012 * S);
            circletPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        const circletGeo = makeTaperedTube(circletPts, [0.008 * S, 0.011 * S, 0.014 * S, 0.017 * S, 0.020 * S, 0.017 * S, 0.014 * S, 0.011 * S, 0.008 * S], 18, 8, { profile: 'd_trim' });
        trunk.headPivot.add(markNamedPart(makeMesh('summoner_diadem', circletGeo, matBrass)));
        circletGeo.dispose();

        const browBase = evalVinylHeadPoint(L.headH, 0, 28, 0.016 * S);
        const browGemGeo = makeRoundedBox(0.026 * S, 0.034 * S, 0.018 * S, 0.006 * S, 2, 2.2);
        const browGem = makeMesh('diadem_brow_gem', browGemGeo, matGem, false);
        browGem.position.set(browBase[0], L.headH * 0.46 + browBase[1], browBase[2] + 0.006 * S);
        browGem.rotation.z = Math.PI * 0.25;
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();

        if (headgearStyle === 'horn_crown') {
            const hornStart = evalVinylHeadPoint(L.headH, 0, 34, 0.012 * S);
            const hornY0 = L.headH * 0.46 + hornStart[1];
            const hornPts = [
                [0, hornY0, hornStart[2]],
                [0, hornY0 + 0.07 * S, hornStart[2] + 0.055 * S],
                [0, hornY0 + 0.16 * S, hornStart[2] + 0.072 * S],
                [0, hornY0 + 0.25 * S, hornStart[2] + 0.032 * S]
            ];
            const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(hornPts, [0.024 * S, 0.020 * S, 0.014 * S, 0.005 * S], 16, 10, { profile: 'round' }), 0.14);
            trunk.headPivot.add(markNamedPart(makeMesh('summoner_arcane_horn', hornGeo, matBrass)));
            hornGeo.dispose();

            const hornRingGeo = new THREE.CylinderGeometry(0.026 * S, 0.028 * S, 0.018 * S, 10);
            const hornRing = makeMesh('horn_base_ferrule', hornRingGeo, matRobe);
            hornRing.position.set(0, hornY0 + 0.018 * S, hornStart[2] + 0.014 * S);
            hornRing.rotation.x = 0.65;
            trunk.headPivot.add(hornRing);
            hornRingGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.018 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`mage_sleeve_cuff_${side}`, cuffGeo, matUnder)));
        cuffGeo.dispose();

        const trimCuffGeo = makeConformedLimbCuff(arm, { yStartFrac: 0.68, yEndFrac: 0.92, clearance: 0.022 * S, flareTop: 0.012 * S, flareBot: 0.016 * S });
        arm.lowerAttachFrame.add(makeMesh(`cuff_brass_band_${side}`, trimCuffGeo, matBrass));
        trimCuffGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = (0.125 + pauldronsTier * 0.016) * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.020 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_mantle_${side}`, pGeo, matBrass));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const pGemGeo = makeRoundedBox(0.030 * S, 0.030 * S, 0.018 * S, 0.006 * S, 2, 2.2);
                const pGem = makeMesh(`pauldron_gem_${side}`, pGemGeo, matGem, false);
                pGem.position.set(sgn * (pW * 0.44), 0.034 * S, 0.022 * S);
                pGem.rotation.z = Math.PI * 0.25;
                pPivot.add(pGem);
                pGemGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matUnder, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: { x: [-28, 28], y: [-15, 15], z: [-18, 18] } });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matSole, hardware: matBrass }, { leg, soleH: L.soleH, scale: S });
    }

    buildHumanoidScarf(torsoSpec, trunk, matUnder, { scale: S, side: 'l', tasselMat: matBrass });

    const backHubY = trunk.toUpperTorsoY(L.torsoH * 0.66);
    const backPlateGeo = makeRoundedBox(0.14 * S, 0.14 * S, 0.038 * S, 0.014 * S, 2, 2.4);
    const backPlate = markNamedPart(makeMesh('back_conduit_hub', backPlateGeo, matBrass));
    backPlate.position.set(0, backHubY, -L.torsoD * 0.48);
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();

    const backGemGeo = makeRoundedBox(0.048 * S, 0.048 * S, 0.022 * S, 0.008 * S, 2, 2.2);
    const backGem = makeMesh('back_conduit_core', backGemGeo, matGem, false);
    backGem.position.set(0, backHubY, -L.torsoD * 0.48 - 0.018 * S);
    backGem.rotation.z = Math.PI * 0.25;
    trunk.upperTorsoHost.add(backGem);
    backGemGeo.dispose();

    if (pauldronsTier >= 2) {
        makeStrutBetween('halo_spindle_axle', [0, backHubY, -L.torsoD * 0.48], [0, backHubY + 0.04 * S, L.haloZ], 0.014 * S, matBrass, {
            embed: 0.016 * S, parent: trunk.upperTorsoHost
        });
        const haloPivot = mountPivotAtLocal('halo_pivot', trunk.upperTorsoHost, [0, backHubY + 0.04 * S, L.haloZ], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 10, spinAxis: 'z', bobAmpMeters: 0.015, bobHz: 0.6 }
        });
        const haloPts = [];
        for (let i = 0; i <= 16; i++) {
            const ang = (i / 16) * Math.PI * 2;
            haloPts.push([Math.cos(ang) * L.haloR, Math.sin(ang) * L.haloR, 0]);
        }
        const haloRingGeo = makeTaperedTube(haloPts, 0.013 * S, 32, 8, { closed: true, profile: 'd_trim' });
        haloPivot.add(markNamedPart(makeMesh('summoning_halo_ring', haloRingGeo, matBrass)));
        haloRingGeo.dispose();

        const nodeCount = pauldronsTier >= 3 ? 6 : 4;
        for (let i = 0; i < nodeCount; i++) {
            const ang = (i / nodeCount) * Math.PI * 2 + Math.PI * 0.25;
            const nx = Math.cos(ang) * L.haloR;
            const ny = Math.sin(ang) * L.haloR;
            makeStrutBetween(`halo_spoke_${i}`, [0, 0, 0], [nx, ny, 0], 0.007 * S, matBrass, { embed: 0.012 * S, parent: haloPivot });
            const runeGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.018 * S, 0.006 * S, 2, 2.2);
            const runeNode = makeMesh(`halo_rune_node_${i}`, runeGeo, matGem, false);
            runeNode.position.set(nx, ny, 0);
            runeNode.rotation.z = ang + Math.PI * 0.25;
            haloPivot.add(runeNode);
            runeGeo.dispose();
        }
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.045 * S, 0.02 * S, 0.018 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-(L.shoulderHalfW + 0.03 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.08 * S), 0.01 * S], [0, 0, 0], {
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
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}