// Asset: skeleton_shaman | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Skeleton Shaman with Antler Crown / Ritual Hood, Ribcage Harness & Spirit Totem Rack
// Rig: biped_humanoid (lite_11 / standard_15) + pauldron_l/r_pivot + core_pivot + skinned scarf

export const meta = {
    id: 'skeleton_shaman',
    name: 'Skeleton Shaman',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'magic_caster'],
    sceneTags: ['character', 'skeleton', 'shaman', 'undead', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'swamp_voodoo', options: ['swamp_voodoo', 'frost_necromancer', 'ember_witchdoctor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 0.98, min: 0.86, max: 1.14, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'antler_crown', options: ['antler_crown', 'ritual_hood', 'bone_crest'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Swamp Witchdoctor', values: { colorway: 'swamp_voodoo', accentColor: '', buildWidth: 0.98, pauldronsTier: 2, headgearStyle: 'antler_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bone Acolyte', values: { colorway: 'swamp_voodoo', accentColor: '', buildWidth: 0.86, pauldronsTier: 1, headgearStyle: 'bone_crest', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Lich Shaman', values: { colorway: 'frost_necromancer', accentColor: '', buildWidth: 1.14, pauldronsTier: 3, headgearStyle: 'antler_crown', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Soulfire Ritualist', values: { colorway: 'frost_necromancer', accentColor: '#00E5FF', buildWidth: 0.98, pauldronsTier: 2, headgearStyle: 'ritual_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ash Tribe Mystic', values: { colorway: 'ember_witchdoctor', accentColor: '#FF9E2C', buildWidth: 1.04, pauldronsTier: 3, headgearStyle: 'ritual_hood', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['bone_totem_staff', 'voodoo_shrunken_lantern', 'swamp_ritual_altar', 'skeleton_warrior'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeVinylHead, makeHoodShell, bakeConvexEdgeHighlight, evalVinylHeadPoint,
        mountPivotAtLocal, makeStrutBetween,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, makeCanvasDecal, mountSurfaceDecal,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, snapToSurface, registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['swamp_voodoo', 'frost_necromancer', 'ember_witchdoctor'], 'swamp_voodoo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.86, 1.14, 0.98);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['antler_crown', 'ritual_hood', 'bone_crest'], 'antler_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        swamp_voodoo: {
            bone: '#EAE0C8', robe: '#3E4F3C', leather: '#5A3A22', wood: '#6E4726',
            feather: '#C93B4B', metal: '#D4A24C', dark: '#232830', glow: '#39FF88'
        },
        frost_necromancer: {
            bone: '#DDE6EE', robe: '#2E3B56', leather: '#353D4B', wood: '#4D5564',
            feather: '#7D5BA6', metal: '#B8C4D0', dark: '#1A202C', glow: '#00E5FF'
        },
        ember_witchdoctor: {
            bone: '#E6D3B8', robe: '#6E2C2C', leather: '#3B2820', wood: '#4E3224',
            feather: '#E89238', metal: '#D4A24C', dark: '#221C1B', glow: '#FF9E2C'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.swamp_voodoo;
    const glowHex = resolveHex(accentColor, pal.glow);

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
        rNeck: 0.054 * S,
        rEye: 0.029 * S,
        totemTopY: 0.48 * S,
        totemBackZ: -(0.12 * S + 0.072 * S)
    });

    const matBone = makeMat('mat_shaman_bone', 'organic_skin', {
        color: pal.bone, roughness: 0.48, metalness: 0.02, microKind: 'horn_bone', aoMode: 'warm', aoBottom: 0.72
    });
    const matRobe = makeMat('mat_shaman_robe', 'cloth_accent', {
        color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_shaman_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matWood = makeMat('mat_shaman_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood'
    });
    const matFeather = makeMat('mat_shaman_feather', 'primary_surface', {
        color: pal.feather, roughness: 0.68, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_shaman_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matDark = makeMat('mat_shaman_dark', 'stone_mineral', {
        color: pal.dark, roughness: 0.88, metalness: 0.04
    });
    const matGlow = makeMat('mat_shaman_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.85, pulseAmpRange: [0.35, 1.45] });

    const skullRuneDecal = makeCanvasDecal('decal_skull_warpaint', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.feather;
        ctx.fillStyle = pal.feather;
        ctx.lineWidth = w * 0.045;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.14);
        ctx.lineTo(w * 0.36, h * 0.44);
        ctx.lineTo(w * 0.50, h * 0.78);
        ctx.lineTo(w * 0.64, h * 0.44);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.20, h * 0.46);
        ctx.lineTo(w * 0.32, h * 0.46);
        ctx.moveTo(w * 0.68, h * 0.46);
        ctx.lineTo(w * 0.80, h * 0.46);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.45, w * 0.075, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, roughness: 0.62, metalness: 0.02,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.swamp_voodoo;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shaman_bone) matByName.mat_shaman_bone.color.set(p.bone);
        if (matByName.mat_shaman_robe) matByName.mat_shaman_robe.color.set(p.robe);
        if (matByName.mat_shaman_leather) matByName.mat_shaman_leather.color.set(p.leather);
        if (matByName.mat_shaman_wood) matByName.mat_shaman_wood.color.set(p.wood);
        if (matByName.mat_shaman_feather) matByName.mat_shaman_feather.color.set(p.feather);
        if (matByName.mat_shaman_metal) matByName.mat_shaman_metal.color.set(p.metal);
        if (matByName.mat_shaman_dark) matByName.mat_shaman_dark.color.set(p.dark);
        if (matByName.mat_shaman_glow) {
            matByName.mat_shaman_glow.color.set(g);
            setDayEmissive(matByName.mat_shaman_glow, g, 0.40);
            setNightEmissive(matByName.mat_shaman_glow, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matLeather));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const frontTabardGeo = makeCurvedPatch(0.14 * S, 0.22 * S, 0.016 * S, 1.8 / S, 0.5 / S, { oval: 0.25 });
    const frontTabard = makeMesh('shaman_loincloth_front', frontTabardGeo, matRobe);
    frontTabard.position.set(0, -0.09 * S, pelvisD * 0.5 + 0.012 * S);
    trunk.hipsPivot.add(frontTabard);
    frontTabardGeo.dispose();

    const rearTabardGeo = makeCurvedPatch(0.16 * S, 0.24 * S, 0.016 * S, 1.6 / S, 0.4 / S, { oval: 0.22 });
    const rearTabard = makeMesh('shaman_loincloth_rear', rearTabardGeo, matRobe);
    rearTabard.rotation.y = Math.PI;
    rearTabard.position.set(0, -0.10 * S, -(pelvisD * 0.5 + 0.014 * S));
    trunk.hipsPivot.add(rearTabard);
    rearTabardGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('shaman_torso_core', torsoSpec.makeTorsoGeo(), matDark));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 28, lapelFlare: 0.014 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('shaman_tunic', tunicGeo, matRobe)));
    tunicGeo.dispose();

    const ribHeights = [0.21 * S, 0.28 * S, 0.35 * S];
    for (let i = 0; i < ribHeights.length; i++) {
        const ribY = ribHeights[i];
        const ribGeo = makeConformedGarmentShell(torsoSpec, ribY - 0.016 * S, ribY + 0.016 * S, {
            isTrimBand: true, thickness: 0.012 * S
        });
        const ribMesh = markNamedPart(makeMesh(`shaman_rib_${i + 1}`, ribGeo, matBone));
        ribMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
        trunk.upperTorsoHost.add(ribMesh);
        ribGeo.dispose();
    }

    const sternumPos = torsoSpec.evalOuterSurfaceAt(0.28 * S, 0, 0.004 * S);
    const sternumGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.175 * S, 0.024 * S, 0.010 * S, 2, 2.4, 1.15), 0.10);
    const sternum = makeMesh('shaman_sternum', sternumGeo, matBone);
    sternum.position.set(sternumPos[0], trunk.toUpperTorsoY(sternumPos[1]), sternumPos[2]);
    trunk.upperTorsoHost.add(sternum);
    sternumGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.045 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('shaman_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 0, 0.006 * S);
    const buckleSkullGeo = makeRoundedBox(0.072 * S, 0.068 * S, 0.036 * S, 0.016 * S, 2, 2.5, 1.12);
    const buckleSkull = makeMesh('belt_skull_medallion', buckleSkullGeo, matBone);
    buckleSkull.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleSkull);
    buckleSkullGeo.dispose();

    for (const sgn of [-1, 1]) {
        const bEye = makeMesh(`belt_skull_eye_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.009 * S, 8, 6), matGlow, false);
        bEye.position.set(bucklePos[0] + sgn * 0.016 * S, bucklePos[1] + 0.006 * S, bucklePos[2] + 0.015 * S);
        trunk.torsoPivot.add(bEye);
    }

    const bandolierStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, Math.PI * 0.36, 0.012 * S);
    const bandolierEnd = torsoSpec.evalOuterSurfaceAt(0.09 * S, -Math.PI * 0.34, 0.012 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, bandolierStart, bandolierEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.022 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S
    });
    const bandolier = markNamedPart(makeMesh('shaman_bandolier', bandolierGeo, matLeather));
    trunk.torsoPivot.add(bandolier);
    bandolierGeo.dispose();

    const charmAngles = [0.22 * Math.PI, 0.06 * Math.PI, -0.10 * Math.PI];
    const charmYs = [0.34 * S, 0.25 * S, 0.17 * S];
    for (let i = 0; i < 3; i++) {
        const cPos = torsoSpec.evalOuterSurfaceAt(charmYs[i], charmAngles[i], 0.016 * S);
        const fangGeo = makeLatheProfile([
            [0, -0.026 * S], [0.008 * S, -0.008 * S], [0.012 * S, 0.014 * S], [0, 0.020 * S]
        ], 8);
        const fang = makeMesh(`bandolier_fang_${i + 1}`, fangGeo, i === 1 ? matMetal : matBone);
        fang.position.set(cPos[0], cPos[1], cPos[2]);
        fang.rotation.z = -0.35 + i * 0.08;
        trunk.torsoPivot.add(fang);
        fangGeo.dispose();
    }

    const gourdPos = torsoSpec.evalOuterSurfaceAt(0.06 * S, Math.PI * 0.44, 0.018 * S);
    const gourdGeo = makeLatheProfile([
        [0, -0.048 * S], [0.032 * S, -0.040 * S], [0.038 * S, -0.014 * S],
        [0.018 * S, 0.014 * S], [0.024 * S, 0.034 * S], [0.012 * S, 0.048 * S], [0, 0.052 * S]
    ], 12);
    const hipGourd = makeMesh('hip_fetish_gourd', gourdGeo, matWood);
    hipGourd.position.set(gourdPos[0], gourdPos[1], gourdPos[2]);
    hipGourd.rotation.z = 0.24;
    trunk.torsoPivot.add(hipGourd);
    gourdGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(L.rNeck * 0.92, L.rNeck * 1.04, 0.115 * S, 12), matBone);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    for (let i = 0; i < 2; i++) {
        const vRing = makeMesh(`neck_vertebra_${i + 1}`, new THREE.TorusGeometry(L.rNeck * 1.08, 0.010 * S, 6, 12), matBone);
        vRing.rotation.x = Math.PI * 0.5;
        vRing.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.004 * S + i * 0.026 * S), 0);
        trunk.upperTorsoHost.add(vRing);
    }

    const collarPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const rCol = 0.088 * S;
        collarPts.push([Math.sin(a) * rCol, trunk.toUpperTorsoY(L.torsoH - 0.012 * S - Math.cos(a) * 0.016 * S), Math.cos(a) * rCol]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.014 * S, 24, 8, { closed: true });
    trunk.upperTorsoHost.add(makeMesh('shaman_tooth_collar', collarGeo, matLeather));
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('shaman_skull_head', makeVinylHead(L.headH, 20), matBone));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    mountSurfaceDecal('decal_forehead_rune', headMesh, skullRuneDecal, [0.115 * S, 0.115 * S], {
        face: '+z', offsetUV: [0, 0.072 * S], surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.headPivot
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sockRimGeo = new THREE.TorusGeometry(L.rEye * 1.18, 0.009 * S, 8, 16);
        const sockRim = makeMesh(`skull_eye_socket_${tag}`, sockRimGeo, matDark, false);
        snapToSurface(sockRim, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -0.003 * S });
        sockRimGeo.dispose();

        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: L.rEye, irisColor: glowHex, scleraColor: pal.dark,
            pupilShape: 'slit', highlightStyle: 'star', showLash: false, showEyelid: false, skinMat: matBone
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22 });
    }

    const nosePt = evalVinylHeadPoint(L.headH, 0, -15, -0.004 * S);
    const noseCavGeo = makeRoundedBox(0.032 * S, 0.044 * S, 0.022 * S, 0.009 * S, 2, 2.2, 0.58);
    const noseCav = makeMesh('skull_nasal_cavity', noseCavGeo, matDark, false);
    noseCav.position.set(nosePt[0], L.headH * 0.46 + nosePt[1], nosePt[2]);
    trunk.headPivot.add(noseCav);
    noseCavGeo.dispose();

    for (let i = -2; i <= 2; i++) {
        const az = i * 9.5;
        const toothPt = evalVinylHeadPoint(L.headH, az, -31, 0.004 * S);
        const toothGeo = makeRoundedBox(0.018 * S, 0.034 * S, 0.016 * S, 0.005 * S, 2, 2.2, 0.92);
        const tooth = makeMesh(`skull_tooth_${i + 3}`, toothGeo, matBone);
        tooth.position.set(toothPt[0], L.headH * 0.46 + toothPt[1], toothPt[2]);
        tooth.rotation.y = (az * Math.PI) / 180;
        trunk.headPivot.add(tooth);
        toothGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matBone, lip: matDark }, {
        headH: L.headH, noseStyle: 'none', mouthStyle: 'stoic_line'
    });

    if (headgearStyle === 'antler_crown') {
        const bandPts = [];
        for (let i = 0; i < 16; i++) {
            const az = (i / 16) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 29, 0.010 * S);
            bandPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.018 * S, 28, 8, { closed: true });
        trunk.headPivot.add(markNamedPart(makeMesh('shaman_crown_band', bandGeo, matWood)));
        bandGeo.dispose();

        const crownFront = evalVinylHeadPoint(L.headH, 0, 32, 0.020 * S);
        const crownGemFrame = makeMesh('crown_talisman_frame', makeRoundedBox(0.056 * S, 0.068 * S, 0.026 * S, 0.010 * S, 2, 2.4, 0.85), matMetal);
        crownGemFrame.position.set(crownFront[0], L.headH * 0.46 + crownFront[1], crownFront[2]);
        trunk.headPivot.add(crownGemFrame);

        const crownGemGeo = makeLatheProfile([
            [0, -0.022 * S], [0.016 * S, 0], [0, 0.026 * S]
        ], 8);
        const crownGem = makeMesh('crown_talisman_gem', crownGemGeo, matGlow, false);
        crownGem.position.set(crownFront[0], L.headH * 0.46 + crownFront[1], crownFront[2] + 0.012 * S);
        trunk.headPivot.add(crownGem);
        crownGemGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const basePt = evalVinylHeadPoint(L.headH, sgn * 44, 42, -0.008 * S);
            const bx = basePt[0];
            const by = L.headH * 0.46 + basePt[1];
            const bz = basePt[2];
            const mainAntlerGeo = makeTaperedTube([
                [bx, by, bz],
                [bx + sgn * 0.08 * S, by + 0.08 * S, bz - 0.02 * S],
                [bx + sgn * 0.16 * S, by + 0.17 * S, bz - 0.05 * S],
                [bx + sgn * 0.13 * S, by + 0.28 * S, bz - 0.02 * S]
            ], [0.022 * S, 0.017 * S, 0.012 * S, 0.005 * S], 14, 8);
            trunk.headPivot.add(markNamedPart(makeMesh(`shaman_antler_${tag}`, mainAntlerGeo, matBone)));
            mainAntlerGeo.dispose();

            const tineGeo = makeTaperedTube([
                [bx + sgn * 0.11 * S, by + 0.11 * S, bz - 0.03 * S],
                [bx + sgn * 0.18 * S, by + 0.14 * S, bz + 0.04 * S],
                [bx + sgn * 0.21 * S, by + 0.21 * S, bz + 0.06 * S]
            ], [0.013 * S, 0.009 * S, 0.004 * S], 10, 6);
            trunk.headPivot.add(makeMesh(`shaman_antler_tine_${tag}`, tineGeo, matBone));
            tineGeo.dispose();
        }

        const fBase = evalVinylHeadPoint(L.headH, 58, 30, 0.012 * S);
        for (let i = 0; i < 2; i++) {
            const featherGeo = makeTaperedTube([
                [fBase[0], L.headH * 0.46 + fBase[1], fBase[2]],
                [fBase[0] + (0.045 + i * 0.025) * S, L.headH * 0.46 + fBase[1] - (0.04 + i * 0.03) * S, fBase[2] - 0.025 * S],
                [fBase[0] + (0.065 + i * 0.035) * S, L.headH * 0.46 + fBase[1] - (0.12 + i * 0.04) * S, fBase[2] - 0.045 * S]
            ], [0.008 * S, 0.018 * S, 0.004 * S], 10, 6, { profile: 'ribbon', aspect: 0.35 });
            trunk.headPivot.add(makeMesh(`crown_feather_${i + 1}`, featherGeo, matFeather));
            featherGeo.dispose();
        }
    } else if (headgearStyle === 'ritual_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', faceOpenHalfWDeg: 56, faceTopElevDeg: 34,
            browPeak: 0.032 * S, browOverhang: 0.024 * S, tailLength: 0.18 * S, tailDroop: 0.09 * S
        });
        const hoodMesh = markNamedPart(makeMesh('shaman_ritual_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const hBase = evalVinylHeadPoint(L.headH, sgn * 42, 46, 0.008 * S);
            const miniHornGeo = makeTaperedTube([
                [hBase[0], L.headH * 0.46 + hBase[1], hBase[2]],
                [hBase[0] + sgn * 0.065 * S, L.headH * 0.46 + hBase[1] + 0.055 * S, hBase[2] + 0.015 * S],
                [hBase[0] + sgn * 0.085 * S, L.headH * 0.46 + hBase[1] + 0.125 * S, hBase[2] - 0.010 * S]
            ], [0.018 * S, 0.012 * S, 0.004 * S], 10, 8);
            trunk.headPivot.add(makeMesh(`hood_horn_${tag}`, miniHornGeo, matBone));
            miniHornGeo.dispose();
        }
    } else {
        const crestBandPts = [];
        for (let i = 0; i < 16; i++) {
            const az = (i / 16) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 30, 0.008 * S);
            crestBandPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        const crestBandGeo = makeTaperedTube(crestBandPts, 0.015 * S, 24, 8, { closed: true });
        trunk.headPivot.add(markNamedPart(makeMesh('shaman_crest_band', crestBandGeo, matLeather)));
        crestBandGeo.dispose();

        const crestEl = [54, 72, 90, 68, 46];
        const crestAz = [0, 0, 180, 180, 180];
        for (let i = 0; i < crestEl.length; i++) {
            const p0 = evalVinylHeadPoint(L.headH, crestAz[i], crestEl[i], -0.006 * S);
            const p1 = evalVinylHeadPoint(L.headH, crestAz[i], crestEl[i], 0.115 * S);
            const plumeGeo = makeTaperedTube([
                [p0[0], L.headH * 0.46 + p0[1], p0[2]],
                [p1[0], L.headH * 0.46 + p1[1] + 0.02 * S, p1[2] - 0.03 * S]
            ], [0.012 * S, 0.022 * S, 0.004 * S], 8, 6, { profile: 'blade_lock', widthHint: [1, 0, 0] });
            trunk.headPivot.add(makeMesh(`shaman_crest_plume_${i + 1}`, plumeGeo, i % 2 === 0 ? matFeather : matBone));
            plumeGeo.dispose();
        }
    }

    const totemGroup = trunk.upperTorsoHost;
    const totemBaseY = trunk.toUpperTorsoY(L.torsoH * 0.56);
    const totemTopLocalY = trunk.toUpperTorsoY(L.totemTopY + 0.18 * S);
    const totemZ = L.totemBackZ;

    const spinePostGeo = makeTaperedTube([
        [0, totemBaseY - 0.14 * S, -L.torsoD * 0.44],
        [0, totemBaseY, totemZ + 0.02 * S],
        [0, totemTopLocalY, totemZ]
    ], [0.020 * S, 0.018 * S, 0.014 * S], 12, 8);
    totemGroup.add(markNamedPart(makeMesh('back_totem_post', spinePostGeo, matWood)));
    spinePostGeo.dispose();

    const crossBarGeo = makeTaperedTube([
        [-0.20 * S, totemTopLocalY - 0.05 * S, totemZ + 0.015 * S],
        [0, totemTopLocalY - 0.03 * S, totemZ],
        [0.20 * S, totemTopLocalY - 0.05 * S, totemZ + 0.015 * S]
    ], [0.012 * S, 0.018 * S, 0.012 * S], 10, 8);
    totemGroup.add(makeMesh('back_totem_crossbar', crossBarGeo, matWood));
    crossBarGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.085 * S, 0.012 * S, 8, 18);
    const totemRing = markNamedPart(makeMesh('back_totem_ring', ringGeo, matBone));
    totemRing.position.set(0, totemTopLocalY + 0.055 * S, totemZ);
    totemGroup.add(totemRing);
    ringGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, totemTopLocalY + 0.055 * S, totemZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.9 }
    });
    const coreCrystalGeo = makeLatheProfile([
        [0, -0.044 * S], [0.024 * S, -0.006 * S], [0.020 * S, 0.018 * S], [0, 0.048 * S]
    ], 8);
    const coreCrystal = markNamedPart(makeMesh('totem_spirit_core', coreCrystalGeo, matGlow, false));
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    makeStrutBetween('totem_core_prong_top', [0, 0.040 * S, 0], [0, 0.082 * S, 0], 0.005 * S, matMetal, { parent: corePivot, embed: 0.008 * S });
    makeStrutBetween('totem_core_prong_bot', [0, -0.038 * S, 0], [0, -0.082 * S, 0], 0.005 * S, matMetal, { parent: corePivot, embed: 0.008 * S });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const charmGeo = makeLatheProfile([
            [0, -0.052 * S], [0.014 * S, -0.026 * S], [0.018 * S, 0.006 * S], [0, 0.022 * S]
        ], 8);
        const charm = makeMesh(`back_totem_charm_${tag}`, charmGeo, matFeather);
        charm.position.set(sgn * 0.175 * S, totemTopLocalY - 0.115 * S, totemZ + 0.015 * S);
        totemGroup.add(charm);
        charmGeo.dispose();
        makeStrutBetween(`totem_charm_cord_${tag}`,
            [sgn * 0.175 * S, totemTopLocalY - 0.045 * S, totemZ + 0.015 * S],
            [sgn * 0.175 * S, totemTopLocalY - 0.095 * S, totemZ + 0.015 * S],
            0.005 * S, matLeather, { parent: totemGroup, embed: 0.006 * S }
        );
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matBone, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.052 * S, rJoint: 0.044 * S, rEnd: 0.038 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 21, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const armWrapGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.18, yEndFrac: 0.72, clearance: 0.013 * S, flareTop: 0.006 * S, flareBot: 0.006 * S });
        arm.upperAttachFrame.add(makeMesh(`arm_wrap_${side}`, armWrapGeo, matRobe));
        armWrapGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.24, yEndFrac: 0.84, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, bracerGeo, matLeather));
        bracerGeo.dispose();

        const wristRing = makeMesh(`wrist_ring_${side}`, new THREE.TorusGeometry(0.046 * S, 0.008 * S, 6, 12), matMetal);
        wristRing.rotation.x = Math.PI * 0.5;
        wristRing.position.set(0, -L.lowerArmLen * 0.82, 0);
        arm.lowerAttachFrame.add(wristRing);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matBone, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const cordRing = makeMesh(`shoulder_cord_${side}`, new THREE.TorusGeometry(0.062 * S, 0.012 * S, 6, 12), matLeather);
            cordRing.rotation.y = Math.PI * 0.5;
            cordRing.position.set(sgn * (L.shoulderHalfW - 0.010 * S), trunk.toUpperTorsoY(L.shoulderLocalY), 0);
            trunk.upperTorsoHost.add(cordRing);
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.13 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.14 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.14 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, side === 'l' ? matBone : matLeather));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (side === 'l' || pauldronsTier >= 3) {
                const hornGeo = makeTaperedTube([
                    [sgn * (pW * 0.36), 0.028 * S, 0],
                    [sgn * (pW * 0.64), 0.072 * S, -0.015 * S],
                    [sgn * (pW * 0.56), 0.128 * S, -0.025 * S]
                ], [0.018 * S, 0.012 * S, 0.004 * S], 10, 6);
                pPivot.add(makeMesh(`pauldron_horn_${side}`, hornGeo, matBone));
                hornGeo.dispose();
            }

            if (pauldronsTier >= 3) {
                const trimGeo = makeCurvedPatch(pW * 0.82, 0.105 * S, 0.016 * S, 2.5 / Math.max(0.05, pW), 1.2 / Math.max(0.05, 0.11 * S), { oval: 0.68 });
                const trimMesh = makeMesh(`pauldron_crest_${side}`, trimGeo, matMetal);
                trimMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
                trimMesh.position.set(sgn * (pW * 0.38), 0.040 * S, 0);
                pPivot.add(trimMesh);
                trimGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matBone, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.064 * S, rJoint: 0.052 * S, rEnd: 0.044 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const thighWrapGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.12, yEndFrac: 0.78, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        leg.upperAttachFrame.add(makeMesh(`thigh_wrap_${side}`, thighWrapGeo, matRobe));
        thighWrapGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matWood, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    buildHumanoidScarf(torsoSpec, trunk, matRobe, {
        scale: S, side: 'l', tasselMat: matMetal, tailLen: 0.36 * S
    });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.56], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.52, 0.04 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.96, trunk.toUpperTorsoY(L.shoulderLocalY + 0.09 * S), 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_shaman_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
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