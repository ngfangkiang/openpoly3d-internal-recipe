// Asset: valkyrie_shieldmaiden | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Valkyrie Shieldmaiden (biped_humanoid, 1.75m) with 3-tier shingled layered pauldrons,
// winged circlet/combat helm headgear, Nordic rune medallion, asymmetric baldric/pouch, and skinned war cape.

export const meta = {
    id: 'valkyrie_shieldmaiden',
    name: 'Valkyrie Shieldmaiden with Layered Pauldrons',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'valkyrie', 'shieldmaiden', 'paladin', 'knight', 'nordic', 'fantasy', 'vinyl_chibi'],
    region: ['nordic'],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'asgard_ivory', options: ['asgard_ivory', 'frost_valkyrie', 'obsidian_eclipse'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.90, max: 1.22, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 3, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'winged_circlet', options: ['winged_circlet', 'valkyrie_helm', 'bare_braids'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Asgard Shieldmaiden',
            values: { colorway: 'asgard_ivory', accentColor: '', buildWidth: 1.06, pauldronsTier: 3, headgearStyle: 'winged_circlet', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Scout',
            values: { colorway: 'frost_valkyrie', accentColor: '', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'bare_braids', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Valkyrie',
            values: { colorway: 'asgard_ivory', accentColor: '#FF9E2C', buildWidth: 1.20, pauldronsTier: 3, headgearStyle: 'valkyrie_helm', nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Eclipse Warden',
            values: { colorway: 'obsidian_eclipse', accentColor: '#00E5FF', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'valkyrie_helm', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Frost Vanguard',
            values: { colorway: 'frost_valkyrie', accentColor: '#FF3B6B', buildWidth: 0.98, pauldronsTier: 2, headgearStyle: 'winged_circlet', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['valkyrie_kite_shield', 'valkyrie_winged_spear', 'nordic_valkyrie_wings', 'nordic_rune_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeCurvedPatch,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeSubdividedSheet,
        bakeConvexEdgeHighlight, makeVinylHead, makeHelmetShell, makeFeatherGeo,
        mountPivotAtLocal, inferHumanoidRoleProfile, buildHumanoidRigTrunk,
        createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildHumanoidCape, buildStylizedEye, buildHumanoidFacialFeatures,
        buildStylizedHairstyle, evalVinylHeadPoint, makeSkinnedLimb,
        makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['asgard_ivory', 'frost_valkyrie', 'obsidian_eclipse'], 'asgard_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.22, 1.06);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 3);
    const headgearStyle = pick(options.headgearStyle, ['winged_circlet', 'valkyrie_helm', 'bare_braids'], 'winged_circlet');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        asgard_ivory: {
            armor: '#D8DEE8', gold: '#D8A648', cloth: '#B83242', leather: '#5A3A24',
            fur: '#EFE8DC', skin: '#F4C6A8', hair: '#E6C27A', gem: '#00D4FF'
        },
        frost_valkyrie: {
            armor: '#B9CCE0', gold: '#C7D3E3', cloth: '#2B5EA8', leather: '#3F4B5E',
            fur: '#E6F0F8', skin: '#F2C7AE', hair: '#DCE4EE', gem: '#38E8FF'
        },
        obsidian_eclipse: {
            armor: '#363D4A', gold: '#C9953E', cloth: '#6A2538', leather: '#26232B',
            fur: '#4A4E5A', skin: '#ECC0A4', hair: '#2B303C', gem: '#00E5FF'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.asgard_ivory;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.345 * S * buildWidth,
        torsoD: 0.245 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.372 * S,
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.096 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        pauldronsTier
    });

    const matSkin = makeMat('mat_valk_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_valk_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.46, metalness: 0.02 });
    const matArmor = makeMat('mat_valk_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, hdrClearcoat: 0.35
    });
    const matGold = makeMat('mat_valk_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.40
    });
    const matCloth = makeMat('mat_valk_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFur = makeMat('mat_valk_fur', 'cloth_accent', {
        color: pal.fur, roughness: 0.90, metalness: 0.0, microKind: 'cloth'
    });
    const matLeather = makeMat('mat_valk_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matSole = makeMat('mat_valk_sole', 'secondary_trim', {
        color: '#2B2F38', roughness: 0.82, metalness: 0.04, microKind: 'rubber'
    });
    const matHair = makeMat('mat_valk_hair', 'primary_surface', {
        color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72
    });
    const matGem = makeMat('mat_valk_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matDecalCrest = makeCanvasDecal('decal_valkyrie_crest', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#2B2430';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E5B85B';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF5DA';
        ctx.lineWidth = w * 0.04;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.62);
        ctx.lineTo(cx, cy + r * 0.62);
        ctx.moveTo(cx - r * 0.42, cy - r * 0.12);
        ctx.lineTo(cx, cy - r * 0.52);
        ctx.lineTo(cx + r * 0.42, cy - r * 0.12);
        ctx.moveTo(cx - r * 0.34, cy + r * 0.24);
        ctx.lineTo(cx, cy - r * 0.12);
        ctx.lineTo(cx + r * 0.34, cy + r * 0.24);
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy - r * 0.08, r * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 512, clipCircle: true, roughness: 0.28, metalness: 0.32 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.asgard_ivory;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_valk_armor) matByName.mat_valk_armor.color.set(p.armor);
        if (matByName.mat_valk_gold) matByName.mat_valk_gold.color.set(p.gold);
        if (matByName.mat_valk_cloth) matByName.mat_valk_cloth.color.set(p.cloth);
        if (matByName.mat_valk_leather) matByName.mat_valk_leather.color.set(p.leather);
        if (matByName.mat_valk_fur) matByName.mat_valk_fur.color.set(p.fur);
        if (matByName.mat_valk_hair) matByName.mat_valk_hair.color.set(p.hair);
        if (matByName.mat_valk_gem) {
            matByName.mat_valk_gem.color.set(g);
            setDayEmissive(matByName.mat_valk_gem, g, 0.22);
            setNightEmissive(matByName.mat_valk_gem, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.205 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('valk_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('valk_tunic', tunicGeo, matCloth)));
    tunicGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(
        makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.92, {
            isArmorPlate: true, clearance: 0.009 * S, thickness: 0.018 * S
        }),
        0.12
    );
    const cuirassMesh = markNamedPart(makeMesh('valk_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('valk_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const chestMedPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.008 * S);
    const rMed = 0.046 * S;
    const medPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        medPts.push([Math.cos(a) * rMed, Math.sin(a) * rMed]);
    }
    const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(medPts, 0.018 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }), 0.12);
    const chestMed = markNamedPart(makeMesh('valk_chest_medallion', medGeo, matGold));
    chestMed.position.set(chestMedPos[0], trunk.toUpperTorsoY(chestMedPos[1]), chestMedPos[2]);
    trunk.upperTorsoHost.add(chestMed);
    medGeo.dispose();
    mountSurfaceDecal('valk_chest_rune_decal', chestMed, matDecalCrest, [rMed * 1.65, rMed * 1.65], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    const backPlatePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, Math.PI, 0.006 * S);
    const backSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.18 * S, 0.026 * S, 0.009 * S, 2, 2.3, 1.15), 0.12);
    const backSpine = makeMesh('valk_back_spine_plate', backSpineGeo, matGold);
    backSpine.position.set(backPlatePos[0], trunk.toUpperTorsoY(backPlatePos[1]), backPlatePos[2]);
    trunk.upperTorsoHost.add(backSpine);
    backSpineGeo.dispose();

    const baldricStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.55, 0.012 * S);
    const baldricEnd = torsoSpec.evalOuterSurfaceAt(0.10 * S, -1.15, 0.012 * S);
    const baldricGeo = makeTorsoConformedStrap(torsoSpec, baldricStart, baldricEnd, {
        mode: 'cross_chest', clearance: 0.018 * S, strapWidth: 0.032 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('valk_asymmetric_baldric', baldricGeo, matLeather)));
    baldricGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleFrameGeo = makeRoundedBox(0.068 * S, 0.056 * S, 0.022 * S, 0.009 * S, 2, 2.4);
    const buckleFrame = makeMesh('valk_belt_buckle', buckleFrameGeo, matGold);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeSmoothBlob(0.016 * S, { scaleX: 1.0, scaleY: 1.25, scaleZ: 0.65 });
    const buckleGem = makeMesh('valk_belt_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -1.35, 0.014 * S);
    const pouchGeo = makeRoundedBox(0.064 * S, 0.082 * S, 0.044 * S, 0.014 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('valk_hip_pouch_r', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.set(0, -1.35, -0.08);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.024 * S, 0.020 * S, 0.014 * S, 0.005 * S, 2, 2.4);
    const pouchClasp = makeMesh('valk_hip_pouch_clasp', pouchClaspGeo, matGold, false);
    pouchClasp.position.set(0, 0.012 * S, 0.022 * S);
    pouchMesh.add(pouchClasp);
    pouchClaspGeo.dispose();

    const frontTabardGeo = makeSubdividedSheet(0.145 * S, 0.25 * S, 0.012 * S, {
        segX: 6, segY: 6, topWidthRatio: 0.86, bottomWidthRatio: 1.12, curveZ: 0.028 * S, wrapCurvX: 0.6, centered: false
    });
    const frontTabard = markNamedPart(makeMesh('valk_front_tabard', frontTabardGeo, matCloth));
    frontTabard.position.set(0, 0.065 * S, pelvisD * 0.5 + 0.014 * S);
    trunk.hipsPivot.add(frontTabard);
    frontTabardGeo.dispose();

    const tabardTrimGeo = makeRoundedBox(0.156 * S, 0.020 * S, 0.016 * S, 0.005 * S, 2, 2.4);
    const tabardTrim = makeMesh('valk_front_tabard_trim', tabardTrimGeo, matGold);
    tabardTrim.position.set(0, -0.175 * S, pelvisD * 0.5 + 0.036 * S);
    trunk.hipsPivot.add(tabardTrim);
    tabardTrimGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tassetGeo = bakeConvexEdgeHighlight(
            makeCurvedPatch(0.115 * S, 0.165 * S, 0.016 * S, 2.2 / Math.max(0.05, 0.115 * S), 0.7 / Math.max(0.05, 0.165 * S), { oval: 0.68 }),
            0.12
        );
        const tasset = markNamedPart(makeMesh(`valk_tasset_${side}`, tassetGeo, matArmor));
        tasset.position.set(sgn * (pelvisW * 0.49 + 0.010 * S), -0.025 * S, 0.012 * S);
        tasset.rotation.set(0.06, sgn * Math.PI * 0.48, -sgn * 0.14);
        trunk.hipsPivot.add(tasset);
        tassetGeo.dispose();

        const tassetTrimGeo = makeRoundedBox(0.095 * S, 0.016 * S, 0.014 * S, 0.004 * S, 2, 2.4);
        const tassetTrim = makeMesh(`valk_tasset_trim_${side}`, tassetTrimGeo, matGold, false);
        tassetTrim.position.set(0, -0.066 * S, 0.006 * S);
        tasset.add(tassetTrim);
        tassetTrimGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.063 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const gorgetGeo = makeLatheProfile([
        [0, 0], [0.098 * S, 0], [0.104 * S, 0.018 * S], [0.088 * S, 0.044 * S], [0.072 * S, 0.048 * S], [0, 0.048 * S]
    ], 18);
    const gorgetMesh = markNamedPart(makeMesh('valk_fur_gorget', gorgetGeo, matFur));
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const headMesh = markNamedPart(makeMesh('valk_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
        const blushGeo = makeSmoothBlob(0.016 * S, { scaleX: 1.35, scaleY: 0.72, scaleZ: 0.45 });
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        underHelmet: headgearStyle === 'valkyrie_helm',
        hasAhoge: headgearStyle !== 'valkyrie_helm',
        claspMat: matGold
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bStart = evalVinylHeadPoint(L.headH, sgn * 102, -10, 0.012 * S);
        const braidPts = [
            [bStart[0], bStart[1] + L.headH * 0.46, bStart[2]],
            [sgn * (L.headRx * 0.94), L.headH * 0.22, -0.035 * S],
            [sgn * (L.headRx * 0.86), 0.04 * S, 0.025 * S],
            [sgn * (L.headRx * 0.78), -0.08 * S, 0.055 * S]
        ];
        const braidGeo = makeTaperedTube(braidPts, [0.026 * S, 0.024 * S, 0.020 * S, 0.011 * S], 12, 8);
        trunk.headPivot.add(makeMesh(`valk_braid_${side}`, braidGeo, matHair));
        braidGeo.dispose();

        const beadGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.022 * S, 8);
        const bead = makeMesh(`valk_braid_clasp_${side}`, beadGeo, matGold, false);
        bead.position.set(sgn * (L.headRx * 0.82), -0.02 * S, 0.042 * S);
        trunk.headPivot.add(bead);
        beadGeo.dispose();
    }

    if (headgearStyle === 'valkyrie_helm') {
        const helmCfg = {
            style: 'combat_helm', faceOpenHalfWDeg: 52, browPeak: 0.018 * S, crownRidge: 0.016 * S, napeFlare: 0.014 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('valk_combat_helm', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const browGemPos = evalVinylHeadPoint(L.headH, 0, 32, 0.036 * S);
        const browGemGeo = makeSmoothBlob(0.017 * S, { scaleX: 0.85, scaleY: 1.35, scaleZ: 0.65 });
        const browGem = makeMesh('valk_helm_gem', browGemGeo, matGem, false);
        browGem.position.set(browGemPos[0], browGemPos[1] + L.headH * 0.46, browGemPos[2]);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const wAnchor = evalVinylHeadPoint(L.headH, sgn * 84, 24, 0.028 * S);
            const wingBossGeo = makeRoundedBox(0.024 * S, 0.042 * S, 0.048 * S, 0.008 * S, 2, 2.3);
            const wingBoss = makeMesh(`valk_helm_wing_boss_${side}`, wingBossGeo, matGold);
            wingBoss.position.set(wAnchor[0], wAnchor[1] + L.headH * 0.46, wAnchor[2]);
            trunk.headPivot.add(wingBoss);
            wingBossGeo.dispose();

            for (let f = 0; f < 3; f++) {
                const fLen = (0.21 - f * 0.038) * S;
                const fGeo = makeFeatherGeo(fLen, 0.052 * S, 0.012 * S, {
                    segL: 5, ringPts: 6, droop: -0.025 * S, side, style: 'seraphim_mecha'
                });
                const fMesh = makeMesh(`valk_helm_wing_${side}_${f}`, fGeo, f === 0 ? matGold : matArmor);
                fMesh.position.set(wAnchor[0] + sgn * 0.008 * S, wAnchor[1] + L.headH * 0.46 + (0.012 - f * 0.018) * S, wAnchor[2] - f * 0.008 * S);
                fMesh.rotation.set(-0.62 + f * 0.24, Math.PI + sgn * (-0.36 - f * 0.05), sgn * 0.22);
                trunk.headPivot.add(fMesh);
                fGeo.dispose();
            }
        }
    } else if (headgearStyle === 'winged_circlet') {
        const bandPts = [];
        for (let i = 0; i <= 12; i++) {
            const az = -115 + (i / 12) * 230;
            const el = 28 + Math.cos((az * Math.PI) / 180) * 6;
            const pt = evalVinylHeadPoint(L.headH, az, el, 0.020 * S);
            bandPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const circletGeo = makeTaperedTube(bandPts, 0.012 * S, 18, 8, { profile: 'd_trim' });
        trunk.headPivot.add(markNamedPart(makeMesh('valk_winged_circlet', circletGeo, matGold)));
        circletGeo.dispose();

        const crestPt = evalVinylHeadPoint(L.headH, 0, 36, 0.026 * S);
        const crestGemGeo = makeSmoothBlob(0.018 * S, { scaleX: 0.85, scaleY: 1.4, scaleZ: 0.6 });
        const crestGem = makeMesh('valk_circlet_gem', crestGemGeo, matGem, false);
        crestGem.position.set(crestPt[0], crestPt[1] + L.headH * 0.46, crestPt[2]);
        trunk.headPivot.add(crestGem);
        crestGemGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const tAnchor = evalVinylHeadPoint(L.headH, sgn * 82, 26, 0.022 * S);
            for (let f = 0; f < 2; f++) {
                const fLen = (0.165 - f * 0.038) * S;
                const fGeo = makeFeatherGeo(fLen, 0.044 * S, 0.010 * S, {
                    segL: 5, ringPts: 6, droop: -0.018 * S, side, style: 'seraphim_mecha'
                });
                const fMesh = makeMesh(`valk_circlet_wing_${side}_${f}`, fGeo, f === 0 ? matGold : matArmor);
                fMesh.position.set(tAnchor[0], tAnchor[1] + L.headH * 0.46 - f * 0.014 * S, tAnchor[2]);
                fMesh.rotation.set(-0.55 + f * 0.24, Math.PI + sgn * (-0.34 - f * 0.06), sgn * 0.18);
                trunk.headPivot.add(fMesh);
                fGeo.dispose();
            }
        }
    } else {
        const crownPts = [];
        for (let i = 0; i <= 10; i++) {
            const az = -95 + (i / 10) * 190;
            const pt = evalVinylHeadPoint(L.headH, az, 36, 0.018 * S);
            crownPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const ribbonGeo = makeTaperedTube(crownPts, 0.010 * S, 14, 6);
        trunk.headPivot.add(makeMesh('valk_hair_ribbon', ribbonGeo, matGold));
        ribbonGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCloth, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.049 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const vambraceGeo = bakeConvexEdgeHighlight(
            makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S }),
            0.12
        );
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`valk_vambrace_${side}`, vambraceGeo, matArmor)));
        vambraceGeo.dispose();

        const couterGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.068 * S, 0.062 * S, 0.014 * S, 18 / S, 12 / S, { oval: 0.78 }), 0.12);
        const couter = makeMesh(`valk_elbow_couter_${side}`, couterGeo, matGold);
        couter.position.set(0, -0.012 * S, -0.052 * S);
        couter.rotation.set(0, Math.PI, 0);
        arm.lowerAttachFrame.add(couter);
        couterGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        const pauldronHost = pauldronsTier >= 2
            ? mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 45] } : { z: [-45, 10] }
            })
            : trunk.upperTorsoHost;

        const baseOffX = pauldronsTier >= 2 ? 0 : sgn * (L.shoulderHalfW - 0.014 * S);
        const baseOffY = pauldronsTier >= 2 ? 0 : trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S);

        const p1W = (0.115 + pauldronsTier * 0.012) * S;
        const p1H = 0.128 * S;
        const p1Geo = bakeConvexEdgeHighlight(
            makeCurvedPatch(p1W, p1H, 0.020 * S, 2.7 / Math.max(0.05, p1W), 1.4 / Math.max(0.05, p1H), { oval: 0.74 }),
            0.14
        );
        const p1Mesh = markNamedPart(makeMesh(`valk_pauldron_lame1_${side}`, p1Geo, matArmor));
        p1Mesh.position.set(baseOffX + sgn * (p1W * 0.30), baseOffY + 0.022 * S, 0);
        p1Mesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.36);
        pauldronHost.add(p1Mesh);
        p1Geo.dispose();

        const p1TrimGeo = makeCurvedPatch(p1W * 0.94, 0.022 * S, 0.012 * S, 2.5 / Math.max(0.05, p1W), 0.5, { oval: 0.5 });
        const p1Trim = makeMesh(`valk_pauldron_trim1_${side}`, p1TrimGeo, matGold);
        p1Trim.position.set(0, -p1H * 0.36, 0.014 * S);
        p1Mesh.add(p1Trim);
        p1TrimGeo.dispose();

        const rStud = 0.0085 * S;
        const studGeo = new THREE.CylinderGeometry(rStud, rStud * 1.15, 0.010 * S, 8);
        for (const zSign of [-1, 1]) {
            const stud = makeMesh(`valk_pauldron_rivet_${side}_${zSign > 0 ? 'f' : 'b'}`, studGeo, matGold, false);
            stud.position.set(sgn * 0.012 * S, 0.012 * S, zSign * 0.034 * S);
            stud.rotation.set(Math.PI * 0.5, 0, 0);
            p1Mesh.add(stud);
        }
        studGeo.dispose();

        if (pauldronsTier >= 2) {
            const p2W = p1W * 0.92;
            const p2H = 0.105 * S;
            const p2Geo = bakeConvexEdgeHighlight(
                makeCurvedPatch(p2W, p2H, 0.018 * S, 2.9 / Math.max(0.05, p2W), 1.3 / Math.max(0.05, p2H), { oval: 0.72 }),
                0.14
            );
            const p2Mesh = markNamedPart(makeMesh(`valk_pauldron_lame2_${side}`, p2Geo, matArmor));
            p2Mesh.position.set(sgn * (p1W * 0.54), -0.024 * S, 0);
            p2Mesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.62);
            pauldronHost.add(p2Mesh);
            p2Geo.dispose();

            const p2TrimGeo = makeRoundedBox(p2W * 0.72, 0.016 * S, 0.014 * S, 0.004 * S, 2, 2.4);
            const p2Trim = makeMesh(`valk_pauldron_trim2_${side}`, p2TrimGeo, matGold, false);
            p2Trim.position.set(0, -p2H * 0.34, 0.012 * S);
            p2Mesh.add(p2Trim);
            p2TrimGeo.dispose();

            const pGemGeo = makeSmoothBlob(0.012 * S, { scaleX: 0.9, scaleY: 1.2, scaleZ: 0.65 });
            const pGem = makeMesh(`valk_pauldron_gem_${side}`, pGemGeo, matGem, false);
            pGem.position.set(0, 0.008 * S, 0.015 * S);
            p2Mesh.add(pGem);
            pGemGeo.dispose();
        }

        if (pauldronsTier >= 3) {
            const p3W = p1W * 0.80;
            const p3H = 0.092 * S;
            const p3Geo = bakeConvexEdgeHighlight(
                makeCurvedPatch(p3W, p3H, 0.016 * S, 3.1 / Math.max(0.05, p3W), 1.2 / Math.max(0.05, p3H), { oval: 0.70 }),
                0.14
            );
            const p3Mesh = markNamedPart(makeMesh(`valk_pauldron_lame3_${side}`, p3Geo, matGold));
            p3Mesh.position.set(sgn * (p1W * 0.72), -0.068 * S, 0);
            p3Mesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.86);
            pauldronHost.add(p3Mesh);
            p3Geo.dispose();

            const finGeo = makeFeatherGeo(0.135 * S, 0.044 * S, 0.012 * S, {
                segL: 5, ringPts: 6, droop: -0.018 * S, side, style: 'seraphim_mecha'
            });
            const finMesh = markNamedPart(makeMesh(`valk_pauldron_wingfin_${side}`, finGeo, matGold));
            finMesh.position.set(sgn * 0.025 * S, 0.042 * S, -0.010 * S);
            finMesh.rotation.set(-0.72, Math.PI + sgn * -0.45, sgn * 0.25);
            pauldronHost.add(finMesh);
            finGeo.dispose();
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
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-32, 32], y: [-18, 18], z: [-18, 18] }
        });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = bakeConvexEdgeHighlight(
            makeConformedLimbCuff(leg, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S }),
            0.12
        );
        leg.lowerAttachFrame.add(markNamedPart(makeMesh(`valk_greave_${side}`, greaveGeo, matArmor)));
        greaveGeo.dispose();

        const poleynGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.076 * S, 0.074 * S, 0.016 * S, 16 / S, 12 / S, { oval: 0.78 }), 0.12);
        const poleyn = makeMesh(`valk_knee_poleyn_${side}`, poleynGeo, matGold);
        poleyn.position.set(0, -0.008 * S, 0.058 * S);
        leg.lowerAttachFrame.add(poleyn);
        poleynGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matGold
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    buildHumanoidCape(torsoSpec, trunk, matCloth, {
        scale: S, style: 'full_cape', length: 0.68 * S, flareZ: -0.10 * S,
        claspMat: matGold, shoulderStrap: true
    });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.54, 0.02 * S, -0.02 * S], [0.25, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_valk_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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