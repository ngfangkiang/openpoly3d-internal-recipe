// Asset: foxkin_druid | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Foxkin Druid with articulated fox ears, skinned bushy tail, bark pauldrons, and druid headgear.

export const meta = {
    id: 'foxkin_druid',
    name: 'Foxkin Druid',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'druid', 'foxkin', 'beastkin', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'autumn_grove', options: ['autumn_grove', 'moss_sage', 'moonlit_kitsune'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'antler_circlet', options: ['none', 'antler_circlet', 'druid_hood'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Autumn Grove', values: { colorway: 'autumn_grove', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'antler_circlet', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Initiate', values: { colorway: 'moss_sage', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Archdruid', values: { colorway: 'autumn_grove', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'antler_circlet', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Kitsune', values: { colorway: 'moonlit_kitsune', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'druid_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hooded Herbalist', values: { colorway: 'moss_sage', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'druid_hood', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['druid_gnarled_staff', 'fox_spirit_familiar', 'herbalist_satchel', 'ancient_grove_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHoodShell,
        mountPivotAtLocal, makeBonePivot, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, buildHumanoidScarf,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['autumn_grove', 'moss_sage', 'moonlit_kitsune'], 'autumn_grove');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['none', 'antler_circlet', 'druid_hood'], 'antler_circlet');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        autumn_grove: {
            fur: '#D66B36', cream: '#FFF3DF', earInner: '#EAA08C', robe: '#346B46', leaf: '#56A846',
            leather: '#5A3A22', bark: '#6E4726', brass: '#D4A24C', hair: '#3B2820', gem: '#56E37A'
        },
        moss_sage: {
            fur: '#D98C3E', cream: '#F9F0DC', earInner: '#ECA892', robe: '#2D6E6B', leaf: '#64AD52',
            leather: '#4B3322', bark: '#7A5032', brass: '#C79348', hair: '#402B20', gem: '#FF9E2C'
        },
        moonlit_kitsune: {
            fur: '#E2E8F2', cream: '#F8FBFF', earInner: '#DFB6C4', robe: '#2B3554', leaf: '#4B78A8',
            leather: '#292E3A', bark: '#463F52', brass: '#B8C4D0', hair: '#262A34', gem: '#00E5FF'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.autumn_grove;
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
        tailLen: 0.56 * S
    });

    const matFur = makeMat('mat_fox_fur', 'organic_skin', { color: pal.fur, roughness: 0.48, metalness: 0.02 });
    const matCream = makeMat('mat_fox_cream', 'organic_skin', { color: pal.cream, roughness: 0.52, metalness: 0.02 });
    const matEarInner = makeMat('mat_fox_ear_inner', 'organic_skin', { color: pal.earInner, roughness: 0.46, metalness: 0.02 });
    const matBlush = makeMat('mat_fox_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.45, metalness: 0.0 });
    const matRobe = makeMat('mat_druid_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeaf = makeMat('mat_druid_leaf', 'cloth_accent', { color: pal.leaf, roughness: 0.64, metalness: 0.02 });
    const matLeather = makeMat('mat_druid_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBark = makeMat('mat_druid_bark', 'wood_natural', { color: pal.bark, roughness: 0.82, metalness: 0.02, microKind: 'bark' });
    const matBrass = makeMat('mat_druid_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.32 });
    const matHair = makeMat('mat_fox_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGem = makeMat('mat_druid_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.4,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_druid_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B2218';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.56);
        ctx.quadraticCurveTo(cx + rOuter * 0.42, cy - rOuter * 0.08, cx, cy + rOuter * 0.54);
        ctx.quadraticCurveTo(cx - rOuter * 0.42, cy - rOuter * 0.08, cx, cy - rOuter * 0.56);
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.36);
        ctx.lineTo(cx, cy + rOuter * 0.38);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.18,
        emissive: gemHex, emissiveIntensity: nightMode ? 0.85 : 0.12,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.12,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.autumn_grove;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_fox_fur) matByName.mat_fox_fur.color.set(p.fur);
        if (matByName.mat_fox_cream) matByName.mat_fox_cream.color.set(p.cream);
        if (matByName.mat_fox_ear_inner) matByName.mat_fox_ear_inner.color.set(p.earInner);
        if (matByName.mat_druid_robe) matByName.mat_druid_robe.color.set(p.robe);
        if (matByName.mat_druid_leaf) matByName.mat_druid_leaf.color.set(p.leaf);
        if (matByName.mat_druid_leather) matByName.mat_druid_leather.color.set(p.leather);
        if (matByName.mat_druid_bark) matByName.mat_druid_bark.color.set(p.bark);
        if (matByName.mat_druid_brass) matByName.mat_druid_brass.color.set(p.brass);
        if (matByName.mat_fox_hair) matByName.mat_fox_hair.color.set(p.hair);
        if (matByName.mat_druid_gem) {
            matByName.mat_druid_gem.color.set(g);
            setDayEmissive(matByName.mat_druid_gem, g, 0.28);
            setNightEmissive(matByName.mat_druid_gem, g, 1.4);
        }
        if (matByName.mat_druid_rune_decal) {
            setDayEmissive(matByName.mat_druid_rune_decal, g, 0.12);
            setNightEmissive(matByName.mat_druid_rune_decal, g, 0.85);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matCream));
    trunk.torsoPivot.add(torsoMesh);

    const robeGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 26, lapelFlare: 0.014 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('druid_robe', robeGeo, matRobe)));
    robeGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.06 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('druid_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleGeo = makeLatheProfile([
        [0, -0.010 * S], [0.032 * S, -0.010 * S], [0.036 * S, 0], [0.032 * S, 0.010 * S], [0, 0.010 * S]
    ], 16);
    const buckleMesh = makeMesh('druid_belt_buckle', buckleGeo, matBrass);
    buckleMesh.rotation.x = Math.PI * 0.5;
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();
    mountSurfaceDecal('druid_buckle_rune', buckleMesh, matRuneDecal, [0.052 * S, 0.052 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S
    });

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.48, 0.010 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.10 * S, -1.15, 0.012 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.022 * S, strapWidth: 0.032 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('druid_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (let i = 0; i < 2; i++) {
        const yV = L.torsoH * (0.64 - i * 0.18);
        const azV = 0.22 - i * 0.42;
        const pV = torsoSpec.evalOuterSurfaceAt(yV, azV, 0.018 * S);
        const rVial = 0.014 * S;
        const vialGeo = makeLatheProfile([
            [0, -0.024 * S], [rVial, -0.020 * S], [rVial, 0.010 * S], [rVial * 0.55, 0.018 * S], [0, 0.020 * S]
        ], 10);
        const vial = makeMesh(`potion_vial_${i + 1}`, vialGeo, matGem, false);
        vial.position.set(pV[0], pV[1], pV[2]);
        vial.rotation.z = -0.35;
        trunk.torsoPivot.add(vial);
        vialGeo.dispose();

        const corkGeo = makeLatheProfile([
            [0, 0.016 * S], [rVial * 0.58, 0.016 * S], [rVial * 0.65, 0.028 * S], [0, 0.028 * S]
        ], 8);
        const cork = makeMesh(`potion_cork_${i + 1}`, corkGeo, matBark, false);
        cork.position.copy(vial.position);
        cork.rotation.copy(vial.rotation);
        trunk.torsoPivot.add(cork);
        corkGeo.dispose();
    }

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.05 * S, Math.PI * 0.54, 0.022 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.092 * S, 0.088 * S, 0.016 * S, 2, 2.4, 0.92);
    const pouchBody = markNamedPart(makeMesh('druid_herb_pouch', pouchGeo, matLeather));
    pouchBody.position.set(pouchPos[0], pouchPos[1] - 0.02 * S, pouchPos[2]);
    pouchBody.rotation.z = 0.14;
    trunk.hipsPivot.add(pouchBody);
    pouchGeo.dispose();

    const flapGeo = makeRoundedBox(0.062 * S, 0.036 * S, 0.094 * S, 0.012 * S, 2, 2.4, 1.0);
    const pouchFlap = makeMesh('druid_pouch_flap', flapGeo, matBark);
    pouchFlap.position.set(pouchPos[0] + 0.005 * S, pouchPos[1] + 0.018 * S, pouchPos[2]);
    pouchFlap.rotation.z = 0.14;
    trunk.hipsPivot.add(pouchFlap);
    flapGeo.dispose();

    const claspGeo = makeRoundedBox(0.018 * S, 0.022 * S, 0.022 * S, 0.005 * S, 2, 2.4);
    const pouchClasp = makeMesh('druid_pouch_clasp', claspGeo, matBrass, false);
    pouchClasp.position.set(pouchPos[0] + 0.032 * S, pouchPos[1] + 0.004 * S, pouchPos[2]);
    trunk.hipsPivot.add(pouchClasp);
    claspGeo.dispose();

    const backY = trunk.toUpperTorsoY(L.torsoH * 0.66);
    const backZ = -(L.torsoD * 0.5 + 0.044 * S);
    const totemPts = [];
    const rTotem = 0.082 * S;
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        totemPts.push([Math.cos(ang) * rTotem, backY + Math.sin(ang) * rTotem, backZ]);
    }
    const totemRingGeo = makeTaperedTube(totemPts, 0.014 * S, 20, 8, { closed: true, profile: 'round' });
    trunk.upperTorsoHost.add(markNamedPart(makeMesh('druid_back_totem_ring', totemRingGeo, matBark)));
    totemRingGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, backY, backZ - 0.004 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.8 }
    });
    const coreGemGeo = makeLatheProfile([
        [0, -0.044 * S], [0.022 * S, -0.012 * S], [0.026 * S, 0.008 * S], [0.016 * S, 0.032 * S], [0, 0.048 * S]
    ], 6);
    corePivot.add(markNamedPart(makeMesh('druid_spirit_core', coreGemGeo, matGem, false)));
    coreGemGeo.dispose();

    for (const sgn of [-1, 1]) {
        const charmGeo = makeRoundedBox(0.022 * S, 0.056 * S, 0.010 * S, 0.004 * S, 2, 2.3, 0.72);
        const charm = makeMesh(`totem_leaf_charm_${sgn > 0 ? 'l' : 'r'}`, charmGeo, matLeaf);
        charm.position.set(sgn * (rTotem * 0.82), backY - rTotem * 0.85, backZ);
        charm.rotation.z = sgn * 0.25;
        trunk.upperTorsoHost.add(charm);
        charmGeo.dispose();
    }

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.035 * S, -L.torsoD * 0.40], {
        role: 'tail_base', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-22, 26], y: [-38, 38] }
    });
    const tailPts = [
        [0, 0, 0.02 * S],
        [0, -0.04 * S, -0.11 * S],
        [0, -0.05 * S, -0.26 * S],
        [0, 0.04 * S, -0.40 * S],
        [0, 0.14 * S, -0.49 * S]
    ];
    const tailRadii = [0.042 * S, 0.072 * S, 0.098 * S, 0.088 * S, 0.038 * S];
    const tailRig = makeSkinnedTube('fox_tail', tailPts, tailRadii, matFur, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, pinRoot: true, tubularSeg: 18, radialSeg: 10
    });
    for (let i = 0; i < tailRig.bones.length; i++) {
        registerJoint(tailRig.bones[i], {
            role: 'tail_chain', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'],
            limitsDeg: { x: [-18, 22], y: [-28, 28] }
        });
    }
    const tipGeo = makeLatheProfile([
        [0, -0.022 * S], [0.056 * S, -0.010 * S], [0.044 * S, 0.045 * S], [0.018 * S, 0.095 * S], [0, 0.115 * S]
    ], 12);
    const tailTip = markNamedPart(makeMesh('fox_tail_tip', tipGeo, matCream));
    tailTip.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2]);
    tailTip.rotation.x = -0.78;
    tailRig.tipBone.add(tailTip);
    tipGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.11 * S, 12), matFur);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matFur));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.fur, skinMat: matFur
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
        const blush = makeMesh(`cheek_blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: 0.002 * S });
        blushGeo.dispose();

        const cPt = evalVinylHeadPoint(L.headH, sgn * 62, -16, -0.006 * S);
        const tuftGeo = makeTaperedTube([
            [0, 0, 0], [sgn * 0.042 * S, -0.010 * S, 0.012 * S], [sgn * 0.072 * S, -0.022 * S, 0.004 * S]
        ], [0.028 * S, 0.020 * S, 0.005 * S], 8, 8, { profile: 'blade_lock', widthHint: [0, 1, 0] });
        const cheekTuft = makeMesh(`cheek_tuft_${tag}`, tuftGeo, matCream);
        cheekTuft.position.set(cPt[0], headCenterY + cPt[1], cPt[2]);
        trunk.headPivot.add(cheekTuft);
        tuftGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matFur, nose: matLeather }, {
        headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: 'cat_omega'
    });

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, {
        hasAhoge: headgearStyle !== 'druid_hood',
        underHelmet: headgearStyle === 'druid_hood'
    });
    hair.group.position.set(0, headCenterY, 0);
    trunk.headPivot.add(hair.group);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const earAz = headgearStyle === 'druid_hood' ? sgn * 56 : sgn * 48;
        const earEl = headgearStyle === 'druid_hood' ? 50 : 48;
        const earAnchor = evalVinylHeadPoint(L.headH, earAz, earEl, -0.010 * S);
        const earPivot = mountPivotAtLocal(`ear_${tag}_pivot`, trunk.headPivot, [earAnchor[0], headCenterY + earAnchor[1], earAnchor[2]], {
            role: 'ear_twitch', order: 'YXZ', axes: ['x', 'z'],
            limitsDeg: { x: [-18, 22], z: sgn > 0 ? [-20, 16] : [-16, 20] }
        });
        const earOff = makeOffsetGroup(earPivot, `ear_${tag}_offset`, { rot: [0.10, sgn * 0.16, -sgn * 0.34] });

        const earOuterGeo = makeTaperedTube([
            [0, -0.012 * S, 0], [0, 0.065 * S, -0.004 * S], [0, 0.145 * S, -0.012 * S], [0, 0.185 * S, -0.018 * S]
        ], [0.056 * S, 0.048 * S, 0.024 * S, 0.006 * S], 10, 10, { profile: 'blade_lock', aspect: 0.48, widthHint: [1, 0, 0] });
        earOff.add(markNamedPart(makeMesh(`fox_ear_${tag}`, earOuterGeo, matFur)));
        earOuterGeo.dispose();

        const earTipGeo = makeLatheProfile([
            [0, 0.132 * S], [0.026 * S, 0.132 * S], [0.014 * S, 0.168 * S], [0, 0.190 * S]
        ], 10, [1.0, 1.0, 0.55]);
        const earTip = makeMesh(`fox_ear_tip_${tag}`, earTipGeo, matHair);
        earTip.position.set(0, 0, -0.014 * S);
        earOff.add(earTip);
        earTipGeo.dispose();

        const earInnerGeo = makeTaperedTube([
            [0, 0.012 * S, 0.012 * S], [0, 0.072 * S, 0.008 * S], [0, 0.128 * S, 0.002 * S]
        ], [0.032 * S, 0.026 * S, 0.008 * S], 8, 8, { profile: 'blade_lock', aspect: 0.35, widthHint: [1, 0, 0] });
        earOff.add(makeMesh(`fox_ear_inner_${tag}`, earInnerGeo, matEarInner, false));
        earInnerGeo.dispose();

        const earFluffGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.2, scaleY: 0.9, scaleZ: 0.65 });
        const earFluff = makeMesh(`fox_ear_fluff_${tag}`, earFluffGeo, matCream, false);
        earFluff.position.set(0, 0.020 * S, 0.022 * S);
        earOff.add(earFluff);
        earFluffGeo.dispose();
    }

    if (headgearStyle === 'antler_circlet') {
        const circletPts = [];
        for (let i = 0; i <= 12; i++) {
            const az = -135 + (270 * i) / 12;
            const p = evalVinylHeadPoint(L.headH, az, 28, 0.014 * S);
            circletPts.push([p[0], headCenterY + p[1], p[2]]);
        }
        const circletGeo = makeTaperedTube(circletPts, 0.012 * S, 20, 8, { profile: 'round' });
        trunk.headPivot.add(markNamedPart(makeMesh('druid_antler_circlet', circletGeo, matBark)));
        circletGeo.dispose();

        const browGemPt = evalVinylHeadPoint(L.headH, 0, 30, 0.020 * S);
        const browBezelGeo = makeRoundedBox(0.044 * S, 0.044 * S, 0.018 * S, 0.008 * S, 2, 2.4);
        const browBezel = makeMesh('circlet_bezel', browBezelGeo, matBrass);
        browBezel.position.set(browGemPt[0], headCenterY + browGemPt[1], browGemPt[2]);
        browBezel.rotation.x = -0.32;
        trunk.headPivot.add(browBezel);
        browBezelGeo.dispose();

        const browGemGeo = makeLatheProfile([
            [0, -0.018 * S], [0.014 * S, 0], [0, 0.022 * S]
        ], 6);
        const browGem = makeMesh('circlet_gem', browGemGeo, matGem, false);
        browGem.position.set(browGemPt[0], headCenterY + browGemPt[1] + 0.004 * S, browGemPt[2] + 0.008 * S);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const aBase = evalVinylHeadPoint(L.headH, sgn * 24, 52, 0.004 * S);
            const antlerPts = [
                [aBase[0], headCenterY + aBase[1], aBase[2]],
                [aBase[0] + sgn * 0.028 * S, headCenterY + aBase[1] + 0.068 * S, aBase[2] + 0.006 * S],
                [aBase[0] + sgn * 0.068 * S, headCenterY + aBase[1] + 0.135 * S, aBase[2] - 0.008 * S],
                [aBase[0] + sgn * 0.088 * S, headCenterY + aBase[1] + 0.195 * S, aBase[2] - 0.014 * S]
            ];
            const antlerGeo = makeTaperedTube(antlerPts, [0.015 * S, 0.012 * S, 0.008 * S, 0.004 * S], 10, 7, { profile: 'round' });
            trunk.headPivot.add(markNamedPart(makeMesh(`druid_antler_${tag}`, antlerGeo, matBark)));
            antlerGeo.dispose();

            const tinePts = [
                antlerPts[1],
                [antlerPts[1][0] + sgn * 0.006 * S, antlerPts[1][1] + 0.048 * S, antlerPts[1][2] + 0.032 * S],
                [antlerPts[1][0] + sgn * 0.012 * S, antlerPts[1][1] + 0.078 * S, antlerPts[1][2] + 0.044 * S]
            ];
            const tineGeo = makeTaperedTube(tinePts, [0.009 * S, 0.006 * S, 0.003 * S], 6, 6, { profile: 'round' });
            trunk.headPivot.add(makeMesh(`druid_antler_tine_${tag}`, tineGeo, matBark));
            tineGeo.dispose();

            const leafGeo = makeRoundedBox(0.022 * S, 0.044 * S, 0.008 * S, 0.003 * S, 2, 2.3, 0.65);
            const leaf = makeMesh(`antler_leaf_${tag}`, leafGeo, matLeaf);
            leaf.position.set(antlerPts[2][0], antlerPts[2][1], antlerPts[2][2] + 0.012 * S);
            leaf.rotation.set(0.3, sgn * 0.4, -sgn * 0.5);
            trunk.headPivot.add(leaf);
            leafGeo.dispose();
        }
    } else if (headgearStyle === 'druid_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', expand: 1.12, wallThick: 0.022 * S, faceOpenHalfWDeg: 56, tailLength: 0.24 * S
        });
        const hoodMesh = markNamedPart(makeMesh('druid_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const peakPt = evalVinylHeadPoint(L.headH, 0, 52, 0.032 * S);
        const broochGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.014 * S, 0.006 * S, 2, 2.4);
        const brooch = makeMesh('hood_brow_brooch', broochGeo, matBrass);
        brooch.position.set(peakPt[0], headCenterY + peakPt[1], peakPt[2]);
        brooch.rotation.x = -0.5;
        trunk.headPivot.add(brooch);
        broochGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.012 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`druid_bracer_${side}`, cuffGeo, matLeather)));
        cuffGeo.dispose();

        const bandGeo = makeConformedLimbCuff(arm, { yStartFrac: 0.72, yEndFrac: 0.90, clearance: 0.020 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
        arm.lowerAttachFrame.add(makeMesh(`druid_wrist_ring_${side}`, bandGeo, matBrass));
        bandGeo.dispose();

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
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matBark));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const studGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.03 });
            const stud = makeMesh(`pauldron_stud_${side}`, studGeo, matBrass, false);
            stud.position.set(sgn * (pW * 0.42), 0.044 * S, 0);
            pPivot.add(stud);
            studGeo.dispose();

            if (pauldronsTier >= 3) {
                const leafPlateGeo = makeCurvedPatch(pW * 0.82, 0.095 * S, 0.014 * S, 2.4 / Math.max(0.05, pW), 1.2 / Math.max(0.05, 0.10 * S), { oval: 0.78 });
                const leafPlate = makeMesh(`pauldron_leaf_crest_${side}`, leafPlateGeo, matLeaf);
                leafPlate.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.54);
                leafPlate.position.set(sgn * (pW * 0.46), 0.042 * S, 0);
                pPivot.add(leafPlate);
                leafPlateGeo.dispose();

                const pGemGeo = makeLatheProfile([[0, -0.016 * S], [0.012 * S, 0], [0, 0.018 * S]], 6);
                const pGem = makeMesh(`pauldron_gem_${side}`, pGemGeo, matGem, false);
                pGem.position.set(sgn * (pW * 0.24), 0.058 * S, 0.014 * S);
                pPivot.add(pGem);
                pGemGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matBark, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S });
    }

    buildHumanoidScarf(torsoSpec, trunk, matLeaf, {
        scale: S, side: 'l', cowlRadius: 0.036 * S, tailLen: 0.28 * S, tasselMat: matBrass
    });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0] + 0.02 * S, pouchPos[1], pouchPos[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.96, trunk.toUpperTorsoY(L.shoulderLocalY + 0.075 * S), 0], [0, 0, 0], {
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
            lowerArmLength: Number(L.lowerArmLen.toFixed(4)),
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}