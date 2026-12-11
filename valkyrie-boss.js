// Asset: valkyrie_boss | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Valkyrie Boss with layered plate cuirass, feathered articulated wings, runic core, and modular headgear.
// Rig: biped_humanoid (lite_11 / standard_15) + wing_hub_pivot avian chains + optional visor_pivot + coattail_pivot.

export const meta = {
    id: 'valkyrie_boss',
    name: 'Valkyrie Boss',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.64, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['boss_character', 'equippable_sockets', 'facial_morphs', 'articulated_wings'],
    sceneTags: ['character', 'valkyrie', 'boss', 'paladin', 'nordic', 'fantasy', 'vinyl_chibi'],
    region: ['nordic'],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'valhalla_gold', options: ['valhalla_gold', 'frost_valkyrie', 'eclipse_seraph'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.94, max: 1.24, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'winged_helm', options: ['winged_helm', 'valkyrie_crown', 'visor_helm'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Valhalla Sovereign', values: { colorway: 'valhalla_gold', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'winged_helm', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Valkyrie Scout', values: { colorway: 'valhalla_gold', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'valkyrie_crown', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Allfather Champion', values: { colorway: 'frost_valkyrie', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'winged_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Eclipse Seraph', values: { colorway: 'eclipse_seraph', accentColor: '#FF3B6B', buildWidth: 1.12, pauldronsTier: 3, headgearStyle: 'visor_helm', nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Frost Shieldmaiden', values: { colorway: 'frost_valkyrie', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'valkyrie_crown', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['valkyrie_runic_spear', 'valkyrie_aegis_shield', 'valhalla_boss_throne', 'nordic_bifrost_portal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, makeHelmetVisor, makeFeatherGeo, makeStrutBetween,
        makeBonePivot, mountPivotAtLocal, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeBackMountWingChain, buildAvianWingPlumage, bindAutoSkinByAxis,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['valhalla_gold', 'frost_valkyrie', 'eclipse_seraph'], 'valhalla_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.24, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['winged_helm', 'valkyrie_crown', 'visor_helm'], 'winged_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        valhalla_gold: { armor: '#DCE3EC', cloth: '#B82E3E', gold: '#D8A648', leather: '#3B3F4A', feather: '#F4F6FA', skin: '#F4C6A8', hair: '#E0B866', gem: '#00E5FF', visor: '#7CCEF5' },
        frost_valkyrie: { armor: '#C6D7E8', cloth: '#2B5CA8', gold: '#C7BC9C', leather: '#2D3746', feather: '#EBF4FC', skin: '#F2C9B2', hair: '#DCE4EE', gem: '#38E8FF', visor: '#88E2FF' },
        eclipse_seraph: { armor: '#383E4C', cloth: '#7C2446', gold: '#C98A4B', leather: '#232732', feather: '#4B4F62', skin: '#EBC0A8', hair: '#272B36', gem: '#FF3B6B', visor: '#FF6B98' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.valhalla_gold;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.096 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        wingScale: S * (0.92 + pauldronsTier * 0.08),
        rEye: 0.064 * 0.42 * S,
        rNeckTop: 0.055 * S, rNeckBot: 0.062 * S
    });

    const matSkin = makeMat('mat_valk_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_valk_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.52, metalness: 0.0, transparent: true, opacity: 0.45 });
    const matCloth = makeMat('mat_valk_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matClothDouble = makeMat('mat_valk_cloth_ds', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matLeather = makeMat('mat_valk_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matArmor = makeMat('mat_valk_armor', 'primary_surface', { color: pal.armor, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86, hdrClearcoat: 0.30, microKind: 'panel_lines' });
    const matGold = makeMat('mat_valk_gold', 'metal_hardware', { color: pal.gold, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.42 });
    const matFeather = makeMat('mat_valk_feather', 'primary_surface', { color: pal.feather, roughness: 0.54, metalness: 0.06, microKind: 'cloth' });
    const matHair = makeMat('mat_valk_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matVisor = makeMat('mat_valk_visor', 'glass_clear', { color: pal.visor, roughness: 0.10, metalness: 0.38, transparent: true, opacity: 0.82, depthWrite: false });
    const matGem = makeMat('mat_valk_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30, nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('decal_valk_crest', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#2B2F3A';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = w * 0.045;
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3 - Math.PI * 0.5;
            const ox = cx + Math.cos(ang) * w * 0.08;
            const oy = cy + Math.sin(ang) * h * 0.08;
            ctx.beginPath();
            for (let k = 0; k < 3; k++) {
                const a2 = ang + (k * Math.PI * 2) / 3;
                const px = ox + Math.cos(a2) * w * 0.22;
                const py = oy + Math.sin(a2) * h * 0.22;
                if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.stroke();
        }
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.35, nightEmissive: gemHex, nightEmissiveIntensity: 0.9, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.valhalla_gold;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_valk_armor) matByName.mat_valk_armor.color.set(p.armor);
        if (matByName.mat_valk_cloth) matByName.mat_valk_cloth.color.set(p.cloth);
        if (matByName.mat_valk_cloth_ds) matByName.mat_valk_cloth_ds.color.set(p.cloth);
        if (matByName.mat_valk_gold) matByName.mat_valk_gold.color.set(p.gold);
        if (matByName.mat_valk_leather) matByName.mat_valk_leather.color.set(p.leather);
        if (matByName.mat_valk_feather) matByName.mat_valk_feather.color.set(p.feather);
        if (matByName.mat_valk_hair) matByName.mat_valk_hair.color.set(p.hair);
        if (matByName.mat_valk_visor) matByName.mat_valk_visor.color.set(p.visor);
        if (matByName.mat_valk_gem) {
            matByName.mat_valk_gem.color.set(g);
            setDayEmissive(matByName.mat_valk_gem, g, 0.30);
            setNightEmissive(matByName.mat_valk_gem, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('valk_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.92, { clearance: 0.013 * S, thickness: 0.015 * S, hemFlare: 0.024 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('valk_tunic', tunicGeo, matCloth)));
    tunicGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.94, { isArmorPlate: true, clearance: 0.009 * S, thickness: 0.019 * S }), 0.12);
    const cuirassMesh = markNamedPart(makeMesh('valk_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, 0.06 * S, 0.15 * S, { overOuterGarment: true, thickness: 0.017 * S }), 0.10);
    trunk.torsoPivot.add(makeMesh('valk_girdle_belt', beltGeo, matGold));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.105 * S, 0, 0.003 * S);
    const buckleFrameGeo = makeRoundedBox(0.068 * S, 0.058 * S, 0.024 * S, 0.010 * S, 2, 2.5);
    const buckleFrame = makeMesh('valk_belt_buckle', buckleFrameGeo, matGold);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeFaceted(makeRoundedBox(0.032 * S, 0.034 * S, 0.018 * S, 0.008 * S, 1, 2.0));
    const buckleGem = makeMesh('valk_belt_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.011 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const chestMedallionPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.004 * S);
    const medallionGeo = makeLatheProfile([
        [0, -0.012 * S], [0.044 * S, -0.012 * S], [0.048 * S, -0.004 * S],
        [0.044 * S, 0.010 * S], [0.038 * S, 0.012 * S], [0, 0.012 * S]
    ], 18);
    const chestMedallion = makeMesh('valk_chest_medallion', medallionGeo, matGold);
    chestMedallion.rotation.x = Math.PI * 0.5;
    chestMedallion.position.set(chestMedallionPos[0], trunk.toUpperTorsoY(chestMedallionPos[1]), chestMedallionPos[2]);
    trunk.upperTorsoHost.add(chestMedallion);
    medallionGeo.dispose();
    mountSurfaceDecal('valk_chest_crest_decal', chestMedallion, decalCrest, [0.068 * S, 0.068 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    const strapGeo = makeTorsoConformedStrap(torsoSpec, [-L.torsoW * 0.36, L.torsoH * 0.88, 0.02 * S], [L.torsoW * 0.42, 0.14 * S, 0.04 * S], {
        mode: 'cross_chest', clearance: 0.034 * S, strapWidth: 0.038 * S, strapThick: 0.011 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(makeMesh('valk_baldric_strap', strapGeo, matLeather));
    strapGeo.dispose();

    const broochPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.82, 0.52, 0.005 * S);
    const broochGeo = makeFaceted(makeRoundedBox(0.034 * S, 0.042 * S, 0.020 * S, 0.008 * S, 1, 2.0));
    const brooch = makeMesh('valk_clasp_brooch', broochGeo, matGold);
    brooch.position.set(broochPos[0], trunk.toUpperTorsoY(broochPos[1]), broochPos[2]);
    trunk.upperTorsoHost.add(brooch);
    broochGeo.dispose();

    const hipTassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.11 * S, 0.15 * S, 0.018 * S, 3.2 / Math.max(0.06, 0.11 * S), 1.0 / Math.max(0.06, 0.15 * S), { oval: 0.68 }), 0.12);
    const hipTassetL = makeMesh('valk_hip_tasset_l', hipTassetGeo, matArmor);
    hipTassetL.position.set(pelvisW * 0.5 + 0.012 * S, -0.02 * S, 0.015 * S);
    hipTassetL.rotation.set(0.08, Math.PI * 0.5, 0.14);
    trunk.hipsPivot.add(hipTassetL);
    hipTassetGeo.dispose();

    const coattailPivot = makeBonePivot('coattail_pivot', trunk.hipsPivot, [0, 0.042 * S, -(Math.max(hipSlice.rz, 0.105 * S) + 0.022 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-12, 42], z: [-18, 18] }
    });
    const coattailGeo = makeSubdividedSheet(0.28 * S * buildWidth, 0.42 * S, 0.012 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.78, bottomWidthRatio: 1.24, curveZ: -0.055 * S, wrapCurvX: 1.15, pleatAmp: 0.010 * S, pleatCount: 3, centered: false
    });
    const coattailRig = bindAutoSkinByAxis('valk_war_skirt', coattailGeo, matClothDouble, {
        boneCount: 3, bonePrefix: 'coattail', axis: 'y', invert: true, parent: coattailPivot
    });
    if (coattailRig && coattailRig.mesh) coattailRig.mesh.receiveShadow = false;
    coattailGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(L.rNeckTop, L.rNeckBot, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const gorgetGeo = makeLatheProfile([
        [0, 0], [L.rNeckBot + 0.036 * S, 0], [L.rNeckBot + 0.042 * S, 0.014 * S],
        [L.rNeckTop + 0.020 * S, 0.042 * S], [L.rNeckTop + 0.012 * S, 0.044 * S], [0, 0.044 * S]
    ], 18);
    const gorgetMesh = makeMesh('valk_gorget_collar', gorgetGeo, matGold);
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.026 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const headMesh = markNamedPart(makeMesh('valk_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: gemHex, highlightStyle: 'star', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.008 * S, 0.006 * S, 2, 2.5);
        const blush = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: 0.001 * S });
        blushGeo.dispose();
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    if (headgearStyle === 'valkyrie_crown') {
        const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, { hasAhoge: false });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const crownPts = [];
        for (let i = 0; i <= 10; i++) {
            const az = -115 + (i / 10) * 230;
            const el = 28 + Math.cos((az * Math.PI) / 180) * 8;
            crownPts.push(evalVinylHeadPoint(L.headH, az, el, 0.016 * S));
        }
        const crownBandGeo = makeTaperedTube(crownPts, 0.014 * S, 18, 8, { profile: 'd_trim', normalHint: [0, 1, 0] });
        const crownBand = markNamedPart(makeMesh('valk_diadem_band', crownBandGeo, matGold));
        crownBand.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(crownBand);
        crownBandGeo.dispose();

        const crownFront = evalVinylHeadPoint(L.headH, 0, 38, 0.020 * S);
        const crownGemGeo = makeFaceted(makeRoundedBox(0.032 * S, 0.048 * S, 0.018 * S, 0.007 * S, 1, 2.0));
        const crownGem = makeMesh('valk_diadem_gem', crownGemGeo, matGem, false);
        crownGem.position.set(crownFront[0], L.headH * 0.46 + crownFront[1], crownFront[2]);
        trunk.headPivot.add(crownGem);
        crownGemGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const mountPt = evalVinylHeadPoint(L.headH, sgn * 76, 30, 0.016 * S);
            for (let f = 0; f < 3; f++) {
                const fLen = (0.115 - f * 0.022) * S;
                const fGeo = makeFeatherGeo(fLen, 0.030 * S, 0.008 * S, { side, style: 'seraphim_mecha', droop: 0.08 });
                const fMesh = makeMesh(`crown_wing_${side}_${f}`, fGeo, f === 0 ? matGold : matFeather);
                fMesh.position.set(mountPt[0], L.headH * 0.46 + mountPt[1] - f * 0.012 * S, mountPt[2]);
                fMesh.rotation.set(0.45 - f * 0.22, Math.PI + sgn * (0.35 + f * 0.08), -sgn * 0.25);
                trunk.headPivot.add(fMesh);
                fGeo.dispose();
            }
        }
    } else {
        const hairUnder = buildStylizedHairstyle(L.headH, 'ponytail', matHair, { underHelmet: true, claspMat: matGold });
        hairUnder.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairUnder.group);

        const helmCfg = {
            style: 'combat_helm',
            expand: 1.07, crownExpand: 1.09, sideExpand: 1.08, backExpand: 1.08,
            wallThick: 0.018 * S, faceOpenHalfWDeg: 52, faceTopElevDeg: 26, faceBotElevDeg: -26,
            browPeak: 0.018 * S, crownRidge: 0.016 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('valk_helmet_shell', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const crestPts = [];
        for (let i = 0; i <= 7; i++) {
            const el = 38 + (i / 7) * 95;
            const az = el <= 90 ? 0 : 180;
            const effEl = el <= 90 ? el : 180 - el;
            crestPts.push(evalVinylHeadPoint(L.headH, az, effEl, 0.036 * S));
        }
        const crestGeo = makeTaperedTube(crestPts, [0.010 * S, 0.018 * S, 0.022 * S, 0.020 * S, 0.016 * S, 0.012 * S, 0.010 * S, 0.008 * S], 16, 8, {
            profile: 'blade_lock', widthHint: [1, 0, 0]
        });
        const crestMesh = makeMesh('valk_helm_crest', crestGeo, matGold);
        crestMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const bossPt = evalVinylHeadPoint(L.headH, sgn * 84, 22, 0.024 * S);
            const bossGeo = makeRoundedBox(0.028 * S, 0.036 * S, 0.036 * S, 0.009 * S, 2, 2.4);
            const boss = makeMesh(`helm_wing_boss_${side}`, bossGeo, matGold);
            boss.position.set(bossPt[0], L.headH * 0.46 + bossPt[1], bossPt[2]);
            trunk.headPivot.add(boss);
            bossGeo.dispose();

            const featherCount = headgearStyle === 'winged_helm' ? 4 : 2;
            for (let f = 0; f < featherCount; f++) {
                const fLen = (0.145 - f * 0.024) * S;
                const fGeo = makeFeatherGeo(fLen, 0.034 * S, 0.009 * S, { side, style: 'seraphim_mecha', droop: 0.06 });
                const fMesh = makeMesh(`helm_wing_${side}_${f}`, fGeo, f % 2 === 0 ? matGold : matFeather);
                fMesh.position.set(bossPt[0] + sgn * 0.008 * S, L.headH * 0.46 + bossPt[1] + (1 - f) * 0.012 * S, bossPt[2] - 0.006 * S);
                fMesh.rotation.set(0.55 - f * 0.24, Math.PI + sgn * (0.32 + f * 0.06), -sgn * 0.22);
                trunk.headPivot.add(fMesh);
                fGeo.dispose();
            }
        }

        if (headgearStyle === 'visor_helm') {
            const visorPivotOrigin = [0, 0.045 * S, 0.020 * S];
            const visorPivot = makeBonePivot('visor_pivot', trunk.headPivot, [
                visorPivotOrigin[0], L.headH * 0.46 + visorPivotOrigin[1], visorPivotOrigin[2]
            ], {
                role: 'helmet_visor', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 0] }
            });
            const visorGeo = makeHelmetVisor(L.headH, {
                ...helmCfg, visorStyle: 'tactical_armored', pivotOrigin: visorPivotOrigin
            });
            const visorMesh = markNamedPart(makeMesh('valk_helm_visor', visorGeo, matVisor));
            visorPivot.add(visorMesh);
            visorGeo.dispose();
        }
    }

    const wingHubBone = makeBonePivot('wing_hub_pivot', trunk.upperTorsoHost, [
        0, trunk.toUpperTorsoY(L.torsoH * 0.68), -(L.torsoD * 0.5 + 0.022 * S)
    ], {
        role: 'wing_harness_hub', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-15, 15] }
    });

    const harnessGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.15 * S, 0.068 * S, 0.020 * S, 2, 2.4, 0.88), 0.12);
    const harnessMesh = markNamedPart(makeMesh('valk_wing_harness', harnessGeo, matGold));
    harnessMesh.position.set(0, 0, 0.006 * S);
    wingHubBone.add(harnessMesh);
    harnessGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', wingHubBone, [0, 0.006 * S, -0.036 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] },
        idleMotion: { spinRpm: 16, spinAxis: 'y' }
    });
    const coreGeo = makeFaceted(makeLatheProfile([
        [0, -0.038 * S], [0.028 * S, 0], [0, 0.038 * S]
    ], 6));
    const coreMesh = markNamedPart(makeMesh('valk_runic_core', coreGeo, matGem, false));
    corePivot.add(coreMesh);
    coreGeo.dispose();

    for (const side of ['l', 'r']) {
        const chain = makeBackMountWingChain(side, wingHubBone, {
            space: 'humanoid_back', wingType: 'avian', scale: L.wingScale,
            scapulaHalfW: 0.072 * S, scapulaY: 0.018 * S, scapulaZ: -0.016 * S,
            humerusLength: 0.24 * S, radiusLength: 0.28 * S, manusLength: 0.24 * S, foldAmount: 0.10
        });
        buildAvianWingPlumage(chain, {
            primary: matFeather, covert: matGold, tip: matArmor, frame: matGold
        }, {
            scale: L.wingScale, style: 'seraphim_mecha',
            scapularCount: 4, secondaryCount: 6, primaryCount: 7, includeLeadingArm: true
        });
    }

    if (pauldronsTier === 3) {
        const haloPts = [];
        for (let i = 0; i < 16; i++) {
            const ang = (i / 16) * Math.PI * 2;
            haloPts.push([Math.cos(ang) * 0.22 * S, 0.24 * S + Math.sin(ang) * 0.22 * S, -0.048 * S]);
        }
        const haloGeo = makeTaperedTube(haloPts, 0.011 * S, 24, 8, { profile: 'd_trim', closed: true });
        wingHubBone.add(markNamedPart(makeMesh('valk_boss_halo', haloGeo, matGold)));
        haloGeo.dispose();
        makeStrutBetween('valk_halo_strut_l', [-0.045 * S, 0.055 * S, -0.018 * S], [-0.08 * S, 0.06 * S, -0.048 * S], 0.008 * S, matGold, { parent: wingHubBone, embed: 0.012 * S });
        makeStrutBetween('valk_halo_strut_r', [0.045 * S, 0.055 * S, -0.018 * S], [0.08 * S, 0.06 * S, -0.048 * S], 0.008 * S, matGold, { parent: wingHubBone, embed: 0.012 * S });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matArmor, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const vambraceGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S }), 0.10);
        arm.lowerAttachFrame.add(makeMesh(`vambrace_${side}`, vambraceGeo, matGold));
        vambraceGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matArmor, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.13 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.145 * S, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.145 * S), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrimGeo = makeRoundedBox(pW * 0.72, 0.024 * S, 0.12 * S, 0.008 * S, 2, 2.4);
            const pTrim = makeMesh(`pauldron_trim_${side}`, pTrimGeo, matGold);
            pTrim.position.set(sgn * (pW * 0.28), 0.048 * S, 0);
            pTrim.rotation.z = -sgn * 0.38;
            pPivot.add(pTrim);
            pTrimGeo.dispose();

            if (pauldronsTier === 3) {
                const finGeo = makeFeatherGeo(0.11 * S, 0.034 * S, 0.010 * S, { side, style: 'seraphim_mecha', droop: 0.04 });
                const finMesh = makeMesh(`pauldron_fin_${side}`, finGeo, matGold);
                finMesh.position.set(sgn * (pW * 0.42), 0.062 * S, -0.01 * S);
                finMesh.rotation.set(0.72, Math.PI + sgn * 0.25, -sgn * 0.35);
                pPivot.add(finMesh);
                finGeo.dispose();
            }
        }
    }

    const limScale = roleProfile.limitsScale || 0.72;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const upperSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [Math.round(-38 * limScale), Math.round(32 * limScale)], z: [Math.round(-18 * limScale), Math.round(18 * limScale)] }
        };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.082 * S, 0.088 * S, 0.018 * S, 3.6 / Math.max(0.05, 0.082 * S), 1.8 / Math.max(0.05, 0.088 * S), { oval: 0.74 }), 0.12);
        const kneeGuard = makeMesh(`knee_poleyn_${side}`, kneeGeo, matGold);
        kneeGuard.position.set(0, -0.015 * S, 0.058 * S);
        leg.lowerAttachFrame.add(kneeGuard);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matArmor, sole: matLeather, hardware: matGold
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.52)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.54, 0.02 * S, 0.02 * S], [0.22, 0, 0.12], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_valkyrie_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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