// Asset: orc_rogue | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: Orc Rogue (vinyl_chibi humanoid, tusked jaw, asymmetric bandolier & vials, articulated pauldrons & ears)
// Rig: biped_humanoid (lite_11 / standard_15 ready, 6-channel facial morphs, hybrid skinning)

export const meta = {
    id: 'orc_rogue',
    name: 'Orc Rogue',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'orc', 'rogue', 'assassin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'shadow_clan', options: ['shadow_clan', 'blood_fang', 'bog_stalker'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.18, min: 1.0, max: 1.32, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'assassin_hood', options: ['assassin_hood', 'mohawk_bare', 'bandana_topknot'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Shadow Cutthroat', values: { colorway: 'shadow_clan', accentColor: '', buildWidth: 1.18, pauldronsTier: 2, headgearStyle: 'assassin_hood', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lean Bog Scout', values: { colorway: 'bog_stalker', accentColor: '', buildWidth: 1.0, pauldronsTier: 1, headgearStyle: 'mohawk_bare', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Warboss Enforcer', values: { colorway: 'blood_fang', accentColor: '', buildWidth: 1.32, pauldronsTier: 3, headgearStyle: 'mohawk_bare', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Venom Nightblade', values: { colorway: 'shadow_clan', accentColor: '#39FF14', buildWidth: 1.14, pauldronsTier: 2, headgearStyle: 'assassin_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Blood Fang Raider', values: { colorway: 'blood_fang', accentColor: '#FF9E2C', buildWidth: 1.22, pauldronsTier: 2, headgearStyle: 'bandana_topknot', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['serrated_orc_dagger', 'venom_vial_pickup', 'leather_stealth_pack', 'dungeon_loot_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHoodShell,
        mountPivotAtLocal, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['shadow_clan', 'blood_fang', 'bog_stalker'], 'shadow_clan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.0, 1.32, 1.18);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['assassin_hood', 'mohawk_bare', 'bandana_topknot'], 'assassin_hood');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        shadow_clan: {
            skin: '#5E8A4E', tunic: '#2E3440', sash: '#B83B4A', leather: '#523A28', leatherDark: '#2A2320',
            iron: '#5A6470', brass: '#D4A24C', bone: '#DDD2BC', hair: '#232732', gem: '#39D353'
        },
        blood_fang: {
            skin: '#6B8246', tunic: '#5E2932', sash: '#C94A38', leather: '#4A3122', leatherDark: '#261D19',
            iron: '#68717E', brass: '#D99B43', bone: '#E2D6BE', hair: '#2B1E19', gem: '#FF9E2C'
        },
        bog_stalker: {
            skin: '#729466', tunic: '#384F40', sash: '#B87A35', leather: '#4D3F2E', leatherDark: '#272924',
            iron: '#566268', brass: '#C69C4A', bone: '#D6CEB8', hair: '#262A34', gem: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.shadow_clan;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.245 * S,
        hipY: 0.67 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.225 * S,
        lowerArmLen: 0.215 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.315 * S,
        lowerLegLen: 0.315 * S,
        soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_orc_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matTunic = makeMat('mat_orc_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matSash = makeMat('mat_orc_sash', 'cloth_accent', { color: pal.sash, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_orc_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matLeatherDark = makeMat('mat_orc_leather_dark', 'secondary_trim', { color: pal.leatherDark, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matIron = makeMat('mat_orc_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.25 });
    const matBrass = makeMat('mat_orc_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matBone = makeMat('mat_orc_bone', 'stone_mineral', { color: pal.bone, roughness: 0.56, metalness: 0.02, microKind: 'horn_bone' });
    const matHair = makeMat('mat_orc_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGlass = makeMat('mat_vial_glass', 'glass_clear', { color: '#C8F4E8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false });
    const matGem = makeMat('mat_orc_venom', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30, nightEmissive: gemHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    const matClanDecal = makeCanvasDecal('mat_orc_clan_sigil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.save();
        ctx.translate(w * 0.5, h * 0.5);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(0, 0, w * 0.38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.sash;
        for (const sgn of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(sgn * w * 0.24, h * 0.18);
            ctx.quadraticCurveTo(sgn * w * 0.14, -h * 0.08, sgn * w * 0.08, -h * 0.26);
            ctx.quadraticCurveTo(sgn * w * 0.02, h * 0.02, sgn * w * 0.12, h * 0.22);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = pal.bone;
        ctx.beginPath();
        ctx.moveTo(0, -h * 0.30);
        ctx.lineTo(w * 0.06, h * 0.04);
        ctx.lineTo(0, h * 0.28);
        ctx.lineTo(-w * 0.06, h * 0.04);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }, { size: 256, clipCircle: true, roughness: 0.55, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.shadow_clan;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_orc_skin) matByName.mat_orc_skin.color.set(p.skin);
        if (matByName.mat_orc_tunic) matByName.mat_orc_tunic.color.set(p.tunic);
        if (matByName.mat_orc_sash) matByName.mat_orc_sash.color.set(p.sash);
        if (matByName.mat_orc_leather) matByName.mat_orc_leather.color.set(p.leather);
        if (matByName.mat_orc_leather_dark) matByName.mat_orc_leather_dark.color.set(p.leatherDark);
        if (matByName.mat_orc_iron) matByName.mat_orc_iron.color.set(p.iron);
        if (matByName.mat_orc_brass) matByName.mat_orc_brass.color.set(p.brass);
        if (matByName.mat_orc_bone) matByName.mat_orc_bone.color.set(p.bone);
        if (matByName.mat_orc_hair) matByName.mat_orc_hair.color.set(p.hair);
        if (matByName.mat_orc_venom) {
            matByName.mat_orc_venom.color.set(g);
            setDayEmissive(matByName.mat_orc_venom, g, 0.30);
            setNightEmissive(matByName.mat_orc_venom, g, 1.4);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeatherDark);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('orc_torso', torsoSpec.makeTorsoGeo(), matLeatherDark));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 26, lapelFlare: 0.014 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('orc_rogue_vest', vestGeo, matTunic)));
    vestGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.50, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('orc_chest_guard', cuirassGeo, matLeather));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('orc_utility_belt', beltGeo, matLeatherDark)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleFrame = makeMesh('belt_buckle_frame', makeRoundedBox(0.068 * S, 0.058 * S, 0.022 * S, 0.008 * S, 2, 2.4), matIron);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);

    const buckleGem = makeMesh('belt_buckle_gem', makeRoundedBox(0.030 * S, 0.028 * S, 0.014 * S, 0.006 * S, 2, 2.5), matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(buckleGem);

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.55, 0.010 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.12 * S, -1.05, 0.010 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.022 * S, strapWidth: 0.044 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('rogue_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const rVial = 0.013 * S;
    const vialH = 0.052 * S;
    for (let i = 0; i < 2; i++) {
        const yV = L.torsoH * (0.68 - i * 0.15);
        const angV = 0.22 - i * 0.30;
        const vPos = torsoSpec.evalOuterSurfaceAt(yV, angV, 0.024 * S);
        const vialGroup = new THREE.Group();
        vialGroup.name = `venom_vial_${i + 1}`;
        vialGroup.position.set(vPos[0], vPos[1], vPos[2]);
        vialGroup.rotation.set(0.08, angV, -0.45);
        const coreMesh = makeMesh(`vial_liquid_${i + 1}`, new THREE.CylinderGeometry(rVial * 0.72, rVial * 0.72, vialH * 0.68, 8), matGem, false);
        coreMesh.position.y = -vialH * 0.06;
        vialGroup.add(coreMesh);
        const glassMesh = makeMesh(`vial_glass_${i + 1}`, new THREE.CylinderGeometry(rVial, rVial, vialH, 10), matGlass, false);
        vialGroup.add(glassMesh);
        const capMesh = makeMesh(`vial_cap_${i + 1}`, new THREE.CylinderGeometry(rVial * 0.85, rVial * 0.95, 0.016 * S, 8), matBrass);
        capMesh.position.y = vialH * 0.54;
        vialGroup.add(capMesh);
        const strapLoop = makeMesh(`vial_strap_${i + 1}`, makeRoundedBox(rVial * 2.4, 0.012 * S, rVial * 2.4, 0.003 * S, 1, 2.2), matLeatherDark);
        vialGroup.add(strapLoop);
        trunk.torsoPivot.add(vialGroup);
    }

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 1.38, 0.020 * S);
    const pouchMesh = makeMesh('hip_lockpick_pouch', makeRoundedBox(0.054 * S, 0.072 * S, 0.078 * S, 0.014 * S, 2, 2.4), matLeather);
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.set(0, 0.22, -0.10);
    trunk.torsoPivot.add(pouchMesh);
    const pouchClasp = makeMesh('pouch_clasp', makeRoundedBox(0.018 * S, 0.018 * S, 0.022 * S, 0.004 * S, 1, 2.2), matBrass);
    pouchClasp.position.set(pouchPos[0] + 0.024 * S, pouchPos[1] + 0.008 * S, pouchPos[2] + 0.010 * S);
    trunk.torsoPivot.add(pouchClasp);

    const trophyPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, -1.35, 0.018 * S);
    const fangGeo = makeTaperedTube([[0, 0, 0], [-0.014 * S, -0.032 * S, 0.010 * S], [-0.008 * S, -0.068 * S, 0.024 * S]], [0.012 * S, 0.008 * S, 0.002 * S], 8, 8);
    const fangTrophy = makeMesh('hip_fang_trophy', fangGeo, matBone);
    fangTrophy.position.set(trophyPos[0], trophyPos[1], trophyPos[2]);
    trunk.torsoPivot.add(fangTrophy);
    fangGeo.dispose();

    const packW = 0.22 * S * Math.min(1.12, buildWidth);
    const packH = 0.23 * S;
    const packD = 0.105 * S;
    const packZ = -(torsoSpec.evalOuterAtY(L.torsoH * 0.56).rz + packD * 0.44);
    const packY = trunk.toUpperTorsoY(L.torsoH * 0.56);
    const backPack = markNamedPart(makeMesh('rogue_stealth_pack', makeRoundedBox(packW, packH, packD, 0.026 * S, 2, 2.3), matLeather));
    backPack.position.set(0, packY, packZ);
    trunk.upperTorsoHost.add(backPack);

    const packFlap = makeMesh('pack_top_flap', makeRoundedBox(packW * 1.04, 0.056 * S, packD * 1.08, 0.016 * S, 2, 2.3), matLeatherDark);
    packFlap.position.set(0, packY + packH * 0.42, packZ - 0.006 * S);
    trunk.upperTorsoHost.add(packFlap);

    for (const sgn of [-1, 1]) {
        const strap = makeMesh(`pack_buckle_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, 0.044 * S, 0.018 * S, 0.004 * S, 1, 2.2), matBrass);
        strap.position.set(sgn * packW * 0.28, packY + packH * 0.26, packZ - packD * 0.50);
        trunk.upperTorsoHost.add(strap);
    }

    const bedrollGeo = makeLatheProfile([[0, -packW * 0.56], [0.036 * S, -packW * 0.54], [0.040 * S, 0], [0.036 * S, packW * 0.54], [0, packW * 0.56]], 12);
    const bedroll = makeMesh('pack_bedroll', bedrollGeo, matSash);
    bedroll.rotation.z = Math.PI * 0.5;
    bedroll.position.set(0, packY + packH * 0.56, packZ - 0.008 * S);
    trunk.upperTorsoHost.add(bedroll);
    bedrollGeo.dispose();

    mountSurfaceDecal('pack_clan_sigil', backPack, matClanDecal, [packW * 0.56, packW * 0.56], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, -0.022 * S], conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    const rearBeltZ = -(torsoSpec.evalOuterAtY(0.10 * S).rz + 0.022 * S);
    const scabbardGeo = makeRoundedBox(0.24 * S, 0.038 * S, 0.028 * S, 0.008 * S, 2, 2.3);
    const scabbard = makeMesh('rear_dagger_scabbard', scabbardGeo, matLeatherDark);
    scabbard.position.set(0.01 * S, 0.10 * S, rearBeltZ);
    scabbard.rotation.z = 0.16;
    trunk.torsoPivot.add(scabbard);
    scabbardGeo.dispose();
    const scabbardHilt = makeMesh('rear_dagger_hilt', new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.085 * S, 8), matIron);
    scabbardHilt.position.set(-0.14 * S, 0.075 * S, rearBeltZ);
    scabbardHilt.rotation.z = Math.PI * 0.5 + 0.16;
    trunk.torsoPivot.add(scabbardHilt);

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.060 * S, 0.068 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('orc_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.062 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin, teeth: matBone }, {
        headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw'
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalVinylHeadPoint(L.headH, sgn * 88, -4, -0.014 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [earBase[0], headCenterY + earBase[1], earBase[2]], {
            role: 'ear_twitch', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-18, 18], z: [-15, 15] }
        });
        const earGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.055 * S, 0.012 * S, -0.012 * S],
            [sgn * 0.115 * S, 0.038 * S, -0.028 * S]
        ], [0.026 * S, 0.018 * S, 0.004 * S], 10, 8, { profile: 'blade_lock', aspect: 0.55, widthHint: [0, 1, 0] });
        earPivot.add(makeMesh(`orc_ear_${side}`, earGeo, matSkin));
        earGeo.dispose();

        if (side === 'l') {
            for (let k = 0; k < 2; k++) {
                const rRing = (0.015 - k * 0.002) * S;
                const earRing = makeMesh(`ear_ring_l_${k + 1}`, new THREE.TorusGeometry(rRing, 0.0035 * S, 6, 12), matBrass);
                earRing.position.set(sgn * (0.048 + k * 0.024) * S, (0.012 + k * 0.008) * S, -(0.010 + k * 0.006) * S);
                earRing.rotation.set(0.25, 0.4, 0.2);
                earPivot.add(earRing);
            }
        }
    }

    if (headgearStyle === 'assassin_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'assassin_cowl', expand: 1.12, crownExpand: 1.16, sideExpand: 1.12, backExpand: 1.18,
            wallThick: 0.018 * S, faceOpenHalfWDeg: 52, browPeak: 0.026 * S, tailLength: 0.24 * S
        });
        const hoodMesh = markNamedPart(makeMesh('assassin_hood', hoodGeo, matTunic));
        hoodMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true, showCap: false });
        underHair.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(underHair.group);
    } else if (headgearStyle === 'mohawk_bare') {
        const mohawk = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBrass });
        mohawk.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(mohawk.group);
    } else {
        const topknot = buildStylizedHairstyle(L.headH, 'topknot', matHair, { hasTail: true, claspMat: matBone });
        topknot.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(topknot.group);

        const bandPts = [];
        for (let i = 0; i < 16; i++) {
            const az = (i / 16) * 360 - 180;
            const pt = evalVinylHeadPoint(L.headH, az, 26, 0.006 * S);
            bandPts.push([pt[0], headCenterY + pt[1], pt[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.015 * S, 24, 8, { closed: true, profile: 'strap', aspect: 1.8 });
        trunk.headPivot.add(markNamedPart(makeMesh('rogue_bandana', bandGeo, matSash)));
        bandGeo.dispose();

        const knotPt = evalVinylHeadPoint(L.headH, 180, 22, 0.014 * S);
        for (const sgn of [-1, 1]) {
            const tailGeo = makeTaperedTube([
                [knotPt[0], headCenterY + knotPt[1], knotPt[2]],
                [knotPt[0] + sgn * 0.036 * S, headCenterY + knotPt[1] - 0.045 * S, knotPt[2] - 0.038 * S],
                [knotPt[0] + sgn * 0.062 * S, headCenterY + knotPt[1] - 0.11 * S, knotPt[2] - 0.052 * S]
            ], [0.012 * S, 0.016 * S, 0.008 * S], 8, 6, { profile: 'ribbon', aspect: 0.35 });
            trunk.headPivot.add(makeMesh(`bandana_tail_${sgn > 0 ? 'l' : 'r'}`, tailGeo, matSash));
            tailGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.064 * S, rJoint: 0.052 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const armBandGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.42, yEndFrac: 0.72, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.006 * S });
        arm.upperAttachFrame.add(makeMesh(`arm_wrap_${side}`, armBandGeo, matLeatherDark));
        armBandGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, bracerGeo, matLeather));
        bracerGeo.dispose();

        const guardPlate = makeMesh(`bracer_plate_${side}`, makeRoundedBox(0.022 * S, 0.10 * S, 0.054 * S, 0.006 * S, 2, 2.3), matIron);
        guardPlate.position.set(sgn * 0.050 * S, -L.lowerArmLen * 0.52, 0);
        arm.lowerAttachFrame.add(guardPlate);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeatherDark, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const isHeroSide = side === 'l' || pauldronsTier === 3;
            const pW = (isHeroSide ? 0.145 : 0.118) * S * (0.90 + pauldronsTier * 0.08);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, isHeroSide ? matIron : matLeather);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (isHeroSide) {
                const spikeCount = pauldronsTier === 3 ? 3 : 2;
                for (let k = 0; k < spikeCount; k++) {
                    const zOff = (k - (spikeCount - 1) * 0.5) * 0.042 * S;
                    const spike = makeMesh(`pauldron_spike_${side}_${k + 1}`, new THREE.ConeGeometry(0.014 * S, 0.052 * S, 6), matBrass);
                    spike.position.set(sgn * (pW * 0.42), 0.052 * S, zOff);
                    spike.rotation.z = -sgn * 0.46;
                    pPivot.add(spike);
                }
            }
        }
    }

    let rightLeg = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeatherDark, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.072 * S, rJoint: 0.058 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        if (side === 'r') rightLeg = leg;
        const relaxedUpper = { ...leg.jointSpecs.upper, limitsDeg: { x: [-48, 48], y: [-24, 24], z: [-28, 28] } };
        registerJoint(leg.upperBone, relaxedUpper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneePad = makeMesh(`knee_pad_${side}`, makeRoundedBox(0.068 * S, 0.072 * S, 0.030 * S, 0.012 * S, 2, 2.4), matIron);
        kneePad.position.set(0, -0.020 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneePad);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matHair, hardware: matIron }, {
            leg, soleH: L.soleH, hasToeCap: true, hasBuckle: true, scale: S
        });
    }

    buildHumanoidScarf(torsoSpec, trunk, matSash, { scale: S, side: 'l', tasselMat: matBrass });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.torsoW * 0.56, 0.06 * S, 0.02 * S], [0.25, 0, -0.18], {
        accepts: ['weapon_melee']
    });
    if (rightLeg) {
        addSocket('thigh_holster_r', rightLeg.upperBone, [-0.082 * S, -L.upperLegLen * 0.45, 0.01 * S], [0, -Math.PI * 0.5, 0], {
            accepts: ['weapon_melee']
        });
    }
    addSocket('mouth_fx', faceRes?.jawPivot ?? trunk.headPivot, [0, faceRes?.jawPivot ? 0 : headCenterY - 0.07 * S, 0.18 * S], [0, 0, 0], {
        accepts: ['vfx_breath']
    });

    addAutoCollider(animGroup, { name: 'col_orc_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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