// Asset: illusionist | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Arcane Illusionist (Biped Humanoid, Hybrid Soft-Rigging, 6-Channel Facial Morphs)

export const meta = {
    id: 'illusionist',
    name: 'Illusionist',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'illusionist', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'velvet_phantom', options: ['velvet_phantom', 'crimson_showman', 'emerald_trickster'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'top_hat', options: ['top_hat', 'masquerade_mask', 'hood'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Grand Illusionist', values: { colorway: 'velvet_phantom', accentColor: '', buildWidth: 1.0, pauldronsTier: 1, headgearStyle: 'top_hat', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Street Trickster', values: { colorway: 'emerald_trickster', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'masquerade_mask', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Arch-Magician', values: { colorway: 'crimson_showman', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'top_hat', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Midnight Phantom', values: { colorway: 'velvet_phantom', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Masquerade Virtuoso', values: { colorway: 'crimson_showman', accentColor: '#FF9E2C', buildWidth: 0.94, pauldronsTier: 2, headgearStyle: 'masquerade_mask', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['illusionist_arcane_cane', 'floating_tarot_deck', 'velvet_stage_trunk', 'grand_arcane_stage'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeCurvedPatch, makeSubdividedSheet,
        makeSmoothBlob, makeFeatherGeo, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHoodShell, makeOffsetGroup, makeBonePivot, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, buildHumanoidScarf, bindAutoSkinByAxis,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['velvet_phantom', 'crimson_showman', 'emerald_trickster'], 'velvet_phantom');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['top_hat', 'masquerade_mask', 'hood'], 'top_hat');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        velvet_phantom: { coat: '#3A2D6B', vest: '#EFE6D5', leather: '#4C3324', dark: '#272A36', metal: '#D4A24C', skin: '#F4C6A8', hair: '#262A34', gem: '#FF3B6B' },
        crimson_showman: { coat: '#9B273A', vest: '#F2E9DC', leather: '#3E281C', dark: '#242834', metal: '#E6B84C', skin: '#F2C1A0', hair: '#232732', gem: '#00E5FF' },
        emerald_trickster: { coat: '#246B5A', vest: '#F0E8D8', leather: '#4A3120', dark: '#222A2E', metal: '#D9A74A', skin: '#F0C0A2', hair: '#3B2820', gem: '#FF9E2C' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.velvet_phantom;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.33 * S * buildWidth, torsoD: 0.236 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.192 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.092 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_illus_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_illus_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matCoat = makeMat('mat_illus_coat', 'cloth_accent', { color: pal.coat, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matVest = makeMat('mat_illus_vest', 'primary_surface', { color: pal.vest, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_illus_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matDark = makeMat('mat_illus_dark', 'secondary_trim', { color: pal.dark, roughness: 0.56, metalness: 0.05 });
    const matMetal = makeMat('mat_illus_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_illus_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGem = makeMat('mat_illus_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.25, nightEmissive: gemHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    const matCardDecal = makeCanvasDecal('mat_illus_card_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF8EC';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.round(w * 0.06);
        ctx.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.24);
        ctx.lineTo(w * 0.74, h * 0.5);
        ctx.lineTo(w * 0.5, h * 0.76);
        ctx.lineTo(w * 0.26, h * 0.5);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#272A36';
        ctx.font = `bold ${Math.round(w * 0.2)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('A', w * 0.22, h * 0.22, w * 0.22);
        ctx.fillText('A', w * 0.78, h * 0.78, w * 0.22);
    }, { width: 256, height: 256, roughness: 0.45, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.velvet_phantom;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_illus_coat) matByName.mat_illus_coat.color.set(p.coat);
        if (matByName.mat_illus_vest) matByName.mat_illus_vest.color.set(p.vest);
        if (matByName.mat_illus_leather) matByName.mat_illus_leather.color.set(p.leather);
        if (matByName.mat_illus_dark) matByName.mat_illus_dark.color.set(p.dark);
        if (matByName.mat_illus_metal) matByName.mat_illus_metal.color.set(p.metal);
        if (matByName.mat_illus_hair) matByName.mat_illus_hair.color.set(p.hair);
        if (matByName.mat_illus_gem) {
            matByName.mat_illus_gem.color.set(g);
            setDayEmissive(matByName.mat_illus_gem, g, 0.25);
            setNightEmissive(matByName.mat_illus_gem, g, 1.4);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matDark);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matVest));
    trunk.torsoPivot.add(torsoMesh);

    for (let i = 0; i < 3; i++) {
        const btnY = (0.17 + i * 0.075) * S;
        const btnPos = torsoSpec.evalSurfaceAt(btnY, 0, 0.005 * S);
        const btn = makeMesh(`vest_button_${i}`, new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.009 * S, 8), matMetal, false);
        btn.rotation.x = Math.PI * 0.5;
        btn.position.set(btnPos[0], btnPos[1], btnPos[2]);
        trunk.torsoPivot.add(btn);
    }

    const coatGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 54, lapelFlare: 0.018 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_frock_coat', coatGeo, matCoat)));
    coatGeo.dispose();

    const sashGeo = makeConformedGarmentShell(torsoSpec, 0.045 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.015 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_waist_sash', sashGeo, matLeather)));
    sashGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.056 * S, 0.046 * S, 0.020 * S, 0.008 * S, 2, 2.5);
    const buckle = makeMesh('sash_buckle', buckleGeo, matMetal, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.90, 0.01 * S],
        [-L.torsoW * 0.42, 0.08 * S, 0.01 * S],
        { inBackMountSpace: false, clearance: 0.036 * S, strapWidth: 0.038 * S, strapThick: 0.011 * S }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_arcane_strap', strapGeo, matDark)));
    strapGeo.dispose();

    const broochPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0.36, 0.010 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [broochPos[0], trunk.toUpperTorsoY(broochPos[1]), broochPos[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-15, 15] }
    });
    const broochFrameGeo = makeRoundedBox(0.044 * S, 0.044 * S, 0.016 * S, 0.007 * S, 2, 2.4);
    const broochFrame = makeMesh('arcane_brooch_frame', broochFrameGeo, matMetal, false);
    broochFrame.rotation.z = Math.PI * 0.25;
    corePivot.add(broochFrame);
    broochFrameGeo.dispose();

    const broochGemGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.022 * S, 0.006 * S, 2, 2.2);
    const broochGem = makeMesh('arcane_brooch_gem', broochGemGeo, matGem, false);
    broochGem.rotation.z = Math.PI * 0.25;
    broochGem.position.set(0, 0, 0.005 * S);
    corePivot.add(broochGem);
    broochGemGeo.dispose();

    const pouchGroup = makeOffsetGroup(trunk.hipsPivot, 'hip_card_pouch_offset', {
        pos: [pelvisW * 0.5 + 0.016 * S, 0.04 * S, 0.018 * S], rot: [0.06, 0.14, -0.10]
    });
    const pouchGeo = makeRoundedBox(0.048 * S, 0.088 * S, 0.072 * S, 0.010 * S, 2, 2.4);
    pouchGroup.add(makeMesh('hip_card_pouch', pouchGeo, matLeather));
    pouchGeo.dispose();
    const pouchClaspGeo = makeRoundedBox(0.054 * S, 0.018 * S, 0.036 * S, 0.005 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp', pouchClaspGeo, matMetal, false);
    pouchClasp.position.set(0.004 * S, 0.014 * S, 0);
    pouchGroup.add(pouchClasp);
    pouchClaspGeo.dispose();
    const pouchCardGeo = makeRoundedBox(0.008 * S, 0.052 * S, 0.042 * S, 0.002 * S, 2, 2.2);
    const pouchCard = makeMesh('hip_pouch_card', pouchCardGeo, matGem, false);
    pouchCard.position.set(-0.004 * S, 0.048 * S, 0.004 * S);
    pouchCard.rotation.x = -0.18;
    pouchGroup.add(pouchCard);
    pouchCardGeo.dispose();

    const robeTailPivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.014 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 38], z: [-18, 18] }
    });
    const tailGeo = makeSubdividedSheet(L.torsoW * 0.88, 0.42 * S, 0.014 * S, {
        segX: 8, segY: 10, topWidthRatio: 0.86, bottomWidthRatio: 1.28,
        curveZ: -0.05 * S, wrapCurvX: 1.15, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const tailRig = bindAutoSkinByAxis('coat_tail', tailGeo, matCoat, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robeTailPivot, ignoreGroundAlign: true
    });
    markNamedPart(tailRig.mesh);
    tailGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.055 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.088 * S, 0.022 * S], [0.082 * S, 0.058 * S],
        [0.066 * S, 0.062 * S], [0.062 * S, 0.020 * S], [0, 0.015 * S]
    ], 18);
    const collarMesh = markNamedPart(makeMesh('high_collar', collarGeo, matCoat));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), -0.006 * S);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const cravatGeo = makeRoundedBox(0.044 * S, 0.062 * S, 0.024 * S, 0.010 * S, 2, 2.4, 0.82);
    const cravat = makeMesh('cravat_knot', cravatGeo, matVest, false);
    cravat.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.024 * S), L.torsoD * 0.42 + 0.010 * S);
    trunk.upperTorsoHost.add(cravat);
    cravatGeo.dispose();

    const cravatPinGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.016 * S, 0.005 * S, 2, 2.2);
    const cravatPin = makeMesh('cravat_gem', cravatPinGeo, matGem, false);
    cravatPin.rotation.z = Math.PI * 0.25;
    cravatPin.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.016 * S), L.torsoD * 0.42 + 0.022 * S);
    trunk.upperTorsoHost.add(cravatPin);
    cravatPinGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, highlightStyle: 'star', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
        const blushGeo = makeSmoothBlob(0.022 * S, { scaleX: 1.3, scaleY: 0.72, scaleZ: 0.45 });
        const blush = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.006 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, {
        hasAhoge: headgearStyle === 'masquerade_mask',
        underHelmet: headgearStyle === 'hood'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'top_hat') {
        const hatGroup = makeOffsetGroup(trunk.headPivot, 'top_hat_offset', {
            pos: [-0.012 * S, L.headH * 0.88, -0.008 * S], rot: [-0.07, 0.06, -0.13]
        });
        const rBrim = 0.255 * S;
        const rHatBase = 0.162 * S;
        const rHatTop = 0.194 * S;
        const hatH = 0.28 * S;
        const brimGeo = makeLatheProfile([
            [0, 0], [rHatBase * 0.92, 0.004 * S], [rBrim * 0.86, 0.008 * S], [rBrim, 0.024 * S],
            [rBrim * 0.96, 0.036 * S], [rHatBase * 1.02, 0.026 * S], [0, 0.022 * S]
        ], 24);
        hatGroup.add(markNamedPart(makeMesh('hat_brim', brimGeo, matCoat)));
        brimGeo.dispose();

        const crownGeo = makeLatheProfile([
            [0, 0.016 * S], [rHatBase, 0.016 * S], [rHatBase * 0.94, hatH * 0.42],
            [rHatTop, hatH * 0.95], [rHatTop * 0.92, hatH], [0, hatH - 0.006 * S]
        ], 24);
        hatGroup.add(markNamedPart(makeMesh('hat_crown', crownGeo, matCoat)));
        crownGeo.dispose();

        const bandGeo = makeLatheProfile([
            [0, 0.024 * S], [rHatBase * 1.05, 0.024 * S], [rHatBase * 1.03, 0.082 * S], [0, 0.082 * S]
        ], 24);
        hatGroup.add(makeMesh('hat_band', bandGeo, matDark));
        bandGeo.dispose();

        const hatBuckleGeo = makeRoundedBox(0.056 * S, 0.054 * S, 0.020 * S, 0.007 * S, 2, 2.4);
        const hatBuckle = makeMesh('hat_band_buckle', hatBuckleGeo, matMetal, false);
        hatBuckle.position.set(0, 0.053 * S, rHatBase * 1.04);
        hatGroup.add(hatBuckle);
        hatBuckleGeo.dispose();

        const hatGemGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.018 * S, 0.005 * S, 2, 2.2);
        const hatGem = makeMesh('hat_band_gem', hatGemGeo, matGem, false);
        hatGem.rotation.z = Math.PI * 0.25;
        hatGem.position.set(0, 0.053 * S, rHatBase * 1.04 + 0.010 * S);
        hatGroup.add(hatGem);
        hatGemGeo.dispose();

        const cardGeo = makeRoundedBox(0.072 * S, 0.102 * S, 0.009 * S, 0.003 * S, 2, 2.2);
        const cardMesh = makeMesh('hat_tucked_card', cardGeo, matVest);
        cardMesh.position.set(rHatBase * 0.88, 0.102 * S, rHatBase * 0.62);
        cardMesh.rotation.set(-0.08, 0.92, -0.22);
        hatGroup.add(cardMesh);
        cardGeo.dispose();
        mountSurfaceDecal('hat_card_face_decal', cardMesh, matCardDecal, [0.062 * S, 0.088 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const plumeGeo = makeFeatherGeo(0.22 * S, 0.054 * S, 0.010 * S, { side: 'l', droop: 0.03 * S, curveX: 0.03 * S, style: 'plume_phoenix' });
        const plumeMesh = makeMesh('hat_plume', plumeGeo, matGem, false);
        plumeMesh.position.set(rHatBase * 0.96, 0.065 * S, 0.012 * S);
        plumeMesh.rotation.set(-1.18, 0.35, -0.24);
        hatGroup.add(plumeMesh);
        plumeGeo.dispose();
    } else if (headgearStyle === 'masquerade_mask') {
        const maskCenter = evalVinylHeadPoint(L.headH, 0, -3, 0.018 * S);
        const maskGroup = makeOffsetGroup(trunk.headPivot, 'masquerade_mask_offset', {
            pos: [0, L.headH * 0.46 + maskCenter[1], maskCenter[2]]
        });
        const maskGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.25 * S, 0.088 * S, 0.014 * S, 3.6 / Math.max(0.05, 0.25 * S), 0.6, { oval: 0.68 }), 0.12);
        maskGroup.add(markNamedPart(makeMesh('masquerade_mask', maskGeo, matCoat)));
        maskGeo.dispose();

        for (const sgn of [-1, 1]) {
            const rim = makeMesh(`mask_eye_rim_${sgn > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.038 * S, 0.006 * S, 8, 16), matMetal, false);
            rim.position.set(sgn * 0.062 * S, -0.002 * S, -0.008 * S);
            rim.rotation.y = sgn * 0.28;
            maskGroup.add(rim);
        }
        const maskCrestGeo = makeRoundedBox(0.026 * S, 0.038 * S, 0.016 * S, 0.005 * S, 2, 2.2);
        const maskCrest = makeMesh('mask_crest_gem', maskCrestGeo, matGem, false);
        maskCrest.rotation.z = Math.PI * 0.25;
        maskCrest.position.set(0, 0.024 * S, 0.008 * S);
        maskGroup.add(maskCrest);
        maskCrestGeo.dispose();

        const plumeGeo = makeFeatherGeo(0.20 * S, 0.048 * S, 0.009 * S, { side: 'l', droop: 0.025 * S, curveX: 0.025 * S, style: 'plume_phoenix' });
        const plumeMesh = makeMesh('mask_plume', plumeGeo, matGem, false);
        plumeMesh.position.set(0.118 * S, 0.022 * S, -0.028 * S);
        plumeMesh.rotation.set(-1.24, 0.48, -0.34);
        maskGroup.add(plumeMesh);
        plumeGeo.dispose();
    } else {
        const hoodGeo = makeHoodShell(L.headH, { style: 'mage_deep', expand: 1.08, crownExpand: 1.12, faceOpenHalfWDeg: 56 });
        const hoodMesh = markNamedPart(makeMesh('mage_hood', hoodGeo, matCoat));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 56, 0.044 * S);
        const hoodGemGeo = makeRoundedBox(0.030 * S, 0.030 * S, 0.018 * S, 0.006 * S, 2, 2.2);
        const hoodGem = makeMesh('hood_brow_gem', hoodGemGeo, matGem, false);
        hoodGem.rotation.z = Math.PI * 0.25;
        hoodGem.position.set(0, L.headH * 0.46 + browPt[1], browPt[2]);
        trunk.headPivot.add(hoodGem);
        hoodGemGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCoat, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { yStartFrac: 0.56, yEndFrac: 0.98, clearance: 0.015 * S, flareTop: 0.008 * S, flareBot: 0.018 * S });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, cuffGeo, matVest));
        cuffGeo.dispose();

        const trimGeo = makeConformedLimbCuff(arm, { yStartFrac: 0.62, yEndFrac: 0.74, clearance: 0.019 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
        arm.lowerAttachFrame.add(makeMesh(`cuff_band_${side}`, trimGeo, matMetal));
        trimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matVest, {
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
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matMetal));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pGemGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.016 * S, 0.005 * S, 2, 2.2);
            const pGem = makeMesh(`pauldron_gem_${side}`, pGemGeo, matGem, false);
            pGem.position.set(sgn * (pW * 0.44), 0.038 * S, 0.012 * S);
            pGem.rotation.z = Math.PI * 0.25;
            pPivot.add(pGem);
            pGemGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matDark, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matDark, hardware: matMetal }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    if (pauldronsTier >= 2) {
        buildHumanoidCape(torsoSpec, trunk, matCoat, {
            scale: S, style: 'full_cape', length: 0.64 * S, flareZ: -0.10 * S, claspMat: matMetal, shoulderStrap: true
        });
    } else {
        buildHumanoidScarf(torsoSpec, trunk, matCoat, { scale: S, side: 'r', tasselMat: matMetal });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.025 * S, 0.04 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-(L.shoulderHalfW + 0.02 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.08 * S), 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_illusionist_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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