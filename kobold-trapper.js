// Asset: kobold_trapper | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: Subterranean reptilian kobold trapper with articulated ears, skinned tail, jaw morphs, bandolier & trap rack
export const meta = {
    id: 'kobold_trapper',
    name: 'Kobold Trapper',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'kobold', 'trapper', 'monster', 'ranger', 'dungeon', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rust_cavern', options: ['rust_cavern', 'ochre_burrow', 'slate_deep'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'mining_goggles', options: ['mining_goggles', 'hood_cowl', 'horned_bare'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cavern Trapper', values: { colorway: 'rust_cavern', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'mining_goggles', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Nimble Snarer', values: { colorway: 'ochre_burrow', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'horned_bare', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Ironclad Sapper', values: { colorway: 'rust_cavern', accentColor: '#FF9E2C', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'mining_goggles', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Deep Tunnel Scout', values: { colorway: 'slate_deep', accentColor: '#00E5FF', buildWidth: 0.94, pauldronsTier: 2, headgearStyle: 'hood_cowl', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hooded Stalker', values: { colorway: 'ochre_burrow', accentColor: '#3FB950', buildWidth: 1.06, pauldronsTier: 1, headgearStyle: 'hood_cowl', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['iron_jaw_bear_trap', 'kobold_bone_spear', 'cavern_miner_lantern', 'wooden_snare_totem'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, makeBonePivot,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeBeveledExtrude, bakeConvexEdgeHighlight, makeVinylHead, makeHoodShell,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, makeStrutBetween,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff,
        buildVinylMittenHand, buildStylizedBoot,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rust_cavern', 'ochre_burrow', 'slate_deep'], 'rust_cavern');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['mining_goggles', 'hood_cowl', 'horned_bare'], 'mining_goggles');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        rust_cavern: {
            skin: '#B84A32', under: '#4E5A3C', leather: '#5C3B24', cloth: '#6E4F37',
            iron: '#48505A', brass: '#D4A24C', bone: '#E5D8BE', wood: '#8B5E38', core: '#FF9E2C'
        },
        ochre_burrow: {
            skin: '#C47B3B', under: '#3E5B48', leather: '#4D3220', cloth: '#7A5D3E',
            iron: '#525A66', brass: '#DFAF52', bone: '#EFE4CC', wood: '#96683F', core: '#3FB950'
        },
        slate_deep: {
            skin: '#5D6E7E', under: '#353C4C', leather: '#3B2D26', cloth: '#455163',
            iron: '#3A424D', brass: '#C29852', bone: '#DDD5C4', wood: '#6E4C32', core: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.rust_cavern;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.205 * S,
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
        tailLen: 0.66 * S,
        rEye: 0.066 * 0.42 * S,
        hasTrapRack: pauldronsTier >= 2
    });

    const matSkin = makeMat('mat_kobold_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.46, metalness: 0.02, microKind: 'scales', aoBottom: 0.76
    });
    const matUnder = makeMat('mat_kobold_tunic', 'cloth_accent', {
        color: pal.under, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_kobold_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_kobold_cloth', 'primary_surface', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_kobold_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.03, microKind: 'wood'
    });
    const matBone = makeMat('mat_kobold_bone', 'stone_mineral', {
        color: pal.bone, roughness: 0.62, metalness: 0.02, microKind: 'horn_bone'
    });
    const matIron = makeMat('mat_kobold_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_kobold_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.32
    });
    const matGlass = makeMat('mat_kobold_glass', 'glass_clear', {
        color: '#AEE2F8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matCore = makeMat('mat_kobold_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.32,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matSole = makeMat('mat_kobold_sole', 'secondary_trim', {
        color: '#2B2623', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });

    const decalPatch = makeCanvasDecal('decal_trapper_mark', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#3B281B';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = w * 0.05;
        ctx2d.stroke();
        ctx2d.strokeStyle = '#E5D8BE';
        ctx2d.lineWidth = w * 0.06;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.28, h * 0.30);
        ctx2d.lineTo(w * 0.72, h * 0.70);
        ctx2d.moveTo(w * 0.72, h * 0.30);
        ctx2d.lineTo(w * 0.28, h * 0.70);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
    }, { size: 256, clipCircle: true, roughness: 0.65 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rust_cavern;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_kobold_skin) matByName.mat_kobold_skin.color.set(p.skin);
        if (matByName.mat_kobold_tunic) matByName.mat_kobold_tunic.color.set(p.under);
        if (matByName.mat_kobold_leather) matByName.mat_kobold_leather.color.set(p.leather);
        if (matByName.mat_kobold_cloth) matByName.mat_kobold_cloth.color.set(p.cloth);
        if (matByName.mat_kobold_iron) matByName.mat_kobold_iron.color.set(p.iron);
        if (matByName.mat_kobold_brass) matByName.mat_kobold_brass.color.set(p.brass);
        if (matByName.mat_kobold_wood) matByName.mat_kobold_wood.color.set(p.wood);
        if (matByName.mat_kobold_bone) matByName.mat_kobold_bone.color.set(p.bone);
        if (matByName.mat_kobold_core) {
            matByName.mat_kobold_core.color.set(c);
            setDayEmissive(matByName.mat_kobold_core, c, 0.32);
            setNightEmissive(matByName.mat_kobold_core, c, 1.55);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.205 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matUnder);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('kobold_torso', torsoSpec.makeTorsoGeo(), matUnder));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.025 * S, L.torsoH * 0.94, {
        clearance: 0.015 * S, thickness: 0.016 * S, openFrontDeg: 46, lapelFlare: 0.016 * S, hemFlare: 0.024 * S
    });
    const vestMesh = markNamedPart(makeMesh('trapper_vest', vestGeo, matLeather));
    trunk.torsoPivot.add(vestMesh);
    vestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.14 * S, {
        overOuterGarment: true, thickness: 0.017 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('trapper_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.002 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.054 * S, 0.024 * S, 0.009 * S, 2, 2.4), 0.12);
    const buckleMesh = makeMesh('belt_buckle', buckleGeo, matBrass, false);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.44, 0.018 * S);
    const pouchGroup = makeGroup('belt_pouch_l_group');
    pouchGroup.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchGroup.rotation.set(0, Math.PI * 0.44, -0.08);
    const pouchBodyGeo = makeRoundedBox(0.095 * S, 0.105 * S, 0.052 * S, 0.016 * S, 2, 2.3);
    const pouchBody = markNamedPart(makeMesh('belt_pouch_l', pouchBodyGeo, matCloth));
    pouchGroup.add(pouchBody);
    pouchBodyGeo.dispose();
    const pouchFlapGeo = makeRoundedBox(0.102 * S, 0.044 * S, 0.058 * S, 0.012 * S, 2, 2.3);
    const pouchFlap = makeMesh('belt_pouch_flap_l', pouchFlapGeo, matLeather);
    pouchFlap.position.set(0, 0.036 * S, 0.004 * S);
    pouchGroup.add(pouchFlap);
    pouchFlapGeo.dispose();
    const pouchClasp = makeMesh('belt_pouch_clasp_l', makeRoundedBox(0.024 * S, 0.024 * S, 0.016 * S, 0.005 * S, 2, 2.2), matBrass, false);
    pouchClasp.position.set(0, 0.014 * S, 0.032 * S);
    pouchGroup.add(pouchClasp);
    mountSurfaceDecal('decal_pouch_emblem', pouchBody, decalPatch, [0.052 * S, 0.052 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: pouchGroup
    });
    trunk.torsoPivot.add(pouchGroup);

    const ropePos = torsoSpec.evalOuterSurfaceAt(0.075 * S, -Math.PI * 0.46, 0.02 * S);
    const ropeGroup = makeGroup('hip_snare_coil_r_group');
    ropeGroup.position.set(ropePos[0], ropePos[1], ropePos[2]);
    ropeGroup.rotation.set(0, -Math.PI * 0.46, 0.12);
    const rCoil = 0.046 * S;
    for (let i = 0; i < 2; i++) {
        const coilMesh = makeMesh(`hip_rope_coil_${i}`, new THREE.TorusGeometry(rCoil, 0.011 * S, 8, 16), matWood);
        coilMesh.position.set(0, -0.02 * S, i * 0.016 * S);
        ropeGroup.add(coilMesh);
    }
    const ropeStrap = makeMesh('hip_rope_strap', makeRoundedBox(0.022 * S, 0.056 * S, 0.034 * S, 0.005 * S, 2, 2.2), matLeather);
    ropeStrap.position.set(0, 0.024 * S, 0.008 * S);
    ropeGroup.add(ropeStrap);
    trunk.torsoPivot.add(ropeGroup);

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.shoulderHalfW * 0.62, L.torsoH * 0.96, 0.01 * S],
        [-L.torsoW * 0.46, 0.11 * S, 0.02 * S],
        { mode: 'cross_chest', clearance: 0.026 * S, strapWidth: 0.044 * S, strapThick: 0.014 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('trapper_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const pinFracs = [0.28, 0.50, 0.72];
    for (const [idx, f] of pinFracs.entries()) {
        const yPin = (0.14 + f * 0.24) * S;
        const azPin = (-0.52 + f * 0.92);
        const pPt = torsoSpec.evalOuterSurfaceAt(yPin, azPin, 0.024 * S);
        const pinGeo = makeLatheProfile([[0, 0], [0.010 * S, 0.004 * S], [0.007 * S, 0.054 * S], [0, 0.062 * S]], 8);
        const pinMesh = makeMesh(`bandolier_pin_${idx}`, pinGeo, idx === 1 ? matBone : matWood, false);
        pinMesh.position.set(pPt[0], pPt[1] - 0.022 * S, pPt[2]);
        pinMesh.rotation.set(0.15, azPin, 0.45);
        trunk.torsoPivot.add(pinMesh);
        pinGeo.dispose();
    }

    const vialPt = torsoSpec.evalOuterSurfaceAt(0.27 * S, 0.36, 0.030 * S);
    const vialGroup = makeGroup('bait_vial_group');
    vialGroup.position.set(vialPt[0], vialPt[1], vialPt[2]);
    vialGroup.rotation.set(0.12, 0.36, -0.35);
    const rVial = 0.017 * S;
    const vialGlassGeo = makeLatheProfile([
        [0, 0], [rVial * 0.9, 0.006 * S], [rVial, 0.038 * S], [rVial * 0.55, 0.056 * S], [0, 0.060 * S]
    ], 10);
    vialGroup.add(makeMesh('bait_vial_glass', vialGlassGeo, matGlass, false));
    vialGlassGeo.dispose();
    const vialCoreGeo = makeLatheProfile([
        [0, 0.005 * S], [rVial * 0.68, 0.010 * S], [rVial * 0.72, 0.034 * S], [0, 0.038 * S]
    ], 10);
    vialGroup.add(makeMesh('bait_vial_core', vialCoreGeo, matCore, false));
    vialCoreGeo.dispose();
    const vialCork = makeMesh('bait_vial_cork', new THREE.CylinderGeometry(rVial * 0.48, rVial * 0.44, 0.016 * S, 8), matWood, false);
    vialCork.position.set(0, 0.062 * S, 0);
    vialGroup.add(vialCork);
    trunk.torsoPivot.add(vialGroup);

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.062 * S, 0], [0.095 * S, 0.006 * S], [0.092 * S, 0.038 * S], [0.064 * S, 0.044 * S]
    ], 16);
    const collarMesh = makeMesh('trapper_neck_collar', collarGeo, matCloth);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.02 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('kobold_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: coreHex, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 23, elevationDeg: -3, normalOffset: -L.rEye * 0.20
        });
    }

    const faceRes = buildHumanoidFacialFeatures(
        headMesh, trunk.headPivot,
        { skin: matSkin, nose: matSkin, teeth: matBone },
        { headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw' }
    );

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = K.evalVinylHeadPoint(L.headH, sgn * 84, 6, -0.012 * S);
        const earPivot = makeBonePivot(
            `ear_${side}_pivot`, trunk.headPivot,
            [earPt[0], earPt[1] + L.headH * 0.46, earPt[2]],
            { role: 'ear_emote', order: 'YXZ', axes: ['y', 'z'], limitsDeg: { y: [-25, 25], z: [-28, 28] } }
        );
        const earGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.072 * S, 0.022 * S, -0.028 * S],
            [sgn * 0.145 * S, 0.048 * S, -0.064 * S],
            [sgn * 0.195 * S, 0.068 * S, -0.092 * S]
        ], [0.030 * S, 0.026 * S, 0.016 * S, 0.005 * S], 10, 8, { profile: 'blade_lock', aspect: 0.65, widthHint: [0, 1, 0] });
        earPivot.add(markNamedPart(makeMesh(`kobold_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();

        if (side === 'l') {
            const earRing = makeMesh('ear_ring_l', new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 8, 12), matBrass, false);
            earRing.position.set(sgn * 0.115 * S, 0.018 * S, -0.046 * S);
            earRing.rotation.set(0.3, 0.4, 0.2);
            earPivot.add(earRing);
        }

        const hornPt = K.evalVinylHeadPoint(L.headH, sgn * 34, 52, -0.016 * S);
        const rHorn = 0.030 * S;
        const hornGeo = makeTaperedTube([
            [hornPt[0], hornPt[1] + L.headH * 0.46, hornPt[2]],
            [hornPt[0] + sgn * 0.042 * S, hornPt[1] + L.headH * 0.46 + 0.058 * S, hornPt[2] - 0.052 * S],
            [hornPt[0] + sgn * 0.068 * S, hornPt[1] + L.headH * 0.46 + 0.092 * S, hornPt[2] - 0.125 * S],
            [hornPt[0] + sgn * 0.058 * S, hornPt[1] + L.headH * 0.46 + 0.118 * S, hornPt[2] - 0.175 * S]
        ], [rHorn, rHorn * 0.78, rHorn * 0.46, 0.006 * S], 12, 10);
        trunk.headPivot.add(markNamedPart(makeMesh(`kobold_horn_${side}`, hornGeo, matBone)));
        hornGeo.dispose();

        const hornRing = makeMesh(`horn_band_${side}`, new THREE.TorusGeometry(rHorn * 0.88, 0.007 * S, 8, 12), matBrass, false);
        hornRing.position.set(hornPt[0] + sgn * 0.022 * S, hornPt[1] + L.headH * 0.46 + 0.032 * S, hornPt[2] - 0.026 * S);
        hornRing.rotation.set(0.75, sgn * 0.35, 0);
        trunk.headPivot.add(hornRing);
    }

    if (headgearStyle === 'mining_goggles') {
        const goggleGroup = makeGroup('mining_goggles_group');
        goggleGroup.position.set(0, L.headH * 0.46, 0);
        const strapPts = [];
        for (let i = 0; i <= 16; i++) {
            const deg = -180 + (i / 16) * 360;
            strapPts.push(K.evalVinylHeadPoint(L.headH, deg, 24, 0.010 * S));
        }
        const strapGeo = makeTaperedTube(strapPts, 0.018 * S, 24, 8, { profile: 'strap', aspect: 0.45, closed: true, normalHint: [0, 1, 0] });
        goggleGroup.add(markNamedPart(makeMesh('goggle_strap', strapGeo, matLeather)));
        strapGeo.dispose();

        const rLens = 0.044 * S;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const lPt = K.evalVinylHeadPoint(L.headH, sgn * 22, 26, 0.022 * S);
            const cupGroup = makeGroup(`goggle_cup_${side}`);
            cupGroup.position.set(lPt[0], lPt[1], lPt[2]);
            cupGroup.rotation.set(-0.34, sgn * 0.32, 0);
            const rimGeo = makeLatheProfile([
                [0, 0], [rLens * 1.12, 0], [rLens * 1.16, 0.032 * S], [rLens * 0.92, 0.036 * S], [rLens * 0.85, 0.018 * S], [0, 0.018 * S]
            ], 16);
            const rimMesh = makeMesh(`goggle_rim_${side}`, rimGeo, matBrass);
            rimMesh.rotation.x = Math.PI * 0.5;
            cupGroup.add(rimMesh);
            rimGeo.dispose();
            const lensMesh = makeMesh(`goggle_lens_${side}`, new THREE.CylinderGeometry(rLens * 0.86, rLens * 0.86, 0.010 * S, 14), matCore, false);
            lensMesh.rotation.x = Math.PI * 0.5;
            lensMesh.position.z = 0.025 * S;
            cupGroup.add(lensMesh);
            goggleGroup.add(cupGroup);
        }
        const browPt = K.evalVinylHeadPoint(L.headH, 0, 32, 0.022 * S);
        const gBridge = makeMesh('goggle_bridge', makeRoundedBox(0.048 * S, 0.022 * S, 0.022 * S, 0.006 * S, 2, 2.2), matLeather);
        gBridge.position.set(browPt[0], browPt[1], browPt[2]);
        goggleGroup.add(gBridge);
        trunk.headPivot.add(goggleGroup);
    } else if (headgearStyle === 'hood_cowl') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'ranger_pointed', expand: 1.14, crownExpand: 1.16, faceOpenHalfWDeg: 56,
            tailLength: 0.22 * S, neckDrapeDrop: 0.06 * S
        });
        const hoodMesh = markNamedPart(makeMesh('trapper_hood_cowl', hoodGeo, matCloth));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();
    } else {
        const bandPts = [];
        for (let i = 0; i <= 16; i++) {
            const deg = -180 + (i / 16) * 360;
            bandPts.push(K.evalVinylHeadPoint(L.headH, deg, 22, 0.008 * S));
        }
        const bandGeo = makeTaperedTube(bandPts, 0.016 * S, 24, 8, { profile: 'strap', aspect: 0.45, closed: true, normalHint: [0, 1, 0] });
        const bandMesh = markNamedPart(makeMesh('trapper_headband', bandGeo, matLeather));
        bandMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(bandMesh);
        bandGeo.dispose();

        const crestPt = K.evalVinylHeadPoint(L.headH, 0, 24, 0.018 * S);
        const crestMesh = makeMesh('headband_talisman', makeRoundedBox(0.036 * S, 0.044 * S, 0.018 * S, 0.007 * S, 2, 2.3), matBrass, false);
        crestMesh.position.set(crestPt[0], crestPt[1] + L.headH * 0.46, crestPt[2]);
        trunk.headPivot.add(crestMesh);
    }

    const tailPivot = makeBonePivot(
        'tail_pivot', trunk.hipsPivot,
        [0, 0.02 * S, -L.torsoD * 0.42],
        { role: 'tail_base', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-25, 32], y: [-45, 45], z: [-22, 22] } }
    );
    const tailRig = makeSkinnedTube('kobold_tail', [
        [0, 0, 0.045 * S],
        [0, -0.055 * S, -0.16 * S],
        [0, -0.075 * S, -0.36 * S],
        [0, -0.025 * S, -0.52 * S],
        [0, 0.055 * S, -L.tailLen]
    ], [0.068 * S, 0.054 * S, 0.040 * S, 0.026 * S, 0.010 * S], matSkin, {
        boneCount: 4, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 20, radialSeg: 10
    });
    for (let i = 1; i < tailRig.bones.length; i++) {
        registerJoint(tailRig.bones[i], {
            role: 'tail_chain', kind: 'skinned_bone', order: 'YXZ',
            axes: ['x', 'y'], limitsDeg: { x: [-22, 22], y: [-35, 35] }
        });
        const spineGeo = makeLatheProfile([[0, 0], [0.014 * S * (1.15 - i * 0.18), 0.005 * S], [0, 0.036 * S * (1.15 - i * 0.15)]], 6);
        const spineMesh = makeMesh(`tail_ridge_${i}`, spineGeo, matBone, false);
        spineMesh.position.set(0, (0.048 - i * 0.010) * S, 0);
        spineMesh.rotation.x = -0.35;
        tailRig.bones[i].add(spineMesh);
        spineGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.05, yEndFrac: 0.65, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.012 * S
        });
        arm.upperAttachFrame.add(makeMesh(`sleeve_${side}`, sleeveGeo, matUnder));
        sleeveGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        const bracerStud = makeMesh(`bracer_stud_${side}`, makeRoundedBox(0.022 * S, 0.036 * S, 0.016 * S, 0.005 * S, 2, 2.2), matBrass, false);
        bracerStud.position.set(sgn * 0.048 * S, -L.lowerArmLen * 0.52, 0.012 * S);
        arm.lowerAttachFrame.add(bracerStud);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = makeBonePivot(
                `pauldron_${side}_pivot`, trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0],
                {
                    role: 'pauldron_hinge', kind: 'skinned_bone', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRim = makeMesh(`pauldron_rivet_${side}`, new THREE.CylinderGeometry(0.011 * S, 0.012 * S, 0.016 * S, 8), matBrass, false);
            pRim.position.set(sgn * (pW * 0.36), 0.044 * S, 0.018 * S);
            pPivot.add(pRim);

            if (side === 'l' || pauldronsTier >= 3) {
                const spikeGeo = makeLatheProfile([[0, 0], [0.015 * S, 0.005 * S], [0, 0.068 * S]], 8);
                const spikeMesh = makeMesh(`pauldron_spike_${side}`, spikeGeo, matBone);
                spikeMesh.position.set(sgn * (pW * 0.50), 0.036 * S, -0.012 * S);
                spikeMesh.rotation.set(-0.22, 0, -sgn * 0.55);
                pPivot.add(spikeMesh);
                spikeGeo.dispose();
            }
        }
    }

    let legRRef = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matUnder, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.066 * S, rJoint: 0.055 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        if (side === 'r') legRRef = leg;

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.068 * S, 0.028 * S, 0.014 * S, 2, 2.4), 0.10);
        const kneeMesh = makeMesh(`knee_pad_${side}`, kneeGeo, matIron);
        kneeMesh.position.set(0, -L.upperLegLen * 0.94, 0.052 * S);
        leg.upperAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S });
    }

    const backZ = -(L.torsoD * 0.52 + 0.022 * S);
    const backHost = makeGroup('trapper_back_gear');
    backHost.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.52), backZ);
    trunk.upperTorsoHost.add(backHost);

    if (L.hasTrapRack) {
        for (const sgn of [-1, 1]) {
            const rail = makeMesh(`rack_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.026 * S, 0.34 * S, 0.026 * S, 0.006 * S, 2, 2.2), matWood);
            rail.position.set(sgn * 0.115 * S, 0.02 * S, -0.024 * S);
            backHost.add(rail);
        }
        for (const [idx, cy] of [-0.09 * S, 0.12 * S].entries()) {
            const bar = makeMesh(`rack_bar_${idx}`, makeRoundedBox(0.26 * S, 0.024 * S, 0.026 * S, 0.005 * S, 2, 2.2), matWood);
            bar.position.set(0, cy, -0.032 * S);
            backHost.add(bar);
        }

        const rollGeo = makeLatheProfile([
            [0, -0.145 * S], [0.052 * S, -0.14 * S], [0.056 * S, 0], [0.052 * S, 0.14 * S], [0, 0.145 * S]
        ], 14);
        const bedroll = markNamedPart(makeMesh('trapper_net_roll', rollGeo, matCloth));
        bedroll.rotation.z = Math.PI * 0.5;
        bedroll.position.set(0, 0.155 * S, -0.058 * S);
        backHost.add(bedroll);
        rollGeo.dispose();

        for (const sgn of [-1, 1]) {
            const rStrap = makeMesh(`roll_strap_${sgn > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.057 * S, 0.008 * S, 8, 14), matLeather, false);
            rStrap.rotation.y = Math.PI * 0.5;
            rStrap.position.set(sgn * 0.088 * S, 0.155 * S, -0.058 * S);
            backHost.add(rStrap);
        }

        const trapGroup = makeGroup('back_folded_trap');
        trapGroup.position.set(-0.045 * S, -0.02 * S, -0.064 * S);
        trapGroup.rotation.set(0.06, 0.12, 0.18);
        const jawPts = [];
        for (let i = 0; i <= 12; i++) {
            const a = (i / 12) * Math.PI;
            jawPts.push([Math.cos(a) * 0.095 * S, Math.sin(a) * 0.095 * S]);
        }
        for (let i = 12; i >= 0; i--) {
            const a = (i / 12) * Math.PI;
            jawPts.push([Math.cos(a) * 0.072 * S, Math.sin(a) * 0.072 * S]);
        }
        const jawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(jawPts, 0.022 * S, 0.004 * S, { axis: 'z' }), 0.12);
        trapGroup.add(markNamedPart(makeMesh('folded_trap_jaw', jawGeo, matIron)));
        jawGeo.dispose();

        const panMesh = makeMesh('folded_trap_pan', new THREE.CylinderGeometry(0.036 * S, 0.038 * S, 0.016 * S, 12), matBrass, false);
        panMesh.rotation.x = Math.PI * 0.5;
        panMesh.position.set(0, 0.025 * S, -0.006 * S);
        trapGroup.add(panMesh);
        backHost.add(trapGroup);

        const lanternGroup = makeGroup('back_miner_lantern');
        lanternGroup.position.set(0.115 * S, -0.045 * S, -0.085 * S);
        lanternGroup.rotation.set(0.08, -0.15, -0.10);
        const rLantern = 0.042 * S;
        const lBase = makeMesh('lantern_base', makeRoundedBox(rLantern * 2.0, 0.024 * S, rLantern * 2.0, 0.006 * S, 2, 2.2), matBrass);
        lBase.position.y = -0.048 * S;
        lanternGroup.add(lBase);
        const lCapGeo = makeLatheProfile([[0, 0.056 * S], [rLantern * 0.55, 0.044 * S], [rLantern * 1.15, 0.018 * S], [0, 0.018 * S]], 12);
        const lCap = makeMesh('lantern_cap', lCapGeo, matBrass);
        lCap.position.y = 0.028 * S;
        lanternGroup.add(lCap);
        lCapGeo.dispose();
        const lGlass = makeMesh('lantern_glass', new THREE.CylinderGeometry(rLantern * 0.78, rLantern * 0.78, 0.078 * S, 12), matGlass, false);
        lanternGroup.add(lGlass);
        const lCore = markNamedPart(makeMesh('lantern_core', makeRoundedBox(rLantern * 0.72, 0.052 * S, rLantern * 0.72, 0.012 * S, 2, 2.2), matCore, false));
        lanternGroup.add(lCore);
        backHost.add(lanternGroup);
        makeStrutBetween('lantern_bracket', [0.115 * S, 0.04 * S, -0.03 * S], [0.115 * S, 0.015 * S, -0.082 * S], 0.008 * S, matIron, { parent: backHost });

        if (pauldronsTier >= 3) {
            for (const [idx, sx] of [-0.075 * S, -0.025 * S].entries()) {
                const stakeGeo = makeLatheProfile([[0, 0], [0.014 * S, 0.012 * S], [0.012 * S, 0.28 * S], [0, 0.34 * S]], 8);
                const stake = makeMesh(`back_stake_${idx}`, stakeGeo, matWood);
                stake.position.set(sx, -0.10 * S, -0.042 * S);
                stake.rotation.z = -0.22 + idx * 0.14;
                backHost.add(stake);
                stakeGeo.dispose();
            }
        }
    } else {
        const slingPack = markNamedPart(makeMesh('light_snare_pack', makeRoundedBox(0.19 * S, 0.18 * S, 0.078 * S, 0.024 * S, 2, 2.3), matCloth));
        slingPack.position.set(0, 0.02 * S, -0.032 * S);
        backHost.add(slingPack);
        const slingFlap = makeMesh('light_snare_flap', makeRoundedBox(0.20 * S, 0.058 * S, 0.084 * S, 0.016 * S, 2, 2.3), matLeather);
        slingFlap.position.set(0, 0.082 * S, -0.036 * S);
        backHost.add(slingFlap);
        const slingClasp = makeMesh('light_snare_clasp', makeRoundedBox(0.034 * S, 0.032 * S, 0.018 * S, 0.006 * S, 2, 2.2), matBrass, false);
        slingClasp.position.set(0, 0.046 * S, -0.078 * S);
        backHost.add(slingClasp);
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0] + 0.02 * S, pouchPos[1] + L.torsoLocalY, pouchPos[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    if (legRRef) {
        addSocket('thigh_holster_r', legRRef.upperBone, [-0.072 * S, -L.upperLegLen * 0.45, 0.01 * S], [0, -Math.PI * 0.5, 0], {
            accepts: ['weapon_melee']
        });
    }
    addSocket('mouth_fx', faceRes?.jawPivot ?? trunk.headPivot, [0, 0, 0.14 * S], [0, 0, 0], {
        accepts: ['vfx_breath']
    });

    addAutoCollider(animGroup, { name: 'col_kobold_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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
            lowerArmLength: Number(L.lowerArmLen.toFixed(4)),
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}