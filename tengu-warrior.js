// Asset: tengu_warrior | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Japanese Daitengu Yamabushi Warrior with iconic long nose, tokin cap,
// diagonal bonten sash, high-tooth geta sandals, and articulated feathered avian wings.

export const meta = {
    id: 'tengu_warrior',
    name: 'Tengu Yamabushi Warrior',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'winged_flight'],
    sceneTags: ['character', 'tengu', 'yokai', 'feudal_japan', 'winged', 'vinyl_chibi'],
    region: ['east_asia', 'japan'],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_daitengu', options: ['crimson_daitengu', 'karasu_obsidian', 'shrine_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.20, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasWings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Daitengu', values: { colorway: 'crimson_daitengu', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, hasWings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mountain Novice', values: { colorway: 'shrine_jade', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, hasWings: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Sojobo Warlord', values: { colorway: 'crimson_daitengu', accentColor: '#FF9E2C', buildWidth: 1.20, pauldronsTier: 3, hasWings: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Karasu Nightshade', values: { colorway: 'karasu_obsidian', accentColor: '#FF3B6B', buildWidth: 1.04, pauldronsTier: 3, hasWings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Shrine Ascetic', values: { colorway: 'shrine_jade', accentColor: '#00E5FF', buildWidth: 0.96, pauldronsTier: 2, hasWings: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tengu_feather_fan', 'yamabushi_shakujo_staff', 'feudal_torii_shrine', 'kitsune_spirit_mask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, mountPivotAtLocal, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeBackMountWingChain, buildAvianWingPlumage,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_daitengu', 'karasu_obsidian', 'shrine_jade'], 'crimson_daitengu');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.20, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const hasWings = options.hasWings !== undefined ? Boolean(options.hasWings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, hasWings, nightMode, scale: S });

    const PALETTES = {
        crimson_daitengu: {
            skin: '#D6453A', tunic: '#F4EFE6', trim: '#2A303D', sash: '#C93B4B',
            metal: '#D4A24C', hair: '#E8EBF0', feather: '#232834', featherDark: '#171B24',
            wood: '#8C5A32', gem: '#FF9E2C'
        },
        karasu_obsidian: {
            skin: '#B83B35', tunic: '#262B38', trim: '#1A1E26', sash: '#7C2D48',
            metal: '#B8C4D0', hair: '#2B303C', feather: '#1B1F29', featherDark: '#12151C',
            wood: '#5A3A22', gem: '#FF3B6B'
        },
        shrine_jade: {
            skin: '#CC4A3E', tunic: '#3B7A5E', trim: '#3F3024', sash: '#D4A24C',
            metal: '#E0B45A', hair: '#DCDCE2', feather: '#2F3B36', featherDark: '#1E2723',
            wood: '#7A4E2A', gem: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crimson_daitengu;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.24 * S,
        hipY: 0.69 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.096 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.050 * S,
        getaToothH: 0.036 * S
    });

    const matSkin = makeMat('mat_tengu_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matTunic = makeMat('mat_tengu_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_tengu_trim', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matSash = makeMat('mat_tengu_sash', 'cloth_accent', { color: pal.sash, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matMetal = makeMat('mat_tengu_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_tengu_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matFeather = makeMat('mat_tengu_feather', 'primary_surface', { color: pal.feather, roughness: 0.68, metalness: 0.06, microKind: 'cloth_fold' });
    const matFeatherDark = makeMat('mat_tengu_feather_dark', 'secondary_trim', { color: pal.featherDark, roughness: 0.72, metalness: 0.08 });
    const matWood = makeMat('mat_tengu_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
    const matGem = makeMat('mat_tengu_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const monDecalMat = makeCanvasDecal('decal_tengu_mon', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'east_asian_wadang', {
            bgColor: pal.trim,
            primaryColor: pal.metal,
            accentColor: gemHex
        });
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.28 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_daitengu;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_tengu_skin) matByName.mat_tengu_skin.color.set(p.skin);
        if (matByName.mat_tengu_tunic) matByName.mat_tengu_tunic.color.set(p.tunic);
        if (matByName.mat_tengu_trim) matByName.mat_tengu_trim.color.set(p.trim);
        if (matByName.mat_tengu_sash) matByName.mat_tengu_sash.color.set(p.sash);
        if (matByName.mat_tengu_metal) matByName.mat_tengu_metal.color.set(p.metal);
        if (matByName.mat_tengu_hair) matByName.mat_tengu_hair.color.set(p.hair);
        if (matByName.mat_tengu_feather) matByName.mat_tengu_feather.color.set(p.feather);
        if (matByName.mat_tengu_feather_dark) matByName.mat_tengu_feather_dark.color.set(p.featherDark);
        if (matByName.mat_tengu_wood) matByName.mat_tengu_wood.color.set(p.wood);
        if (matByName.mat_tengu_gem) {
            matByName.mat_tengu_gem.color.set(g);
            setDayEmissive(matByName.mat_tengu_gem, g, 0.28);
            setNightEmissive(matByName.mat_tengu_gem, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth,
        chestRx: L.torsoW * 0.5,
        chestRz: L.torsoD * 0.5
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matTrim);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('tengu_torso', torsoSpec.makeTorsoGeo(), matTrim));
    trunk.torsoPivot.add(torsoMesh);

    const kosodeGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S,
        thickness: 0.016 * S,
        openFrontDeg: 24,
        lapelFlare: 0.014 * S,
        hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('tengu_kosode', kosodeGeo, matTunic)));
    kosodeGeo.dispose();

    const obiGeo = makeConformedGarmentShell(torsoSpec, 0.045 * S, 0.15 * S, {
        overOuterGarment: true,
        thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('tengu_obi', obiGeo, matSash)));
    obiGeo.dispose();

    const frontObiPos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.004 * S);
    const obiClaspGeo = makeRoundedBox(0.062 * S, 0.052 * S, 0.024 * S, 0.009 * S, 2, 2.5);
    const obiClasp = makeMesh('obi_clasp', obiClaspGeo, matMetal);
    obiClasp.position.set(frontObiPos[0], frontObiPos[1], frontObiPos[2]);
    trunk.torsoPivot.add(obiClasp);
    obiClaspGeo.dispose();

    const obiGemGeo = makeSmoothBlob(0.018 * S, { wSeg: 10, hSeg: 8, amp: 0.02 });
    const obiGem = makeMesh('obi_spirit_gem', obiGemGeo, matGem, false);
    obiGem.position.set(frontObiPos[0], frontObiPos[1], frontObiPos[2] + 0.012 * S);
    trunk.torsoPivot.add(obiGem);
    obiGemGeo.dispose();

    const backObiPos = torsoSpec.evalOuterSurfaceAt(0.10 * S, Math.PI, 0.012 * S);
    const knotCoreGeo = makeRoundedBox(0.072 * S, 0.064 * S, 0.048 * S, 0.018 * S, 2, 2.4);
    const knotCore = markNamedPart(makeMesh('obi_musubi_knot', knotCoreGeo, matSash));
    knotCore.position.set(backObiPos[0], backObiPos[1], backObiPos[2] - 0.012 * S);
    trunk.torsoPivot.add(knotCore);
    knotCoreGeo.dispose();

    for (const sgn of [-1, 1]) {
        const bowGeo = makeRoundedBox(0.088 * S, 0.058 * S, 0.036 * S, 0.016 * S, 2, 2.3);
        const bowMesh = makeMesh(`obi_bow_${sgn > 0 ? 'l' : 'r'}`, bowGeo, matSash);
        bowMesh.position.set(sgn * 0.068 * S, backObiPos[1] + 0.008 * S, backObiPos[2] - 0.016 * S);
        bowMesh.rotation.set(0.12, -sgn * 0.28, sgn * 0.22);
        trunk.torsoPivot.add(bowMesh);
        bowGeo.dispose();
    }

    const chestMedPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.008 * S);
    const rMed = 0.044 * S;
    const medGeo = makeLatheProfile([
        [0, -0.010 * S], [rMed * 0.92, -0.010 * S], [rMed, -0.004 * S],
        [rMed, 0.006 * S], [rMed * 0.88, 0.010 * S], [0, 0.010 * S]
    ], 18);
    medGeo.rotateX(Math.PI * 0.5);
    const chestMed = markNamedPart(makeMesh('chest_mon_medallion', medGeo, matMetal));
    chestMed.position.set(chestMedPos[0], trunk.toUpperTorsoY(chestMedPos[1]), chestMedPos[2]);
    trunk.upperTorsoHost.add(chestMed);
    medGeo.dispose();

    mountSurfaceDecal('tengu_mon_decal', chestMed, monDecalMat, [rMed * 1.62, rMed * 1.62], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: trunk.upperTorsoHost
    });

    const yuigesaGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.90, 0.025 * S],
        [-L.torsoW * 0.40, 0.11 * S, 0.02 * S],
        { inBackMountSpace: false, clearance: 0.022 * S, strapWidth: 0.044 * S, strapThick: 0.014 * S }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('yamabushi_yuigesa_sash', yuigesaGeo, matSash)));
    yuigesaGeo.dispose();

    const rPom = 0.028 * S;
    const pomCoords = [
        { y: L.torsoH * 0.76, ang: 0.34, tag: 'f1' },
        { y: L.torsoH * 0.52, ang: -0.08, tag: 'f2' },
        { y: L.torsoH * 0.28, ang: -0.48, tag: 'f3' },
        { y: L.torsoH * 0.68, ang: Math.PI - 0.30, tag: 'b1' }
    ];
    for (const pc of pomCoords) {
        const pt = torsoSpec.evalOuterSurfaceAt(pc.y, pc.ang, 0.026 * S);
        const pomGeo = makeSmoothBlob(rPom, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 5.5 });
        const pomMesh = makeMesh(`bonten_pom_${pc.tag}`, pomGeo, matHair);
        pomMesh.position.set(pt[0], pt[1], pt[2]);
        trunk.torsoPivot.add(pomMesh);
        pomGeo.dispose();
    }

    const gourdAnchor = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.48, 0.028 * S);
    const gourdGeo = makeLatheProfile([
        [0, -0.055 * S], [0.028 * S, -0.050 * S], [0.042 * S, -0.025 * S],
        [0.034 * S, 0.002 * S], [0.020 * S, 0.016 * S], [0.030 * S, 0.036 * S],
        [0.022 * S, 0.054 * S], [0.012 * S, 0.064 * S], [0, 0.064 * S]
    ], 14);
    const gourdMesh = markNamedPart(makeMesh('hip_sake_gourd', gourdGeo, matWood));
    gourdMesh.position.set(gourdAnchor[0] + 0.012 * S, gourdAnchor[1] - 0.02 * S, gourdAnchor[2] + 0.01 * S);
    gourdMesh.rotation.set(0.18, 0, -0.26);
    trunk.torsoPivot.add(gourdMesh);
    gourdGeo.dispose();

    const stopperGeo = new THREE.CylinderGeometry(0.012 * S, 0.010 * S, 0.018 * S, 8);
    const stopperMesh = makeMesh('gourd_stopper', stopperGeo, matMetal);
    stopperMesh.position.set(0, 0.068 * S, 0);
    gourdMesh.add(stopperMesh);
    stopperGeo.dispose();

    const neckGeo = new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.014 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0.058 * S, -0.015 * S], [0.082 * S, -0.012 * S], [0.088 * S, 0.012 * S],
        [0.074 * S, 0.028 * S], [0.058 * S, 0.024 * S]
    ], 16);
    const collarMesh = makeMesh('kosode_neck_collar', collarGeo, matSash);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('tengu_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${side}`, {
            radius: rEye,
            irisColor: gemHex,
            pupilShape: 'slit',
            highlightStyle: 'anime_dual',
            showLash: true,
            showEyelid: true,
            eyelidColor: pal.skin,
            skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot,
            azimuthDeg: sgn * 22,
            elevationDeg: -4,
            normalOffset: -rEye * 0.22
        });

        const b0 = evalVinylHeadPoint(L.headH, sgn * 8, 9, 0.008 * S);
        const b1 = evalVinylHeadPoint(L.headH, sgn * 22, 14, 0.012 * S);
        const b2 = evalVinylHeadPoint(L.headH, sgn * 38, 19, 0.008 * S);
        const browGeo = makeTaperedTube(
            [
                [b0[0], b0[1] + L.headH * 0.46, b0[2]],
                [b1[0], b1[1] + L.headH * 0.46, b1[2]],
                [b2[0], b2[1] + L.headH * 0.46, b2[2]]
            ],
            [0.015 * S, 0.019 * S, 0.008 * S],
            10, 8,
            { profile: 'blade_lock', capEnds: true }
        );
        trunk.headPivot.add(makeMesh(`tengu_brow_${side}`, browGeo, matHair));
        browGeo.dispose();
    }

    buildHumanoidFacialFeatures(
        headMesh,
        trunk.headPivot,
        { skin: matSkin, lip: matTrim },
        { headH: L.headH, noseStyle: 'none', mouthStyle: 'stoic_line' }
    );

    const noseRoot = evalVinylHeadPoint(L.headH, 0, -9, -0.014 * S);
    const noseY = noseRoot[1] + L.headH * 0.46;
    const noseGeo = makeTaperedTube(
        [
            [0, noseY, noseRoot[2]],
            [0, noseY + 0.002 * S, noseRoot[2] + 0.045 * S],
            [0, noseY + 0.006 * S, noseRoot[2] + 0.095 * S],
            [0, noseY + 0.011 * S, noseRoot[2] + 0.142 * S],
            [0, noseY + 0.013 * S, noseRoot[2] + 0.162 * S]
        ],
        [0.036 * S, 0.029 * S, 0.025 * S, 0.024 * S, 0.014 * S],
        14, 12,
        { capEnds: true }
    );
    trunk.headPivot.add(markNamedPart(makeMesh('tengu_long_nose', noseGeo, matSkin)));
    noseGeo.dispose();

    const hair = buildStylizedHairstyle(L.headH, 'topknot', matHair, { hasTail: true, claspMat: matMetal });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    const tokinPt = evalVinylHeadPoint(L.headH, 0, 56, 0.012 * S);
    const tokinGroup = new THREE.Group();
    tokinGroup.name = 'tokin_cap_group';
    tokinGroup.position.set(tokinPt[0], tokinPt[1] + L.headH * 0.46, tokinPt[2]);
    tokinGroup.rotation.set(0.56, 0, 0);
    trunk.headPivot.add(tokinGroup);

    const tokinBodyGeo = new THREE.CylinderGeometry(0.046 * S, 0.056 * S, 0.068 * S, 6);
    const tokinBody = markNamedPart(makeMesh('tokin_cap_body', tokinBodyGeo, matTrim));
    tokinBody.position.set(0, 0.024 * S, 0);
    tokinGroup.add(tokinBody);
    tokinBodyGeo.dispose();

    const tokinRimGeo = makeLatheProfile([
        [0.042 * S, -0.008 * S], [0.066 * S, -0.008 * S], [0.068 * S, 0.006 * S], [0.046 * S, 0.008 * S]
    ], 12);
    const tokinRim = makeMesh('tokin_cap_rim', tokinRimGeo, matMetal);
    tokinRim.position.set(0, -0.004 * S, 0);
    tokinGroup.add(tokinRim);
    tokinRimGeo.dispose();

    const tokinCordGeo = new THREE.TorusGeometry(0.054 * S, 0.008 * S, 8, 14);
    tokinCordGeo.rotateX(Math.PI * 0.5);
    const tokinCord = makeMesh('tokin_cap_cord', tokinCordGeo, matSash);
    tokinCord.position.set(0, 0.012 * S, 0);
    tokinGroup.add(tokinCord);
    tokinCordGeo.dispose();

    for (const sgn of [-1, 1]) {
        const c0 = evalVinylHeadPoint(L.headH, sgn * 16, 48, 0.010 * S);
        const c1 = evalVinylHeadPoint(L.headH, sgn * 62, 26, 0.012 * S);
        const c2 = evalVinylHeadPoint(L.headH, sgn * 112, 10, 0.014 * S);
        const c3 = evalVinylHeadPoint(L.headH, sgn * 162, 6, 0.012 * S);
        const strapGeo = makeTaperedTube(
            [c0, c1, c2, c3].map((p) => [p[0], p[1] + L.headH * 0.46, p[2]]),
            0.008 * S,
            12, 6,
            { capEnds: true }
        );
        trunk.headPivot.add(makeMesh(`tokin_strap_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matSash));
        strapGeo.dispose();
    }

    const earPt = evalVinylHeadPoint(L.headH, 92, -6, 0.012 * S);
    const earRingGeo = new THREE.TorusGeometry(0.020 * S, 0.005 * S, 8, 12);
    const earRing = makeMesh('ear_cuff_l', earRingGeo, matMetal);
    earRing.position.set(earPt[0], earPt[1] + L.headH * 0.46, earPt[2]);
    earRing.rotation.set(0, Math.PI * 0.5, 0);
    trunk.headPivot.add(earRing);
    earRingGeo.dispose();

    if (hasWings) {
        const wingHubBone = makeBonePivot(
            'wing_hub_pivot',
            trunk.upperTorsoHost,
            [0, trunk.toUpperTorsoY(L.torsoH * 0.72), -(L.torsoD * 0.5 + 0.020 * S)],
            {
                role: 'wing_hub',
                kind: 'skinned_bone',
                order: 'YXZ',
                axes: ['x', 'y', 'z'],
                limitsDeg: { x: [-15, 15], y: [-12, 12], z: [-10, 10] }
            }
        );

        const hubPlateGeo = makeRoundedBox(0.16 * S, 0.11 * S, 0.036 * S, 0.014 * S, 2, 2.4);
        const hubPlate = markNamedPart(makeMesh('wing_harness_hub', hubPlateGeo, matTrim));
        hubPlate.position.set(0, 0, 0.012 * S);
        wingHubBone.add(hubPlate);
        hubPlateGeo.dispose();

        const hubStudGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.02 });
        const hubStud = makeMesh('wing_harness_gem', hubStudGeo, matGem, false);
        hubStud.position.set(0, 0, -0.012 * S);
        wingHubBone.add(hubStud);
        hubStudGeo.dispose();

        for (const side of ['l', 'r']) {
            const wingChain = makeBackMountWingChain(side, wingHubBone, {
                space: 'humanoid_back',
                wingType: 'avian',
                scale: S * 0.90,
                archScale: 1.06,
                scapulaHalfW: 0.064 * S,
                humerusLength: 0.24 * S,
                radiusLength: 0.30 * S,
                manusLength: 0.25 * S,
                foldAmount: 0.16
            });
            buildAvianWingPlumage(wingChain, {
                primary: matFeather,
                covert: matFeatherDark,
                secondary: matFeather,
                tip: matSash,
                frame: matMetal
            }, {
                scale: S * 0.90,
                style: 'avian_organic',
                scapularCount: 4,
                secondaryCount: 6,
                primaryCount: 7
            });
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: 0.060 * S,
            rJoint: 0.050 * S,
            rEnd: 0.043 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20,
            lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`,
            lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveBandGeo = makeConformedLimbCuff(arm, {
            segment: 'upper',
            yStartFrac: 0.20,
            yEndFrac: 0.85,
            clearance: 0.014 * S,
            flareTop: 0.008 * S,
            flareBot: 0.014 * S
        });
        arm.upperAttachFrame.add(makeMesh(`sleeve_band_${side}`, sleeveBandGeo, matSash));
        sleeveBandGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower',
            yStartFrac: 0.14,
            yEndFrac: 0.88,
            clearance: 0.014 * S,
            flareTop: 0.010 * S,
            flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`tekkou_bracer_${side}`, bracerGeo, matTrim)));
        bracerGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen,
            endRestRot: arm.endRestRot,
            scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                {
                    role: 'pauldron_hinge',
                    order: 'XYZ',
                    axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, 0.135 * S, 0.020 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.65 }),
                0.12
            );
            const pMesh = markNamedPart(makeMesh(`sode_pauldron_${side}`, pGeo, matTrim));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimPlateGeo = makeCurvedPatch(pW * 0.88, 0.048 * S, 0.014 * S, 2.4 / Math.max(0.05, pW), 1.0, { oval: 0.45 });
            const trimPlate = makeMesh(`sode_trim_${side}`, trimPlateGeo, matMetal);
            trimPlate.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            trimPlate.position.set(sgn * (pW * 0.30), 0.042 * S, 0);
            pPivot.add(trimPlate);
            trimPlateGeo.dispose();

            if (pauldronsTier >= 3) {
                const crestGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.02 });
                const crestMesh = makeMesh(`sode_gem_${side}`, crestGeo, matGem, false);
                crestMesh.position.set(sgn * (pW * 0.36), 0.056 * S, 0.012 * S);
                pPivot.add(crestMesh);
                crestGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matTrim, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: 0.070 * S,
            rJoint: 0.056 * S,
            rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0],
            isLeg: true,
            profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kyahanGeo = makeConformedLimbCuff(leg, {
            segment: 'lower',
            yStartFrac: 0.12,
            yEndFrac: 0.80,
            clearance: 0.014 * S,
            flareTop: 0.010 * S,
            flareBot: 0.008 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`kyahan_wrap_${side}`, kyahanGeo, matTunic));
        kyahanGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        const bootHost = footPivot ?? leg.lowerAttachFrame;
        const boot = buildStylizedBoot(
            side,
            bootHost,
            { leather: matTunic, sole: matWood, hardware: matSash },
            { leg, soleH: L.soleH, scale: S, hasToeCap: false, hasBuckle: false }
        );
        if (boot && boot.group) {
            const toothGeo = makeRoundedBox(0.068 * S, L.getaToothH + 0.014 * S, 0.038 * S, 0.006 * S, 2, 2.2);
            const toothMesh = markNamedPart(makeMesh(`geta_tooth_${side}`, toothGeo, matWood));
            toothMesh.position.set(0, -L.soleH - L.getaToothH * 0.5 + 0.010 * S, 0.022 * S);
            boot.group.add(toothMesh);
            toothGeo.dispose();
        }
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.torsoW * 0.52, 0.04 * S, -0.02 * S], [0, 0, 0], {
        accepts: ['weapon_melee']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [-L.torsoW * 0.50, 0.05 * S, 0.02 * S], [0, 0, 0], {
        accepts: ['pickup', 'tome']
    });

    addAutoCollider(animGroup, { name: 'col_tengu_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    const totalSoleH = L.soleH + L.getaToothH;
    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.upperLegLen + L.lowerLegLen + totalSoleH).toFixed(4)),
            hipHeight: Number((L.hipY + L.getaToothH).toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}