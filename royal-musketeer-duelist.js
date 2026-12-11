// Asset: royal_musketeer_duelist | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Royal Musketeer Duelist with Plumed Cavalier Hat (vinyl_chibi, biped_humanoid)
// Features: heraldic tabard, diagonal baldric + powder flasks, cuffed boots, plumed cavalier hat, optional cape & pauldrons

export const meta = {
    id: 'royal_musketeer_duelist',
    name: 'Royal Musketeer Duelist',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'musketeer', 'duelist', 'royal', 'knight', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_azure', options: ['royal_azure', 'crimson_cardinal', 'midnight_duelist'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'plumed_cavalier', options: ['plumed_cavalier', 'double_plume', 'bare_head'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Musketeer', values: { colorway: 'royal_azure', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'plumed_cavalier', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Agile Fencer', values: { colorway: 'royal_azure', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'bare_head', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Captain of the Guard', values: { colorway: 'royal_azure', accentColor: '#FF9E2C', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'double_plume', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Midnight Duelist', values: { colorway: 'midnight_duelist', accentColor: '#00E5FF', buildWidth: 0.96, pauldronsTier: 3, headgearStyle: 'plumed_cavalier', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cardinal Guard', values: { colorway: 'crimson_cardinal', accentColor: '#FF9E2C', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'double_plume', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['royal_swept_hilt_rapier', 'flintlock_dueling_pistol', 'cavalier_plumed_hat', 'royal_courtyard_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, makeRoundedBox, makeLatheProfile,
        makeTaperedTube, makeCurvedPatch, makeFeatherGeo, bakeConvexEdgeHighlight, makeVinylHead,
        mountPivotAtLocal, inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures,
        buildStylizedHairstyle, makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand,
        buildStylizedBoot, buildHumanoidCape, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_azure', 'crimson_cardinal', 'midnight_duelist'], 'royal_azure');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['plumed_cavalier', 'double_plume', 'bare_head'], 'plumed_cavalier');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        royal_azure: {
            tabard: '#2F6FD6', shirt: '#FFF6E5', leather: '#4E3220', hat: '#36261E',
            breeches: '#283652', metal: '#D4A24C', skin: '#F4C6A8', hair: '#3B2820',
            plumeMain: '#FFF6E5', plumeSub: '#C93B4B', sole: '#241B16', gem: '#00E5FF'
        },
        crimson_cardinal: {
            tabard: '#B82E3E', shirt: '#FFF4E0', leather: '#3B251E', hat: '#2D2020',
            breeches: '#382930', metal: '#E0B153', skin: '#F2C1A0', hair: '#262A34',
            plumeMain: '#FFF4E0', plumeSub: '#E0B153', sole: '#1E1818', gem: '#FF9E2C'
        },
        midnight_duelist: {
            tabard: '#263452', shirt: '#DCE5F2', leather: '#222630', hat: '#1E222C',
            breeches: '#1F2430', metal: '#B8C4D0', skin: '#EBC0A4', hair: '#232732',
            plumeMain: '#DCE5F2', plumeSub: '#48C9E8', sole: '#171A22', gem: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.royal_azure;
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
        rNeckTop: 0.056 * S,
        rNeckBot: 0.062 * S,
        rEye: 0.064 * 0.42 * S,
        rCrownTop: 0.185 * S,
        rCrownBot: 0.225 * S,
        rBrimOuter: 0.355 * S
    });

    const matSkin = makeMat('mat_char_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_char_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matTabard = makeMat('mat_char_tabard', 'cloth_accent', { color: pal.tabard, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matShirt = makeMat('mat_char_shirt', 'primary_surface', { color: pal.shirt, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matBreeches = makeMat('mat_char_breeches', 'cloth_accent', { color: pal.breeches, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_char_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matHat = makeMat('mat_char_hat', 'secondary_trim', { color: pal.hat, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matSole = makeMat('mat_char_sole', 'secondary_trim', { color: pal.sole, roughness: 0.80, metalness: 0.04, microKind: 'rubber' });
    const matMetal = makeMat('mat_char_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_char_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matPlumeMain = makeMat('mat_char_plume_main', 'cloth_accent', { color: pal.plumeMain, roughness: 0.74, metalness: 0.02 });
    const matPlumeSub = makeMat('mat_char_plume_sub', 'cloth_accent', { color: pal.plumeSub, roughness: 0.72, metalness: 0.02 });
    const matGem = makeMat('mat_char_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('decal_musketeer_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.fillStyle = pal.metal;
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 4;
        for (let i = 0; i < 4; i++) {
            ctx.save();
            ctx.rotate((i * Math.PI) / 2);
            ctx.beginPath();
            ctx.moveTo(0, -14);
            ctx.lineTo(14, -56);
            ctx.lineTo(28, -74);
            ctx.lineTo(10, -72);
            ctx.lineTo(0, -96);
            ctx.lineTo(-10, -72);
            ctx.lineTo(-28, -74);
            ctx.lineTo(-14, -56);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
        }
        ctx.beginPath();
        ctx.arc(0, 0, 18, 0, Math.PI * 2);
        ctx.fillStyle = pal.metal;
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, 8, 0, Math.PI * 2);
        ctx.fillStyle = gemHex;
        ctx.fill();
        ctx.restore();
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.42, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_azure;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_char_tabard) matByName.mat_char_tabard.color.set(p.tabard);
        if (matByName.mat_char_shirt) matByName.mat_char_shirt.color.set(p.shirt);
        if (matByName.mat_char_breeches) matByName.mat_char_breeches.color.set(p.breeches);
        if (matByName.mat_char_leather) matByName.mat_char_leather.color.set(p.leather);
        if (matByName.mat_char_hat) matByName.mat_char_hat.color.set(p.hat);
        if (matByName.mat_char_metal) matByName.mat_char_metal.color.set(p.metal);
        if (matByName.mat_char_plume_main) matByName.mat_char_plume_main.color.set(p.plumeMain);
        if (matByName.mat_char_plume_sub) matByName.mat_char_plume_sub.color.set(p.plumeSub);
        if (matByName.mat_char_gem) {
            matByName.mat_char_gem.color.set(g);
            setDayEmissive(matByName.mat_char_gem, g, 0.22);
            setNightEmissive(matByName.mat_char_gem, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matBreeches);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matShirt));
    trunk.torsoPivot.add(torsoMesh);

    const tabardGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.028 * S
    });
    const tabardMesh = markNamedPart(makeMesh('char_tabard', tabardGeo, matTabard));
    trunk.torsoPivot.add(tabardMesh);
    tabardGeo.dispose();

    mountSurfaceDecal('decal_front_crest', tabardMesh, crestDecalMat, [0.16 * S, 0.16 * S], {
        face: '+z', offsetUV: [0, 0.06 * S], surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.torsoPivot
    });
    mountSurfaceDecal('decal_back_crest', tabardMesh, crestDecalMat, [0.16 * S, 0.16 * S], {
        face: '-z', offsetUV: [0, 0.06 * S], surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.torsoPivot
    });

    const hemTrimGeo = makeConformedGarmentShell(torsoSpec, 0.012 * S, 0.042 * S, {
        isTrimBand: true, thickness: 0.010 * S, hemFlare: 0.030 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tabard_trim', hemTrimGeo, matMetal)));
    hemTrimGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.06 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.002 * S);
    const buckleFrame = makeMesh('char_belt_buckle', makeRoundedBox(0.064 * S, 0.056 * S, 0.022 * S, 0.008 * S, 2, 2.5), matMetal);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    const buckleGem = makeMesh('char_belt_gem', makeRoundedBox(0.026 * S, 0.026 * S, 0.016 * S, 0.006 * S, 2, 2.6), matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.008 * S);
    trunk.torsoPivot.add(buckleGem);

    const baldricGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.90, 0],
        [-L.torsoW * 0.45, 0.095 * S, 0],
        { mode: 'cross_chest', inBackMountSpace: false, clearance: 0.036 * S, strapWidth: 0.054 * S, strapThick: 0.014 * S }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_baldric_strap', baldricGeo, matLeather)));
    baldricGeo.dispose();

    const flaskProfile = [[0, 0], [0.013 * S, 0.002 * S], [0.015 * S, 0.038 * S], [0.009 * S, 0.052 * S], [0.011 * S, 0.058 * S], [0, 0.060 * S]];
    for (let i = 0; i < 3; i++) {
        const frac = 0.28 + i * 0.22;
        const fy = L.torsoH * (0.86 - frac * 0.56);
        const fAng = (0.36 - frac * 0.72) * 1.15;
        const fPos = torsoSpec.evalOuterSurfaceAt(fy, fAng, 0.018 * S);
        const flaskGeo = makeLatheProfile(flaskProfile, 10);
        const flaskMesh = makeMesh(`powder_flask_${i + 1}`, flaskGeo, matMetal);
        flaskMesh.position.set(fPos[0], fPos[1] - 0.026 * S, fPos[2]);
        flaskMesh.rotation.set(0.08, fAng * 0.4, -0.12);
        trunk.torsoPivot.add(flaskMesh);
        flaskGeo.dispose();
    }

    const hipPouchPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, -Math.PI * 0.54, 0.014 * S);
    const hipPouch = makeMesh('hip_pouch_r', makeRoundedBox(0.055 * S, 0.088 * S, 0.082 * S, 0.014 * S, 2, 2.4), matLeather);
    hipPouch.position.set(hipPouchPos[0], hipPouchPos[1] - 0.02 * S, hipPouchPos[2]);
    trunk.torsoPivot.add(hipPouch);
    const pouchClasp = makeMesh('hip_pouch_clasp', makeRoundedBox(0.018 * S, 0.022 * S, 0.024 * S, 0.004 * S, 2, 2.5), matMetal, false);
    pouchClasp.position.set(hipPouchPos[0] - 0.026 * S, hipPouchPos[1] - 0.018 * S, hipPouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);

    const frogPos = torsoSpec.evalOuterSurfaceAt(0.075 * S, Math.PI * 0.56, 0.010 * S);
    const swordFrog = makeMesh('sword_frog_l', makeRoundedBox(0.042 * S, 0.095 * S, 0.068 * S, 0.012 * S, 2, 2.4), matLeather);
    swordFrog.position.set(frogPos[0], frogPos[1] - 0.03 * S, frogPos[2]);
    swordFrog.rotation.x = 0.22;
    trunk.torsoPivot.add(swordFrog);

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(L.rNeckTop, L.rNeckBot, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const ruffGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0.002 * S], [0.105 * S, 0.012 * S],
        [0.098 * S, 0.032 * S], [0.072 * S, 0.042 * S], [0, 0.044 * S]
    ], 18, [1.06, 1.0, 1.04]);
    const laceCollar = markNamedPart(makeMesh('lace_ruff_collar', ruffGeo, matShirt));
    laceCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0);
    trunk.upperTorsoHost.add(laceCollar);
    ruffGeo.dispose();

    const jabotPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.84, 0, 0.006 * S);
    const jabotMesh = makeMesh('lace_jabot', makeRoundedBox(0.068 * S, 0.092 * S, 0.026 * S, 0.010 * S, 2, 2.4, 0.72), matShirt);
    jabotMesh.position.set(jabotPos[0], trunk.toUpperTorsoY(jabotPos[1]), jabotPos[2]);
    trunk.upperTorsoHost.add(jabotMesh);

    const collarBrooch = makeMesh('collar_brooch', makeRoundedBox(0.028 * S, 0.028 * S, 0.018 * S, 0.006 * S, 2, 2.6), matGem, false);
    collarBrooch.position.set(jabotPos[0], trunk.toUpperTorsoY(jabotPos[1] + 0.032 * S), jabotPos[2] + 0.012 * S);
    trunk.upperTorsoHost.add(collarBrooch);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: L.rEye, irisColor: gemHex, pupilShape: roleProfile.pupilShape,
            highlightStyle: 'anime_dual', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22
        });

        const blushGeo = makeLatheProfile([[0, 0], [0.020 * S, 0.002 * S], [0.018 * S, 0.006 * S], [0, 0.007 * S]], 12, [1.25, 1.0, 0.75]);
        const blushMesh = makeMesh(`blush_${tag}`, blushGeo, matBlush, false);
        blushMesh.rotation.x = Math.PI * 0.5;
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S
        });
        blushGeo.dispose();
    }

    const extraFacial = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stacheGeo = makeTaperedTube([
            [sgn * 0.004 * S, L.headH * 0.265, L.headRz * 0.94],
            [sgn * 0.042 * S, L.headH * 0.258, L.headRz * 0.90],
            [sgn * 0.078 * S, L.headH * 0.278, L.headRz * 0.78]
        ], [0.012 * S, 0.010 * S, 0.004 * S], 10, 8, { profile: 'round' });
        const stacheMesh = makeMesh(`mustache_${tag}`, stacheGeo, matHair, false);
        trunk.headPivot.add(stacheMesh);
        extraFacial.push({ mesh: stacheMesh, partRole: 'beard' });
        stacheGeo.dispose();
    }
    const goateeGeo = makeLatheProfile([[0, 0], [0.005 * S, 0.004 * S], [0.018 * S, 0.028 * S], [0.014 * S, 0.036 * S], [0, 0.038 * S]], 10);
    const goateeMesh = makeMesh('duelist_goatee', goateeGeo, matHair, false);
    goateeMesh.position.set(0, L.headH * 0.145, L.headRz * 0.82);
    goateeMesh.rotation.x = 0.22;
    trunk.headPivot.add(goateeMesh);
    extraFacial.push({ mesh: goateeMesh, partRole: 'beard' });
    goateeGeo.dispose();

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line', extraFeatureMeshes: extraFacial
    });

    const underHat = headgearStyle !== 'bare_head';
    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        underHelmet: underHat, hasAhoge: !underHat
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    const napeTailGeo = makeTaperedTube([
        [0, L.headH * 0.28, -L.headRz * 0.94],
        [0, L.headH * 0.16, -L.headRz * 1.06],
        [0, L.headH * 0.04, -L.headRz * 0.98]
    ], [0.028 * S, 0.024 * S, 0.010 * S], 10, 8, { profile: 'round' });
    trunk.headPivot.add(makeMesh('hair_nape_tail', napeTailGeo, matHair));
    napeTailGeo.dispose();

    const ribbonTie = makeMesh('hair_ribbon_tie', makeRoundedBox(0.056 * S, 0.024 * S, 0.028 * S, 0.006 * S, 2, 2.5), matMetal, false);
    ribbonTie.position.set(0, L.headH * 0.25, -L.headRz * 1.02);
    trunk.headPivot.add(ribbonTie);

    if (headgearStyle !== 'bare_head') {
        const hatOffset = makeOffsetGroup(trunk.headPivot, 'cavalier_hat_offset', {
            rot: [-0.12, 0.06, -0.15],
            pos: [0.008 * S, L.headH * 0.80, -0.012 * S]
        });

        const crownGeo = makeLatheProfile([
            [0, 0], [L.rCrownBot, 0.002 * S], [L.rCrownBot * 0.98, 0.04 * S],
            [L.rCrownTop * 1.04, 0.14 * S], [L.rCrownTop, 0.195 * S],
            [L.rCrownTop * 0.84, 0.212 * S], [0, 0.215 * S]
        ], 24, [1.05, 1.0, 1.02]);
        hatOffset.add(markNamedPart(makeMesh('cavalier_hat_crown', crownGeo, matHat)));
        crownGeo.dispose();

        const brimGeo = makeLatheProfile([
            [0, -0.014 * S], [L.rCrownBot * 0.90, -0.012 * S], [L.rBrimOuter * 0.82, 0.004 * S],
            [L.rBrimOuter, 0.024 * S], [L.rBrimOuter * 0.99, 0.040 * S],
            [L.rBrimOuter * 0.80, 0.022 * S], [L.rCrownBot * 0.90, 0.008 * S], [0, 0.006 * S]
        ], 28, [1.08, 1.0, 1.14]);
        hatOffset.add(markNamedPart(makeMesh('cavalier_hat_brim', brimGeo, matHat)));
        brimGeo.dispose();

        const bandGeo = makeLatheProfile([
            [0, 0.006 * S], [L.rCrownBot * 1.025, 0.008 * S], [L.rCrownBot * 1.02, 0.054 * S],
            [L.rCrownBot * 0.99, 0.056 * S], [0, 0.056 * S]
        ], 24, [1.05, 1.0, 1.02]);
        hatOffset.add(makeMesh('cavalier_hat_band', bandGeo, matTabard));
        bandGeo.dispose();

        const rimTrimGeo = makeLatheProfile([
            [0, 0.020 * S], [L.rBrimOuter * 0.99, 0.022 * S], [L.rBrimOuter * 1.015, 0.032 * S],
            [L.rBrimOuter * 0.985, 0.044 * S], [0, 0.042 * S]
        ], 28, [1.08, 1.0, 1.14]);
        const rimTrim = makeMesh('cavalier_brim_piping', rimTrimGeo, matMetal);
        hatOffset.add(rimTrim);
        rimTrimGeo.dispose();

        const hatClasp = makeMesh('hat_band_clasp', makeRoundedBox(0.038 * S, 0.048 * S, 0.026 * S, 0.008 * S, 2, 2.6), matMetal);
        hatClasp.position.set(L.rCrownBot * 1.02, 0.036 * S, 0.065 * S);
        hatClasp.rotation.y = Math.PI * 0.42;
        hatOffset.add(hatClasp);

        const hatGem = makeMesh('hat_clasp_gem', makeRoundedBox(0.018 * S, 0.024 * S, 0.016 * S, 0.005 * S, 2, 2.6), matGem, false);
        hatGem.position.set(L.rCrownBot * 1.045, 0.036 * S, 0.068 * S);
        hatGem.rotation.y = Math.PI * 0.42;
        hatOffset.add(hatGem);

        const plumePivot = makeGroup('cavalier_plume_group');
        plumePivot.position.set(L.rCrownBot * 0.98, 0.048 * S, 0.058 * S);
        hatOffset.add(plumePivot);

        const plumeMainGeo = makeFeatherGeo(0.36 * S, 0.115 * S, 0.022 * S, {
            segL: 7, ringPts: 6, droop: 0.11 * S, curveX: 0.06 * S, side: 'l', style: 'plume_phoenix'
        });
        const plumeMain = markNamedPart(makeMesh('hat_plume_main', plumeMainGeo, matPlumeMain));
        plumeMain.rotation.set(-0.88, Math.PI + 0.24, -0.26);
        plumePivot.add(plumeMain);
        plumeMainGeo.dispose();

        const plumeCurlGeo = makeFeatherGeo(0.24 * S, 0.082 * S, 0.018 * S, {
            segL: 6, ringPts: 6, droop: 0.075 * S, curveX: 0.045 * S, side: 'l', style: 'plume_phoenix'
        });
        const plumeCurl = makeMesh('hat_plume_accent', plumeCurlGeo, matPlumeSub);
        plumeCurl.position.set(0.014 * S, 0.010 * S, -0.010 * S);
        plumeCurl.rotation.set(-0.64, Math.PI + 0.40, -0.18);
        plumePivot.add(plumeCurl);
        plumeCurlGeo.dispose();

        if (headgearStyle === 'double_plume') {
            const plumeGrandGeo = makeFeatherGeo(0.42 * S, 0.125 * S, 0.024 * S, {
                segL: 7, ringPts: 6, droop: 0.13 * S, curveX: -0.05 * S, side: 'l', style: 'plume_phoenix'
            });
            const plumeGrand = makeMesh('hat_plume_grand', plumeGrandGeo, matPlumeSub);
            plumeGrand.position.set(-0.012 * S, 0.022 * S, -0.016 * S);
            plumeGrand.rotation.set(-1.12, Math.PI + 0.08, -0.34);
            plumePivot.add(plumeGrand);
            plumeGrandGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matShirt, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.12, yEndFrac: 0.70,
            clearance: 0.014 * S, flareTop: 0.016 * S, flareBot: 0.012 * S
        });
        arm.upperAttachFrame.add(makeMesh(`sleeve_puff_${side}`, sleeveGeo, matTabard));
        sleeveGeo.dispose();

        const gauntletGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.94,
            clearance: 0.014 * S, flareTop: 0.024 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`gauntlet_cuff_${side}`, gauntletGeo, matLeather)));
        gauntletGeo.dispose();

        const cuffTrimGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.24,
            clearance: 0.019 * S, flareTop: 0.026 * S, flareBot: 0.022 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`gauntlet_trim_${side}`, cuffTrimGeo, matMetal));
        cuffTrimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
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
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, 0.135 * S, 0.020 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.76 }),
                0.12
            );
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matTabard);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRimGeo = makeRoundedBox(pW * 0.74, 0.020 * S, 0.105 * S, 0.008 * S, 2, 2.5);
            const pRim = makeMesh(`pauldron_trim_${side}`, pRimGeo, matMetal);
            pRim.position.set(sgn * (pW * 0.36), 0.038 * S, 0);
            pRim.rotation.z = -sgn * 0.38;
            pPivot.add(pRim);
            pRimGeo.dispose();

            if (pauldronsTier >= 3) {
                const pCrestGeo = makeRoundedBox(0.034 * S, 0.036 * S, 0.075 * S, 0.008 * S, 2, 2.5);
                const pCrest = makeMesh(`pauldron_crest_${side}`, pCrestGeo, matMetal);
                pCrest.position.set(sgn * (pW * 0.24), 0.058 * S, 0);
                pCrest.rotation.z = -sgn * 0.26;
                pPivot.add(pCrest);
                pCrestGeo.dispose();

                const pGem = makeMesh(`pauldron_gem_${side}`, makeRoundedBox(0.018 * S, 0.018 * S, 0.020 * S, 0.005 * S, 2, 2.6), matGem, false);
                pGem.position.set(sgn * (pW * 0.54), 0.028 * S, 0);
                pPivot.add(pGem);
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matBreeches, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const bootCuffGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.42,
            clearance: 0.015 * S, flareTop: 0.026 * S, flareBot: 0.008 * S
        });
        leg.lowerAttachFrame.add(markNamedPart(makeMesh(`boot_bucket_cuff_${side}`, bootCuffGeo, matLeather)));
        bootCuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    if (pauldronsTier >= 2) {
        buildHumanoidCape(torsoSpec, trunk, matTabard, {
            scale: S, style: 'full_cape', topYFrac: 0.92,
            length: (pauldronsTier >= 3 ? 0.64 : 0.54) * S,
            flareZ: -0.10 * S, claspMat: matMetal, shoulderStrap: true
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.hipSpreadX + 0.085 * S, 0.04 * S, -0.02 * S], [0.22, 0, 0], {
        accepts: ['weapon_melee']
    });
    addSocket('hip_holster_r', trunk.hipsPivot, [-(L.hipSpreadX + 0.085 * S), 0.04 * S, 0.02 * S], [0, 0, 0], {
        accepts: ['weapon_ranged', 'tool']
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