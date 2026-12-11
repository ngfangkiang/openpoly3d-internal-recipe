// Asset: cyclops | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi mythical one-eyed giant with articulated jaw, asymmetric gladiator harness, and swappable headgear.
// Rig: biped_humanoid (lite_11 / standard_15) with unified skeleton, 6-channel facial morphs, and blind-plug sockets.

export const meta = {
    id: 'cyclops',
    name: 'Cyclops',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.54, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'cyclops', 'monster', 'orc', 'mythology', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bronze_titan', options: ['bronze_titan', 'volcanic_brute', 'stone_colossus'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.22, min: 1.04, max: 1.36, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'horned_brow', options: ['horned_brow', 'mohawk_crest', 'war_helm'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Bronze Titan', values: { colorway: 'bronze_titan', accentColor: '', buildWidth: 1.22, pauldronsTier: 2, headgearStyle: 'horned_brow', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Giant', values: { colorway: 'bronze_titan', accentColor: '', buildWidth: 1.04, pauldronsTier: 1, headgearStyle: 'mohawk_crest', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Colossus Warlord', values: { colorway: 'volcanic_brute', accentColor: '', buildWidth: 1.36, pauldronsTier: 3, headgearStyle: 'war_helm', nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Ember Gaze', values: { colorway: 'volcanic_brute', accentColor: '#FF9E2C', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'horned_brow', nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Stone Sentinel', values: { colorway: 'stone_colossus', accentColor: '#00E5FF', buildWidth: 1.16, pauldronsTier: 2, headgearStyle: 'war_helm', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cyclops_iron_club', 'bronze_hoplite_shield', 'volcanic_forge_anvil', 'greco_temple_ruin'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, mountPivotAtLocal, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bronze_titan', 'volcanic_brute', 'stone_colossus'], 'bronze_titan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.04, 1.36, 1.22);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['horned_brow', 'mohawk_crest', 'war_helm'], 'horned_brow');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        bronze_titan: {
            skin: '#C89B7B', cloth: '#9E333B', leather: '#5A3A22', metal: '#C99346',
            bone: '#E6D6BC', hair: '#2D2420', dark: '#362D2A', eye: '#FF9E2C'
        },
        volcanic_brute: {
            skin: '#7A544C', cloth: '#4A2628', leather: '#3B2822', metal: '#8A6B52',
            bone: '#D9CBB5', hair: '#232024', dark: '#272326', eye: '#FF4B2B'
        },
        stone_colossus: {
            skin: '#8A959E', cloth: '#2F5C8F', leather: '#4B443E', metal: '#B8C4D0',
            bone: '#DCE3E8', hair: '#28303B', dark: '#2E343D', eye: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.bronze_titan;
    const eyeHex = resolveHex(accentColor, pal.eye);

    const L = strictLayout({
        S,
        buildWidth,
        pauldronsTier,
        headH: 0.42 * S,
        headRx: 0.225 * S,
        headRz: 0.21 * S,
        torsoH: 0.45 * S,
        torsoW: 0.36 * S * buildWidth,
        torsoD: 0.26 * S,
        hipY: 0.67 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.23 * S,
        lowerArmLen: 0.22 * S,
        hipSpreadX: 0.105 * S * buildWidth,
        upperLegLen: 0.315 * S,
        lowerLegLen: 0.315 * S,
        soleH: 0.048 * S,
        rEye: 0.135 * 0.42 * S,
        rMedallion: 0.044 * S
    });

    const matSkin = makeMat('mat_cyclops_skin', 'organic_skin', { color: pal.skin, roughness: 0.48, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matCloth = makeMat('mat_cyclops_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_cyclops_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_cyclops_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.32 });
    const matBone = makeMat('mat_cyclops_bone', 'primary_surface', { color: pal.bone, roughness: 0.54, metalness: 0.03, microKind: 'horn_bone' });
    const matHair = makeMat('mat_cyclops_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matDark = makeMat('mat_cyclops_dark', 'stone_mineral', { color: pal.dark, roughness: 0.88, metalness: 0.04 });
    const matCore = makeMat('mat_cyclops_core', 'emissive_core', {
        color: eyeHex, roughness: 0.14, metalness: 0.12,
        emissive: eyeHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: eyeHex, dayEmissiveIntensity: 0.28,
        nightEmissive: eyeHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const decalMat = makeCanvasDecal('mat_cyclops_medallion_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.45;
        ctx.fillStyle = '#3B281E';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = eyeHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rOuter * 0.56, rOuter * 0.32, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = eyeHex;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rOuter * 0.13, rOuter * 0.24, 0, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.25, nightEmissive: eyeHex, nightEmissiveIntensity: 0.75, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bronze_titan;
        const g = rHex(applied.accentColor, p.eye);
        if (matByName.mat_cyclops_skin) matByName.mat_cyclops_skin.color.set(p.skin);
        if (matByName.mat_cyclops_cloth) matByName.mat_cyclops_cloth.color.set(p.cloth);
        if (matByName.mat_cyclops_leather) matByName.mat_cyclops_leather.color.set(p.leather);
        if (matByName.mat_cyclops_metal) matByName.mat_cyclops_metal.color.set(p.metal);
        if (matByName.mat_cyclops_bone) matByName.mat_cyclops_bone.color.set(p.bone);
        if (matByName.mat_cyclops_hair) matByName.mat_cyclops_hair.color.set(p.hair);
        if (matByName.mat_cyclops_dark) matByName.mat_cyclops_dark.color.set(p.dark);
        if (matByName.mat_cyclops_core) {
            matByName.mat_cyclops_core.color.set(g);
            setDayEmissive(matByName.mat_cyclops_core, g, 0.28);
            setNightEmissive(matByName.mat_cyclops_core, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5, waistTuck: 0.88, hipFlare: 1.04
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.078 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.22 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.15 * S, pelvisD, 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('cyclops_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const loinTunicGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.34, {
        clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.028 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('cyclops_loin_wrap', loinTunicGeo, matCloth)));
    loinTunicGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.075 * S, 0.165 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('cyclops_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const medallionPos = torsoSpec.evalOuterSurfaceAt(0.12 * S, 0, 0.004 * S);
    const medallionGeo = makeLatheProfile([
        [0, 0], [L.rMedallion * 0.92, 0], [L.rMedallion, 0.008 * S],
        [L.rMedallion * 0.96, 0.020 * S], [L.rMedallion * 0.82, 0.024 * S], [0, 0.024 * S]
    ], 16);
    medallionGeo.rotateX(Math.PI * 0.5);
    const medallionMesh = markNamedPart(makeMesh('belt_medallion', medallionGeo, matMetal));
    medallionMesh.position.set(medallionPos[0], medallionPos[1], medallionPos[2] - 0.004 * S);
    trunk.torsoPivot.add(medallionMesh);
    medallionGeo.dispose();

    mountSurfaceDecal('belt_medallion_decal', medallionMesh, decalMat, [L.rMedallion * 1.56, L.rMedallion * 1.56], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false
    });

    const corePivot = mountPivotAtLocal('core_pivot', trunk.torsoPivot, [medallionPos[0], medallionPos[1], medallionPos[2] + 0.018 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const coreGeo = makeRoundedBox(0.018 * S, 0.024 * S, 0.014 * S, 0.006 * S, 2, 2.2);
    corePivot.add(makeMesh('belt_rune_core', coreGeo, matCore, false));
    coreGeo.dispose();

    for (const [idx, angDeg] of [-55, 55, -135, 135].entries()) {
        const studPos = torsoSpec.evalOuterSurfaceAt(0.12 * S, (angDeg * Math.PI) / 180, 0.002 * S);
        const stud = makeMesh(`belt_stud_${idx}`, makeRoundedBox(0.026 * S, 0.032 * S, 0.018 * S, 0.006 * S, 2, 2.3), matMetal, false);
        stud.position.set(studPos[0], studPos[1], studPos[2]);
        stud.rotation.y = (angDeg * Math.PI) / 180;
        trunk.torsoPivot.add(stud);
    }

    const frontTabardGeo = makeSubdividedSheet(0.15 * S, 0.22 * S, 0.016 * S, {
        centered: false, topWidthRatio: 0.92, bottomWidthRatio: 1.15, wrapCurvX: 1.0, curveZ: 0.022 * S
    });
    const frontTabard = makeMesh('loin_tabard_front', frontTabardGeo, matCloth);
    frontTabard.position.set(0, 0.08 * S, pelvisD * 0.5 + 0.018 * S);
    trunk.hipsPivot.add(frontTabard);
    frontTabardGeo.dispose();

    const backTabardGeo = makeSubdividedSheet(0.17 * S, 0.23 * S, 0.016 * S, {
        centered: false, topWidthRatio: 0.95, bottomWidthRatio: 1.18, wrapCurvX: -0.9, curveZ: -0.025 * S
    });
    const backTabard = makeMesh('loin_tabard_back', backTabardGeo, matCloth);
    backTabard.position.set(0, 0.08 * S, -(pelvisD * 0.5 + 0.018 * S));
    trunk.hipsPivot.add(backTabard);
    backTabardGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.92, 0.62, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.12 * S, -1.12, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.010 * S, strapWidth: 0.052 * S, strapThick: 0.016 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('cyclops_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const claspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.60, 0.14, 0.018 * S);
    const bandolierClasp = makeMesh('bandolier_clasp', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.024 * S, 0.010 * S, 2, 2.4), 0.12), matMetal);
    bandolierClasp.position.set(claspPos[0], claspPos[1], claspPos[2]);
    bandolierClasp.rotation.set(0, 0.14, -0.58);
    trunk.torsoPivot.add(bandolierClasp);

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 1.38, 0.024 * S);
    const pouchBody = makeMesh('hip_pouch_body', makeRoundedBox(0.064 * S, 0.095 * S, 0.088 * S, 0.016 * S, 2, 2.3), matLeather);
    pouchBody.position.set(pouchPos[0], pouchPos[1] - 0.02 * S, pouchPos[2]);
    trunk.hipsPivot.add(pouchBody);
    const pouchFlap = makeMesh('hip_pouch_flap', makeRoundedBox(0.070 * S, 0.036 * S, 0.094 * S, 0.010 * S, 2, 2.4), matDark);
    pouchFlap.position.set(pouchPos[0] + 0.004 * S, pouchPos[1] + 0.026 * S, pouchPos[2]);
    trunk.hipsPivot.add(pouchFlap);
    const pouchBuckle = makeMesh('hip_pouch_buckle', makeRoundedBox(0.016 * S, 0.022 * S, 0.024 * S, 0.004 * S, 2, 2.4), matMetal, false);
    pouchBuckle.position.set(pouchPos[0] + 0.036 * S, pouchPos[1] + 0.008 * S, pouchPos[2]);
    trunk.hipsPivot.add(pouchBuckle);

    const backPlatePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, Math.PI, 0.012 * S);
    const backPlateGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.18 * S, 0.16 * S, 0.022 * S, -1.6 / Math.max(0.08, 0.18 * S), 0.6 / Math.max(0.08, 0.16 * S), { oval: 0.45 }), 0.12);
    const backPlate = markNamedPart(makeMesh('back_harness_plate', backPlateGeo, matMetal));
    backPlate.position.set(0, trunk.toUpperTorsoY(backPlatePos[1]), backPlatePos[2] - 0.008 * S);
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();

    const trophyRing = makeMesh('back_trophy_ring', new THREE.TorusGeometry(0.044 * S, 0.011 * S, 8, 16), matMetal);
    trophyRing.position.set(0, trunk.toUpperTorsoY(backPlatePos[1] - 0.035 * S), backPlatePos[2] - 0.024 * S);
    trunk.upperTorsoHost.add(trophyRing);

    for (const sgn of [-1, 1]) {
        const sBackPts = [
            [sgn * 0.06 * S, trunk.toUpperTorsoY(L.torsoH * 0.64), backPlatePos[2] - 0.004 * S],
            [sgn * (L.torsoW * 0.36), trunk.toUpperTorsoY(L.torsoH * 0.78), backPlatePos[2] * 0.65],
            [sgn * (L.torsoW * 0.34), trunk.toUpperTorsoY(L.torsoH * 0.90), 0.01 * S]
        ];
        const bStrapGeo = makeTaperedTube(sBackPts, [0.016 * S, 0.015 * S, 0.014 * S], 10, 8, { profile: 'strap', aspect: 0.45, normalHint: [0, 0, -1] });
        trunk.upperTorsoHost.add(makeMesh(`back_strap_${sgn > 0 ? 'l' : 'r'}`, bStrapGeo, matLeather));
        bStrapGeo.dispose();
    }

    const neckGeo = new THREE.CylinderGeometry(0.062 * S, 0.072 * S, 0.12 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const torcGeo = new THREE.TorusGeometry(0.078 * S, 0.014 * S, 8, 18, Math.PI * 1.65);
    const neckTorc = makeMesh('neck_bronze_torc', torcGeo, matMetal);
    neckTorc.rotation.set(Math.PI * 0.5, 0, Math.PI * 0.675);
    neckTorc.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.008 * S), 0.004 * S);
    trunk.upperTorsoHost.add(neckTorc);
    torcGeo.dispose();

    const headMesh = markNamedPart(makeMesh('cyclops_head', makeVinylHead(L.headH, 22), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const eyeObj = buildStylizedEye('eye_center', {
        radius: L.rEye, irisColor: eyeHex, pupilShape: 'slit', highlightStyle: 'single',
        showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
    });
    snapToSurface(eyeObj.group, headMesh, {
        parent: trunk.headPivot, azimuthDeg: 0, elevationDeg: 4, normalOffset: -L.rEye * 0.24
    });

    const browPts = [-36, -18, 0, 18, 36].map((az, i) => {
        const el = i === 2 ? 22 : (i === 1 || i === 3 ? 25 : 19);
        const pt = evalVinylHeadPoint(L.headH, az, el, 0.008 * S);
        return [pt[0], pt[1] + L.headH * 0.46, pt[2]];
    });
    const browGeo = makeTaperedTube(browPts, [0.014 * S, 0.022 * S, 0.026 * S, 0.022 * S, 0.014 * S], 14, 8, {
        profile: 'd_trim', aspect: 0.85, normalHint: [0, 0, 1]
    });
    trunk.headPivot.add(markNamedPart(makeMesh('brow_ridge_center', browGeo, matSkin)));
    browGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 88, -2, -0.008 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [earAnchor[0], earAnchor[1] + L.headH * 0.46, earAnchor[2]], {
            role: 'ear_twitch', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-15, 15], z: [-18, 18] }
        });
        const earPts = [
            [0, 0, 0],
            [sgn * 0.042 * S, 0.016 * S, -0.016 * S],
            [sgn * 0.072 * S, 0.036 * S, -0.032 * S]
        ];
        const earGeo = makeTaperedTube(earPts, [0.026 * S, 0.022 * S, 0.009 * S], 10, 8, { profile: 'd_trim', aspect: 0.72, normalHint: [0, 0, 1] });
        earPivot.add(makeMesh(`ear_${side}`, earGeo, matSkin));
        earGeo.dispose();
        if (side === 'l') {
            const hoop = makeMesh('ear_hoop_l', new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 6, 14), matMetal, false);
            hoop.position.set(0.038 * S, -0.012 * S, -0.006 * S);
            hoop.rotation.y = Math.PI * 0.42;
            earPivot.add(hoop);
        }
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matSkin, teeth: matBone
    }, {
        headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw', accentColor: eyeHex
    });

    if (headgearStyle === 'horned_brow') {
        const hairBack = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { frontCutRatio: 0.32 });
        hairBack.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairBack.group);

        const browBandPts = [-75, -40, 0, 40, 75].map((az) => {
            const pt = evalVinylHeadPoint(L.headH, az, 33, 0.006 * S);
            return [pt[0], pt[1] + L.headH * 0.46, pt[2]];
        });
        const bandGeo = makeTaperedTube(browBandPts, 0.016 * S, 16, 8, { profile: 'strap', aspect: 0.55, normalHint: [0, 1, 0] });
        trunk.headPivot.add(makeMesh('brow_band', bandGeo, matLeather));
        bandGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const isBroken = side === 'r';
            const hBase = evalVinylHeadPoint(L.headH, sgn * 34, 44, -0.014 * S);
            const hMid = evalVinylHeadPoint(L.headH, sgn * 48, 56, 0.048 * S);
            const hTip = evalVinylHeadPoint(L.headH, sgn * 52, isBroken ? 64 : 74, isBroken ? 0.085 * S : 0.135 * S);
            const hPts = [
                [hBase[0], hBase[1] + L.headH * 0.46, hBase[2]],
                [hMid[0], hMid[1] + L.headH * 0.46, hMid[2]],
                [hTip[0], hTip[1] + L.headH * 0.46, hTip[2]]
            ];
            const hRadii = isBroken ? [0.032 * S, 0.024 * S, 0.016 * S] : [0.034 * S, 0.024 * S, 0.008 * S];
            const hornGeo = makeTaperedTube(hPts, hRadii, 12, 10, { profile: 'round' });
            trunk.headPivot.add(markNamedPart(makeMesh(`cyclops_horn_${side}`, hornGeo, matBone)));
            hornGeo.dispose();

            const collarGeo = new THREE.TorusGeometry(0.032 * S, 0.008 * S, 6, 12);
            const hornCollar = makeMesh(`horn_ring_${side}`, collarGeo, matMetal, false);
            hornCollar.position.set(hMid[0] * 0.65 + hBase[0] * 0.35, (hMid[1] * 0.65 + hBase[1] * 0.35) + L.headH * 0.46, hMid[2] * 0.65 + hBase[2] * 0.35);
            hornCollar.rotation.set(0.35, 0, -sgn * 0.55);
            trunk.headPivot.add(hornCollar);
            collarGeo.dispose();
        }
    } else if (headgearStyle === 'mohawk_crest') {
        const mohawk = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matMetal });
        mohawk.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(mohawk.group);

        const browStudPos = evalVinylHeadPoint(L.headH, 0, 34, 0.008 * S);
        const browStud = makeMesh('forehead_iron_stud', makeRoundedBox(0.036 * S, 0.028 * S, 0.018 * S, 0.006 * S, 2, 2.4), matMetal, false);
        browStud.position.set(browStudPos[0], browStudPos[1] + L.headH * 0.46, browStudPos[2]);
        trunk.headPivot.add(browStud);
    } else {
        const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        underHair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(underHair.group);

        const helmCfg = {
            style: 'open_face', faceOpenHalfWDeg: 58, faceTopElevDeg: 28, faceBotElevDeg: -38,
            expand: 0.022 * S, wallThick: 0.018 * S, crownRidge: 0.016 * S, napeDropDeg: 22
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('cyclops_war_helm', helmGeo, matMetal));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const crestPts = [
            evalVinylHeadPoint(L.headH, 0, 52, 0.044 * S),
            evalVinylHeadPoint(L.headH, 0, 82, 0.072 * S),
            evalVinylHeadPoint(L.headH, 180, 74, 0.078 * S),
            evalVinylHeadPoint(L.headH, 180, 32, 0.058 * S),
            evalVinylHeadPoint(L.headH, 180, -8, 0.048 * S)
        ].map((p) => [p[0], p[1] + L.headH * 0.46, p[2]]);
        const crestGeo = makeTaperedTube(crestPts, [0.018 * S, 0.032 * S, 0.036 * S, 0.026 * S, 0.012 * S], 16, 8, {
            profile: 'blade_lock', aspect: 1.65, widthHint: [1, 0, 0]
        });
        trunk.headPivot.add(markNamedPart(makeMesh('helm_plume_crest', crestGeo, matCloth)));
        crestGeo.dispose();
    }

    const limScale = roleProfile.limitsScale || 1.0;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.22, yEndFrac: 0.88,
            clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        const rimGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.72, yEndFrac: 0.90,
            clearance: 0.020 * S, flareTop: 0.006 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`bracer_rim_${side}`, rimGeo, matMetal));
        rimGeo.dispose();

        if (side === 'r') {
            const bicepGeo = makeConformedLimbCuff(arm, {
                segment: 'upper', yStartFrac: 0.42, yEndFrac: 0.64,
                clearance: 0.012 * S, flareTop: 0.005 * S, flareBot: 0.005 * S
            });
            arm.upperAttachFrame.add(makeMesh('bicep_band_r', bicepGeo, matMetal));
            bicepGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S * 1.08
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        const hasPauldron = (pauldronsTier >= 2 && side === 'l') || pauldronsTier >= 3;
        if (hasPauldron) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.012 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.14 * S * (0.90 + pauldronsTier * 0.08);
            const pH = 0.15 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.8 / Math.max(0.06, pW), 1.4 / Math.max(0.06, pH), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matMetal));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.026 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            for (const [spIdx, zOff] of [-0.032 * S, 0.032 * S].entries()) {
                const spGeo = makeLatheProfile([
                    [0, 0], [0.016 * S, 0], [0.011 * S, 0.032 * S], [0.002 * S, 0.056 * S], [0, 0.058 * S]
                ], 8);
                const spike = makeMesh(`pauldron_spike_${side}_${spIdx}`, spGeo, matBone, false);
                spike.position.set(sgn * (pW * 0.42), 0.056 * S, zOff);
                spike.rotation.z = -sgn * 0.52;
                pPivot.add(spike);
                spGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSkin, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.078 * S, rJoint: 0.064 * S, rEnd: 0.054 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const upperLegSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-Math.round(45 * limScale), Math.round(35 * limScale)], y: [-20, 20], z: [-22, 22] }
        };
        registerJoint(leg.upperBone, upperLegSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.72,
            clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(markNamedPart(makeMesh(`greave_${side}`, greaveGeo, matMetal)));
        greaveGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.064 * S, 0.036 * S, 0.014 * S, 2, 2.3), 0.12);
        const kneeMesh = makeMesh(`knee_guard_${side}`, kneeGeo, matMetal);
        kneeMesh.position.set(0, -0.016 * S, 0.062 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matDark, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.15 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), -(L.torsoD * 0.56)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, -0.02 * S, 0.14 * S], [0, 0, 0], {
            accepts: ['vfx_breath']
        });
    }
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.torsoW * 0.54, 0.08 * S, -0.02 * S], [0.22, 0, 0], {
        accepts: ['weapon_melee']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0], pouchPos[1], pouchPos[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_cyclops_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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