// Asset: dark_elf_archer | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Dark Elf Archer (biped_humanoid, ranger_assassin role) with sculpted pointed ears,
// layered obsidian-indigo tunic/cuirass, diagonal archer bandolier, skinned shadow scarf, and tiered crescent pauldrons.

export const meta = {
    id: 'dark_elf_archer',
    name: 'Dark Elf Archer',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'ranged_combatant'],
    sceneTags: ['character', 'dark_elf', 'elf', 'archer', 'ranger', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_drow', options: ['obsidian_drow', 'twilight_hunter', 'blood_moon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 0.98, min: 0.88, max: 1.16, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'circlet', options: ['none', 'circlet', 'ranger_hood'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Drow', values: { colorway: 'obsidian_drow', accentColor: '', buildWidth: 0.98, pauldronsTier: 1, headgearStyle: 'circlet', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Shadow Scout', values: { colorway: 'obsidian_drow', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Twilight Sentinel', values: { colorway: 'twilight_hunter', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'circlet', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Underdark Stalker', values: { colorway: 'obsidian_drow', accentColor: '#C84BFF', buildWidth: 0.98, pauldronsTier: 2, headgearStyle: 'ranger_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Blood Moon Sniper', values: { colorway: 'blood_moon', accentColor: '#FF3B6B', buildWidth: 0.92, pauldronsTier: 2, headgearStyle: 'ranger_hood', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['drow_obsidian_longbow', 'shadow_arrow_quiver', 'elven_moon_dagger', 'underdark_mushroom_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHoodShell, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_drow', 'twilight_hunter', 'blood_moon'], 'obsidian_drow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 0.98);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['none', 'circlet', 'ranger_hood'], 'circlet');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        obsidian_drow: {
            skin: '#6B6478', hair: '#E6EBF5', tunic: '#2A233A', leather: '#3A2D3E',
            sole: '#221C28', metal: '#B8C4D8', scarf: '#4D2A66', gem: '#C84BFF', blush: '#9E6888'
        },
        twilight_hunter: {
            skin: '#5D6274', hair: '#D8E4EE', tunic: '#1F3438', leather: '#2C3138',
            sole: '#1A1F24', metal: '#D4B56A', scarf: '#2C5E5A', gem: '#00E5FF', blush: '#886B84'
        },
        blood_moon: {
            skin: '#736675', hair: '#F0EAE6', tunic: '#3D1E2C', leather: '#2E2228',
            sole: '#1D161A', metal: '#D4A24C', scarf: '#782339', gem: '#FF3B6B', blush: '#B3687A'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.obsidian_drow;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.33 * S * buildWidth, torsoD: 0.235 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.19 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.092 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        headCenterY: 0.42 * S * 0.46,
        pauldronsTier
    });

    const matSkin = makeMat('mat_drow_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_drow_blush', 'organic_skin', { color: pal.blush, roughness: 0.50, metalness: 0.0 });
    const matHair = makeMat('mat_drow_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matTunic = makeMat('mat_drow_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matScarf = makeMat('mat_drow_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_drow_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matSole = makeMat('mat_drow_sole', 'secondary_trim', { color: pal.sole, roughness: 0.84, metalness: 0.04, microKind: 'rubber' });
    const matMetal = makeMat('mat_drow_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matGem = makeMat('mat_drow_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_drow_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            primaryColor: pal.metal,
            accentColor: gemHex,
            transparentBg: true
        });
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_drow;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_drow_skin) matByName.mat_drow_skin.color.set(p.skin);
        if (matByName.mat_drow_blush) matByName.mat_drow_blush.color.set(p.blush);
        if (matByName.mat_drow_hair) matByName.mat_drow_hair.color.set(p.hair);
        if (matByName.mat_drow_tunic) matByName.mat_drow_tunic.color.set(p.tunic);
        if (matByName.mat_drow_scarf) matByName.mat_drow_scarf.color.set(p.scarf);
        if (matByName.mat_drow_leather) matByName.mat_drow_leather.color.set(p.leather);
        if (matByName.mat_drow_sole) matByName.mat_drow_sole.color.set(p.sole);
        if (matByName.mat_drow_metal) matByName.mat_drow_metal.color.set(p.metal);
        if (matByName.mat_drow_gem) {
            matByName.mat_drow_gem.color.set(g);
            setDayEmissive(matByName.mat_drow_gem, g, 0.28);
            setNightEmissive(matByName.mat_drow_gem, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.195 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('drow_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 18, lapelFlare: 0.012 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('drow_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S
    });
    const chestCuirass = markNamedPart(makeMesh('drow_chest_cuirass', cuirassGeo, matLeather));
    chestCuirass.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestCuirass);
    cuirassGeo.dispose();

    mountSurfaceDecal('decal_chest_crest', chestCuirass, matCrestDecal, [0.105 * S, 0.105 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.012 * S]
    });

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('drow_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.005 * S);
    const buckleGeo = makeRoundedBox(0.062 * S, 0.052 * S, 0.020 * S, 0.008 * S, 2, 2.5);
    const buckleMesh = makeMesh('drow_belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const beltGemGeo = makeLatheProfile([[0, -0.014 * S], [0.013 * S, 0], [0, 0.014 * S]], 8);
    const beltGem = makeMesh('drow_belt_gem', beltGemGeo, matGem, false);
    beltGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(beltGem);
    beltGemGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.11 * S, 0.145 * S, 0.014 * S, 3.2 / (0.11 * S), 0.6 / (0.145 * S), { oval: 0.55 }), 0.10);
        const tasset = makeMesh(`hip_tasset_${side}`, tassetGeo, matTunic);
        tasset.position.set(sgn * (pelvisW * 0.5 + 0.012 * S), -0.015 * S, -0.01 * S);
        tasset.rotation.set(0.08, sgn * Math.PI * 0.5, sgn * 0.14);
        trunk.hipsPivot.add(tasset);
        tassetGeo.dispose();
    }

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.075 * S, Math.PI * 0.44, 0.014 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.078 * S, 0.068 * S, 0.012 * S, 2, 2.4);
    const hipPouch = markNamedPart(makeMesh('hip_pouch_l', pouchGeo, matLeather));
    hipPouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    hipPouch.rotation.set(0, 0.15, -0.08);
    trunk.torsoPivot.add(hipPouch);
    pouchGeo.dispose();

    const flapGeo = makeRoundedBox(0.062 * S, 0.026 * S, 0.072 * S, 0.008 * S, 2, 2.4);
    const pouchFlap = makeMesh('hip_pouch_flap_l', flapGeo, matScarf);
    pouchFlap.position.set(pouchPos[0] + 0.003 * S, pouchPos[1] + 0.026 * S, pouchPos[2]);
    pouchFlap.rotation.set(0, 0.15, -0.08);
    trunk.torsoPivot.add(pouchFlap);
    flapGeo.dispose();

    const claspGeo = makeRoundedBox(0.016 * S, 0.018 * S, 0.014 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp_l', claspGeo, matMetal, false);
    pouchClasp.position.set(pouchPos[0] + 0.032 * S, pouchPos[1] + 0.014 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);
    claspGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, Math.PI * 0.34, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -Math.PI * 0.42, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.022 * S, strapWidth: 0.034 * S, strapThick: 0.010 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('archer_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const broochPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.74, Math.PI * 0.22, 0.014 * S);
    const broochFrameGeo = makeLatheProfile([[0, -0.008 * S], [0.022 * S, -0.004 * S], [0.022 * S, 0.004 * S], [0, 0.008 * S]], 10);
    const broochFrame = makeMesh('chest_brooch_frame', broochFrameGeo, matMetal);
    broochFrame.position.set(broochPos[0], broochPos[1], broochPos[2]);
    broochFrame.rotation.set(Math.PI * 0.5, 0, -0.35);
    trunk.torsoPivot.add(broochFrame);
    broochFrameGeo.dispose();

    const broochGemGeo = makeLatheProfile([[0, -0.010 * S], [0.012 * S, 0], [0, 0.010 * S]], 8);
    const broochGem = makeMesh('chest_brooch_gem', broochGemGeo, matGem, false);
    broochGem.position.set(broochPos[0] + 0.004 * S, broochPos[1], broochPos[2] + 0.008 * S);
    trunk.torsoPivot.add(broochGem);
    broochGemGeo.dispose();

    const backPlatePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, Math.PI, 0.004 * S);
    const backPlateGeo = makeRoundedBox(0.15 * S * buildWidth, 0.18 * S, 0.024 * S, 0.008 * S, 2, 2.4);
    const backPlate = markNamedPart(makeMesh('back_harness_plate', backPlateGeo, matLeather));
    backPlate.position.set(0, trunk.toUpperTorsoY(backPlatePos[1]), backPlatePos[2] - 0.004 * S);
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();

    const rStud = 0.011 * S;
    for (const sgn of [-1, 1]) {
        const studGeo = new THREE.CylinderGeometry(rStud, rStud * 1.15, 0.012 * S, 8);
        const stud = makeMesh(`back_harness_stud_${sgn > 0 ? 'l' : 'r'}`, studGeo, matMetal, false);
        stud.rotation.x = Math.PI * 0.5;
        stud.position.set(sgn * 0.052 * S, trunk.toUpperTorsoY(backPlatePos[1] + 0.056 * S), backPlatePos[2] - 0.015 * S);
        trunk.upperTorsoHost.add(stud);
        studGeo.dispose();
    }

    const bracketGeo = makeRoundedBox(0.052 * S, 0.052 * S, 0.022 * S, 0.006 * S, 2, 2.4);
    const quiverBracket = makeMesh('back_quiver_bracket', bracketGeo, matMetal);
    quiverBracket.position.set(-0.042 * S, trunk.toUpperTorsoY(backPlatePos[1] + 0.022 * S), backPlatePos[2] - 0.016 * S);
    quiverBracket.rotation.z = -0.32;
    trunk.upperTorsoHost.add(quiverBracket);
    bracketGeo.dispose();

    const neckGeo = new THREE.CylinderGeometry(0.054 * S, 0.060 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.014 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const rCollar = 0.064 * S;
    const collarPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        collarPts.push([Math.cos(a) * rCollar, trunk.toUpperTorsoY(L.torsoH + 0.008 * S), Math.sin(a) * rCollar]);
    }
    const chokerGeo = makeTaperedTube(collarPts, 0.014 * S, 18, 8, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] });
    trunk.upperTorsoHost.add(makeMesh('neck_choker', chokerGeo, matLeather));
    chokerGeo.dispose();

    const chokerGemGeo = makeLatheProfile([[0, -0.012 * S], [0.010 * S, 0], [0, 0.012 * S]], 8);
    const chokerGem = makeMesh('neck_choker_gem', chokerGemGeo, matGem, false);
    chokerGem.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.008 * S), rCollar + 0.010 * S);
    trunk.upperTorsoHost.add(chokerGem);
    chokerGemGeo.dispose();

    const headMesh = markNamedPart(makeMesh('drow_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushGeo = makeLatheProfile([[0, -0.004 * S], [0.022 * S, 0], [0, 0.004 * S]], 10, [1.2, 0.65, 1.0]);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earRoot = evalVinylHeadPoint(L.headH, sgn * 90, -2, -0.014 * S);
        const earPts = [
            [earRoot[0], earRoot[1] + L.headCenterY, earRoot[2]],
            [earRoot[0] + sgn * 0.055 * S, earRoot[1] + L.headCenterY + 0.014 * S, earRoot[2] - 0.022 * S],
            [earRoot[0] + sgn * 0.115 * S, earRoot[1] + L.headCenterY + 0.036 * S, earRoot[2] - 0.052 * S],
            [earRoot[0] + sgn * 0.165 * S, earRoot[1] + L.headCenterY + 0.056 * S, earRoot[2] - 0.076 * S]
        ];
        const earGeo = makeTaperedTube(earPts, [0.024 * S, 0.020 * S, 0.012 * S, 0.003 * S], 10, 8, {
            profile: 'blade_lock', aspect: 1.55, edgePinch: 0.72, normalHint: [0, 1, 0]
        });
        trunk.headPivot.add(markNamedPart(makeMesh(`drow_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();

        const cuffGeo = new THREE.TorusGeometry(0.015 * S, 0.004 * S, 6, 10);
        const earCuff = makeMesh(`ear_cuff_${side}`, cuffGeo, matMetal, false);
        earCuff.position.set(earPts[1][0] + sgn * 0.028 * S, earPts[1][1] + 0.010 * S, earPts[1][2] - 0.014 * S);
        earCuff.rotation.set(0.22, sgn * 1.15, 0.30);
        trunk.headPivot.add(earCuff);
        if (side === 'l') {
            const earCuff2 = makeMesh('ear_cuff_l_upper', cuffGeo, matMetal, false);
            earCuff2.position.set(earPts[2][0] - 0.008 * S, earPts[2][1] - 0.003 * S, earPts[2][2] + 0.004 * S);
            earCuff2.rotation.set(0.22, 1.15, 0.30);
            trunk.headPivot.add(earCuff2);
        }
        cuffGeo.dispose();
    }

    const hair = buildStylizedHairstyle(L.headH, 'ponytail', matHair, {
        hasAhoge: false,
        underHelmet: headgearStyle === 'ranger_hood',
        claspMat: matMetal
    });
    hair.group.position.set(0, L.headCenterY, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'circlet') {
        const bandPts = [];
        for (let i = -4; i <= 4; i++) {
            const az = i * 16;
            const el = 28 - Math.abs(i) * 1.4;
            const pt = evalVinylHeadPoint(L.headH, az, el, 0.012 * S);
            bandPts.push([pt[0], pt[1] + L.headCenterY, pt[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, [0.006 * S, 0.008 * S, 0.010 * S, 0.012 * S, 0.014 * S, 0.012 * S, 0.010 * S, 0.008 * S, 0.006 * S], 14, 6, {
            profile: 'd_trim', normalHint: [0, 1, 0]
        });
        trunk.headPivot.add(markNamedPart(makeMesh('elven_circlet_band', bandGeo, matMetal)));
        bandGeo.dispose();

        const crestPt = evalVinylHeadPoint(L.headH, 0, 31, 0.018 * S);
        const crestGeo = makeLatheProfile([[0, -0.022 * S], [0.014 * S, -0.004 * S], [0.010 * S, 0.014 * S], [0, 0.028 * S]], 8);
        const circletGem = makeMesh('elven_circlet_gem', crestGeo, matGem, false);
        circletGem.position.set(crestPt[0], crestPt[1] + L.headCenterY, crestPt[2]);
        trunk.headPivot.add(circletGem);
        crestGeo.dispose();
    } else if (headgearStyle === 'ranger_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'ranger_pointed', expand: 1.12, wallThick: 0.018 * S,
            faceOpenHalfWDeg: 56, browPeak: 0.024 * S, tailLength: 0.22 * S, tailDroop: 0.08 * S
        });
        const hoodMesh = markNamedPart(makeMesh('drow_ranger_hood', hoodGeo, matScarf));
        hoodMesh.position.set(0, L.headCenterY, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const peakPt = evalVinylHeadPoint(L.headH, 0, 42, 0.048 * S);
        const peakClaspGeo = makeRoundedBox(0.032 * S, 0.020 * S, 0.016 * S, 0.005 * S, 2, 2.4);
        const peakClasp = makeMesh('hood_brow_clasp', peakClaspGeo, matMetal, false);
        peakClasp.position.set(peakPt[0], peakPt[1] + L.headCenterY, peakPt[2]);
        trunk.headPivot.add(peakClasp);
        peakClaspGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.90,
            clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        if (side === 'l') {
            const guardGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.056 * S, L.lowerArmLen * 0.62, 0.012 * S, 3.8 / (0.056 * S), 0.2, { oval: 0.65 }), 0.12);
            const guardMesh = makeMesh('archer_vambrace_guard_l', guardGeo, matMetal);
            guardMesh.position.set(0.046 * S, -L.lowerArmLen * 0.50, 0.006 * S);
            guardMesh.rotation.y = Math.PI * 0.5;
            arm.lowerAttachFrame.add(guardMesh);
            guardGeo.dispose();
        } else {
            const wristStudGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.012 * S, 0.004 * S, 2, 2.4);
            const wristStud = makeMesh('bracer_stud_r', wristStudGeo, matMetal, false);
            wristStud.position.set(-0.044 * S, -L.lowerArmLen * 0.68, 0);
            arm.lowerAttachFrame.add(wristStud);
            wristStudGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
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
                limitsDeg: side === 'l' ? { z: [-10, 45] } : { z: [-45, 10] }
            });
            const pW = 0.12 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.13 * S, 0.020 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.13 * S), { oval: 0.72 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matMetal));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const finGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.82, 0.095 * S, 0.016 * S, 2.4 / Math.max(0.05, pW * 0.82), 1.2 / (0.095 * S), { oval: 0.65 }), 0.14);
                const finMesh = makeMesh(`pauldron_fin_${side}`, finGeo, matLeather);
                finMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.24);
                finMesh.position.set(sgn * (pW * 0.48), 0.054 * S, 0);
                pPivot.add(finMesh);
                finGeo.dispose();

                const rGem = 0.012 * S;
                const pGemGeo = makeLatheProfile([[0, -rGem], [rGem * 0.9, 0], [0, rGem]], 8);
                const pGem = makeMesh(`pauldron_gem_${side}`, pGemGeo, matGem, false);
                pGem.position.set(sgn * (pW * 0.36), 0.044 * S, 0.048 * S);
                pPivot.add(pGem);
                pGemGeo.dispose();
            }
        }
    }

    let legR = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        if (side === 'r') legR = leg;
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: { x: [-48, 48], y: [-24, 24], z: [-28, 28] } });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.072 * S, 0.078 * S, 0.014 * S, 3.6 / (0.072 * S), 1.8 / (0.078 * S), { oval: 0.72 }), 0.10);
        const kneeGuard = makeMesh(`knee_guard_${side}`, kneeGeo, matMetal);
        kneeGuard.position.set(0, -0.025 * S, 0.054 * S);
        leg.lowerAttachFrame.add(kneeGuard);
        kneeGeo.dispose();

        if (side === 'r') {
            const strapGeo = makeConformedLimbCuff(leg, {
                segment: 'upper', yStartFrac: 0.36, yEndFrac: 0.56,
                clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
            });
            leg.upperAttachFrame.add(makeMesh('thigh_holster_strap_r', strapGeo, matScarf));
            strapGeo.dispose();

            const sheathGeo = makeRoundedBox(0.026 * S, 0.135 * S, 0.036 * S, 0.008 * S, 2, 2.4, 0.78);
            const thighSheath = markNamedPart(makeMesh('thigh_dagger_sheath_r', sheathGeo, matLeather));
            thighSheath.position.set(-0.068 * S, -L.upperLegLen * 0.46, 0.008 * S);
            leg.upperAttachFrame.add(thighSheath);
            sheathGeo.dispose();
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    buildHumanoidScarf(torsoSpec, trunk, matScarf, {
        scale: S, side: 'l', tailLen: 0.48 * S, tailFlareZ: -0.09 * S, tasselMat: matMetal
    });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('quiver_slot', trunk.upperTorsoHost, [-0.055 * S, trunk.toUpperTorsoY(L.torsoH * 0.72), -L.torsoD * 0.58], [0, Math.PI, -0.32], {
        accepts: ['ammo_quiver']
    });
    if (legR) {
        addSocket('thigh_holster_r', legR.upperBone, [-0.072 * S, -L.upperLegLen * 0.45, 0.008 * S], [0, -Math.PI * 0.5, 0], {
            accepts: ['weapon_melee']
        });
    }

    addAutoCollider(animGroup, { name: 'col_drow_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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