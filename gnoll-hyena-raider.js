// Asset: gnoll_hyena_raider | Pack: character_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'gnoll_hyena_raider',
    name: 'Gnoll Hyena Raider',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'gnoll', 'hyena', 'beastkin', 'raider', 'monster', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'savanna_spotted', options: ['savanna_spotted', 'ash_pack', 'blood_moon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.14, min: 0.96, max: 1.28, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'bone_crest', options: ['mohawk_mane', 'bone_crest', 'raider_helm'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Savanna Raider', values: { colorway: 'savanna_spotted', accentColor: '', buildWidth: 1.14, pauldronsTier: 2, headgearStyle: 'bone_crest', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lean Scavenger', values: { colorway: 'savanna_spotted', accentColor: '', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'mohawk_mane', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Alpha Warlord', values: { colorway: 'ash_pack', accentColor: '', buildWidth: 1.28, pauldronsTier: 3, headgearStyle: 'raider_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Blood Moon Stalker', values: { colorway: 'blood_moon', accentColor: '#FF9E2C', buildWidth: 1.14, pauldronsTier: 2, headgearStyle: 'raider_helm', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ash Pack Bruiser', values: { colorway: 'ash_pack', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 3, headgearStyle: 'mohawk_mane', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['gnoll_cleaver_axe', 'bone_spiked_buckler', 'savanna_raider_totem', 'hyena_pack_hound'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeVinylHead, makeHelmetShell, mountPivotAtLocal, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle, evalVinylHeadPoint,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['savanna_spotted', 'ash_pack', 'blood_moon'], 'savanna_spotted');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.96, 1.28, 1.14);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['mohawk_mane', 'bone_crest', 'raider_helm'], 'bone_crest');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        savanna_spotted: { fur: '#C49662', mane: '#3B2820', leather: '#5A3A22', cloth: '#B54634', bone: '#EDE2CC', iron: '#464E59', brass: '#D4A24C', glow: '#FF9E2C' },
        ash_pack: { fur: '#8A847C', mane: '#262A34', leather: '#45382E', cloth: '#4F6950', bone: '#E0D9CA', iron: '#3E4652', brass: '#C29B56', glow: '#00E5FF' },
        blood_moon: { fur: '#6B4C4F', mane: '#251D26', leather: '#3D2422', cloth: '#8F2D46', bone: '#E6D4C2', iron: '#3A3E4A', brass: '#C98A42', glow: '#FF3B6B' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.savanna_spotted;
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
        soleH: 0.044 * S
    });

    const matFur = makeMat('mat_gnoll_fur', 'organic_skin', { color: pal.fur, roughness: 0.48, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matMane = makeMat('mat_gnoll_mane', 'primary_surface', { color: pal.mane, roughness: 0.50, metalness: 0.04, aoBottom: 0.72 });
    const matLeather = makeMat('mat_gnoll_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_gnoll_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matBone = makeMat('mat_gnoll_bone', 'stone_mineral', { color: pal.bone, roughness: 0.88, metalness: 0.02, microKind: 'horn_bone' });
    const matIron = makeMat('mat_gnoll_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30 });
    const matBrass = makeMat('mat_gnoll_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matGlow = makeMat('mat_gnoll_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const matShieldDecal = makeCanvasDecal('mat_gnoll_pack_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B2820';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#EDE2CC';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.20);
        ctx.lineTo(w * 0.68, h * 0.44);
        ctx.lineTo(w * 0.58, h * 0.78);
        ctx.lineTo(w * 0.42, h * 0.78);
        ctx.lineTo(w * 0.32, h * 0.44);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#EDE2CC';
        ctx.beginPath();
        ctx.arc(w * 0.42, h * 0.46, w * 0.06, 0, Math.PI * 2);
        ctx.arc(w * 0.58, h * 0.46, w * 0.06, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#EDE2CC';
        ctx.lineWidth = w * 0.036;
        for (const sx of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(w * (0.5 + sx * 0.14), h * 0.64);
            ctx.lineTo(w * (0.5 + sx * 0.08), h * 0.74);
            ctx.stroke();
        }
    }, { size: 256, clipCircle: true, roughness: 0.78, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.savanna_spotted;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gnoll_fur) matByName.mat_gnoll_fur.color.set(p.fur);
        if (matByName.mat_gnoll_mane) matByName.mat_gnoll_mane.color.set(p.mane);
        if (matByName.mat_gnoll_leather) matByName.mat_gnoll_leather.color.set(p.leather);
        if (matByName.mat_gnoll_cloth) matByName.mat_gnoll_cloth.color.set(p.cloth);
        if (matByName.mat_gnoll_bone) matByName.mat_gnoll_bone.color.set(p.bone);
        if (matByName.mat_gnoll_iron) matByName.mat_gnoll_iron.color.set(p.iron);
        if (matByName.mat_gnoll_brass) matByName.mat_gnoll_brass.color.set(p.brass);
        if (matByName.mat_gnoll_glow) {
            matByName.mat_gnoll_glow.color.set(g);
            setDayEmissive(matByName.mat_gnoll_glow, g, 0.25);
            setNightEmissive(matByName.mat_gnoll_glow, g, 1.40);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const loinGeo = makeRoundedBox(pelvisW * 0.54, 0.18 * S, 0.034 * S, 0.010 * S, 2, 2.3, 0.78);
    const loinFlap = makeMesh('raider_loincloth_front', loinGeo, matCloth);
    loinFlap.position.set(0, -0.055 * S, pelvisD * 0.46);
    loinFlap.rotation.x = -0.10;
    trunk.hipsPivot.add(loinFlap);
    loinGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('gnoll_torso', torsoSpec.makeTorsoGeo(), matFur));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, L.torsoH * 0.92, {
        clearance: 0.013 * S, thickness: 0.015 * S, openFrontDeg: 68, lapelFlare: 0.014 * S, hemFlare: 0.020 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('raider_leather_vest', vestGeo, matLeather)));
    vestGeo.dispose();

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.92, 0.02 * S],
        [-L.torsoW * 0.42, 0.10 * S, 0.02 * S],
        { mode: 'cross_chest', inBackMountSpace: false, clearance: 0.018 * S, strapWidth: 0.046 * S, strapThick: 0.012 * S }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('raider_trophy_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const t = 0.28 + i * 0.22;
        const yTooth = L.torsoH * (0.34 + t * 0.46);
        const angTooth = (0.48 - t * 0.96);
        const pTooth = torsoSpec.evalOuterSurfaceAt(yTooth, angTooth, 0.018 * S);
        const fangGeo = makeTaperedTube([[0, 0, 0], [0, -0.022 * S, 0.014 * S], [0, -0.046 * S, 0.008 * S]], [0.009 * S, 0.006 * S, 0.002 * S], 6, 8);
        const fangMesh = makeMesh(`bandolier_fang_${i}`, fangGeo, matBone);
        fangMesh.position.set(pTooth[0], pTooth[1], pTooth[2]);
        fangMesh.rotation.z = -0.35 + i * 0.14;
        trunk.torsoPivot.add(fangMesh);
        fangGeo.dispose();
    }

    const charmPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, 0.12, 0.020 * S);
    const charmRing = makeMesh('chest_war_charm_frame', new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 14), matBrass);
    charmRing.position.set(charmPos[0], charmPos[1], charmPos[2]);
    trunk.torsoPivot.add(charmRing);
    const charmCore = makeMesh('chest_war_charm_gem', new THREE.OctahedronGeometry(0.014 * S, 0), matGlow, false);
    charmCore.position.set(charmPos[0], charmPos[1], charmPos[2] + 0.004 * S);
    trunk.torsoPivot.add(charmCore);

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('raider_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.004 * S);
    const buckleFrame = makeMesh('raider_belt_buckle', makeRoundedBox(0.072 * S, 0.060 * S, 0.024 * S, 0.008 * S, 2, 2.5), matIron);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    const buckleGem = makeMesh('raider_belt_rune', makeRoundedBox(0.032 * S, 0.030 * S, 0.016 * S, 0.005 * S, 2, 2.5), matGlow, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(buckleGem);

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.46, 0.010 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.092 * S, 0.082 * S, 0.018 * S, 2, 2.3, 0.92);
    const pouchMesh = makeMesh('hip_trophy_pouch_l', pouchGeo, matLeather);
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.z = 0.14;
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();
    const pouchClasp = makeMesh('hip_pouch_clasp_l', makeRoundedBox(0.020 * S, 0.024 * S, 0.022 * S, 0.004 * S, 2, 2.4), matBrass);
    pouchClasp.position.set(pouchPos[0] + 0.032 * S, pouchPos[1] + 0.012 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);

    const backSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.62, 0.006 * S);
    const rShield = 0.115 * S;
    const shieldGeo = new THREE.CylinderGeometry(rShield, rShield * 0.96, 0.028 * S, 18);
    const shieldMesh = markNamedPart(makeMesh('back_trophy_shield', shieldGeo, matIron));
    shieldMesh.rotation.x = -Math.PI * 0.5;
    shieldMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.62), -(backSlice.rz + 0.016 * S));
    trunk.upperTorsoHost.add(shieldMesh);
    mountSurfaceDecal('back_emblem_decal', shieldMesh, matShieldDecal, [rShield * 1.72, rShield * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });
    for (const sgn of [-1, 1]) {
        const tuskGeo = makeTaperedTube(
            [[0, 0, 0], [sgn * 0.075 * S, 0.065 * S, -0.025 * S], [sgn * 0.125 * S, 0.155 * S, -0.015 * S]],
            [0.016 * S, 0.011 * S, 0.003 * S], 8, 8
        );
        const tuskMesh = makeMesh(`back_trophy_tusk_${sgn > 0 ? 'l' : 'r'}`, tuskGeo, matBone);
        tuskMesh.position.set(sgn * 0.04 * S, trunk.toUpperTorsoY(L.torsoH * 0.64), -(backSlice.rz + 0.008 * S));
        trunk.upperTorsoHost.add(tuskMesh);
        tuskGeo.dispose();
    }

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.035 * S, -(pelvisD * 0.42)], {
        role: 'tail_base', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-40, 40] }
    });
    const tailRig = makeSkinnedTube('gnoll_tail', [
        [0, 0, 0],
        [0, -0.025 * S, -0.11 * S],
        [0, -0.095 * S, -0.22 * S],
        [0, -0.145 * S, -0.32 * S]
    ], [0.036 * S, 0.032 * S, 0.026 * S, 0.016 * S], matFur, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 14, radialSeg: 10
    });
    for (const b of tailRig.bones) {
        registerJoint(b, { role: 'tail_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 28], y: [-35, 35] } });
    }
    const tailTuftGeo = makeSmoothBlob(0.034 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.0, scaleX: 0.85, scaleY: 0.90, scaleZ: 1.45, seed: 19 });
    const tailTuft = makeMesh('gnoll_tail_tuft', tailTuftGeo, matMane);
    tailTuft.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2] - 0.01 * S);
    tailRig.tipBone.add(tailTuft);
    tailTuftGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.058 * S, 0.066 * S, 0.115 * S, 12), matFur);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const ruffGeo = new THREE.TorusGeometry(0.088 * S, 0.030 * S, 10, 18);
    const ruffMesh = makeMesh('gnoll_neck_ruff', ruffGeo, matMane);
    ruffMesh.rotation.x = Math.PI * 0.5 + 0.12;
    ruffMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.008 * S), -0.008 * S);
    trunk.upperTorsoHost.add(ruffMesh);
    ruffGeo.dispose();

    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('gnoll_head', makeVinylHead(L.headH, 20), matFur));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: glowHex, pupilShape: 'slit', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.fur, skinMat: matFur
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -3, normalOffset: -rEye * 0.22 });
    }

    const faceRes = buildHumanoidFacialFeatures(
        headMesh, trunk.headPivot,
        { skin: matFur, nose: matMane, lip: matMane, teeth: matBone },
        { headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle }
    );
    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, -0.01 * S, 0.14 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 66, 46, -0.014 * S);
        const earPivot = mountPivotAtLocal(`ear_${tag}_pivot`, trunk.headPivot, [earAnchor[0], earAnchor[1] + headCenterY, earAnchor[2]], {
            role: 'ear_twitch', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 20], z: [-25, 25] }
        });
        const outerEarGeo = makeRoundedBox(0.088 * S, 0.118 * S, 0.036 * S, 0.032 * S, 2, 2.5, 0.88);
        const outerEar = makeMesh(`gnoll_ear_outer_${tag}`, outerEarGeo, matFur);
        outerEar.position.set(sgn * 0.022 * S, 0.044 * S, 0);
        outerEar.rotation.set(-0.10, sgn * 0.34, -sgn * 0.32);
        earPivot.add(outerEar);
        outerEarGeo.dispose();

        const innerEarGeo = makeRoundedBox(0.056 * S, 0.082 * S, 0.018 * S, 0.016 * S, 2, 2.4, 0.85);
        const innerEar = makeMesh(`gnoll_ear_inner_${tag}`, innerEarGeo, matMane);
        innerEar.position.set(sgn * 0.020 * S, 0.042 * S, 0.014 * S);
        innerEar.rotation.set(-0.10, sgn * 0.34, -sgn * 0.32);
        earPivot.add(innerEar);
        innerEarGeo.dispose();

        if (sgn > 0) {
            const earRing = makeMesh('gnoll_ear_ring_l', new THREE.TorusGeometry(0.022 * S, 0.005 * S, 8, 14), matBrass);
            earRing.position.set(0.060 * S, 0.052 * S, 0.012 * S);
            earRing.rotation.y = Math.PI * 0.4;
            earPivot.add(earRing);
        }
    }

    if (headgearStyle === 'raider_helm') {
        const hairUnder = buildStylizedHairstyle(L.headH, 'mohawk', matMane, { underHelmet: true, hasTail: true, claspMat: matBrass });
        hairUnder.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hairUnder.group);

        const helmCfg = { style: 'combat_helm', faceOpenHalfWDeg: 56, chinGuard: false, browPeak: 0.022 * S, crownRidge: 0.020 * S };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.14);
        const helmMesh = markNamedPart(makeMesh('gnoll_raider_helm', helmGeo, matIron));
        helmMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const bossPt = evalVinylHeadPoint(L.headH, 0, 52, 0.036 * S);
        const helmBoss = makeMesh('helm_brow_boss', makeRoundedBox(0.054 * S, 0.042 * S, 0.024 * S, 0.008 * S, 2, 2.4), matBrass);
        helmBoss.position.set(bossPt[0], bossPt[1] + headCenterY, bossPt[2]);
        trunk.headPivot.add(helmBoss);

        for (const sgn of [-1, 1]) {
            const hornStart = evalVinylHeadPoint(L.headH, sgn * 48, 56, 0.016 * S);
            const hornLenScale = sgn > 0 ? 1.0 : 0.72;
            const hornGeo = makeTaperedTube([
                [0, 0, 0],
                [sgn * 0.065 * S * hornLenScale, 0.055 * S * hornLenScale, 0.035 * S],
                [sgn * 0.095 * S * hornLenScale, 0.135 * S * hornLenScale, 0.065 * S]
            ], [0.024 * S, 0.016 * S, 0.005 * S], 8, 8);
            const hornMesh = makeMesh(`helm_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matBone);
            hornMesh.position.set(hornStart[0], hornStart[1] + headCenterY, hornStart[2]);
            trunk.headPivot.add(hornMesh);
            hornGeo.dispose();
        }
    } else {
        const mohawk = buildStylizedHairstyle(L.headH, 'mohawk', matMane, { hasTail: true, claspMat: matBrass });
        mohawk.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(mohawk.group);

        if (headgearStyle === 'bone_crest') {
            const browPt = evalVinylHeadPoint(L.headH, 0, 48, 0.020 * S);
            const crestPlateGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.16 * S, 0.062 * S, 0.020 * S, 4.2, 1.6, { oval: 0.55 }), 0.10);
            const crestPlate = markNamedPart(makeMesh('gnoll_bone_brow_crest', crestPlateGeo, matBone));
            crestPlate.position.set(browPt[0], browPt[1] + headCenterY, browPt[2]);
            crestPlate.rotation.x = -0.34;
            trunk.headPivot.add(crestPlate);
            crestPlateGeo.dispose();

            const crestGem = makeMesh('brow_crest_rivet', new THREE.OctahedronGeometry(0.014 * S, 0), matGlow, false);
            crestGem.position.set(browPt[0], browPt[1] + headCenterY + 0.004 * S, browPt[2] + 0.016 * S);
            trunk.headPivot.add(crestGem);

            const trophyHornStart = evalVinylHeadPoint(L.headH, -36, 56, 0.010 * S);
            const trophyHornGeo = makeTaperedTube([
                [0, 0, 0], [-0.048 * S, 0.048 * S, 0.028 * S], [-0.072 * S, 0.108 * S, 0.046 * S]
            ], [0.018 * S, 0.012 * S, 0.004 * S], 8, 8);
            const trophyHorn = makeMesh('brow_trophy_horn_r', trophyHornGeo, matBone);
            trophyHorn.position.set(trophyHornStart[0], trophyHornStart[1] + headCenterY, trophyHornStart[2]);
            trunk.headPivot.add(trophyHorn);
            trophyHornGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matFur, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const armBandGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.34, yEndFrac: 0.62, clearance: 0.013 * S, flareTop: 0.006 * S, flareBot: 0.006 * S });
        arm.upperAttachFrame.add(makeMesh(`armband_${side}`, armBandGeo, matLeather));
        armBandGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.20, yEndFrac: 0.84, clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, side === 'l' ? matIron : matLeather)));
        bracerGeo.dispose();

        const rStud = 0.011 * S;
        for (const yFrac of [0.36, 0.64]) {
            const stud = makeMesh(`bracer_stud_${side}_${yFrac > 0.5 ? 'b' : 'a'}`, new THREE.ConeGeometry(rStud, 0.022 * S, 6), matBrass);
            stud.position.set(sgn * 0.064 * S, -L.lowerArmLen * yFrac, 0);
            stud.rotation.z = -sgn * Math.PI * 0.5;
            arm.lowerAttachFrame.add(stud);
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matFur, {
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
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.132 * S * (0.86 + pauldronsTier * 0.12) * (side === 'l' ? 1.12 : 0.94);
            const pH = 0.140 * S * (side === 'l' ? 1.08 : 0.96);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.8 / Math.max(0.05, pW), 1.5 / Math.max(0.05, pH), { oval: 0.72 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, side === 'l' ? matBone : matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.32), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRim = makeMesh(`pauldron_rivet_${side}`, new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.018 * S, 8), matBrass);
            pRim.position.set(sgn * (pW * 0.34), 0.044 * S, 0);
            pRim.rotation.z = -sgn * 0.42;
            pPivot.add(pRim);

            if (pauldronsTier >= 3) {
                for (const zOff of [-0.032 * S, 0.032 * S]) {
                    const spikeGeo = makeTaperedTube([[0, 0, 0], [sgn * 0.035 * S, 0.055 * S, zOff * 0.4], [sgn * 0.055 * S, 0.105 * S, zOff * 0.6]], [0.015 * S, 0.010 * S, 0.003 * S], 6, 8);
                    const spikeMesh = makeMesh(`pauldron_spike_${side}_${zOff > 0 ? 'f' : 'b'}`, spikeGeo, matBone);
                    spikeMesh.position.set(sgn * (pW * 0.36), 0.036 * S, zOff);
                    pPivot.add(spikeMesh);
                    spikeGeo.dispose();
                }
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matFur, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const thighWrapGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.28, yEndFrac: 0.58, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        leg.upperAttachFrame.add(makeMesh(`thigh_wrap_${side}`, thighWrapGeo, side === 'r' ? matCloth : matLeather));
        thighWrapGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.088 * S, 0.078 * S, 0.018 * S, 5.2, 3.2, { oval: 0.70 }), 0.12);
        const kneeGuard = makeMesh(`knee_guard_${side}`, kneeGeo, matIron);
        kneeGuard.position.set(0, -0.01 * S, 0.064 * S);
        leg.lowerAttachFrame.add(kneeGuard);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matMane, hardware: matIron }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(backSlice.rz + 0.036 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.54, 0.02 * S, -0.02 * S], [0, Math.PI * 0.5, 0.22], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_gnoll_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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