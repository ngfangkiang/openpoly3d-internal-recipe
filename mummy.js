// Asset: mummy | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Ancient Pharaoh Mummy (Vinyl Chibi Humanoid · Hybrid Skinned Biped)
// Modular Recipe -> Compiled via scripts/pack.mjs to Standalone model.js + manifest.json

export const meta = {
    id: 'mummy',
    name: 'Ancient Pharaoh Mummy',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'mummy', 'undead', 'ancient_egypt', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'linen_pharaoh', options: ['linen_pharaoh', 'obsidian_tomb', 'jade_cursed'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'nemes_crown', options: ['bandaged_wrap', 'nemes_crown', 'scarab_hood'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Linen Pharaoh', values: { colorway: 'linen_pharaoh', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'nemes_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tomb Thrall', values: { colorway: 'linen_pharaoh', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'bandaged_wrap', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Obsidian Sovereign', values: { colorway: 'obsidian_tomb', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'nemes_crown', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Cursed Awakening', values: { colorway: 'jade_cursed', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'scarab_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Scarab Guardian', values: { colorway: 'obsidian_tomb', accentColor: '#FF9E2C', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'scarab_hood', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['pharaoh_khopesh_blade', 'golden_ankh_staff', 'cursed_canopic_jar', 'sandstone_sarcophagus'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, makeGroup,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeSubdividedSheet, makeSmoothBlob, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHairCap, makeHelmetShell, makeHoodShell, makeBonePivot, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, bindAutoSkinByAxis, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['linen_pharaoh', 'obsidian_tomb', 'jade_cursed'], 'linen_pharaoh');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['bandaged_wrap', 'nemes_crown', 'scarab_hood'], 'nemes_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        linen_pharaoh: { linen: '#E8D9BC', wrapAlt: '#C9B38C', skin: '#6A584C', trim: '#1E4D7B', gold: '#D4A24C', stone: '#7C756B', gem: '#00E5FF' },
        obsidian_tomb: { linen: '#C9BEB0', wrapAlt: '#8D8377', skin: '#3F3A42', trim: '#2A2636', gold: '#E0AC48', stone: '#4E535D', gem: '#FF9E2C' },
        jade_cursed: { linen: '#D4D9C5', wrapAlt: '#9EB096', skin: '#495A4F', trim: '#1C5B52', gold: '#C9B258', stone: '#576661', gem: '#39FF88' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.linen_pharaoh;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        rNeckTop: 0.056 * S, rNeckBot: 0.062 * S, rScroll: 0.028 * S
    });

    const matLinen = makeMat('mat_mummy_linen', 'primary_surface', { color: pal.linen, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm', aoBottom: 0.72 });
    const matWrapAlt = makeMat('mat_mummy_wrap_alt', 'cloth_accent', { color: pal.wrapAlt, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm', aoBottom: 0.70 });
    const matSkin = makeMat('mat_mummy_skin', 'organic_skin', { color: pal.skin, roughness: 0.46, metalness: 0.04 });
    const matTrim = makeMat('mat_mummy_trim', 'secondary_trim', { color: pal.trim, roughness: 0.44, metalness: 0.08, microKind: 'leather' });
    const matGold = makeMat('mat_mummy_gold', 'metal_hardware', { color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matStone = makeMat('mat_mummy_stone', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.02 });
    const matGem = makeMat('mat_mummy_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28, nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCartoucheDecal = makeCanvasDecal('mat_mummy_cartouche', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'arid_hieroglyph', { bgColor: pal.stone, primaryColor: pal.gold, accentColor: gemHex, transparentBg: false });
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = Math.max(4, w * 0.045);
        ctx.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
    }, { size: 512, roughness: 0.65, metalness: 0.12, transparent: false, dayEmissive: gemHex, dayEmissiveIntensity: 0.0, nightEmissive: gemHex, nightEmissiveIntensity: 0.35, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.linen_pharaoh;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_mummy_linen) matByName.mat_mummy_linen.color.set(p.linen);
        if (matByName.mat_mummy_wrap_alt) matByName.mat_mummy_wrap_alt.color.set(p.wrapAlt);
        if (matByName.mat_mummy_skin) matByName.mat_mummy_skin.color.set(p.skin);
        if (matByName.mat_mummy_trim) matByName.mat_mummy_trim.color.set(p.trim);
        if (matByName.mat_mummy_gold) matByName.mat_mummy_gold.color.set(p.gold);
        if (matByName.mat_mummy_stone) matByName.mat_mummy_stone.color.set(p.stone);
        if (matByName.mat_mummy_gem) {
            matByName.mat_mummy_gem.color.set(g);
            setDayEmissive(matByName.mat_mummy_gem, g, 0.28);
            setNightEmissive(matByName.mat_mummy_gem, g, 1.45);
        }
        if (matByName.mat_mummy_cartouche) {
            setDayEmissive(matByName.mat_mummy_cartouche, g, 0.0);
            setNightEmissive(matByName.mat_mummy_cartouche, g, 0.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLinen);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('mummy_torso_core', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const torsoWrapGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.95, { clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.014 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('mummy_torso_wrap', torsoWrapGeo, matLinen)));
    torsoWrapGeo.dispose();

    const ribHeights = [0.22 * S, 0.31 * S, 0.39 * S];
    for (let i = 0; i < ribHeights.length; i++) {
        const ry = ribHeights[i];
        const bandGeo = makeConformedGarmentShell(torsoSpec, ry - 0.022 * S, ry + 0.022 * S, { isTrimBand: true, thickness: 0.011 * S });
        const bandMesh = markNamedPart(makeMesh(`mummy_bandage_rib_${i + 1}`, bandGeo, i % 2 === 0 ? matWrapAlt : matLinen));
        trunk.torsoPivot.add(bandMesh);
        bandGeo.dispose();
    }

    const collarGeo = makeLatheProfile([
        [0, 0], [0.145 * S * buildWidth, 0.005 * S], [0.158 * S * buildWidth, 0.022 * S],
        [0.122 * S * buildWidth, 0.042 * S], [0.072 * S, 0.046 * S], [0, 0.044 * S]
    ], 24, [1.0, 1.0, 0.86]);
    const usekhCollar = markNamedPart(makeMesh('mummy_usekh_collar', collarGeo, matGold));
    usekhCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.048 * S), 0.012 * S);
    trunk.upperTorsoHost.add(usekhCollar);
    collarGeo.dispose();

    const collarInlayGeo = makeLatheProfile([
        [0, 0], [0.125 * S * buildWidth, 0.004 * S], [0.132 * S * buildWidth, 0.016 * S],
        [0.095 * S * buildWidth, 0.028 * S], [0, 0.026 * S]
    ], 24, [1.0, 1.0, 0.86]);
    const collarInlay = makeMesh('mummy_collar_inlay', collarInlayGeo, matTrim);
    collarInlay.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.032 * S), 0.015 * S);
    trunk.upperTorsoHost.add(collarInlay);
    collarInlayGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('mummy_royal_belt', beltGeo, matTrim)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.004 * S);
    const buckleFrame = makeMesh('mummy_belt_buckle', makeRoundedBox(0.076 * S, 0.058 * S, 0.024 * S, 0.010 * S, 2, 2.5), matGold);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);

    const corePivot = mountPivotAtLocal('core_pivot', trunk.torsoPivot, [bucklePos[0], bucklePos[1], bucklePos[2] + 0.014 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });
    const scarabGemGeo = makeSmoothBlob(0.020 * S, { wSeg: 12, hSeg: 10, amp: 0.04, scaleX: 0.85, scaleY: 1.15, scaleZ: 0.65, seed: 17 });
    corePivot.add(markNamedPart(makeMesh('mummy_scarab_core', scarabGemGeo, matGem, false)));
    scarabGemGeo.dispose();

    for (const sgn of [-1, 1]) {
        const wingBar = makeMesh(`mummy_buckle_wing_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.034 * S, 0.020 * S, 0.012 * S, 0.004 * S, 2, 2.2), matGold);
        wingBar.position.set(bucklePos[0] + sgn * 0.048 * S, bucklePos[1], bucklePos[2] - 0.004 * S);
        wingBar.rotation.y = -sgn * 0.32;
        trunk.torsoPivot.add(wingBar);
    }

    const diagStrapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [-L.torsoW * 0.34, L.torsoH * 0.86, 0.02 * S],
        [L.torsoW * 0.38, 0.11 * S, 0.02 * S],
        { mode: 'cross_chest', clearance: 0.036 * S, strapWidth: 0.044 * S, strapThick: 0.012 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('mummy_cross_bandage', diagStrapGeo, matWrapAlt)));
    diagStrapGeo.dispose();

    const apronPivot = makeBonePivot('apron_pivot', trunk.hipsPivot, [0, 0.048 * S, hipSlice.rz + 0.032 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 25], z: [-15, 15] }
    });
    const apronGeo = makeSubdividedSheet(0.115 * S, 0.23 * S, 0.012 * S, {
        segX: 4, segY: 6, topWidthRatio: 0.82, bottomWidthRatio: 1.08, curveZ: 0.018 * S, wrapCurvX: 0.65, centered: false
    });
    const apronRig = bindAutoSkinByAxis('mummy_shendyt_apron', apronGeo, matTrim, { boneCount: 2, bonePrefix: 'apron', axis: 'y', invert: true, parent: apronPivot });
    apronGeo.dispose();
    const apronHem = makeMesh('mummy_apron_gold_hem', makeRoundedBox(0.122 * S, 0.022 * S, 0.016 * S, 0.004 * S, 2, 2.2), matGold);
    apronHem.position.set(0, -0.02 * S, 0.004 * S);
    apronRig.tipBone.add(apronHem);

    const scrollGrp = makeGroup('mummy_hip_scroll_grp');
    scrollGrp.position.set(-(pelvisW * 0.5 + 0.018 * S), 0.04 * S, 0.02 * S);
    scrollGrp.rotation.set(0.22, 0.14, -0.18);
    trunk.hipsPivot.add(scrollGrp);
    const scrollBodyGeo = makeLatheProfile([[0, -0.075 * S], [L.rScroll, -0.072 * S], [L.rScroll, 0.072 * S], [0, 0.075 * S]], 12);
    scrollGrp.add(markNamedPart(makeMesh('mummy_papyrus_scroll', scrollBodyGeo, matLinen)));
    scrollBodyGeo.dispose();
    for (const [idx, yEnd] of [-0.074 * S, 0.074 * S].entries()) {
        const capGeo = makeLatheProfile([[0, -0.012 * S], [L.rScroll * 1.18, -0.010 * S], [L.rScroll * 1.18, 0.010 * S], [0, 0.012 * S]], 12);
        const capMesh = makeMesh(`mummy_scroll_cap_${idx + 1}`, capGeo, matGold);
        capMesh.position.set(0, yEnd, 0);
        scrollGrp.add(capMesh);
        capGeo.dispose();
    }
    const scrollBand = makeMesh('mummy_scroll_tie', makeRoundedBox(L.rScroll * 2.2, 0.024 * S, L.rScroll * 2.2, 0.006 * S, 2, 2.2), matTrim);
    scrollGrp.add(scrollBand);

    const backTabletZ = -(L.torsoD * 0.5 + 0.024 * S);
    const backTabletY = trunk.toUpperTorsoY(L.torsoH * 0.56);
    const backTabletGeo = makeRoundedBox(0.145 * S, 0.185 * S, 0.032 * S, 0.012 * S, 2, 2.4);
    const backTablet = markNamedPart(makeMesh('mummy_back_cartouche', backTabletGeo, matStone));
    backTablet.position.set(0, backTabletY, backTabletZ);
    trunk.upperTorsoHost.add(backTablet);
    backTabletGeo.dispose();

    const backFrameGeo = makeRoundedBox(0.162 * S, 0.202 * S, 0.018 * S, 0.010 * S, 2, 2.4);
    const backFrame = makeMesh('mummy_back_cartouche_frame', backFrameGeo, matGold);
    backFrame.position.set(0, backTabletY, backTabletZ + 0.008 * S);
    trunk.upperTorsoHost.add(backFrame);
    backFrameGeo.dispose();

    mountSurfaceDecal('mummy_back_decal', backTablet, matCartoucheDecal, [0.112 * S, 0.145 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    for (const sgn of [-1, 1]) {
        const rivet = makeMesh(`mummy_back_rivet_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * S, 0.018 * S, 0.016 * S, 0.005 * S, 2, 2.2), matGold);
        rivet.position.set(sgn * 0.056 * S, backTabletY + 0.072 * S, backTabletZ - 0.012 * S);
        trunk.upperTorsoHost.add(rivet);
    }

    buildHumanoidScarf(torsoSpec, trunk, matWrapAlt, { scale: S, side: 'l', tasselMat: matGold, tailLen: 0.44 * S });

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(L.rNeckTop, L.rNeckBot, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const neckWrapGeo = makeLatheProfile([
        [0, 0], [L.rNeckBot * 1.24, 0.004 * S], [L.rNeckBot * 1.28, 0.022 * S],
        [L.rNeckTop * 1.24, 0.040 * S], [0, 0.042 * S]
    ], 16);
    const neckWrap = makeMesh('mummy_neck_wrap', neckWrapGeo, matLinen);
    neckWrap.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.005 * S), 0);
    trunk.upperTorsoHost.add(neckWrap);
    neckWrapGeo.dispose();

    const headMesh = markNamedPart(makeMesh('mummy_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    const headWrapGrp = makeGroup('mummy_head_wraps');
    headWrapGrp.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headWrapGrp);

    const browBandPts = [];
    const jawBandPts = [];
    for (let i = 0; i < 16; i++) {
        const az = -180 + (i / 16) * 360;
        browBandPts.push(evalVinylHeadPoint(L.headH, az, 24 + Math.sin((az * Math.PI) / 180) * 3, 0.008 * S));
        jawBandPts.push(evalVinylHeadPoint(L.headH, az, -26 - Math.cos((az * Math.PI) / 180) * 4, 0.007 * S));
    }
    const browBandGeo = makeTaperedTube(browBandPts, 0.017 * S, 24, 8, { closed: true, profile: 'strap', aspect: 2.2, normalHint: [0, 1, 0] });
    headWrapGrp.add(markNamedPart(makeMesh('mummy_brow_bandage', browBandGeo, matLinen)));
    browBandGeo.dispose();

    const jawBandGeo = makeTaperedTube(jawBandPts, 0.016 * S, 24, 8, { closed: true, profile: 'strap', aspect: 2.1, normalHint: [0, 1, 0] });
    headWrapGrp.add(markNamedPart(makeMesh('mummy_jaw_bandage', jawBandGeo, matWrapAlt)));
    jawBandGeo.dispose();

    const crownPts = [
        evalVinylHeadPoint(L.headH, 180, 12, 0.010 * S),
        evalVinylHeadPoint(L.headH, 180, 52, 0.011 * S),
        evalVinylHeadPoint(L.headH, 0, 86, 0.011 * S),
        evalVinylHeadPoint(L.headH, 0, 50, 0.010 * S)
    ];
    const crownBandGeo = makeTaperedTube(crownPts, 0.016 * S, 16, 8, { profile: 'strap', aspect: 2.4, widthHint: [1, 0, 0] });
    headWrapGrp.add(makeMesh('mummy_crown_bandage', crownBandGeo, matLinen));
    crownBandGeo.dispose();

    const backKnotPos = evalVinylHeadPoint(L.headH, 180, 14, 0.012 * S);
    const backKnot = makeMesh('mummy_head_knot', makeRoundedBox(0.052 * S, 0.036 * S, 0.030 * S, 0.010 * S, 2, 2.3), matWrapAlt);
    backKnot.position.set(backKnotPos[0], backKnotPos[1], backKnotPos[2]);
    headWrapGrp.add(backKnot);

    if (headgearStyle === 'bandaged_wrap') {
        const capGeo = makeHairCap(L.headH, { crownExpand: 1.06, sideExpand: 1.05, backExpand: 1.06, frontCutRatio: 0.24, backCutRatio: -0.34 });
        headWrapGrp.add(markNamedPart(makeMesh('mummy_wrap_cap', capGeo, matLinen)));
        capGeo.dispose();

        const crossPts = [];
        for (let i = 0; i <= 10; i++) {
            const t = i / 10;
            crossPts.push(evalVinylHeadPoint(L.headH, -78 + t * 156, 30 + t * 14, 0.013 * S));
        }
        const crossGeo = makeTaperedTube(crossPts, 0.015 * S, 14, 8, { profile: 'strap', aspect: 2.2, normalHint: [0, 1, 0] });
        headWrapGrp.add(makeMesh('mummy_forehead_cross_wrap', crossGeo, matWrapAlt));
        crossGeo.dispose();

        const tailPts = [
            evalVinylHeadPoint(L.headH, 86, 6, 0.012 * S),
            [L.headRx + 0.042 * S, -0.04 * S, -0.01 * S],
            [L.headRx + 0.056 * S, -0.14 * S, -0.025 * S],
            [L.headRx + 0.038 * S, -0.22 * S, -0.035 * S]
        ];
        const tailGeo = makeTaperedTube(tailPts, [0.015 * S, 0.014 * S, 0.012 * S, 0.008 * S], 12, 8, { profile: 'strap', aspect: 2.1, widthHint: [0, 0, 1] });
        headWrapGrp.add(markNamedPart(makeMesh('mummy_loose_temple_wrap', tailGeo, matLinen)));
        tailGeo.dispose();

        const charmPos = evalVinylHeadPoint(L.headH, 0, 32, 0.018 * S);
        const charm = makeMesh('mummy_brow_talisman', makeRoundedBox(0.042 * S, 0.034 * S, 0.016 * S, 0.006 * S, 2, 2.4), matGold);
        charm.position.set(charmPos[0], charmPos[1], charmPos[2]);
        headWrapGrp.add(charm);
        const charmGem = makeMesh('mummy_brow_gem', makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 8, scaleZ: 0.65, seed: 5 }), matGem, false);
        charmGem.position.set(charmPos[0], charmPos[1], charmPos[2] + 0.008 * S);
        headWrapGrp.add(charmGem);
    } else if (headgearStyle === 'nemes_crown') {
        const nemesGeo = makeHelmetShell(L.headH, {
            style: 'dome_helm', expand: 1.07, crownExpand: 1.09, sideExpand: 1.11, backExpand: 1.10,
            faceOpenHalfWDeg: 56, faceTopElevDeg: 26, faceBotElevDeg: -36
        });
        headWrapGrp.add(markNamedPart(makeMesh('mummy_nemes_dome', nemesGeo, matTrim)));
        nemesGeo.dispose();

        const goldBandPts = [];
        for (let i = 0; i <= 12; i++) {
            const az = -68 + (i / 12) * 136;
            goldBandPts.push(evalVinylHeadPoint(L.headH, az, 27, 0.022 * S));
        }
        const goldBandGeo = makeTaperedTube(goldBandPts, 0.013 * S, 16, 8, { profile: 'strap', aspect: 2.0, normalHint: [0, 1, 0] });
        headWrapGrp.add(makeMesh('mummy_nemes_gold_band', goldBandGeo, matGold));
        goldBandGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.25 * S, 0.044 * S, 0.014 * S, 2, 2.3, 0.78), 0.10);
            const wingMesh = markNamedPart(makeMesh(`mummy_nemes_lappet_${side}`, wingGeo, matTrim));
            wingMesh.position.set(sgn * (L.headRx + 0.026 * S), -0.075 * S, 0.018 * S);
            wingMesh.rotation.set(0.10, -sgn * 0.24, sgn * 0.14);
            headWrapGrp.add(wingMesh);
            wingGeo.dispose();

            for (const [idx, sy] of [0.045 * S, -0.020 * S, -0.082 * S].entries()) {
                const stripe = makeMesh(`mummy_nemes_stripe_${side}_${idx + 1}`, makeRoundedBox(0.102 * S, 0.018 * S, 0.048 * S, 0.005 * S, 2, 2.2), matGold);
                stripe.position.set(0, sy, 0.003 * S);
                wingMesh.add(stripe);
            }
        }

        const uraeusBase = evalVinylHeadPoint(L.headH, 0, 30, 0.022 * S);
        const uraeusPts = [
            uraeusBase,
            [0, uraeusBase[1] + 0.042 * S, uraeusBase[2] + 0.028 * S],
            [0, uraeusBase[1] + 0.088 * S, uraeusBase[2] + 0.014 * S],
            [0, uraeusBase[1] + 0.105 * S, uraeusBase[2] + 0.036 * S]
        ];
        const uraeusGeo = makeTaperedTube(uraeusPts, [0.014 * S, 0.016 * S, 0.013 * S, 0.010 * S], 14, 8);
        headWrapGrp.add(markNamedPart(makeMesh('mummy_uraeus_cobra', uraeusGeo, matGold)));
        uraeusGeo.dispose();

        const cobraHood = makeMesh('mummy_uraeus_hood', makeRoundedBox(0.046 * S, 0.042 * S, 0.016 * S, 0.007 * S, 2, 2.4), matGold);
        cobraHood.position.set(0, uraeusBase[1] + 0.082 * S, uraeusBase[2] + 0.022 * S);
        headWrapGrp.add(cobraHood);

        const cobraGem = makeMesh('mummy_uraeus_gem', makeSmoothBlob(0.010 * S, { wSeg: 8, hSeg: 8, scaleZ: 0.7, seed: 9 }), matGem, false);
        cobraGem.position.set(0, uraeusBase[1] + 0.084 * S, uraeusBase[2] + 0.032 * S);
        headWrapGrp.add(cobraGem);

        const nemesTailBase = evalVinylHeadPoint(L.headH, 180, -16, 0.020 * S);
        const nemesTailPts = [
            nemesTailBase,
            [0, nemesTailBase[1] - 0.08 * S, nemesTailBase[2] - 0.032 * S],
            [0, nemesTailBase[1] - 0.16 * S, nemesTailBase[2] - 0.048 * S]
        ];
        const nemesTailGeo = makeTaperedTube(nemesTailPts, [0.026 * S, 0.022 * S, 0.014 * S], 10, 8);
        headWrapGrp.add(makeMesh('mummy_nemes_tail', nemesTailGeo, matTrim));
        nemesTailGeo.dispose();
    } else {
        const hoodGeo = makeHoodShell(L.headH, { style: 'nomad_drape', expand: 1.08, faceOpenHalfWDeg: 54 });
        headWrapGrp.add(markNamedPart(makeMesh('mummy_scarab_hood', hoodGeo, matTrim)));
        hoodGeo.dispose();

        const crestPos = evalVinylHeadPoint(L.headH, 0, 38, 0.034 * S);
        const scarabCrest = makeMesh('mummy_hood_scarab', makeSmoothBlob(0.028 * S, { wSeg: 12, hSeg: 10, scaleX: 1.15, scaleY: 1.3, scaleZ: 0.6, seed: 23 }), matGold);
        scarabCrest.position.set(crestPos[0], crestPos[1], crestPos[2]);
        headWrapGrp.add(scarabCrest);

        const hoodGem = makeMesh('mummy_hood_gem', makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 8, scaleZ: 0.7, seed: 11 }), matGem, false);
        hoodGem.position.set(crestPos[0], crestPos[1], crestPos[2] + 0.014 * S);
        headWrapGrp.add(hoodGem);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matLinen, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const armletGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.42, yEndFrac: 0.64, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.006 * S });
        arm.upperAttachFrame.add(makeMesh(`mummy_armlet_${side}`, armletGeo, matGold));
        armletGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.24, yEndFrac: 0.86, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`mummy_bracer_${side}`, bracerGeo, matWrapAlt)));
        bracerGeo.dispose();

        const bangleGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.76, yEndFrac: 0.92, clearance: 0.018 * S, flareTop: 0.005 * S, flareBot: 0.005 * S });
        arm.lowerAttachFrame.add(makeMesh(`mummy_wrist_bangle_${side}`, bangleGeo, matGold));
        bangleGeo.dispose();

        if (side === 'l') {
            const wristTrailPts = [
                [0.036 * S, -L.lowerArmLen * 0.62, -0.012 * S],
                [0.064 * S, -L.lowerArmLen * 0.95, -0.032 * S],
                [0.048 * S, -L.lowerArmLen * 1.38, -0.052 * S]
            ];
            const wristTrailGeo = makeTaperedTube(wristTrailPts, [0.014 * S, 0.012 * S, 0.007 * S], 10, 6, { profile: 'strap', aspect: 2.0, widthHint: [0, 0, 1] });
            arm.lowerAttachFrame.add(markNamedPart(makeMesh('mummy_wrist_streamer_l', wristTrailGeo, matLinen)));
            wristTrailGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLinen, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.034 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matGold));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pInlay = makeMesh(`pauldron_inlay_${side}`, makeRoundedBox(pW * 0.56, 0.016 * S, 0.052 * S, 0.005 * S, 2, 2.2), matTrim);
            pInlay.position.set(sgn * (pW * 0.36), 0.036 * S, 0);
            pInlay.rotation.z = -sgn * 0.42;
            pPivot.add(pInlay);

            if (pauldronsTier >= 3) {
                const crestGeo = makeCurvedPatch(pW * 0.85, 0.095 * S, 0.018 * S, 2.4 / Math.max(0.05, pW), 1.2 / Math.max(0.05, 0.095 * S), { oval: 0.70 });
                const crestMesh = makeMesh(`pauldron_tier3_${side}`, crestGeo, matGold);
                crestMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.28);
                crestMesh.position.set(sgn * (pW * 0.24), 0.054 * S, 0);
                pPivot.add(crestMesh);
                crestGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLinen, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const thighWrapGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.32, yEndFrac: 0.72, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.005 * S });
        leg.upperAttachFrame.add(makeMesh(`mummy_thigh_wrap_${side}`, thighWrapGeo, matWrapAlt));
        thighWrapGeo.dispose();

        const shinGreaveGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.48, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.005 * S });
        leg.lowerAttachFrame.add(makeMesh(`mummy_shin_band_${side}`, shinGreaveGeo, matGold));
        shinGreaveGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matTrim, sole: matStone, hardware: matGold }, { leg, soleH: L.soleH, scale: S });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.5 + 0.045 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.012 * S, 0.05 * S, 0.04 * S], [0, Math.PI * 0.35, 0], {
        accepts: ['pickup', 'tome']
    });
    addAutoCollider(animGroup, { name: 'col_mummy_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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