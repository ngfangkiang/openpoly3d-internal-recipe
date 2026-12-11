// Asset: orc_necromancer | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: Vinyl-chibi Orc Necromancer with bone cuirass, hooded/crowned variants, dorsal soul-reliquary, and skinned coattail.

export const meta = {
    id: 'orc_necromancer',
    name: 'Orc Necromancer',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'orc', 'necromancer', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'blight_green', options: ['blight_green', 'ashen_wraith', 'crimson_ritual'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.22, min: 1.04, max: 1.34, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'hood', options: ['hood', 'bone_crown', 'bare'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Blight Hooded', values: { colorway: 'blight_green', accentColor: '', buildWidth: 1.22, pauldronsTier: 2, headgearStyle: 'hood', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lean Acolyte', values: { colorway: 'blight_green', accentColor: '', buildWidth: 1.04, pauldronsTier: 1, headgearStyle: 'bare', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Crimson Warlock', values: { colorway: 'crimson_ritual', accentColor: '', buildWidth: 1.34, pauldronsTier: 3, headgearStyle: 'bone_crown', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Wraith Ritual', values: { colorway: 'ashen_wraith', accentColor: '#00E5FF', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ashen Sovereign', values: { colorway: 'ashen_wraith', accentColor: '#FF3B6B', buildWidth: 1.16, pauldronsTier: 2, headgearStyle: 'bone_crown', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['skull_ritual_staff', 'bone_phylactery_grimoire', 'necromancer_soul_brazier', 'cursed_crypt_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHoodShell, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeBonePivot, makeOffsetGroup, bindAutoSkinByAxis,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['blight_green', 'ashen_wraith', 'crimson_ritual'], 'blight_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.04, 1.34, 1.22);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['hood', 'bone_crown', 'bare'], 'hood');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        blight_green: {
            skin: '#5F8B53', robe: '#2D273B', leather: '#4B3322', bone: '#E2D6BC',
            metal: '#4E5663', hair: '#262A34', gem: '#4DFF88', blush: '#7CA35E'
        },
        ashen_wraith: {
            skin: '#6F7D79', robe: '#252F3E', leather: '#352E2A', bone: '#D6D9DF',
            metal: '#647080', hair: '#232833', gem: '#00E5FF', blush: '#7D8E8C'
        },
        crimson_ritual: {
            skin: '#6B7A4A', robe: '#4A1F29', leather: '#3F251D', bone: '#E6D3B5',
            metal: '#A67A3C', hair: '#2A2226', gem: '#FF3B6B', blush: '#8A7652'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.blight_green;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.25 * S,
        pelvisD: 0.22 * S,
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
        pauldronsTier
    });

    const matSkin = makeMat('mat_orc_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matRobe = makeMat('mat_orc_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_orc_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBone = makeMat('mat_orc_bone', 'primary_surface', { color: pal.bone, roughness: 0.60, metalness: 0.02, microKind: 'horn_bone' });
    const matMetal = makeMat('mat_orc_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.28
    });
    const matHair = makeMat('mat_orc_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGem = makeMat('mat_orc_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.32, nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matGem, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.25] });

    const matSigilDecal = makeCanvasDecal('mat_orc_sigil_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.44;
        ctx.fillStyle = '#1E1A28';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = Math.max(4, w * 0.035);
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#E2D6BC';
        ctx.lineWidth = Math.max(3, w * 0.024);
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * rOut * 0.76;
            const py = cy + Math.sin(a) * rOut * 0.76;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#E2D6BC';
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('IX', cx, cy, w * 0.24);
    }, {
        size: 256, clipCircle: true, roughness: 0.42, metalness: 0.15,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.blight_green;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_orc_skin) matByName.mat_orc_skin.color.set(p.skin);
        if (matByName.mat_orc_robe) matByName.mat_orc_robe.color.set(p.robe);
        if (matByName.mat_orc_leather) matByName.mat_orc_leather.color.set(p.leather);
        if (matByName.mat_orc_bone) matByName.mat_orc_bone.color.set(p.bone);
        if (matByName.mat_orc_metal) matByName.mat_orc_metal.color.set(p.metal);
        if (matByName.mat_orc_hair) matByName.mat_orc_hair.color.set(p.hair);
        if (matByName.mat_orc_gem) {
            matByName.mat_orc_gem.color.set(g);
            setDayEmissive(matByName.mat_orc_gem, g, 0.32);
            setNightEmissive(matByName.mat_orc_gem, g, 1.45);
        }
        if (matByName.mat_orc_sigil_decal) {
            setDayEmissive(matByName.mat_orc_sigil_decal, g, 0.18);
            setNightEmissive(matByName.mat_orc_sigil_decal, g, 0.85);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisDepth = Math.max(hipSlice.rz * 2, L.pelvisD);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisDepth, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('orc_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const robeTunicGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 24, lapelFlare: 0.014 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('orc_robe_tunic', robeTunicGeo, matRobe)));
    robeTunicGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.52, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('orc_bone_cuirass', cuirassGeo, matBone));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.13 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('orc_waist_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 0, 0.004 * S);
    const skullBuckleGeo = makeRoundedBox(0.068 * S, 0.064 * S, 0.032 * S, 0.014 * S, 2, 2.3, 1.15);
    const skullBuckle = markNamedPart(makeMesh('belt_skull_buckle', skullBuckleGeo, matBone));
    skullBuckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(skullBuckle);
    skullBuckleGeo.dispose();

    const buckleGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0));
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1] + 0.012 * S, bucklePos[2] + 0.016 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.065 * S, 1.38, 0.006 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.088 * S, 0.048 * S, 0.014 * S, 2, 2.4, 0.92);
    const hipPouch = markNamedPart(makeMesh('hip_pouch_l', pouchGeo, matLeather));
    hipPouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    hipPouch.rotation.y = Math.PI * 0.44;
    trunk.torsoPivot.add(hipPouch);
    pouchGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.072 * S, 0.036 * S, 0.054 * S, 0.010 * S, 2, 2.4, 1.0);
    const pouchFlap = makeMesh('hip_pouch_flap_l', pouchFlapGeo, matRobe);
    pouchFlap.position.set(pouchPos[0] + 0.004 * S, pouchPos[1] + 0.030 * S, pouchPos[2]);
    pouchFlap.rotation.y = Math.PI * 0.44;
    trunk.torsoPivot.add(pouchFlap);
    pouchFlapGeo.dispose();

    const talismanPos = torsoSpec.evalOuterSurfaceAt(0.06 * S, -1.42, 0.006 * S);
    const talismanGeo = makeLatheProfile([
        [0, -0.048 * S], [0.018 * S, -0.025 * S], [0.024 * S, 0.010 * S],
        [0.016 * S, 0.036 * S], [0, 0.042 * S]
    ], 10);
    const hipTalisman = makeMesh('hip_talisman_r', talismanGeo, matBone);
    hipTalisman.position.set(talismanPos[0], talismanPos[1] - 0.02 * S, talismanPos[2]);
    hipTalisman.rotation.z = -0.18;
    trunk.torsoPivot.add(hipTalisman);
    talismanGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.95, 0.012 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.05, 0.012 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.016 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('ritual_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const corePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0.08, 0.014 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [
        corePos[0], trunk.toUpperTorsoY(corePos[1]), corePos[2]
    ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z' }
    });
    const phylFrameGeo = makeLatheProfile([
        [0, -0.012 * S], [0.042 * S, -0.010 * S], [0.046 * S, 0.008 * S],
        [0.034 * S, 0.016 * S], [0, 0.014 * S]
    ], 12);
    const phylFrame = markNamedPart(makeMesh('chest_phylactery_frame', phylFrameGeo, matMetal));
    phylFrame.rotation.x = Math.PI * 0.5;
    corePivot.add(phylFrame);
    phylFrameGeo.dispose();

    const phylGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)), 0.16);
    const phylGem = makeMesh('chest_phylactery_gem', phylGemGeo, matGem, false);
    phylGem.scale.set(0.85, 1.15, 0.65);
    phylGem.position.set(0, 0, 0.012 * S);
    corePivot.add(phylGem);
    phylGemGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.058 * S, 0.064 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.012 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, -0.024 * S], [0.082 * S, -0.022 * S], [0.098 * S, 0.012 * S],
        [0.088 * S, 0.034 * S], [0.068 * S, 0.028 * S], [0, 0.018 * S]
    ], 16);
    const neckCollar = markNamedPart(makeMesh('ritual_neck_collar', collarGeo, matRobe));
    neckCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.015 * S), -0.006 * S);
    trunk.upperTorsoHost.add(neckCollar);
    collarGeo.dispose();

    for (const [idx, angDeg] of [-145, -100, 100, 145].entries()) {
        const rad = (angDeg * Math.PI) / 180;
        const p0 = [Math.sin(rad) * 0.082 * S, trunk.toUpperTorsoY(L.torsoH - 0.005 * S), Math.cos(rad) * 0.082 * S - 0.006 * S];
        const p1 = [Math.sin(rad) * 0.118 * S, trunk.toUpperTorsoY(L.torsoH + 0.048 * S), Math.cos(rad) * 0.112 * S - 0.012 * S];
        const spikeGeo = makeTaperedTube([p0, p1], [0.013 * S, 0.003 * S], 6, 6);
        trunk.upperTorsoHost.add(makeMesh(`collar_bone_spike_${idx}`, spikeGeo, matBone));
        spikeGeo.dispose();
    }

    const headMesh = markNamedPart(makeMesh('orc_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit',
            highlightStyle: 'single', showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const b0 = evalVinylHeadPoint(L.headH, sgn * 10, 12, 0.004 * S);
        const b1 = evalVinylHeadPoint(L.headH, sgn * 26, 17, 0.005 * S);
        const b2 = evalVinylHeadPoint(L.headH, sgn * 38, 13, 0.002 * S);
        const browGeo = makeTaperedTube([
            [b0[0], b0[1] + L.headH * 0.46, b0[2]],
            [b1[0], b1[1] + L.headH * 0.46, b1[2]],
            [b2[0], b2[1] + L.headH * 0.46, b2[2]]
        ], [0.012 * S, 0.015 * S, 0.008 * S], 8, 6);
        trunk.headPivot.add(makeMesh(`orc_brow_${sgn > 0 ? 'l' : 'r'}`, browGeo, matSkin));
        browGeo.dispose();
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matSkin, teeth: matBone
    }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle === 'feral_snout' ? 'feral_snout' : 'feral_snout',
        mouthStyle: 'tusked_jaw'
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 86, -4, -0.012 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [
            earAnchor[0], earAnchor[1] + L.headH * 0.46, earAnchor[2]
        ], {
            role: 'ear_twitch', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-20, 20], z: [-18, 18] }
        });
        const earGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.055 * S, 0.018 * S, -0.016 * S],
            [sgn * 0.112 * S, 0.044 * S, -0.036 * S]
        ], [0.024 * S, 0.016 * S, 0.004 * S], 8, 8, { profile: 'ribbon', aspect: 0.55, normalHint: [0, 0, 1] });
        earPivot.add(makeMesh(`orc_ear_${side}`, earGeo, matSkin));
        earGeo.dispose();
        if (side === 'l') {
            const ringGeo = new THREE.TorusGeometry(0.014 * S, 0.0038 * S, 6, 12);
            const earRing = makeMesh('orc_ear_ring_l', ringGeo, matMetal, false);
            earRing.position.set(0.068 * S, 0.012 * S, -0.020 * S);
            earRing.rotation.y = Math.PI * 0.3;
            earPivot.add(earRing);
            ringGeo.dispose();
        }
    }

    if (headgearStyle === 'hood') {
        const hairUnder = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hairUnder.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairUnder.group);

        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', expand: 0.030 * S, wallThick: 0.016 * S,
            faceOpenHalfWDeg: 56, browPeak: 0.028 * S, tailLength: 0.14 * S, tailDroop: 0.06 * S
        });
        const hoodMesh = markNamedPart(makeMesh('necromancer_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const browPinGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
        const browPin = makeMesh('hood_brow_gem', browPinGeo, matGem, false);
        browPin.position.set(0, L.headH * 0.46 + 0.175 * S, L.headRz + 0.042 * S);
        trunk.headPivot.add(browPin);
        browPinGeo.dispose();
    } else if (headgearStyle === 'bone_crown') {
        const hairMohawk = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBone });
        hairMohawk.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairMohawk.group);

        const crownBandGeo = makeLatheProfile([
            [0.195 * S, -0.018 * S], [0.225 * S, -0.016 * S], [0.228 * S, 0.016 * S],
            [0.198 * S, 0.018 * S], [0.195 * S, -0.018 * S]
        ], 20, [1.02, 1.0, 0.96]);
        const crownBand = markNamedPart(makeMesh('bone_crown_band', crownBandGeo, matMetal));
        crownBand.position.set(0, L.headH * 0.46 + 0.125 * S, 0);
        crownBand.rotation.x = -0.14;
        trunk.headPivot.add(crownBand);
        crownBandGeo.dispose();

        for (const [idx, deg] of [-58, -28, 0, 28, 58].entries()) {
            const rad = (deg * Math.PI) / 180;
            const hSpike = idx === 2 ? 0.095 * S : (idx === 1 || idx === 3 ? 0.072 * S : 0.052 * S);
            const rBase = 0.215 * S;
            const p0 = [Math.sin(rad) * rBase, L.headH * 0.46 + 0.12 * S, Math.cos(rad) * rBase * 0.96];
            const p1 = [Math.sin(rad) * (rBase + 0.018 * S), L.headH * 0.46 + 0.12 * S + hSpike, Math.cos(rad) * (rBase + 0.018 * S) * 0.96];
            const prongGeo = makeTaperedTube([p0, p1], [0.014 * S, 0.003 * S], 6, 6);
            trunk.headPivot.add(makeMesh(`crown_bone_prong_${idx}`, prongGeo, matBone));
            prongGeo.dispose();
        }
        const crownGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0));
        const crownGem = makeMesh('crown_center_gem', crownGemGeo, matGem, false);
        crownGem.position.set(0, L.headH * 0.46 + 0.155 * S, 0.222 * S);
        trunk.headPivot.add(crownGem);
        crownGemGeo.dispose();
    } else {
        const hairKnot = buildStylizedHairstyle(L.headH, 'topknot', matHair, { hasTail: true, claspMat: matBone });
        hairKnot.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairKnot.group);
    }

    const rArmTop = 0.062 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: rArmTop, rJoint: 0.052 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.16, yEndFrac: 0.78,
            clearance: 0.013 * S, flareTop: 0.010 * S, flareBot: 0.008 * S
        });
        arm.upperAttachFrame.add(makeMesh(`sleeve_upper_${side}`, sleeveGeo, matRobe));
        sleeveGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.84,
            clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, bracerGeo, matLeather));
        bracerGeo.dispose();

        const splintGeo = makeRoundedBox(0.022 * S, L.lowerArmLen * 0.56, 0.016 * S, 0.005 * S, 2, 2.4);
        const splint = makeMesh(`bracer_bone_splint_${side}`, splintGeo, matBone);
        splint.position.set(sgn * 0.048 * S, -L.lowerArmLen * 0.48, 0.016 * S);
        arm.lowerAttachFrame.add(splint);
        splintGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const mW = 0.105 * S;
            const mGeo = makeCurvedPatch(mW, 0.105 * S, 0.018 * S, 2.6 / Math.max(0.05, mW), 1.4 / Math.max(0.05, 0.105 * S), { oval: 0.72 });
            const mantle = makeMesh(`shoulder_mantle_${side}`, mGeo, matLeather);
            mantle.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.36);
            mantle.position.set(sgn * (L.shoulderHalfW + 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.045 * S), 0);
            trunk.upperTorsoHost.add(mantle);
            mGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.012 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.88 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.14 * S, 0.024 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.14 * S), { oval: 0.70 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matMetal));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.36), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const boneCapGeo = makeCurvedPatch(pW * 0.78, 0.105 * S, 0.018 * S, 2.4 / Math.max(0.05, pW * 0.78), 1.3 / Math.max(0.05, 0.105 * S), { oval: 0.74 });
            const boneCap = makeMesh(`pauldron_bone_plate_${side}`, boneCapGeo, matBone);
            boneCap.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.38);
            boneCap.position.set(sgn * (pW * 0.32), 0.044 * S, 0);
            pPivot.add(boneCap);
            boneCapGeo.dispose();

            if (pauldronsTier >= 3) {
                const tuskGeo = makeTaperedTube([
                    [sgn * (pW * 0.28), 0.045 * S, 0],
                    [sgn * (pW * 0.56), 0.115 * S, -0.015 * S],
                    [sgn * (pW * 0.44), 0.175 * S, -0.024 * S]
                ], [0.018 * S, 0.011 * S, 0.003 * S], 8, 8);
                pPivot.add(makeMesh(`pauldron_tusk_${side}`, tuskGeo, matBone));
                tuskGeo.dispose();

                const pGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0));
                const pGem = makeMesh(`pauldron_rune_gem_${side}`, pGemGeo, matGem, false);
                pGem.position.set(sgn * (pW * 0.38), 0.058 * S, 0.036 * S);
                pPivot.add(pGem);
                pGemGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matRobe, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.072 * S, rJoint: 0.058 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const thighWrapGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.16, yEndFrac: 0.76,
            clearance: 0.013 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        leg.upperAttachFrame.add(makeMesh(`thigh_wrap_${side}`, thighWrapGeo, matLeather));
        thighWrapGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matMetal, hardware: matBone
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    const robeHemPivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [
        0, 0.045 * S, -(pelvisDepth * 0.5 + 0.018 * S)
    ], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-12, 36], z: [-18, 18] }
    });
    const hemGeo = makeSubdividedSheet(0.32 * S * buildWidth, 0.45 * S, 0.012 * S, {
        centered: false, topWidthRatio: 0.86, bottomWidthRatio: 1.26,
        wrapCurvX: 1.05, curveZ: -0.055 * S, pleatAmp: 0.010 * S, pleatCount: 4, segX: 10, segY: 8
    });
    bindAutoSkinByAxis('orc_robe_coattail', hemGeo, matRobe, {
        boneCount: 3, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robeHemPivot
    });
    hemGeo.dispose();

    const backZ = -(L.torsoD * 0.5 + 0.032 * S);
    const backY = trunk.toUpperTorsoY(L.torsoH * 0.68);
    const rDrum = 0.095 * S;
    const drumGeo = makeLatheProfile([
        [0, -0.032 * S], [rDrum * 0.94, -0.032 * S], [rDrum, -0.018 * S],
        [rDrum, 0.018 * S], [rDrum * 0.94, 0.032 * S], [0, 0.032 * S]
    ], 20);
    const backDrum = markNamedPart(makeMesh('dorsal_reliquary_drum', drumGeo, matMetal));
    backDrum.rotation.x = Math.PI * 0.5;
    backDrum.position.set(0, backY, backZ);
    trunk.upperTorsoHost.add(backDrum);
    drumGeo.dispose();

    mountSurfaceDecal('dorsal_reliquary_sigil', backDrum, matSigilDecal, [rDrum * 1.65, rDrum * 1.65], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, parent: trunk.upperTorsoHost
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const ribGeo = makeTaperedTube([
            [sgn * 0.055 * S, backY + 0.015 * S, backZ + 0.010 * S],
            [sgn * 0.135 * S, backY + 0.125 * S, backZ - 0.025 * S],
            [sgn * 0.165 * S, backY + 0.245 * S, backZ - 0.010 * S],
            [sgn * 0.105 * S, backY + 0.305 * S, backZ + 0.022 * S]
        ], [0.020 * S, 0.016 * S, 0.011 * S, 0.004 * S], 12, 8);
        trunk.upperTorsoHost.add(makeMesh(`dorsal_bone_antler_${side}`, ribGeo, matBone));
        ribGeo.dispose();

        makeStrutBetween(`dorsal_rack_strut_${side}`,
            [sgn * 0.048 * S, backY - 0.01 * S, backZ + 0.045 * S],
            [sgn * 0.068 * S, backY - 0.01 * S, backZ - 0.005 * S],
            0.014 * S, matLeather, { embed: 0.018 * S, parent: trunk.upperTorsoHost }
        );
    }

    const backCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)), 0.18);
    const backCrystal = makeMesh('dorsal_soul_crystal', backCrystalGeo, matGem, false);
    backCrystal.scale.set(0.75, 1.35, 0.75);
    backCrystal.position.set(0, backY + 0.135 * S, backZ - 0.004 * S);
    trunk.upperTorsoHost.add(backCrystal);
    backCrystalGeo.dispose();

    const cradleGeo = makeTaperedTube([
        [0, backY + 0.075 * S, backZ],
        [0, backY + 0.110 * S, backZ - 0.004 * S]
    ], [0.024 * S, 0.016 * S], 6, 8);
    trunk.upperTorsoHost.add(makeMesh('dorsal_crystal_cradle', cradleGeo, matMetal));
    cradleGeo.dispose();

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0] + 0.025 * S, 0.08 * S, pouchPos[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('mouth_fx', faceRes?.jawPivot ?? trunk.headPivot, [0, 0, 0.055 * S], [0, 0, 0], {
        accepts: ['vfx_breath']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.88, trunk.toUpperTorsoY(L.shoulderLocalY + 0.105 * S), -0.01 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_orc_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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