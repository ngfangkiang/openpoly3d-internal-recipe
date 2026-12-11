// Asset: woodland_satyr | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Satyr: curved horns, goat ears, shaggy fur legs, cloven hooves, reed panpipes & woodland satchel.

export const meta = {
    id: 'woodland_satyr',
    name: 'Woodland Satyr',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'satyr', 'faun', 'fantasy', 'woodland', 'beastkin', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'woodland_faun', options: ['woodland_faun', 'autumn_pan', 'moonlit_glade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'curved_horns', options: ['curved_horns', 'laurel_crown', 'floral_horns'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Woodland Faun', values: { colorway: 'woodland_faun', accentColor: '', buildWidth: 1.0, pauldronsTier: 1, headgearStyle: 'curved_horns', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Pip', values: { colorway: 'woodland_faun', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'floral_horns', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Pan', values: { colorway: 'autumn_pan', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'laurel_crown', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Glade', values: { colorway: 'moonlit_glade', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'floral_horns', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Grove Herald', values: { colorway: 'autumn_pan', accentColor: '#FF9E2C', buildWidth: 0.94, pauldronsTier: 2, headgearStyle: 'laurel_crown', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['reed_panpipes_flute', 'ancient_forest_shrine', 'mossy_stone_archway', 'woodland_lantern_staff'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeBonePivot, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand,
        buildHumanoidScarf, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['woodland_faun', 'autumn_pan', 'moonlit_glade'], 'woodland_faun');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['curved_horns', 'laurel_crown', 'floral_horns'], 'curved_horns');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        woodland_faun: {
            tunic: '#3B8C5A', scarf: '#56A846', leather: '#5A3A22', fur: '#6E4726',
            skin: '#F0BC9A', hair: '#4A2F1D', horn: '#D9C3A3', hoof: '#3A2E28',
            wood: '#C89B5B', metal: '#D4A24C', iris: '#D48A28', gem: '#5CE678'
        },
        autumn_pan: {
            tunic: '#B85D3B', scarf: '#D9822B', leather: '#4A2E1B', fur: '#5C3820',
            skin: '#EEB692', hair: '#3B2418', horn: '#CCB28E', hoof: '#2E2522',
            wood: '#B88446', metal: '#E0AE48', iris: '#E09A32', gem: '#FF9E2C'
        },
        moonlit_glade: {
            tunic: '#2D5868', scarf: '#3B7888', leather: '#2E3440', fur: '#443E4A',
            skin: '#E6BCA6', hair: '#262A34', horn: '#C7CCD6', hoof: '#262830',
            wood: '#9A8365', metal: '#A8B8C8', iris: '#4CC9F0', gem: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.woodland_faun;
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
        lowerLegLen: 0.31 * S,
        soleH: 0.052 * S
    });

    const matSkin = makeMat('mat_satyr_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_satyr_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matFur = makeMat('mat_satyr_fur', 'primary_surface', { color: pal.fur, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', aoBottom: 0.72 });
    const matTunic = makeMat('mat_satyr_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matScarf = makeMat('mat_satyr_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_satyr_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matWood = makeMat('mat_satyr_wood', 'wood_natural', { color: pal.wood, roughness: 0.66, metalness: 0.02, microKind: 'wood' });
    const matHorn = makeMat('mat_satyr_horn', 'secondary_trim', { color: pal.horn, roughness: 0.46, metalness: 0.05, microKind: 'horn_bone' });
    const matHoof = makeMat('mat_satyr_hoof', 'secondary_trim', { color: pal.hoof, roughness: 0.34, metalness: 0.06, microKind: 'horn_bone' });
    const matHair = makeMat('mat_satyr_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matMetal = makeMat('mat_satyr_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matGem = makeMat('mat_satyr_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    const decalCrestMat = makeCanvasDecal('decal_satyr_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#3B281B';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#56A846';
        for (let i = -2; i <= 2; i++) {
            const a = (i * 0.34) - Math.PI * 0.5;
            const lx = cx + Math.cos(a) * rad * 0.36;
            const ly = cy + Math.sin(a) * rad * 0.36;
            ctx.save();
            ctx.translate(lx, ly);
            ctx.rotate(a + Math.PI * 0.5);
            ctx.beginPath();
            ctx.ellipse(0, 0, rad * 0.12, rad * 0.26, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy + rad * 0.12, rad * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.28 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.woodland_faun;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_satyr_tunic) matByName.mat_satyr_tunic.color.set(p.tunic);
        if (matByName.mat_satyr_scarf) matByName.mat_satyr_scarf.color.set(p.scarf);
        if (matByName.mat_satyr_leather) matByName.mat_satyr_leather.color.set(p.leather);
        if (matByName.mat_satyr_fur) matByName.mat_satyr_fur.color.set(p.fur);
        if (matByName.mat_satyr_skin) matByName.mat_satyr_skin.color.set(p.skin);
        if (matByName.mat_satyr_hair) matByName.mat_satyr_hair.color.set(p.hair);
        if (matByName.mat_satyr_horn) matByName.mat_satyr_horn.color.set(p.horn);
        if (matByName.mat_satyr_hoof) matByName.mat_satyr_hoof.color.set(p.hoof);
        if (matByName.mat_satyr_wood) matByName.mat_satyr_wood.color.set(p.wood);
        if (matByName.mat_satyr_metal) matByName.mat_satyr_metal.color.set(p.metal);
        if (matByName.mat_satyr_gem) {
            matByName.mat_satyr_gem.color.set(g);
            setDayEmissive(matByName.mat_satyr_gem, g, 0.22);
            setNightEmissive(matByName.mat_satyr_gem, g, 1.4);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.070 * S * 1.35);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matFur);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tuftGeo = makeSmoothBlob(0.056 * S, { scaleX: 0.72, scaleY: 1.15, scaleZ: 0.92, amp: 0.08, seed: sgn > 0 ? 11 : 17 });
        const tuftMesh = makeMesh(`fur_hip_tuft_${sgn > 0 ? 'l' : 'r'}`, tuftGeo, matFur);
        tuftMesh.position.set(sgn * (pelvisW * 0.44), -0.015 * S, 0.01 * S);
        tuftMesh.rotation.z = sgn * 0.22;
        trunk.hipsPivot.add(tuftMesh);
        tuftGeo.dispose();
    }

    const torsoMesh = markNamedPart(makeMesh('satyr_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 46, lapelFlare: 0.014 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('satyr_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('satyr_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.002 * S);
    const buckleFrameGeo = makeRoundedBox(0.064 * S, 0.054 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckleFrame = makeMesh('satyr_belt_buckle', buckleFrameGeo, matMetal);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.014 * S, 0.006 * S, 2, 2.2);
    const buckleGem = makeMesh('satyr_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.008 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.42, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.25, 0.008 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.042 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('satyr_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const broochPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, 0.24, 0.018 * S);
    const broochFrameGeo = new THREE.CylinderGeometry(0.026 * S, 0.028 * S, 0.012 * S, 12);
    const broochFrame = makeMesh('satyr_chest_brooch', broochFrameGeo, matMetal);
    broochFrame.rotation.x = Math.PI * 0.5;
    broochFrame.position.set(broochPos[0], broochPos[1], broochPos[2]);
    trunk.torsoPivot.add(broochFrame);
    broochFrameGeo.dispose();

    const broochGemGeo = makeSmoothBlob(0.015 * S, { scaleX: 1.0, scaleY: 1.0, scaleZ: 0.65 });
    const broochGem = makeMesh('satyr_brooch_gem', broochGemGeo, matGem, false);
    broochGem.position.set(broochPos[0], broochPos[1], broochPos[2] + 0.007 * S);
    trunk.torsoPivot.add(broochGem);
    broochGemGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.075 * S, Math.PI * 0.5, 0.018 * S);
    const pouchBodyGeo = makeRoundedBox(0.056 * S, 0.082 * S, 0.078 * S, 0.016 * S, 2, 2.4);
    const pouchBody = markNamedPart(makeMesh('satyr_belt_pouch_l', pouchBodyGeo, matLeather));
    pouchBody.position.set(pouchPos[0] + 0.014 * S, pouchPos[1] - 0.015 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchBody);
    pouchBodyGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.062 * S, 0.036 * S, 0.084 * S, 0.010 * S, 2, 2.4);
    const pouchFlap = makeMesh('satyr_pouch_flap_l', pouchFlapGeo, matTunic);
    pouchFlap.position.set(pouchPos[0] + 0.018 * S, pouchPos[1] + 0.012 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchFlap);
    pouchFlapGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.016 * S, 0.020 * S, 0.018 * S, 0.004 * S, 2, 2.2);
    const pouchClasp = makeMesh('satyr_pouch_clasp_l', pouchClaspGeo, matMetal);
    pouchClasp.position.set(pouchPos[0] + 0.044 * S, pouchPos[1] - 0.004 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const pipeAnchor = torsoSpec.evalOuterSurfaceAt(0.08 * S, -Math.PI * 0.5, 0.016 * S);
    const panpipeGroup = new THREE.Group();
    panpipeGroup.name = 'satyr_panpipes_group';
    panpipeGroup.position.set(pipeAnchor[0] - 0.018 * S, pipeAnchor[1] - 0.02 * S, pipeAnchor[2] + 0.02 * S);
    panpipeGroup.rotation.set(0.18, 0.12, -0.14);
    trunk.torsoPivot.add(panpipeGroup);
    const rPipe = 0.0085 * S;
    for (let i = 0; i < 5; i++) {
        const pLen = (0.125 - i * 0.016) * S;
        const pGeo = new THREE.CylinderGeometry(rPipe, rPipe * 0.94, pLen, 8);
        const pMesh = makeMesh(`panpipe_reed_${i + 1}`, pGeo, matWood);
        pMesh.position.set(0, -pLen * 0.5 + 0.055 * S, (i - 2) * (rPipe * 2.08));
        panpipeGroup.add(pMesh);
        pGeo.dispose();
    }
    for (const [idx, by] of [0.024 * S, -0.012 * S].entries()) {
        const bandGeo = makeRoundedBox(rPipe * 2.5, 0.014 * S, rPipe * 10.6, 0.004 * S, 2, 2.2);
        const bandMesh = makeMesh(`panpipe_band_${idx + 1}`, bandGeo, matMetal);
        bandMesh.position.set(0, by, 0);
        panpipeGroup.add(bandMesh);
        bandGeo.dispose();
    }

    const backPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.44, Math.PI, 0.024 * S);
    const satchelGeo = makeRoundedBox(0.19 * S, 0.17 * S, 0.086 * S, 0.024 * S, 2, 2.4);
    const satchelBody = markNamedPart(makeMesh('satyr_back_satchel', satchelGeo, matLeather));
    satchelBody.position.set(0, trunk.toUpperTorsoY(backPos[1]), backPos[2] - 0.028 * S);
    trunk.upperTorsoHost.add(satchelBody);
    satchelGeo.dispose();

    const satchelFlapGeo = makeRoundedBox(0.202 * S, 0.072 * S, 0.094 * S, 0.018 * S, 2, 2.4);
    const satchelFlap = makeMesh('satyr_satchel_flap', satchelFlapGeo, matTunic);
    satchelFlap.position.set(0, trunk.toUpperTorsoY(backPos[1] + 0.048 * S), backPos[2] - 0.030 * S);
    trunk.upperTorsoHost.add(satchelFlap);
    satchelFlapGeo.dispose();

    const satchelClaspGeo = makeRoundedBox(0.032 * S, 0.028 * S, 0.018 * S, 0.005 * S, 2, 2.4);
    const satchelClasp = makeMesh('satyr_satchel_clasp', satchelClaspGeo, matMetal);
    satchelClasp.position.set(0, trunk.toUpperTorsoY(backPos[1] + 0.014 * S), backPos[2] - 0.074 * S);
    trunk.upperTorsoHost.add(satchelClasp);
    satchelClaspGeo.dispose();

    mountSurfaceDecal('satyr_satchel_crest', satchelBody, decalCrestMat, [0.078 * S, 0.078 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, -0.028 * S], parent: trunk.upperTorsoHost
    });

    const neckGeo = new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const headMesh = markNamedPart(makeMesh('satyr_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.iris, pupilShape: 'horizontal',
            highlightStyle: 'anime_dual', showLash: true, showEyelid: true, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
        const blushGeo = makeSmoothBlob(0.032 * L.headH, { scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.003 * S
        });
        blushGeo.dispose();
    }

    const chinPt = evalVinylHeadPoint(L.headH, 0, -68, -0.006 * S);
    const goateeGeo = makeTaperedTube([
        [0, 0.01 * S, 0],
        [0, -0.022 * S, 0.012 * S],
        [0, -0.056 * S, 0.004 * S]
    ], [0.026 * S, 0.020 * S, 0.006 * S], 8, 8);
    const goateeMesh = markNamedPart(makeMesh('satyr_goatee', goateeGeo, matHair));
    goateeMesh.position.set(chinPt[0], chinPt[1] + L.headH * 0.46, chinPt[2]);
    trunk.headPivot.add(goateeMesh);
    goateeGeo.dispose();

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: 'sculpted_cavity',
        extraFeatureMeshes: [{ mesh: goateeMesh, partRole: 'beard' }]
    });

    const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: true });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalVinylHeadPoint(L.headH, sgn * 86, -4, -0.012 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, trunk.headPivot, [earPt[0], earPt[1] + L.headH * 0.46, earPt[2]], {
            role: 'ear_emote', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-24, 24], z: [-18, 18] }
        });
        const earGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.058 * S, 0.008 * S, -0.018 * S],
            [sgn * 0.118 * S, -0.006 * S, -0.036 * S]
        ], [0.026 * S, 0.024 * S, 0.006 * S], 10, 8, { profile: 'ribbon', aspect: 0.48, normalHint: [0, 0, 1] });
        const earMesh = markNamedPart(makeMesh(`satyr_ear_${side}`, earGeo, matSkin));
        earPivot.add(earMesh);
        earGeo.dispose();

        const hornBase = evalVinylHeadPoint(L.headH, sgn * 36, 48, -0.016 * S);
        const isSpiral = headgearStyle === 'floral_horns';
        const hornPts = isSpiral
            ? [
                [0, 0, 0],
                [sgn * 0.038 * S, 0.068 * S, -0.028 * S],
                [sgn * 0.088 * S, 0.105 * S, -0.098 * S],
                [sgn * 0.116 * S, 0.064 * S, -0.148 * S],
                [sgn * 0.095 * S, 0.022 * S, -0.118 * S]
            ]
            : [
                [0, 0, 0],
                [sgn * 0.032 * S, 0.066 * S, -0.022 * S],
                [sgn * 0.068 * S, 0.118 * S, -0.082 * S],
                [sgn * 0.084 * S, 0.132 * S, -0.142 * S]
            ];
        const hornRadii = isSpiral
            ? [0.032 * S, 0.026 * S, 0.020 * S, 0.013 * S, 0.005 * S]
            : [0.030 * S, 0.024 * S, 0.016 * S, 0.006 * S];
        const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(hornPts, hornRadii, 14, 10), 0.08);
        const hornMesh = markNamedPart(makeMesh(`satyr_horn_${side}`, hornGeo, matHorn));
        hornMesh.position.set(hornBase[0], hornBase[1] + L.headH * 0.46, hornBase[2]);
        trunk.headPivot.add(hornMesh);
        hornGeo.dispose();

        const rRing = 0.027 * S;
        const ringGeo = new THREE.TorusGeometry(rRing, 0.0055 * S, 8, 14);
        const ringMesh = makeMesh(`satyr_horn_ring_${side}`, ringGeo, matMetal);
        ringMesh.position.set(hornBase[0] + sgn * 0.024 * S, hornBase[1] + L.headH * 0.46 + 0.048 * S, hornBase[2] - 0.016 * S);
        ringMesh.rotation.set(0.75, 0, -sgn * 0.45);
        trunk.headPivot.add(ringMesh);
        ringGeo.dispose();

        if (isSpiral) {
            const budGeo = makeSmoothBlob(0.018 * S, { scaleX: 1.0, scaleY: 1.1, scaleZ: 1.0 });
            const budMesh = makeMesh(`horn_blossom_${side}`, budGeo, matGem, false);
            budMesh.position.set(hornBase[0] + sgn * 0.072 * S, hornBase[1] + L.headH * 0.46 + 0.098 * S, hornBase[2] - 0.078 * S);
            trunk.headPivot.add(budMesh);
            budGeo.dispose();
        }
    }

    if (headgearStyle === 'laurel_crown') {
        const crownPts = [];
        for (let i = 0; i <= 12; i++) {
            const az = -115 + (230 * i) / 12;
            const pt = evalVinylHeadPoint(L.headH, az, 36, 0.016 * S);
            crownPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const crownGeo = makeTaperedTube(crownPts, 0.012 * S, 18, 8);
        trunk.headPivot.add(markNamedPart(makeMesh('satyr_laurel_band', crownGeo, matScarf)));
        crownGeo.dispose();

        for (const az of [-68, -32, 0, 32, 68]) {
            const pt = evalVinylHeadPoint(L.headH, az, 40, 0.024 * S);
            const leafGeo = makeSmoothBlob(0.022 * S, { scaleX: 0.65, scaleY: 1.45, scaleZ: 0.32 });
            const leafMesh = makeMesh(`laurel_leaf_${az >= 0 ? 'p' : 'n'}${Math.abs(az)}`, leafGeo, az === 0 ? matMetal : matScarf);
            leafMesh.position.set(pt[0], pt[1] + L.headH * 0.46, pt[2]);
            leafMesh.rotation.set(-0.28, (az * Math.PI) / 180, az === 0 ? 0 : (az > 0 ? -0.35 : 0.35));
            trunk.headPivot.add(leafMesh);
            leafGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { yStartFrac: 0.36, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        const rivetGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.010 * S, 8);
        const rivetMesh = makeMesh(`bracer_rivet_${side}`, rivetGeo, matMetal);
        rivetMesh.rotation.z = Math.PI * 0.5;
        rivetMesh.position.set(sgn * 0.054 * S, -L.lowerArmLen * 0.58, 0);
        arm.lowerAttachFrame.add(rivetMesh);
        rivetGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.035 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.020 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.76 }), 0.10);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matLeather));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const leafPlateGeo = makeCurvedPatch(pW * 0.82, 0.11 * S, 0.014 * S, 2.4 / Math.max(0.05, pW * 0.82), 1.2 / Math.max(0.05, 0.11 * S), { oval: 0.80 });
                const leafPlate = makeMesh(`pauldron_leaf_${side}`, leafPlateGeo, matMetal);
                leafPlate.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.36);
                leafPlate.position.set(sgn * (pW * 0.24), 0.040 * S, 0);
                pPivot.add(leafPlate);
                leafPlateGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matFur, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.072 * S, rJoint: 0.054 * S, rEnd: 0.044 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const fetlockGeo = makeConformedLimbCuff(leg, {
            yStartFrac: 0.54, yEndFrac: 0.94, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.020 * S
        });
        leg.lowerAttachFrame.add(markNamedPart(makeMesh(`fetlock_fur_${side}`, fetlockGeo, matFur)));
        fetlockGeo.dispose();

        const ankleBandGeo = makeConformedLimbCuff(leg, {
            yStartFrac: 0.80, yEndFrac: 0.92, clearance: 0.026 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`ankle_band_${side}`, ankleBandGeo, matMetal));
        ankleBandGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        const hoofHost = footPivot ?? leg.lowerAttachFrame;
        const hoofBaseY = footPivot ? 0 : -L.lowerLegLen;

        for (const [toeIdx, xOff] of [-0.022 * S, 0.022 * S].entries()) {
            const clawGeo = makeRoundedBox(0.036 * S, L.soleH * 1.08, 0.092 * S, 0.012 * S, 2, 2.3, 0.82);
            const clawMesh = markNamedPart(makeMesh(`hoof_${side}_${toeIdx === 0 ? 'in' : 'out'}`, clawGeo, matHoof));
            clawMesh.position.set(xOff, hoofBaseY - L.soleH * 0.46, 0.024 * S);
            hoofHost.add(clawMesh);
            clawGeo.dispose();
        }
        const heelGeo = makeRoundedBox(0.072 * S, L.soleH * 0.96, 0.056 * S, 0.014 * S, 2, 2.3, 0.90);
        const heelMesh = makeMesh(`hoof_heel_${side}`, heelGeo, matHoof);
        heelMesh.position.set(0, hoofBaseY - L.soleH * 0.48, -0.016 * S);
        hoofHost.add(heelMesh);
        heelGeo.dispose();
    }

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.46)], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 25], y: [-35, 35] }
    });
    const tailRig = makeSkinnedTube('satyr_tail', [
        [0, 0, 0.015 * S],
        [0, 0.018 * S, -0.058 * S],
        [0, 0.056 * S, -0.112 * S],
        [0, 0.088 * S, -0.132 * S]
    ], [0.024 * S, 0.030 * S, 0.026 * S, 0.012 * S], matFur, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 10, radialSeg: 8
    });
    for (let i = 0; i < tailRig.bones.length; i++) {
        registerJoint(tailRig.bones[i], {
            role: 'tail_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-20, 20], y: [-30, 30] }
        });
    }

    buildHumanoidScarf(torsoSpec, trunk, matScarf, {
        scale: S, side: 'l', cowlYFrac: 0.94, tailLen: 0.34 * S, tasselMat: matMetal
    });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.52, 0.04 * S, 0], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });

    addAutoCollider(animGroup, { name: 'col_satyr_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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