// Asset: dark_elf_berserker | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Dark Elf Berserker — Vinyl-Chibi Warrior with Pointed Ears, Asymmetric Harness, War-Rune Core & 3 Headgear Silhouettes

export const meta = {
    id: 'dark_elf_berserker',
    name: 'Dark Elf Berserker',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'dark_elf', 'berserker', 'fantasy', 'warrior', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_fury', options: ['obsidian_fury', 'blood_moon', 'abyssal_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.94, max: 1.26, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'war_circlet', options: ['bare_mohawk', 'war_circlet', 'horned_helm'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Berserker', values: { colorway: 'obsidian_fury', accentColor: '', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'war_circlet', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Agile Skirmisher', values: { colorway: 'obsidian_fury', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'bare_mohawk', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Dread Warlord', values: { colorway: 'blood_moon', accentColor: '', buildWidth: 1.26, pauldronsTier: 3, headgearStyle: 'horned_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Bloodrage Fury', values: { colorway: 'abyssal_frost', accentColor: '#00E5FF', buildWidth: 1.18, pauldronsTier: 2, headgearStyle: 'bare_mohawk', nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Ironclad Reaver', values: { colorway: 'blood_moon', accentColor: '#FF9E2C', buildWidth: 1.02, pauldronsTier: 3, headgearStyle: 'war_circlet', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['obsidian_twin_greataxe', 'spiked_bone_war_shield', 'drow_warhorn_relic', 'dark_elf_blood_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell,
        mountPivotAtLocal, makeBonePivot, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_fury', 'blood_moon', 'abyssal_frost'], 'obsidian_fury');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.26, 1.12);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['bare_mohawk', 'war_circlet', 'horned_helm'], 'war_circlet');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        obsidian_fury: {
            skin: '#5B556B', lip: '#453D54', cloth: '#B8293D', leather: '#2C2E38',
            metal: '#4A515E', bone: '#D8CFC2', fur: '#34323D', hair: '#DCE2EC', rune: '#FF3B6B'
        },
        blood_moon: {
            skin: '#685E78', lip: '#4E415C', cloth: '#C9B99F', leather: '#4A222B',
            metal: '#B88346', bone: '#E2D8C8', fur: '#3B2B2E', hair: '#E8ECF2', rune: '#FF9E2C'
        },
        abyssal_frost: {
            skin: '#535E76', lip: '#3D475E', cloth: '#2E6E78', leather: '#222B3B',
            metal: '#8A98A8', bone: '#D4DEE6', fur: '#2B3544', hair: '#E4F2F8', rune: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.obsidian_fury;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.35 * S * buildWidth, torsoD: 0.245 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_drow_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matLip = makeMat('mat_drow_lip', 'organic_skin', { color: pal.lip, roughness: 0.48, metalness: 0.02 });
    const matCloth = makeMat('mat_drow_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_drow_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_drow_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matBone = makeMat('mat_drow_bone', 'stone_mineral', { color: pal.bone, roughness: 0.62, metalness: 0.02, microKind: 'horn_bone' });
    const matFur = makeMat('mat_drow_fur', 'primary_surface', { color: pal.fur, roughness: 0.90, metalness: 0.0 });
    const matHair = makeMat('mat_drow_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.74 });
    const matRune = makeMat('mat_drow_rune', 'emissive_core', {
        color: runeHex, roughness: 0.12, metalness: 0.10,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.28,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalTasset = makeCanvasDecal('decal_war_rune', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = 10;
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.12);
        ctx.lineTo(w * 0.78, h * 0.48);
        ctx.lineTo(w * 0.5, h * 0.88);
        ctx.lineTo(w * 0.22, h * 0.48);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.18);
        ctx.lineTo(w * 0.5, h * 0.82);
        ctx.moveTo(w * 0.30, h * 0.36);
        ctx.lineTo(w * 0.70, h * 0.36);
        ctx.moveTo(w * 0.34, h * 0.62);
        ctx.lineTo(w * 0.66, h * 0.62);
        ctx.stroke();
        ctx.fillStyle = pal.bone;
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('VEX', w * 0.5, h * 0.96, w * 0.7);
    }, {
        size: 256, roughness: 0.45, metalness: 0.08,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.15 : 0.20,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.20,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_fury;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_drow_skin) matByName.mat_drow_skin.color.set(p.skin);
        if (matByName.mat_drow_lip) matByName.mat_drow_lip.color.set(p.lip);
        if (matByName.mat_drow_cloth) matByName.mat_drow_cloth.color.set(p.cloth);
        if (matByName.mat_drow_leather) matByName.mat_drow_leather.color.set(p.leather);
        if (matByName.mat_drow_metal) matByName.mat_drow_metal.color.set(p.metal);
        if (matByName.mat_drow_bone) matByName.mat_drow_bone.color.set(p.bone);
        if (matByName.mat_drow_fur) matByName.mat_drow_fur.color.set(p.fur);
        if (matByName.mat_drow_hair) matByName.mat_drow_hair.color.set(p.hair);
        if (matByName.mat_drow_rune) {
            matByName.mat_drow_rune.color.set(r);
            setDayEmissive(matByName.mat_drow_rune, r, 0.28);
            setNightEmissive(matByName.mat_drow_rune, r, 1.45);
        }
        if (matByName.decal_war_rune) {
            setDayEmissive(matByName.decal_war_rune, r, 0.20);
            setNightEmissive(matByName.decal_war_rune, r, 1.15);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5, waistTuck: 0.16
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.32);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const jerkinGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.56, {
        clearance: 0.012 * S, thickness: 0.015 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('berserker_jerkin', jerkinGeo, matLeather)));
    jerkinGeo.dispose();

    const harnessGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.52, L.torsoH * 0.88, {
        isArmorPlate: true, openFrontDeg: 78, clearance: 0.008 * S, thickness: 0.016 * S
    });
    const harnessMesh = markNamedPart(makeMesh('berserker_harness', harnessGeo, matMetal));
    harnessMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(harnessMesh);
    harnessGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.14 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('berserker_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.062 * S, 0.026 * S, 0.010 * S, 2, 2.5), 0.12);
    const buckleMesh = makeMesh('belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleGem = makeMesh('belt_buckle_gem', makeRoundedBox(0.026 * S, 0.030 * S, 0.014 * S, 0.006 * S, 2, 2.4), matRune, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(buckleGem);

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.88, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.05, 0.008 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', inBackMountSpace: false, strapWidth: 0.046 * S, strapThick: 0.014 * S, clearance: 0.012 * S
    });
    const bandolierMesh = markNamedPart(makeMesh('chest_bandolier', bandolierGeo, matLeather));
    trunk.torsoPivot.add(bandolierMesh);
    bandolierGeo.dispose();

    const corePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, 0.14, 0.014 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [corePos[0], trunk.toUpperTorsoY(corePos[1]), corePos[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const coreBezel = makeMesh('rune_core_bezel', makeRoundedBox(0.064 * S, 0.072 * S, 0.024 * S, 0.012 * S, 2, 2.5), matMetal);
    corePivot.add(coreBezel);
    const coreCrystal = makeMesh('rune_core_crystal', makeLatheProfile([[0, -0.026 * S], [0.018 * S, 0], [0, 0.026 * S]], 6), matRune, false);
    coreCrystal.position.set(0, 0, 0.012 * S);
    corePivot.add(coreCrystal);

    const tassetAnchor = torsoSpec.evalOuterSurfaceAt(0.06 * S, 0, 0.006 * S);
    const tassetGeo = makeRoundedBox(0.135 * S, 0.18 * S, 0.022 * S, 0.008 * S, 2, 2.4, 0.84);
    const tassetMesh = markNamedPart(makeMesh('tasset_front', tassetGeo, matCloth));
    tassetMesh.position.set(0, -0.025 * S, tassetAnchor[2] + 0.004 * S);
    tassetMesh.rotation.x = -0.10;
    trunk.hipsPivot.add(tassetMesh);
    tassetGeo.dispose();
    mountSurfaceDecal('tasset_rune_decal', tassetMesh, decalTasset, [0.10 * S, 0.12 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const tassetRim = makeMesh('tasset_fur_trim', makeRoundedBox(0.148 * S, 0.036 * S, 0.032 * S, 0.012 * S, 2, 2.3), matFur);
    tassetRim.position.set(0, 0.056 * S, tassetAnchor[2] + 0.006 * S);
    trunk.hipsPivot.add(tassetRim);

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 1.48, 0.012 * S);
    const pouchBody = makeMesh('hip_pouch_l', makeRoundedBox(0.054 * S, 0.092 * S, 0.082 * S, 0.014 * S, 2, 2.4), matLeather);
    pouchBody.position.set(pouchPos[0] + 0.014 * S, 0.035 * S, pouchPos[2] - 0.010 * S);
    trunk.hipsPivot.add(pouchBody);
    const pouchFlap = makeMesh('hip_pouch_flap_l', makeRoundedBox(0.060 * S, 0.036 * S, 0.086 * S, 0.010 * S, 2, 2.5), matMetal);
    pouchFlap.position.set(pouchPos[0] + 0.016 * S, 0.072 * S, pouchPos[2] - 0.010 * S);
    trunk.hipsPivot.add(pouchFlap);

    const hipTuskGeo = makeTaperedTube([
        [pouchPos[0] + 0.022 * S, 0.015 * S, pouchPos[2] + 0.022 * S],
        [pouchPos[0] + 0.044 * S, -0.045 * S, pouchPos[2] + 0.034 * S],
        [pouchPos[0] + 0.026 * S, -0.095 * S, pouchPos[2] + 0.048 * S]
    ], [0.014 * S, 0.010 * S, 0.003 * S], 10, 7);
    trunk.hipsPivot.add(makeMesh('hip_trophy_tusk_l', hipTuskGeo, matBone));
    hipTuskGeo.dispose();

    const backPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.56, Math.PI, 0.006 * S);
    const spinePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.25 * S, 0.028 * S, 0.010 * S, 2, 2.4, 1.15), 0.14);
    const spinePlate = markNamedPart(makeMesh('back_spine_plate', spinePlateGeo, matMetal));
    spinePlate.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.56), backPos[2] - 0.008 * S);
    trunk.upperTorsoHost.add(spinePlate);
    spinePlateGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const ribY = trunk.toUpperTorsoY(L.torsoH * (0.38 + i * 0.18));
        const ribW = (0.096 + i * 0.016) * S;
        const rib = makeMesh(`back_vertebra_${i}`, makeRoundedBox(ribW, 0.026 * S, 0.032 * S, 0.008 * S, 2, 2.5), matBone);
        rib.position.set(0, ribY, backPos[2] - 0.020 * S);
        trunk.upperTorsoHost.add(rib);
    }
    const backRuneGem = makeMesh('back_rune_gem', makeRoundedBox(0.032 * S, 0.044 * S, 0.018 * S, 0.008 * S, 2, 2.4), matRune, false);
    backRuneGem.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.74), backPos[2] - 0.024 * S);
    trunk.upperTorsoHost.add(backRuneGem);

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const gorgetGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.088 * S, 0.014 * S], [0.084 * S, 0.036 * S], [0.066 * S, 0.042 * S], [0, 0.042 * S]
    ], 16);
    const gorget = makeMesh('neck_gorget', gorgetGeo, matFur);
    gorget.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.016 * S), 0);
    trunk.upperTorsoHost.add(gorget);
    gorgetGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: runeHex, pupilShape: 'slit', highlightStyle: 'single',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const browP0 = evalVinylHeadPoint(L.headH, sgn * 10, 10, 0.008 * S);
        const browP1 = evalVinylHeadPoint(L.headH, sgn * 28, 16, 0.008 * S);
        const browGeo = makeTaperedTube([
            [browP0[0], browP0[1] + L.headH * 0.46, browP0[2]],
            [browP1[0], browP1[1] + L.headH * 0.46, browP1[2]]
        ], [0.011 * S, 0.006 * S], 6, 6);
        trunk.headPivot.add(makeMesh(`brow_${tag}`, browGeo, matHair));
        browGeo.dispose();

        const earBase = evalVinylHeadPoint(L.headH, sgn * 88, -3, -0.012 * S);
        const earPivot = makeBonePivot(`ear_${tag}_pivot`, trunk.headPivot, [earBase[0], earBase[1] + L.headH * 0.46, earBase[2]], {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-18, 18], z: [-15, 15] }
        });
        const earGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.065 * S, 0.016 * S, -0.022 * S],
            [sgn * 0.138 * S, 0.044 * S, -0.056 * S]
        ], [0.022 * S, 0.015 * S, 0.003 * S], 10, 8, { profile: 'blade_lock', widthHint: [0, 1, 0] });
        earPivot.add(markNamedPart(makeMesh(`drow_ear_${tag}`, earGeo, matSkin)));
        earGeo.dispose();

        const cuffGeo = new THREE.TorusGeometry(0.016 * S, 0.0042 * S, 6, 12);
        const earCuff = makeMesh(`ear_ring_${tag}`, cuffGeo, matMetal);
        earCuff.position.set(sgn * 0.068 * S, 0.016 * S, -0.022 * S);
        earCuff.rotation.y = Math.PI * 0.5;
        earPivot.add(earCuff);
        cuffGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin, lip: matLip }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    if (headgearStyle === 'bare_mohawk') {
        const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matMetal });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);
    } else if (headgearStyle === 'war_circlet') {
        const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const circPts = [];
        for (let i = 0; i <= 12; i++) {
            const az = -150 + i * 25;
            const el = 30 - Math.cos((az * Math.PI) / 180) * 6;
            const pt = evalVinylHeadPoint(L.headH, az, el, 0.018 * S);
            circPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const circGeo = makeTaperedTube(circPts, 0.013 * S, 20, 8, { profile: 'strap', aspect: 1.5 });
        trunk.headPivot.add(markNamedPart(makeMesh('war_circlet', circGeo, matMetal)));
        circGeo.dispose();

        const browGemPos = evalVinylHeadPoint(L.headH, 0, 24, 0.022 * S);
        const browGem = makeMesh('circlet_rune_gem', makeRoundedBox(0.028 * S, 0.038 * S, 0.018 * S, 0.008 * S, 2, 2.4), matRune, false);
        browGem.position.set(browGemPos[0], browGemPos[1] + L.headH * 0.46, browGemPos[2]);
        trunk.headPivot.add(browGem);
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { underHelmet: true, hasAhoge: false });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const helmGeo = makeHelmetShell(L.headH, {
            style: 'combat_helm', faceOpenHalfWDeg: 56, browPeak: 0.024 * S, crownRidge: 0.022 * S
        });
        const helmMesh = markNamedPart(makeMesh('berserker_helm', helmGeo, matMetal));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        for (const sgn of [-1, 1]) {
            const hBase = evalVinylHeadPoint(L.headH, sgn * 56, 36, 0.020 * S);
            const hornGeo = makeTaperedTube([
                [hBase[0], hBase[1] + L.headH * 0.46, hBase[2]],
                [hBase[0] + sgn * 0.085 * S, hBase[1] + L.headH * 0.46 + 0.045 * S, hBase[2] + 0.025 * S],
                [hBase[0] + sgn * 0.135 * S, hBase[1] + L.headH * 0.46 + 0.135 * S, hBase[2] + 0.052 * S]
            ], [0.026 * S, 0.017 * S, 0.005 * S], 12, 8);
            trunk.headPivot.add(makeMesh(`helm_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matBone));
            hornGeo.dispose();

            const collar = makeMesh(`helm_horn_collar_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.028 * S, 0.032 * S, 0.024 * S, 8), matMetal);
            collar.position.set(hBase[0] + sgn * 0.012 * S, hBase[1] + L.headH * 0.46 + 0.006 * S, hBase[2]);
            collar.rotation.z = -sgn * 0.9;
            trunk.headPivot.add(collar);
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bicepBandGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.40, yEndFrac: 0.62, clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        arm.upperAttachFrame.add(makeMesh(`arm_band_${side}`, bicepBandGeo, matLeather));
        bicepBandGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.84, clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`war_bracer_${side}`, bracerGeo, matMetal)));
        bracerGeo.dispose();

        for (let k = 0; k < 2; k++) {
            const spike = makeMesh(`bracer_spike_${side}_${k}`, new THREE.ConeGeometry(0.012 * S, 0.042 * S, 6), matBone);
            spike.position.set(sgn * 0.056 * S, -L.lowerArmLen * (0.34 + k * 0.28), 0);
            spike.rotation.z = -sgn * Math.PI * 0.5;
            arm.lowerAttachFrame.add(spike);
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const strapGuard = makeMesh(`shoulder_guard_${side}`, makeRoundedBox(0.075 * S, 0.036 * S, 0.095 * S, 0.012 * S, 2, 2.4), matLeather);
            strapGuard.position.set(sgn * (L.shoulderHalfW - 0.012 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.048 * S), 0);
            strapGuard.rotation.z = -sgn * 0.32;
            trunk.upperTorsoHost.add(strapGuard);
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.13 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.145 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.74 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matMetal));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pSpike = makeMesh(`pauldron_spike_${side}`, new THREE.ConeGeometry(0.018 * S, 0.068 * S, 6), matBone);
            pSpike.position.set(sgn * (pW * 0.48), 0.058 * S, 0);
            pSpike.rotation.z = -sgn * 0.52;
            pPivot.add(pSpike);

            if (pauldronsTier >= 3) {
                const pFur = makeMesh(`pauldron_fur_${side}`, makeRoundedBox(pW * 0.92, 0.044 * S, pH * 0.92, 0.018 * S, 2, 2.3), matFur);
                pFur.position.set(sgn * (pW * 0.24), 0.046 * S, -0.012 * S);
                pFur.rotation.z = -sgn * 0.36;
                pPivot.add(pFur);

                if (side === 'l') {
                    const trophyHornGeo = makeTaperedTube([
                        [pW * 0.36, 0.052 * S, 0.012 * S],
                        [pW * 0.72, 0.088 * S, 0.024 * S],
                        [pW * 0.92, 0.148 * S, 0.010 * S]
                    ], [0.022 * S, 0.014 * S, 0.004 * S], 10, 7);
                    pPivot.add(makeMesh('pauldron_trophy_horn_l', trophyHornGeo, matBone));
                    trophyHornGeo.dispose();
                }
            }
        }
    }

    let legR = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.049 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        if (side === 'r') legR = leg;

        if (side === 'r') {
            const thighStrapGeo = makeConformedLimbCuff(leg, {
                segment: 'upper', yStartFrac: 0.28, yEndFrac: 0.50, clearance: 0.013 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
            });
            leg.upperAttachFrame.add(makeMesh('thigh_strap_r', thighStrapGeo, matCloth));
            thighStrapGeo.dispose();
        }

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.076 * S, 0.036 * S, 0.014 * S, 2, 2.4), 0.12);
        const kneePad = makeMesh(`knee_guard_${side}`, kneeGeo, matMetal);
        kneePad.position.set(0, -0.012 * S, 0.054 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matMetal, hardware: matBone
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    buildHumanoidScarf(torsoSpec, trunk, matCloth, {
        scale: S, side: 'r', hasFrontDrape: true, hasTail: true, tasselMat: matMetal
    });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.hipSpreadX + 0.075 * S, 0.02 * S, -0.02 * S], [0.25, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });
    if (legR) {
        addSocket('thigh_holster_r', legR.upperBone, [-0.076 * S, -L.upperLegLen * 0.38, 0.015 * S], [0, -Math.PI * 0.5, 0], {
            accepts: ['weapon_melee', 'tool']
        });
    }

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