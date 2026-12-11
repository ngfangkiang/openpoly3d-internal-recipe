// Asset: royal_princess | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Style: vinyl_chibi
// Knobs: colorway, accentColor, buildWidth, gownTier (1-3), headgearStyle, nightMode, scale

export const meta = {
    id: 'royal_princess',
    name: 'Royal Princess',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'princess', 'royalty', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rose_sovereign', options: ['rose_sovereign', 'sapphire_starlight', 'emerald_meadow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 0.96, min: 0.88, max: 1.12, step: 0.06 },
        gownTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'tiara', options: ['tiara', 'royal_crown', 'ribbon_bow'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rose Sovereign', values: { colorway: 'rose_sovereign', accentColor: '', buildWidth: 0.96, gownTier: 2, headgearStyle: 'tiara', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Nimble Princess', values: { colorway: 'emerald_meadow', accentColor: '', buildWidth: 0.88, gownTier: 1, headgearStyle: 'ribbon_bow', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Imperial Coronation', values: { colorway: 'rose_sovereign', accentColor: '#FFD54F', buildWidth: 1.08, gownTier: 3, headgearStyle: 'royal_crown', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Starlight Gala', values: { colorway: 'sapphire_starlight', accentColor: '#00E5FF', buildWidth: 0.96, gownTier: 2, headgearStyle: 'royal_crown', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Meadow Duchess', values: { colorway: 'emerald_meadow', accentColor: '#FF9E2C', buildWidth: 1.02, gownTier: 3, headgearStyle: 'tiara', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['royal_star_scepter', 'gilded_princess_carriage', 'crystal_tiara_display', 'fairytale_castle_gazebo'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeSubdividedSheet, makeDiamondBlade, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, mountPivotAtLocal, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, bindAutoSkinByAxis, snapToSurface, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rose_sovereign', 'sapphire_starlight', 'emerald_meadow'], 'rose_sovereign');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.12, 0.96);
    const gownTier = clampInt(options.gownTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['tiara', 'royal_crown', 'ribbon_bow'], 'tiara');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, gownTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        rose_sovereign: {
            gown: '#D95B82', trim: '#FFF4E6', cape: '#8E244D', metal: '#DFB153',
            skin: '#F6CAB0', hair: '#E0A94F', boot: '#B8436A', gem: '#FF3B6B', iris: '#3A7BD5'
        },
        sapphire_starlight: {
            gown: '#3872C9', trim: '#F2F6FC', cape: '#223B73', metal: '#C6D1DE',
            skin: '#F8D2BE', hair: '#2C2E3F', boot: '#2C5294', gem: '#00E5FF', iris: '#5C9EFF'
        },
        emerald_meadow: {
            gown: '#2E8B63', trim: '#FFF6E5', cape: '#1E543E', metal: '#D4A24C',
            skin: '#F3C2A2', hair: '#6E3524', boot: '#4A6B3E', gem: '#FF9E2C', iris: '#3FB950'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.rose_sovereign;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.43 * S,
        torsoW: 0.32 * S * buildWidth,
        torsoD: 0.22 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.44 * S,
        shoulderLocalY: 0.36 * S,
        shoulderHalfW: 0.185 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.20 * S,
        hipSpreadX: 0.090 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        skirtLen: (gownTier === 1 ? 0.42 : gownTier === 2 ? 0.50 : 0.54) * S,
        rSkirtBot: (gownTier === 1 ? 0.27 : gownTier === 2 ? 0.35 : 0.41) * S,
        rCrown: 0.115 * S
    });

    const matSkin = makeMat('mat_princess_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_princess_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matGown = makeMat('mat_princess_gown', 'cloth_accent', { color: pal.gown, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_princess_trim', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.03, microKind: 'cloth_fold' });
    const matCape = makeMat('mat_princess_cape', 'cloth_accent', { color: pal.cape, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matGold = makeMat('mat_princess_gold', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_princess_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matBoot = makeMat('mat_princess_boot', 'secondary_trim', { color: pal.boot, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matGem = makeMat('mat_princess_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.14,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_royal_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: pal.cape,
            primaryColor: pal.metal,
            accentColor: gemHex,
            transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.35, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rose_sovereign;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_princess_gown) matByName.mat_princess_gown.color.set(p.gown);
        if (matByName.mat_princess_trim) matByName.mat_princess_trim.color.set(p.trim);
        if (matByName.mat_princess_cape) matByName.mat_princess_cape.color.set(p.cape);
        if (matByName.mat_princess_gold) matByName.mat_princess_gold.color.set(p.metal);
        if (matByName.mat_princess_hair) matByName.mat_princess_hair.color.set(p.hair);
        if (matByName.mat_princess_boot) matByName.mat_princess_boot.color.set(p.boot);
        if (matByName.mat_princess_skin) matByName.mat_princess_skin.color.set(p.skin);
        if (matByName.mat_princess_gem) {
            matByName.mat_princess_gem.color.set(g);
            setDayEmissive(matByName.mat_princess_gem, g, 0.22);
            setNightEmissive(matByName.mat_princess_gem, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth,
        chestRx: L.torsoW * 0.5,
        chestRz: L.torsoD * 0.5,
        waistTuck: 0.78
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.064 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.13 * S, Math.max(hipSlice.rz * 2, 0.19 * S), 0.040 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matTrim);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matTrim));
    trunk.torsoPivot.add(torsoMesh);

    const bodiceGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.88, {
        clearance: 0.012 * S,
        thickness: 0.014 * S,
        hemFlare: 0.014 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_bodice', bodiceGeo, matGown)));
    bodiceGeo.dispose();

    const stomacherPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.52, 0, 0.004 * S);
    const stomacherGeo = makeCurvedPatch(0.11 * S, 0.20 * S, 0.012 * S, 2.4 / Math.max(0.05, 0.11 * S), 0.6, { oval: 0.65 });
    const stomacher = makeMesh('char_stomacher', stomacherGeo, matTrim);
    stomacher.position.set(stomacherPos[0], stomacherPos[1], stomacherPos[2]);
    trunk.torsoPivot.add(stomacher);
    stomacherGeo.dispose();

    const broochPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.74, 0, 0.010 * S);
    const broochRingGeo = makeLatheProfile([
        [0, -0.008 * S], [0.024 * S, -0.006 * S], [0.028 * S, 0], [0.024 * S, 0.008 * S], [0, 0.008 * S]
    ], 14);
    const broochRing = makeMesh('chest_brooch_frame', broochRingGeo, matGold);
    broochRing.rotation.x = Math.PI * 0.5;
    broochRing.position.set(broochPos[0], broochPos[1], broochPos[2]);
    trunk.torsoPivot.add(broochRing);
    broochRingGeo.dispose();

    const broochGemGeo = makeSmoothBlob(0.016 * S, { wSeg: 10, hSeg: 8, scaleX: 1.0, scaleY: 1.2, scaleZ: 0.65 });
    const broochGem = makeMesh('chest_brooch_gem', broochGemGeo, matGem, false);
    broochGem.position.set(broochPos[0], broochPos[1], broochPos[2] + 0.008 * S);
    trunk.torsoPivot.add(broochGem);
    broochGemGeo.dispose();

    if (gownTier >= 3) {
        const filigreeGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.78, L.torsoH * 0.87, {
            isTrimBand: true,
            thickness: 0.010 * S
        });
        trunk.torsoPivot.add(markNamedPart(makeMesh('bodice_gold_trim', filigreeGeo, matGold)));
        filigreeGeo.dispose();
    }

    const waistBeltGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, 0.11 * S, {
        overOuterGarment: true,
        thickness: 0.016 * S
    });
    trunk.torsoPivot.add(makeMesh('char_waist_sash', waistBeltGeo, matGold));
    waistBeltGeo.dispose();

    const sashStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.86, 0.62, 0.012 * S);
    const sashEnd = torsoSpec.evalOuterSurfaceAt(0.07 * S, -1.18, 0.014 * S);
    const sashStrapGeo = makeTorsoConformedStrap(torsoSpec, sashStart, sashEnd, {
        mode: 'cross_chest',
        clearance: 0.016 * S,
        strapWidth: 0.044 * S,
        strapThick: 0.012 * S,
        inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('royal_asymmetric_sash', sashStrapGeo, matCape)));
    sashStrapGeo.dispose();

    const medalPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, -0.58, 0.014 * S);
    const medalGeo = new THREE.CylinderGeometry(0.032 * S, 0.032 * S, 0.014 * S, 16);
    const medalMesh = makeMesh('royal_sash_medallion', medalGeo, matGold);
    medalMesh.rotation.set(Math.PI * 0.5, 0, 0);
    medalMesh.position.set(medalPos[0], medalPos[1], medalPos[2]);
    medalMesh.rotation.y = -0.52;
    trunk.torsoPivot.add(medalMesh);
    medalGeo.dispose();
    mountSurfaceDecal('royal_crest_badge', medalMesh, matCrestDecal, [0.052 * S, 0.052 * S], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    const rSkirtTop = Math.max(hipSlice.rx + 0.018 * S, L.hipSpreadX + 0.082 * S);
    const underSkirtGeo = makeLatheProfile([
        [0, 0.06 * S],
        [rSkirtTop * 0.96, 0.06 * S],
        [rSkirtTop * 1.12, -L.skirtLen * 0.22],
        [L.rSkirtBot * 0.86, -L.skirtLen * 0.68],
        [L.rSkirtBot, -L.skirtLen],
        [L.rSkirtBot - 0.022 * S, -L.skirtLen],
        [L.rSkirtBot - 0.028 * S, -L.skirtLen + 0.07 * S],
        [0, -L.skirtLen + 0.07 * S]
    ], 24);
    const underSkirt = markNamedPart(makeMesh('gown_underskirt', underSkirtGeo, matTrim));
    trunk.hipsPivot.add(underSkirt);
    underSkirtGeo.dispose();

    const overLen = L.skirtLen * 0.88;
    const rOverBot = L.rSkirtBot * 0.95 + 0.016 * S;
    const overSkirtGeo = makeLatheProfile([
        [0, 0.07 * S],
        [rSkirtTop + 0.014 * S, 0.07 * S],
        [rSkirtTop * 1.18 + 0.014 * S, -overLen * 0.24],
        [rOverBot * 0.90, -overLen * 0.68],
        [rOverBot, -overLen],
        [rOverBot - 0.016 * S, -overLen],
        [rOverBot - 0.020 * S, -overLen + 0.05 * S],
        [0, -overLen + 0.05 * S]
    ], 24);
    const overSkirt = markNamedPart(makeMesh('gown_overskirt', overSkirtGeo, matGown));
    trunk.hipsPivot.add(overSkirt);
    overSkirtGeo.dispose();

    const hemPts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        hemPts.push([Math.sin(a) * (rOverBot + 0.008 * S), -overLen + 0.010 * S, Math.cos(a) * (rOverBot + 0.008 * S)]);
    }
    const hemTrimGeo = makeTaperedTube(hemPts, 0.012 * S, 24, 8, { closed: true, profile: 'round' });
    trunk.hipsPivot.add(makeMesh('gown_hem_trim', hemTrimGeo, matGold));
    hemTrimGeo.dispose();

    if (gownTier >= 2) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pepW = (gownTier === 3 ? 0.20 : 0.16) * S;
            const pepH = (gownTier === 3 ? 0.22 : 0.17) * S;
            const pepGeo = makeCurvedPatch(pepW, pepH, 0.018 * S, 2.2 / Math.max(0.05, pepW), 1.2 / Math.max(0.05, pepH), { oval: 0.78 });
            const pepMesh = makeMesh(`hip_peplum_${side}`, pepGeo, matTrim);
            pepMesh.position.set(sgn * (rSkirtTop + 0.036 * S), -0.04 * S, -0.01 * S);
            pepMesh.rotation.set(0.08, sgn * Math.PI * 0.5, sgn * 0.24);
            trunk.hipsPivot.add(pepMesh);
            pepGeo.dispose();
        }
    }

    const robePivot = makeBonePivot('robe_pivot', trunk.hipsPivot, [0, 0.04 * S, -(rSkirtTop + 0.016 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 35], y: [-15, 15], z: [-15, 15] }
    });
    const trainH = (gownTier === 1 ? 0.34 : gownTier === 2 ? 0.44 : 0.52) * S;
    const trainGeo = makeSubdividedSheet(0.24 * S, trainH, 0.014 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.72, bottomWidthRatio: 1.45,
        curveZ: -0.08 * S, wrapCurvX: 1.2, pleatAmp: 0.012 * S, pleatCount: 4, centered: false
    });
    const trainRig = bindAutoSkinByAxis('gown_bustle_train', trainGeo, matCape, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robePivot
    });
    if (trainRig.mesh) trainRig.mesh.receiveShadow = false;
    trainGeo.dispose();

    const bowZ = -(rSkirtTop + 0.022 * S);
    const bowKnotGeo = makeRoundedBox(0.056 * S, 0.048 * S, 0.036 * S, 0.014 * S, 2, 2.5);
    const bowKnot = makeMesh('back_bow_knot', bowKnotGeo, matTrim);
    bowKnot.position.set(0, 0.055 * S, bowZ);
    trunk.hipsPivot.add(bowKnot);
    bowKnotGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const loopGeo = makeRoundedBox(0.11 * S, 0.072 * S, 0.032 * S, 0.022 * S, 2, 2.4, 1.15);
        const loopMesh = makeMesh(`back_bow_loop_${side}`, loopGeo, matTrim);
        loopMesh.position.set(sgn * 0.072 * S, 0.064 * S, bowZ - 0.010 * S);
        loopMesh.rotation.set(0.12, -sgn * 0.34, sgn * 0.22);
        trunk.hipsPivot.add(loopMesh);
        loopGeo.dispose();

        const tailPts = [
            [sgn * 0.026 * S, 0.040 * S, bowZ - 0.008 * S],
            [sgn * 0.068 * S, -0.08 * S, bowZ - 0.045 * S],
            [sgn * 0.095 * S, -0.22 * S, bowZ - 0.075 * S]
        ];
        const tailGeo = makeTaperedTube(tailPts, [0.024 * S, 0.032 * S, 0.038 * S], 10, 6, {
            profile: 'ribbon', aspect: 0.32, normalHint: [0, 0, -1]
        });
        trunk.hipsPivot.add(makeMesh(`back_bow_tail_${side}`, tailGeo, matTrim));
        tailGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.052 * S, 0.058 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.014 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, -0.016 * S], [0.068 * S, -0.016 * S], [0.076 * S, 0], [0.066 * S, 0.016 * S], [0, 0.016 * S]
    ], 16);
    const collarMesh = makeMesh('royal_choker_collar', collarGeo, matTrim);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.004 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const chokerGemGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, scaleX: 1.0, scaleY: 1.1, scaleZ: 0.7 });
    const chokerGem = makeMesh('choker_pendant_gem', chokerGemGeo, matGem, false);
    chokerGem.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.008 * S), 0.074 * S);
    trunk.upperTorsoHost.add(chokerGem);
    chokerGemGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye,
            irisColor: pal.iris,
            pupilShape: 'round',
            highlightStyle: 'star',
            showLash: true,
            showEyelid: true,
            eyelidColor: pal.skin,
            skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, scaleX: 1.4, scaleY: 0.72, scaleZ: 0.35 });
        const blushMesh = makeMesh(`blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: 'vinyl_button',
        mouthStyle: 'sculpted_cavity',
        accentColor: gemHex
    });

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, { hasAhoge: false });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    const clipPt = evalVinylHeadPoint(L.headH, 42, 22, 0.026 * S);
    const clipGeo = makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, scaleX: 1.3, scaleY: 0.85, scaleZ: 0.6 });
    const clipMesh = makeMesh('hair_pin_gem_l', clipGeo, matGem, false);
    clipMesh.position.set(clipPt[0], L.headH * 0.46 + clipPt[1], clipPt[2]);
    trunk.headPivot.add(clipMesh);
    clipGeo.dispose();

    const headCenterY = L.headH * 0.46;
    if (headgearStyle === 'tiara') {
        const tiaraPts = [];
        for (let i = -4; i <= 4; i++) {
            const az = i * 16;
            const el = 52 - Math.abs(i) * 2.5;
            const pt = evalVinylHeadPoint(L.headH, az, el, 0.026 * S);
            tiaraPts.push([pt[0], headCenterY + pt[1], pt[2]]);
        }
        const bandGeo = makeTaperedTube(tiaraPts, [0.008 * S, 0.011 * S, 0.014 * S, 0.011 * S, 0.008 * S], 18, 8, { profile: 'd_trim' });
        trunk.headPivot.add(markNamedPart(makeMesh('tiara_band', bandGeo, matGold)));
        bandGeo.dispose();

        const spireConfigs = [
            { az: 0, el: 53, h: 0.082 * S, w: 0.026 * S, hasGem: true },
            { az: 24, el: 51, h: 0.056 * S, w: 0.018 * S, hasGem: false },
            { az: -24, el: 51, h: 0.056 * S, w: 0.018 * S, hasGem: false },
            { az: 46, el: 48, h: 0.038 * S, w: 0.014 * S, hasGem: false },
            { az: -46, el: 48, h: 0.038 * S, w: 0.014 * S, hasGem: false }
        ];
        spireConfigs.forEach((sc, idx) => {
            const basePt = evalVinylHeadPoint(L.headH, sc.az, sc.el, 0.026 * S);
            const spGeo = bakeConvexEdgeHighlight(makeDiamondBlade(sc.h, sc.w * 0.55, sc.w, 0.008 * S, 0.45), 0.14);
            const spMesh = makeMesh(`tiara_spire_${idx}`, spGeo, matGold);
            spMesh.position.set(basePt[0], headCenterY + basePt[1] - 0.006 * S, basePt[2]);
            spMesh.rotation.set(0.18, (sc.az * Math.PI) / 180, 0);
            trunk.headPivot.add(spMesh);
            spGeo.dispose();
            if (sc.hasGem) {
                const gGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, scaleX: 0.9, scaleY: 1.25, scaleZ: 0.7 });
                const gMesh = makeMesh('tiara_center_gem', gGeo, matGem, false);
                gMesh.position.set(basePt[0], headCenterY + basePt[1] + sc.h * 0.42, basePt[2] + 0.012 * S);
                trunk.headPivot.add(gMesh);
                gGeo.dispose();
            }
        });
    } else if (headgearStyle === 'royal_crown') {
        const crownY = L.headH * 0.88;
        const crownBaseGeo = makeLatheProfile([
            [0, 0], [L.rCrown * 0.88, 0], [L.rCrown, 0.012 * S], [L.rCrown * 1.08, 0.056 * S],
            [L.rCrown * 0.92, 0.062 * S], [L.rCrown * 0.82, 0.016 * S], [0, 0.016 * S]
        ], 18);
        const crownBase = markNamedPart(makeMesh('royal_crown_base', crownBaseGeo, matGold));
        crownBase.position.set(0, crownY, -0.006 * S);
        trunk.headPivot.add(crownBase);
        crownBaseGeo.dispose();

        const capGeo = makeSmoothBlob(L.rCrown * 0.84, { wSeg: 14, hSeg: 10, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0 });
        const capMesh = makeMesh('royal_crown_velvet', capGeo, matCape);
        capMesh.position.set(0, crownY + 0.044 * S, -0.006 * S);
        trunk.headPivot.add(capMesh);
        capGeo.dispose();

        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2;
            const ptGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.062 * S, 0.016 * S, 0.026 * S, 0.008 * S, 0.42), 0.14);
            const ptMesh = makeMesh(`crown_point_${i}`, ptGeo, matGold);
            ptMesh.position.set(Math.sin(ang) * L.rCrown * 1.02, crownY + 0.048 * S, -0.006 * S + Math.cos(ang) * L.rCrown * 1.02);
            ptMesh.rotation.set(Math.cos(ang) * 0.16, ang, -Math.sin(ang) * 0.16);
            trunk.headPivot.add(ptMesh);
            ptGeo.dispose();
        }

        const orbGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8 });
        const orbMesh = makeMesh('crown_top_gem', orbGeo, matGem, false);
        orbMesh.position.set(0, crownY + 0.118 * S, -0.006 * S);
        trunk.headPivot.add(orbMesh);
        orbGeo.dispose();
    } else {
        const hbPts = [];
        for (let i = -5; i <= 5; i++) {
            const t = i / 5;
            const az = t * 88;
            const el = 82 - Math.abs(t) * 68;
            const pt = evalVinylHeadPoint(L.headH, az, el, 0.024 * S);
            hbPts.push([pt[0], headCenterY + pt[1], pt[2]]);
        }
        const hbGeo = makeTaperedTube(hbPts, 0.014 * S, 20, 8, { profile: 'ribbon', aspect: 0.45 });
        trunk.headPivot.add(markNamedPart(makeMesh('royal_hairband', hbGeo, matGown)));
        hbGeo.dispose();

        const bowPt = evalVinylHeadPoint(L.headH, 42, 62, 0.032 * S);
        const knotGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, scaleX: 1.0, scaleY: 0.9, scaleZ: 0.8 });
        const knotMesh = makeMesh('hair_bow_knot', knotGeo, matGem, false);
        knotMesh.position.set(bowPt[0], headCenterY + bowPt[1], bowPt[2]);
        trunk.headPivot.add(knotMesh);
        knotGeo.dispose();

        for (const sgn of [-1, 1]) {
            const earLoopGeo = makeRoundedBox(0.072 * S, 0.048 * S, 0.024 * S, 0.016 * S, 2, 2.5);
            const earLoop = makeMesh(`hair_bow_loop_${sgn > 0 ? 'l' : 'r'}`, earLoopGeo, matGown);
            earLoop.position.set(bowPt[0] + sgn * 0.048 * S, headCenterY + bowPt[1] + 0.014 * S, bowPt[2]);
            earLoop.rotation.set(0.18, 0.36, sgn * 0.28 + 0.25);
            trunk.headPivot.add(earLoop);
            earLoopGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.052 * S, rJoint: 0.044 * S, rEnd: 0.038 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const puffClear = (gownTier === 1 ? 0.016 : gownTier === 2 ? 0.028 : 0.036) * S;
        const puffGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.04, yEndFrac: 0.72,
            clearance: puffClear, flareTop: 0.014 * S, flareBot: 0.008 * S
        });
        arm.upperAttachFrame.add(markNamedPart(makeMesh(`puff_sleeve_${side}`, puffGeo, matGown)));
        puffGeo.dispose();

        const sleeveBandGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.68, yEndFrac: 0.84,
            clearance: 0.014 * S, flareTop: 0.004 * S, flareBot: 0.008 * S
        });
        arm.upperAttachFrame.add(makeMesh(`sleeve_ruffle_${side}`, sleeveBandGeo, matTrim));
        sleeveBandGeo.dispose();

        const gloveGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.94,
            clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.004 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`opera_glove_${side}`, gloveGeo, matTrim));
        gloveGeo.dispose();

        const bangleGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.78, yEndFrac: 0.92,
            clearance: 0.016 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`wrist_bangle_${side}`, bangleGeo, matGold));
        bangleGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matTrim, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (gownTier >= 3) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.010 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.12 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.11 * S, 0.018 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.11 * S), { oval: 0.78 }), 0.14);
            const pMesh = makeMesh(`royal_epaulette_${side}`, pGeo, matGold);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.36);
            pMesh.position.set(sgn * (pW * 0.32), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matTrim, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.062 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matBoot, sole: matGold, hardware: matGold
        }, { leg, soleH: L.soleH, scale: S, hasBuckle: true });
    }

    if (gownTier >= 2) {
        buildHumanoidCape(torsoSpec, trunk, matCape, {
            scale: S,
            style: 'full_cape',
            length: (gownTier === 3 ? 0.74 : 0.58) * S,
            topWidth: L.torsoW * 0.90,
            flareZ: -0.14 * S,
            claspMat: matGold
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: gownTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [rSkirtTop + 0.025 * S, 0.03 * S, 0.04 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.92, trunk.toUpperTorsoY(L.shoulderLocalY + 0.095 * S), 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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