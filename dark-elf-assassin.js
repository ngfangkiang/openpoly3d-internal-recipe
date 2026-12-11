// Asset: dark_elf_assassin | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Direction: vinyl_chibi
// Hero Features: pointed drow ears, assassin cowl/mask toggle, poison-vial bandolier, asymmetric pauldron & thigh holster, skinned scarf + coattail

export const meta = {
    id: 'dark_elf_assassin',
    name: 'Dark Elf Assassin',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'dark_elf', 'assassin', 'ranger', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'shadow_violet', options: ['shadow_violet', 'crimson_nightblade', 'obsidian_venom'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.86, max: 1.16, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'hood_masked', options: ['hood_masked', 'hood_open', 'unhooded'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Shadow Cowl', values: { colorway: 'shadow_violet', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'hood_masked', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Agile Scout', values: { colorway: 'obsidian_venom', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'unhooded', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Dread Nightblade', values: { colorway: 'crimson_nightblade', accentColor: '', buildWidth: 1.12, pauldronsTier: 3, headgearStyle: 'hood_open', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Venom Glow', values: { colorway: 'obsidian_venom', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'hood_open', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unmasked Duelist', values: { colorway: 'crimson_nightblade', accentColor: '#FF3B6B', buildWidth: 0.94, pauldronsTier: 3, headgearStyle: 'unhooded', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['obsidian_shadow_daggers', 'drow_poison_vial', 'shadowweave_assassin_cloak', 'underdark_runic_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile, makeSubdividedSheet,
        bakeConvexEdgeHighlight, makeVinylHead, mountPivotAtLocal, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        evalVinylHeadPoint, makeHoodShell, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, bindAutoSkinByAxis, snapToSurface, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['shadow_violet', 'crimson_nightblade', 'obsidian_venom'], 'shadow_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.86, 1.16, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['hood_masked', 'hood_open', 'unhooded'], 'hood_masked');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        shadow_violet: {
            tunic: '#2E2644', scarf: '#5A317A', leather: '#24222D', metal: '#8E97AA',
            skin: '#7C748F', hair: '#DFE4EE', sole: '#1B1C24', gem: '#C44DFF'
        },
        crimson_nightblade: {
            tunic: '#38202D', scarf: '#8F243A', leather: '#262024', metal: '#A8948B',
            skin: '#756C86', hair: '#E8E2E8', sole: '#1C191E', gem: '#FF3B6B'
        },
        obsidian_venom: {
            tunic: '#202B36', scarf: '#1D5C5A', leather: '#1E242B', metal: '#7E909C',
            skin: '#6E7485', hair: '#D2DCE6', sole: '#181C22', gem: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.shadow_violet;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.33 * S * buildWidth, torsoD: 0.232 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.192 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.094 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_char_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matTunic = makeMat('mat_char_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matScarf = makeMat('mat_char_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matLeather = makeMat('mat_char_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matSole = makeMat('mat_char_sole', 'secondary_trim', { color: pal.sole, roughness: 0.88, metalness: 0.02 });
    const matMetal = makeMat('mat_char_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_char_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.74 });
    const matGem = makeMat('mat_char_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_drow_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.34, Math.PI * 0.2, Math.PI * 1.8);
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.34);
        ctx.lineTo(cx + w * 0.11, cy);
        ctx.lineTo(cx, cy + h * 0.34);
        ctx.lineTo(cx - w * 0.11, cy);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.24);
        ctx.lineTo(cx, cy + h * 0.24);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.35,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.15,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.shadow_violet;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_char_tunic) matByName.mat_char_tunic.color.set(p.tunic);
        if (matByName.mat_char_scarf) matByName.mat_char_scarf.color.set(p.scarf);
        if (matByName.mat_char_leather) matByName.mat_char_leather.color.set(p.leather);
        if (matByName.mat_char_metal) matByName.mat_char_metal.color.set(p.metal);
        if (matByName.mat_char_skin) matByName.mat_char_skin.color.set(p.skin);
        if (matByName.mat_char_hair) matByName.mat_char_hair.color.set(p.hair);
        if (matByName.mat_char_sole) matByName.mat_char_sole.color.set(p.sole);
        if (matByName.mat_char_gem) {
            matByName.mat_char_gem.color.set(g);
            setDayEmissive(matByName.mat_char_gem, g, 0.28);
            setNightEmissive(matByName.mat_char_gem, g, 1.35);
        }
        if (matByName.mat_drow_crest) {
            setDayEmissive(matByName.mat_drow_crest, g, 0.15);
            setNightEmissive(matByName.mat_drow_crest, g, 0.75);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.196 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.015 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.91, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.017 * S
    });
    const chestPlate = markNamedPart(makeMesh('char_chest_cuirass', cuirassGeo, matLeather));
    chestPlate.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestPlate);
    cuirassGeo.dispose();

    mountSurfaceDecal('chest_guild_crest', chestPlate, matCrestDecal, [0.088 * S, 0.088 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto',
        offsetUV: [0, 0.012 * S], parent: trunk.upperTorsoHost
    });

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.003 * S);
    const buckleFrame = makeMesh('char_belt_buckle', makeRoundedBox(0.062 * S, 0.052 * S, 0.022 * S, 0.008 * S, 2, 2.5), matMetal);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);

    const buckleGem = makeMesh('char_belt_gem', makeRoundedBox(0.028 * S, 0.028 * S, 0.018 * S, 0.006 * S, 2, 2.4), matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.009 * S);
    buckleGem.rotation.z = Math.PI * 0.25;
    trunk.torsoPivot.add(buckleGem);

    const bandStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.56, 0.006 * S);
    const bandEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.15, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, bandStart, bandEnd, {
        mode: 'cross_chest', clearance: 0.008 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    const bandolierMesh = markNamedPart(makeMesh('chest_bandolier', bandolierGeo, matLeather));
    trunk.torsoPivot.add(bandolierMesh);
    bandolierGeo.dispose();

    const rVial = 0.012 * S;
    const vialProfile = [
        [0, -0.026 * S], [rVial * 0.85, -0.024 * S], [rVial, -0.012 * S],
        [rVial, 0.012 * S], [rVial * 0.55, 0.020 * S], [rVial * 0.55, 0.028 * S], [0, 0.028 * S]
    ];
    for (const [idx, vFrac] of [0.34, 0.56].entries()) {
        const vY = L.torsoH * (0.82 - vFrac * 0.52);
        const vAng = 0.36 - vFrac * 0.92;
        const vPos = torsoSpec.evalOuterSurfaceAt(vY, vAng, 0.014 * S);
        const vialGeo = makeLatheProfile(vialProfile, 10);
        const vialMesh = makeMesh(`bandolier_vial_${idx + 1}`, vialGeo, matGem, false);
        vialMesh.position.set(vPos[0], vPos[1], vPos[2]);
        vialMesh.rotation.set(0.12, vAng * 0.6, -0.35);
        trunk.torsoPivot.add(vialMesh);
        vialGeo.dispose();

        const capMesh = makeMesh(`bandolier_vial_cap_${idx + 1}`, new THREE.CylinderGeometry(rVial * 0.65, rVial * 0.72, 0.014 * S, 8), matMetal);
        capMesh.position.set(vPos[0] + 0.008 * S, vPos[1] + 0.024 * S, vPos[2] + 0.002 * S);
        capMesh.rotation.set(0.12, vAng * 0.6, -0.35);
        trunk.torsoPivot.add(capMesh);
    }

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 1.38, 0.018 * S);
    const hipPouch = markNamedPart(makeMesh('belt_pouch_l', makeRoundedBox(0.048 * S, 0.082 * S, 0.068 * S, 0.012 * S, 2, 2.4), matLeather));
    hipPouch.position.set(pouchPos[0], pouchPos[1] - 0.01 * S, pouchPos[2]);
    hipPouch.rotation.z = 0.14;
    trunk.torsoPivot.add(hipPouch);

    const pouchClasp = makeMesh('belt_pouch_clasp_l', makeRoundedBox(0.014 * S, 0.024 * S, 0.024 * S, 0.004 * S, 2, 2.4), matMetal);
    pouchClasp.position.set(pouchPos[0] + 0.024 * S, pouchPos[1] + 0.002 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);

    const backPos = torsoSpec.evalOuterSurfaceAt(0.10 * S, Math.PI, 0.016 * S);
    const scabbardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.042 * S, 0.026 * S, 0.009 * S, 2, 2.4), 0.10);
    const backScabbard = markNamedPart(makeMesh('back_dagger_scabbard', scabbardGeo, matLeather));
    backScabbard.position.set(backPos[0], backPos[1], backPos[2] - 0.004 * S);
    backScabbard.rotation.z = -0.22;
    trunk.torsoPivot.add(backScabbard);
    scabbardGeo.dispose();

    const scabbardChape = makeMesh('back_scabbard_chape', makeRoundedBox(0.048 * S, 0.048 * S, 0.032 * S, 0.008 * S, 2, 2.4), matMetal);
    scabbardChape.position.set(backPos[0] - 0.10 * S, backPos[1] + 0.022 * S, backPos[2] - 0.004 * S);
    scabbardChape.rotation.z = -0.22;
    trunk.torsoPivot.add(scabbardChape);

    const scabbardPommel = makeMesh('back_scabbard_hilt', makeRoundedBox(0.068 * S, 0.028 * S, 0.024 * S, 0.007 * S, 2, 2.4), matMetal);
    scabbardPommel.position.set(backPos[0] + 0.135 * S, backPos[1] - 0.030 * S, backPos[2] - 0.004 * S);
    scabbardPommel.rotation.z = -0.22;
    trunk.torsoPivot.add(scabbardPommel);

    const coattailPivot = makeBonePivot('coattail_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.014 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-12, 42], z: [-18, 18] }
    });
    const coattailGeo = makeSubdividedSheet(0.22 * S * buildWidth, 0.34 * S, 0.012 * S, {
        segX: 8, segY: 10, topWidthRatio: 0.78, bottomWidthRatio: 1.18,
        curveZ: -0.045 * S, wrapCurvX: 1.25, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const coattailRig = bindAutoSkinByAxis('char_coattail', coattailGeo, matTunic, {
        boneCount: 2, bonePrefix: 'coattail', axis: 'y', invert: true, pinRoot: true, parent: coattailPivot
    });
    coattailRig.mesh.receiveShadow = false;
    coattailGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.055 * S, 0.061 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const rCollar = 0.072 * S;
    const collarPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        collarPts.push([Math.cos(a) * rCollar, 0, Math.sin(a) * rCollar]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.018 * S, 20, 8, { closed: true, profile: 'round' });
    const collarMesh = markNamedPart(makeMesh('stealth_collar', collarGeo, matLeather));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.005 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: headgearStyle === 'hood_masked' ? 'none' : roleProfile.noseStyle,
        mouthStyle: headgearStyle === 'hood_masked' ? 'none' : 'stoic_line'
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eBase = evalVinylHeadPoint(L.headH, sgn * 84, -4, -0.016 * S);
        const ePts = [
            [eBase[0], eBase[1] + L.headH * 0.46, eBase[2]],
            [eBase[0] + sgn * 0.065 * S, eBase[1] + L.headH * 0.46 + 0.016 * S, eBase[2] - 0.048 * S],
            [eBase[0] + sgn * 0.132 * S, eBase[1] + L.headH * 0.46 + 0.046 * S, eBase[2] - 0.098 * S]
        ];
        const earGeo = makeTaperedTube(ePts, [0.022 * S, 0.016 * S, 0.004 * S], 10, 8, {
            profile: 'blade_lock', aspect: 0.58, widthHint: [0, 1, 0]
        });
        trunk.headPivot.add(markNamedPart(makeMesh(`elf_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();

        if (side === 'l') {
            const earCuff = makeMesh('ear_cuff_l', new THREE.TorusGeometry(0.015 * S, 0.004 * S, 6, 12), matMetal);
            earCuff.position.set(ePts[1][0], ePts[1][1], ePts[1][2]);
            earCuff.rotation.set(0.3, 0.5, 0.2);
            trunk.headPivot.add(earCuff);
        }
    }

    const hairStyle = headgearStyle === 'unhooded' ? 'knight_parted' : 'short_crop';
    const hair = buildStylizedHairstyle(L.headH, hairStyle, matHair, {
        underHelmet: headgearStyle !== 'unhooded',
        hasAhoge: headgearStyle === 'unhooded'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle !== 'unhooded') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'assassin_cowl',
            expand: 1.07,
            crownExpand: 1.11,
            faceOpenHalfWDeg: 52,
            browPeak: 0.028 * S,
            browOverhang: 0.032 * S,
            tailLength: 0.16 * S,
            tailDroop: 0.065 * S
        });
        const hoodMesh = markNamedPart(makeMesh('assassin_hood', hoodGeo, matTunic));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const hoodGem = makeMesh('hood_brow_gem', makeRoundedBox(0.024 * S, 0.032 * S, 0.016 * S, 0.005 * S, 2, 2.4), matGem, false);
        const browPt = evalVinylHeadPoint(L.headH, 0, 36, 0.036 * S);
        hoodGem.position.set(browPt[0], browPt[1] + L.headH * 0.46, browPt[2]);
        hoodGem.rotation.x = -0.35;
        trunk.headPivot.add(hoodGem);
    }

    if (headgearStyle === 'hood_masked') {
        const maskPt = evalVinylHeadPoint(L.headH, 0, -24, 0.008 * S);
        const maskGeo = makeCurvedPatch(L.headRx * 1.18, L.headH * 0.25, 0.014 * S, 3.8 / Math.max(0.1, L.headRx), 1.4 / Math.max(0.1, L.headH), {
            segX: 12, segY: 8, oval: 0.55
        });
        const maskMesh = markNamedPart(makeMesh('stealth_face_mask', maskGeo, matLeather));
        maskMesh.position.set(maskPt[0], maskPt[1] + L.headH * 0.46, maskPt[2]);
        trunk.headPivot.add(maskMesh);
        maskGeo.dispose();

        const maskTrim = makeMesh('stealth_mask_trim', makeRoundedBox(0.085 * S, 0.012 * S, 0.012 * S, 0.004 * S, 2, 2.4), matMetal);
        maskTrim.position.set(maskPt[0], maskPt[1] + L.headH * 0.46 + 0.042 * S, maskPt[2] + 0.005 * S);
        trunk.headPivot.add(maskTrim);
    }

    const arms = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.041 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        arms[side] = arm;
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.011 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        const vambraceRidge = makeMesh(`bracer_guard_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.lowerArmLen * 0.56, 0.036 * S, 0.006 * S, 2, 2.4), 0.12), matMetal);
        vambraceRidge.position.set(sgn * 0.052 * S, -L.lowerArmLen * 0.48, 0);
        arm.lowerAttachFrame.add(vambraceRidge);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        const hasPauldron = (pauldronsTier >= 3) || (pauldronsTier === 2 && side === 'l');
        if (hasPauldron) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.034 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 44] } : { z: [-44, 10] }
            });
            const pW = 0.115 * S * (0.88 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.125 * S, 0.020 * S, 2.9 / Math.max(0.05, pW), 1.5 / Math.max(0.05, 0.125 * S), { oval: 0.68 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matMetal));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrim = makeMesh(`pauldron_gem_${side}`, makeRoundedBox(0.024 * S, 0.016 * S, 0.032 * S, 0.005 * S, 2, 2.4), matGem, false);
            pTrim.position.set(sgn * (pW * 0.38), 0.042 * S, 0.005 * S);
            pTrim.rotation.z = -sgn * 0.40;
            pPivot.add(pTrim);
        } else {
            const capMesh = makeMesh(`shoulder_strap_${side}`, makeRoundedBox(0.072 * S, 0.022 * S, 0.076 * S, 0.008 * S, 2, 2.4), matLeather);
            capMesh.position.set(sgn * (L.shoulderHalfW - 0.018 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0);
            capMesh.rotation.z = -sgn * 0.28;
            trunk.upperTorsoHost.add(capMesh);
        }
    }

    const legs = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.047 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        legs[side] = leg;
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-48, 48], y: [-24, 24], z: side === 'l' ? [-14, 42] : [-42, 14] }
        });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.076 * S, 0.082 * S, 0.018 * S, 10.5, 4.5, { oval: 0.72 }), 0.12);
        const kneeMesh = makeMesh(`kneepad_${side}`, kneeGeo, matMetal);
        kneeMesh.position.set(0, -0.018 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        if (side === 'r') {
            const thighCuffGeo = makeConformedLimbCuff(leg, {
                segment: 'upper', yStartFrac: 0.34, yEndFrac: 0.56, clearance: 0.012 * S, flareTop: 0.005 * S, flareBot: 0.005 * S
            });
            leg.upperAttachFrame.add(makeMesh('thigh_strap_r', thighCuffGeo, matLeather));
            thighCuffGeo.dispose();

            const holsterMesh = markNamedPart(makeMesh('thigh_dagger_sheath_r', makeRoundedBox(0.032 * S, 0.145 * S, 0.044 * S, 0.008 * S, 2, 2.4), matLeather));
            holsterMesh.position.set(-0.068 * S, -L.upperLegLen * 0.45, 0.006 * S);
            holsterMesh.rotation.z = -0.08;
            leg.upperAttachFrame.add(holsterMesh);

            const holsterBuckle = makeMesh('thigh_holster_clasp_r', makeRoundedBox(0.014 * S, 0.024 * S, 0.028 * S, 0.004 * S, 2, 2.4), matMetal);
            holsterBuckle.position.set(-0.082 * S, -L.upperLegLen * 0.42, 0.008 * S);
            leg.upperAttachFrame.add(holsterBuckle);
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    buildHumanoidScarf(torsoSpec, trunk, matScarf, {
        scale: S, side: 'l', cowlYFrac: 0.96, tailLen: 0.46 * S, tasselMat: matMetal
    });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('quiver_slot', trunk.upperTorsoHost, [-0.075 * S, trunk.toUpperTorsoY(L.torsoH * 0.68), -(L.torsoD * 0.52 + 0.018 * S)], [0, Math.PI, 0.22], {
        accepts: ['ammo_quiver']
    });
    addSocket('thigh_holster_r', legs.r.upperAttachFrame, [-0.072 * S, -L.upperLegLen * 0.42, 0.012 * S], [0, -Math.PI / 2, 0], {
        accepts: ['weapon_melee']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.52, 0.07 * S, 0.018 * S], [0, Math.PI / 2, 0], {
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