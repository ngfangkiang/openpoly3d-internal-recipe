// Asset: foxkin_knight | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Foxkin Paladin Knight with articulated fox ears, skinned fluffy tail, tiered pauldrons, and modular headgear.
export const meta = {
    id: 'foxkin_knight',
    name: 'Foxkin Knight',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'armor_plate'],
    sceneTags: ['character', 'knight', 'paladin', 'foxkin', 'beastkin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_paladin', options: ['crimson_paladin', 'arctic_vanguard', 'ember_guardian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.92, max: 1.22, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'circlet', options: ['circlet', 'open_helm', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Paladin', values: { colorway: 'crimson_paladin', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'circlet', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Agile Squire', values: { colorway: 'crimson_paladin', accentColor: '', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Vanguard', values: { colorway: 'arctic_vanguard', accentColor: '', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'open_helm', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember Watch', values: { colorway: 'ember_guardian', accentColor: '#FF9E2C', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'open_helm', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Frost Sentinel', values: { colorway: 'arctic_vanguard', accentColor: '#00E5FF', buildWidth: 1.02, pauldronsTier: 3, headgearStyle: 'circlet', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['foxkin_sunblade_sword', 'foxkin_kite_shield', 'medieval_banner_stand', 'stone_knight_keep'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell,
        mountPivotAtLocal, makeBonePivot, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_paladin', 'arctic_vanguard', 'ember_guardian'], 'crimson_paladin');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.92, 1.22, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['circlet', 'open_helm', 'none'], 'circlet');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crimson_paladin: {
            fur: '#D66A2E', furCream: '#F7E9D7', armor: '#B8C4D0', armorDark: '#3A414A',
            cloth: '#C93B4B', leather: '#5A3A22', brass: '#D4A24C', nose: '#2A2426', gem: '#00E5FF'
        },
        arctic_vanguard: {
            fur: '#E6ECF2', furCream: '#FFF8EE', armor: '#A4B6C8', armorDark: '#2E3848',
            cloth: '#2F6FD6', leather: '#433935', brass: '#E0B85A', nose: '#232830', gem: '#00E5FF'
        },
        ember_guardian: {
            fur: '#684438', furCream: '#E8CEB4', armor: '#525A66', armorDark: '#262B34',
            cloth: '#9C2F3E', leather: '#3D261A', brass: '#E6A83A', nose: '#1E1B1E', gem: '#FF9E2C'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crimson_paladin;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        tailLen: 0.62 * S
    });

    const matFur = makeMat('mat_fox_fur', 'organic_skin', { color: pal.fur, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matFurCream = makeMat('mat_fox_cream', 'organic_skin', { color: pal.furCream, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matArmor = makeMat('mat_knight_armor', 'primary_surface', { color: pal.armor, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matArmorDark = makeMat('mat_knight_dark', 'secondary_trim', { color: pal.armorDark, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82 });
    const matCloth = makeMat('mat_knight_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_knight_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_knight_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.30 });
    const matNose = makeMat('mat_fox_nose', 'secondary_trim', { color: pal.nose, roughness: 0.30, metalness: 0.04 });
    const matBlush = makeMat('mat_fox_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.52, metalness: 0.0 });
    const matGem = makeMat('mat_knight_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.25,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.4,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('decal_fox_crest', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = pal.cloth;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.furCream;
        ctx.beginPath();
        ctx.moveTo(cx, cy + h * 0.26);
        ctx.lineTo(cx - w * 0.22, cy - h * 0.04);
        ctx.lineTo(cx - w * 0.26, cy - h * 0.28);
        ctx.lineTo(cx - w * 0.08, cy - h * 0.14);
        ctx.lineTo(cx + w * 0.08, cy - h * 0.14);
        ctx.lineTo(cx + w * 0.26, cy - h * 0.28);
        ctx.lineTo(cx + w * 0.22, cy - h * 0.04);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.arc(cx, cy + h * 0.02, w * 0.05, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_paladin;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_fox_fur) matByName.mat_fox_fur.color.set(p.fur);
        if (matByName.mat_fox_cream) matByName.mat_fox_cream.color.set(p.furCream);
        if (matByName.mat_knight_armor) matByName.mat_knight_armor.color.set(p.armor);
        if (matByName.mat_knight_dark) matByName.mat_knight_dark.color.set(p.armorDark);
        if (matByName.mat_knight_cloth) matByName.mat_knight_cloth.color.set(p.cloth);
        if (matByName.mat_knight_leather) matByName.mat_knight_leather.color.set(p.leather);
        if (matByName.mat_knight_brass) matByName.mat_knight_brass.color.set(p.brass);
        if (matByName.mat_fox_nose) matByName.mat_fox_nose.color.set(p.nose);
        if (matByName.mat_knight_gem) {
            matByName.mat_knight_gem.color.set(g);
            setDayEmissive(matByName.mat_knight_gem, g, 0.25);
            setNightEmissive(matByName.mat_knight_gem, g, 1.4);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.070 * S * 1.32);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matArmorDark);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matArmorDark));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, { clearance: 0.013 * S, thickness: 0.015 * S, hemFlare: 0.020 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matCloth)));
    tunicGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.42, L.torsoH * 0.95, { isArmorPlate: true, clearance: 0.009 * S, thickness: 0.020 * S }), 0.14);
    const cuirassMesh = markNamedPart(makeMesh('char_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const medallionPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.005 * S);
    const rMedallion = 0.052 * S;
    const medallionGeo = makeLatheProfile([
        [0, -0.008 * S], [rMedallion, -0.008 * S], [rMedallion * 1.04, 0.004 * S],
        [rMedallion * 0.92, 0.012 * S], [0, 0.012 * S]
    ], 16);
    medallionGeo.rotateX(Math.PI * 0.5);
    const medallionMesh = markNamedPart(makeMesh('chest_crest_medallion', medallionGeo, matBrass));
    medallionMesh.position.set(medallionPos[0], trunk.toUpperTorsoY(medallionPos[1]), medallionPos[2]);
    trunk.upperTorsoHost.add(medallionMesh);
    medallionGeo.dispose();
    mountSurfaceDecal('chest_crest_decal', medallionMesh, matCrestDecal, [rMedallion * 1.65, rMedallion * 1.65], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false
    });

    const corePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.54, 0, 0.008 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [corePos[0], trunk.toUpperTorsoY(corePos[1]), corePos[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const coreBezelGeo = makeRoundedBox(0.036 * S, 0.044 * S, 0.016 * S, 0.007 * S, 2, 2.5);
    corePivot.add(makeMesh('chest_core_bezel', coreBezelGeo, matBrass, false));
    coreBezelGeo.dispose();
    const coreGemGeo = makeRoundedBox(0.022 * S, 0.030 * S, 0.018 * S, 0.006 * S, 2, 2.2);
    const coreGem = markNamedPart(makeMesh('chest_core_gem', coreGemGeo, matGem, false));
    coreGem.position.set(0, 0, 0.006 * S);
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    const baldricGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.90, 0.04 * S],
        [-L.torsoW * 0.42, 0.10 * S, 0.04 * S],
        { mode: 'cross_chest', clearance: 0.024 * S, strapWidth: 0.034 * S, strapThick: 0.011 * S, inBackMountSpace: false }
    );
    const baldricMesh = markNamedPart(makeMesh('asymmetric_baldric', baldricGeo, matLeather));
    trunk.torsoPivot.add(baldricMesh);
    baldricGeo.dispose();

    const baldricClaspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.80, 0.36, 0.018 * S);
    const baldricClaspGeo = makeRoundedBox(0.036 * S, 0.026 * S, 0.016 * S, 0.005 * S, 2, 2.4);
    const baldricClasp = makeMesh('baldric_clasp', baldricClaspGeo, matBrass, false);
    baldricClasp.position.set(baldricClaspPos[0], baldricClaspPos[1], baldricClaspPos[2]);
    baldricClasp.rotation.set(0, 0.36, -0.55);
    trunk.torsoPivot.add(baldricClasp);
    baldricClaspGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.052 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('knight_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.094 * S, 0, 0.005 * S);
    const buckleGeo = makeRoundedBox(0.062 * S, 0.054 * S, 0.024 * S, 0.008 * S, 2, 2.5);
    const buckleMesh = makeMesh('knight_belt_buckle', buckleGeo, matBrass, false);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, -Math.PI * 0.44, 0.020 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.072 * S, 0.044 * S, 0.012 * S, 2, 2.4);
    const pouchMesh = markNamedPart(makeMesh('hip_pouch_r', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.set(0, -Math.PI * 0.44, 0.08);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();
    const pouchClaspGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.014 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp', pouchClaspGeo, matBrass, false);
    pouchClasp.position.set(0, 0.006 * S, 0.022 * S);
    pouchMesh.add(pouchClasp);
    pouchClaspGeo.dispose();

    const tabardGeo = makeCurvedPatch(0.14 * S * buildWidth, 0.20 * S, 0.014 * S, 2.2, 0.4, { segX: 8, segY: 8 });
    const tabardMesh = markNamedPart(makeMesh('front_tabard', tabardGeo, matCloth));
    tabardMesh.position.set(0, -0.055 * S, pelvisD * 0.50 + 0.012 * S);
    tabardMesh.rotation.set(-0.08, 0, 0);
    trunk.hipsPivot.add(tabardMesh);
    tabardGeo.dispose();

    const tabardTrimGeo = makeRoundedBox(0.128 * S * buildWidth, 0.016 * S, 0.018 * S, 0.004 * S, 2, 2.4);
    const tabardTrim = makeMesh('front_tabard_trim', tabardTrimGeo, matBrass, false);
    tabardTrim.position.set(0, -0.086 * S, 0.003 * S);
    tabardMesh.add(tabardTrim);
    tabardTrimGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.115 * S, 0.145 * S, 0.016 * S, 3.0, 0.8, { oval: 0.45 }), 0.12);
        const tassetMesh = makeMesh(`hip_tasset_${side}`, tassetGeo, matArmor);
        tassetMesh.position.set(sgn * (pelvisW * 0.50 + 0.010 * S), -0.025 * S, 0.010 * S);
        tassetMesh.rotation.set(0, sgn * Math.PI * 0.5, -sgn * 0.16);
        trunk.hipsPivot.add(tassetMesh);
        tassetGeo.dispose();
    }

    const neckGeo = new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matFur);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const rGorgetOuter = 0.106 * S * buildWidth;
    const gorgetGeo = makeLatheProfile([
        [0, 0], [rGorgetOuter * 0.96, 0], [rGorgetOuter, 0.018 * S],
        [rGorgetOuter * 0.84, 0.044 * S], [0.062 * S, 0.052 * S], [0, 0.052 * S]
    ], 18);
    const gorgetMesh = markNamedPart(makeMesh('neck_gorget_collar', gorgetGeo, matBrass));
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matFur));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.fur, skinMat: matFur
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
        const blushMesh = makeMesh(`cheek_blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 31, elevationDeg: -14, normalOffset: -0.004 * S });
        blushGeo.dispose();

        const ruffAnchor = evalVinylHeadPoint(L.headH, sgn * 72, -16, -0.014 * S);
        const ruffGeo = makeTaperedTube([
            [ruffAnchor[0], ruffAnchor[1] + L.headH * 0.46, ruffAnchor[2]],
            [ruffAnchor[0] + sgn * 0.052 * S, ruffAnchor[1] + L.headH * 0.46 - 0.012 * S, ruffAnchor[2] - 0.014 * S],
            [ruffAnchor[0] + sgn * 0.088 * S, ruffAnchor[1] + L.headH * 0.46 - 0.024 * S, ruffAnchor[2] - 0.036 * S]
        ], [0.034 * S, 0.026 * S, 0.006 * S], 10, 8, { profile: 'blade_lock', widthHint: [0, 1, 0], aspect: 1.4 });
        trunk.headPivot.add(makeMesh(`fox_cheek_ruff_${tag}`, ruffGeo, matFurCream));
        ruffGeo.dispose();

        const earBase = evalVinylHeadPoint(L.headH, sgn * 48, 52, -0.016 * S);
        const earPivot = mountPivotAtLocal(`ear_${tag}_pivot`, trunk.headPivot, [earBase[0], earBase[1] + L.headH * 0.46, earBase[2]], {
            role: 'beast_ear', order: 'YXZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 25], z: [-18, 18] }
        });
        const earOffset = makeOffsetGroup(earPivot, `ear_${tag}_offset`, { rot: [-0.10, sgn * 0.24, -sgn * 0.32] });

        const earOuterGeo = makeTaperedTube([
            [0, -0.012 * S, 0],
            [0, 0.075 * S, 0.006 * S],
            [0, 0.155 * S, 0.002 * S],
            [0, 0.205 * S, -0.010 * S]
        ], [0.054 * S, 0.048 * S, 0.024 * S, 0.005 * S], 10, 10, { profile: 'blade_lock', widthHint: [1, 0, 0], aspect: 0.62 });
        earOffset.add(markNamedPart(makeMesh(`fox_ear_outer_${tag}`, earOuterGeo, matFur)));
        earOuterGeo.dispose();

        const earInnerGeo = makeTaperedTube([
            [0, 0.012 * S, 0.014 * S],
            [0, 0.082 * S, 0.018 * S],
            [0, 0.135 * S, 0.010 * S]
        ], [0.032 * S, 0.026 * S, 0.006 * S], 8, 8, { profile: 'blade_lock', widthHint: [1, 0, 0], aspect: 0.45 });
        earOffset.add(makeMesh(`fox_ear_inner_${tag}`, earInnerGeo, matFurCream, false));
        earInnerGeo.dispose();

        const earTipGeo = makeTaperedTube([
            [0, 0.145 * S, 0.003 * S],
            [0, 0.185 * S, -0.005 * S],
            [0, 0.214 * S, -0.013 * S]
        ], [0.028 * S, 0.016 * S, 0.004 * S], 6, 8, { profile: 'blade_lock', widthHint: [1, 0, 0], aspect: 0.62 });
        earOffset.add(makeMesh(`fox_ear_tip_${tag}`, earTipGeo, matArmorDark, false));
        earTipGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matFurCream, nose: matNose, lip: matNose }, {
        headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'cat_omega'
    });

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matFur, {
        hasAhoge: headgearStyle !== 'open_helm',
        underHelmet: headgearStyle === 'open_helm'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'circlet') {
        const bandPts = [];
        for (let i = 0; i <= 10; i++) {
            const az = -72 + (144 * i) / 10;
            const el = 29 + Math.cos((az * Math.PI) / 180) * 4;
            const p = evalVinylHeadPoint(L.headH, az, el, 0.012 * S);
            bandPts.push([p[0], p[1] + L.headH * 0.46, p[2]]);
        }
        const circletGeo = makeTaperedTube(bandPts, 0.012 * S, 18, 8, { profile: 'd_trim', aspect: 1.5 });
        trunk.headPivot.add(markNamedPart(makeMesh('knight_circlet', circletGeo, matBrass)));
        circletGeo.dispose();

        const crownPt = evalVinylHeadPoint(L.headH, 0, 34, 0.020 * S);
        const crestGeo = makeRoundedBox(0.030 * S, 0.044 * S, 0.016 * S, 0.006 * S, 2, 2.3);
        const crestGem = makeMesh('circlet_crest_gem', crestGeo, matGem, false);
        crestGem.position.set(crownPt[0], crownPt[1] + L.headH * 0.46, crownPt[2]);
        crestGem.rotation.set(-0.25, 0, Math.PI * 0.25);
        trunk.headPivot.add(crestGem);
        crestGeo.dispose();
    } else if (headgearStyle === 'open_helm') {
        const helmCfg = {
            style: 'open_face',
            faceOpenHalfWDeg: 56,
            faceTopElevDeg: 22,
            crownExpand: 1.07,
            sideExpand: 1.06,
            backExpand: 1.06,
            wallThick: 0.018 * S,
            browPeak: 0.018 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.14);
        const helmMesh = markNamedPart(makeMesh('knight_open_helm', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const crestPts = [];
        for (let i = 0; i <= 8; i++) {
            const el = 38 + i * 16;
            const az = el <= 90 ? 0 : 180;
            const effEl = el <= 90 ? el : 180 - el;
            const p = evalVinylHeadPoint(L.headH, az, effEl, 0.036 * S);
            crestPts.push([p[0], p[1] + L.headH * 0.46, p[2]]);
        }
        const helmCrestGeo = makeTaperedTube(crestPts, [0.010 * S, 0.018 * S, 0.022 * S, 0.016 * S, 0.010 * S], 14, 8, {
            profile: 'blade_lock', widthHint: [1, 0, 0], aspect: 1.8
        });
        trunk.headPivot.add(markNamedPart(makeMesh('helm_brass_crest', helmCrestGeo, matBrass)));
        helmCrestGeo.dispose();
    }

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.025 * S, -(pelvisD * 0.44)], {
        role: 'tail_base', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 35], y: [-45, 45], z: [-20, 20] }
    });
    const tailPts = [
        [0, 0, 0.035 * S],
        [0, -0.020 * S, -0.16 * S],
        [0, 0.035 * S, -0.34 * S],
        [0, 0.125 * S, -0.50 * S],
        [0, 0.175 * S, -L.tailLen]
    ];
    const tailRadii = [0.044 * S, 0.088 * S, 0.112 * S, 0.084 * S, 0.030 * S];
    const tailRig = makeSkinnedTube('fox_tail', tailPts, tailRadii, matFur, {
        boneCount: 4, bonePrefix: 'tail', parent: tailPivot, pinRoot: false, radialSeg: 12, tubularSeg: 20
    });
    if (tailRig && tailRig.tipBone) {
        const tailTipGeo = makeLatheProfile([
            [0, -0.055 * S], [0.072 * S, -0.035 * S], [0.068 * S, 0.010 * S],
            [0.036 * S, 0.055 * S], [0, 0.095 * S]
        ], 12);
        tailTipGeo.rotateX(-Math.PI * 0.5);
        const tailTipMesh = markNamedPart(makeMesh('fox_tail_tip', tailTipGeo, matFurCream));
        tailTipMesh.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2] + 0.025 * S);
        tailTipMesh.rotation.set(0.32, 0, 0);
        tailRig.tipBone.add(tailTipMesh);
        tailTipGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matArmorDark, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 21, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const upperPlateGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.14, yEndFrac: 0.74, clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        arm.upperAttachFrame.add(makeMesh(`arm_plate_${side}`, upperPlateGeo, matArmor));
        upperPlateGeo.dispose();

        const vambraceGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.014 * S, flareBot: 0.008 * S
        }), 0.12);
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`gauntlet_${side}`, vambraceGeo, matArmor)));
        vambraceGeo.dispose();

        const cuffTrimGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.06, yEndFrac: 0.22, clearance: 0.020 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`gauntlet_trim_${side}`, cuffTrimGeo, matBrass, false));
        cuffTrimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capGeo = makeCurvedPatch(0.105 * S, 0.105 * S, 0.016 * S, 3.0, 2.2, { oval: 0.78 });
            const capMesh = makeMesh(`shoulder_cap_${side}`, capGeo, matLeather);
            capMesh.position.set(sgn * 0.020 * S, -0.012 * S, 0);
            capMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.55);
            arm.upperAttachFrame.add(capMesh);
            capGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.128 * S * (0.88 + pauldronsTier * 0.11);
            const pH = 0.138 * S * (0.90 + pauldronsTier * 0.06);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.5 / Math.max(0.05, pH), { oval: 0.72 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrimGeo = makeCurvedPatch(pW * 1.04, 0.026 * S, 0.026 * S, 2.5 / Math.max(0.05, pW), 0.5, { oval: 0.3 });
            const pTrim = makeMesh(`pauldron_trim_${side}`, pTrimGeo, matBrass, false);
            pTrim.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.56);
            pTrim.position.set(sgn * (pW * 0.56), -0.024 * S, 0);
            pPivot.add(pTrim);
            pTrimGeo.dispose();

            if (pauldronsTier >= 3) {
                const lowerLameGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.88, pH * 0.58, 0.018 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.65 }), 0.12);
                const lowerLame = makeMesh(`pauldron_lame_${side}`, lowerLameGeo, matArmor);
                lowerLame.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.64);
                lowerLame.position.set(sgn * (pW * 0.62), -0.052 * S, 0);
                pPivot.add(lowerLame);
                lowerLameGeo.dispose();

                const crestFinGeo = makeRoundedBox(0.095 * S, 0.032 * S, 0.018 * S, 0.006 * S, 2, 2.4);
                const crestFin = makeMesh(`pauldron_fin_${side}`, crestFinGeo, matBrass, false);
                crestFin.position.set(sgn * (pW * 0.24), 0.056 * S, 0);
                crestFin.rotation.set(0, 0, -sgn * 0.32);
                pPivot.add(crestFin);
                crestFinGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matArmorDark, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            lowerBendXDeg: 0,
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const tightenedUpper = { ...leg.jointSpecs.upper, limitsDeg: { x: [-28, 28], y: [-18, 18], z: [-18, 18] } };
        registerJoint(leg.upperBone, tightenedUpper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const cuisseGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.16, yEndFrac: 0.78, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.008 * S
        });
        leg.upperAttachFrame.add(makeMesh(`thigh_cuisse_${side}`, cuisseGeo, matArmor));
        cuisseGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.088 * S, 0.082 * S, 0.018 * S, 4.2, 3.2, { oval: 0.76 }), 0.14);
        const kneeGuard = makeMesh(`knee_poleyn_${side}`, kneeGeo, matArmor);
        kneeGuard.position.set(0, 0.006 * S, 0.066 * S);
        leg.lowerAttachFrame.add(kneeGuard);
        kneeGeo.dispose();

        const kneeBossGeo = makeSmoothBlob(0.016 * S, { wSeg: 10, hSeg: 8, amp: 0, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.55 });
        const kneeBoss = makeMesh(`knee_boss_${side}`, kneeBossGeo, matBrass, false);
        kneeBoss.position.set(0, 0.006 * S, 0.076 * S);
        leg.lowerAttachFrame.add(kneeBoss);
        kneeBossGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matArmor, sole: matArmorDark, hardware: matBrass
        }, { leg, soleH: L.soleH, hasToeCap: true, hasBuckle: true, scale: S });
    }

    if (pauldronsTier >= 2 && roleProfile.recommendCape !== false) {
        buildHumanoidCape(torsoSpec, trunk, matCloth, {
            scale: S,
            style: 'full_cape',
            length: 0.52 * S,
            topWidth: 0.28 * S * buildWidth,
            bottomWidthRatio: 1.38,
            flareZ: -0.14 * S,
            extraBackClearance: 0.024 * S,
            claspMat: matBrass,
            shoulderStrap: true
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.54)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.52, 0.02 * S, -0.02 * S], [0.35, 0, 0.12], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_foxkin_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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