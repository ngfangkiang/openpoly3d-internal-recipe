// Asset: gorgon | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Direction: vinyl_chibi Greco-Roman Gorgon

export const meta = {
    id: 'gorgon',
    name: 'Gorgon Serpent Huntress',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'gorgon', 'medusa', 'greco_roman', 'mythology', 'monster', 'vinyl_chibi'],
    region: ['mediterranean'],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'jade_medusa', options: ['jade_medusa', 'obsidian_stheno', 'gilded_euryale'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'laurel_diadem', options: ['laurel_diadem', 'bronze_tiara', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Jade Medusa', values: { colorway: 'jade_medusa', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'laurel_diadem', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Swift Viper', values: { colorway: 'jade_medusa', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Gilded Euryale', values: { colorway: 'gilded_euryale', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'bronze_tiara', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Petrifying Gaze', values: { colorway: 'obsidian_stheno', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'bronze_tiara', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Temple Oracle', values: { colorway: 'gilded_euryale', accentColor: '#FF3B6B', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'laurel_diadem', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['serpent_recurve_bow', 'aegis_bronze_shield', 'greek_temple_column', 'petrified_hero_statue'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHairCap, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['jade_medusa', 'obsidian_stheno', 'gilded_euryale'], 'jade_medusa');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['laurel_diadem', 'bronze_tiara', 'none'], 'laurel_diadem');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        jade_medusa: {
            skin: '#C8DFC8', blush: '#7FB896', lip: '#5A7F6B',
            chiton: '#EFE7D6', sash: '#2C6E58', leather: '#4B3424',
            scales: '#2E6A4E', snakeBelly: '#82B98B', bronze: '#D4A24C',
            darkMetal: '#3A414A', gaze: '#39FF7A'
        },
        obsidian_stheno: {
            skin: '#BFCAD4', blush: '#7A86A8', lip: '#4B506B',
            chiton: '#2F3542', sash: '#5E2B52', leather: '#24222B',
            scales: '#233B47', snakeBelly: '#568B9C', bronze: '#9AA8BA',
            darkMetal: '#262A34', gaze: '#00E5FF'
        },
        gilded_euryale: {
            skin: '#DFD2B8', blush: '#D49A7C', lip: '#9E5448',
            chiton: '#F4ECDC', sash: '#8F2D3A', leather: '#5A3A22',
            scales: '#3E5E36', snakeBelly: '#B8C97E', bronze: '#E2B44B',
            darkMetal: '#3E332B', gaze: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.jade_medusa;
    const gazeHex = resolveHex(accentColor, pal.gaze);

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });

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
        rNeck: 0.056 * S,
        rEye: 0.066 * 0.42 * S
    });

    const matSkin = makeMat('mat_gorgon_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.42, metalness: 0.02, aoMode: 'warm'
    });
    const matBlush = makeMat('mat_gorgon_blush', 'organic_skin', {
        color: pal.blush, roughness: 0.48, metalness: 0.02
    });
    const matLip = makeMat('mat_gorgon_lip', 'organic_skin', {
        color: pal.lip, roughness: 0.38, metalness: 0.04
    });
    const matChiton = makeMat('mat_gorgon_chiton', 'cloth_accent', {
        color: pal.chiton, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matSash = makeMat('mat_gorgon_sash', 'cloth_accent', {
        color: pal.sash, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_gorgon_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matScales = makeMat('mat_gorgon_scales', 'primary_surface', {
        color: pal.scales, roughness: 0.46, metalness: 0.08, microKind: 'scales', aoBottom: 0.70
    });
    const matSnakeCrest = makeMat('mat_gorgon_snake_belly', 'secondary_trim', {
        color: pal.snakeBelly, roughness: 0.44, metalness: 0.06, microKind: 'scales'
    });
    const matBronze = makeMat('mat_gorgon_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.32
    });
    const matDarkMetal = makeMat('mat_gorgon_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82
    });
    const matGaze = makeMat('mat_gorgon_gaze', 'emissive_core', {
        color: gazeHex, roughness: 0.10, metalness: 0.12,
        emissive: gazeHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: gazeHex, dayEmissiveIntensity: 0.30,
        nightEmissive: gazeHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalAegis = makeCanvasDecal('decal_gorgon_aegis', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.fillStyle = '#3A2E20';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.bronze;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = gazeHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rOuter * 0.52, rOuter * 0.28, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = gazeHex;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rOuter * 0.11, rOuter * 0.24, 0, 0, Math.PI * 2);
        ctx.fill();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.strokeStyle = pal.bronze;
            ctx.lineWidth = w * 0.024;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rOuter * 0.62, cy + Math.sin(a) * rOuter * 0.62);
            ctx.lineTo(cx + Math.cos(a) * rOuter * 0.82, cy + Math.sin(a) * rOuter * 0.82);
            ctx.stroke();
        }
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.38,
        dayEmissive: gazeHex, dayEmissiveIntensity: 0.10,
        nightEmissive: gazeHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.jade_medusa;
        const g = rHex(applied.accentColor, p.gaze);
        if (matByName.mat_gorgon_skin) matByName.mat_gorgon_skin.color.set(p.skin);
        if (matByName.mat_gorgon_blush) matByName.mat_gorgon_blush.color.set(p.blush);
        if (matByName.mat_gorgon_lip) matByName.mat_gorgon_lip.color.set(p.lip);
        if (matByName.mat_gorgon_chiton) matByName.mat_gorgon_chiton.color.set(p.chiton);
        if (matByName.mat_gorgon_sash) matByName.mat_gorgon_sash.color.set(p.sash);
        if (matByName.mat_gorgon_leather) matByName.mat_gorgon_leather.color.set(p.leather);
        if (matByName.mat_gorgon_scales) matByName.mat_gorgon_scales.color.set(p.scales);
        if (matByName.mat_gorgon_snake_belly) matByName.mat_gorgon_snake_belly.color.set(p.snakeBelly);
        if (matByName.mat_gorgon_bronze) matByName.mat_gorgon_bronze.color.set(p.bronze);
        if (matByName.mat_gorgon_dark_metal) matByName.mat_gorgon_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_gorgon_gaze) {
            matByName.mat_gorgon_gaze.color.set(g);
            setDayEmissive(matByName.mat_gorgon_gaze, g, 0.30);
            setNightEmissive(matByName.mat_gorgon_gaze, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5, waistTuck: 0.74
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matSash);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('gorgon_torso', torsoSpec.makeTorsoGeo(), matChiton));
    trunk.torsoPivot.add(torsoMesh);

    const chitonGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.015 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('gorgon_chiton_tunic', chitonGeo, matChiton)));
    chitonGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.45, L.torsoH * 0.92, {
        isArmorPlate: true, clearance: 0.009 * S, thickness: 0.019 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('gorgon_bronze_cuirass', cuirassGeo, matBronze));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const chestEmblemPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.005 * S);
    const chestMedallionGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.046 * S, 0.008 * S], [0.038 * S, 0.018 * S], [0, 0.020 * S]
    ], 16);
    const chestMedallion = makeMesh('gorgon_chest_medallion', chestMedallionGeo, matBronze);
    chestMedallion.rotation.x = Math.PI * 0.5;
    chestMedallion.position.set(chestEmblemPos[0], trunk.toUpperTorsoY(chestEmblemPos[1]), chestEmblemPos[2]);
    trunk.upperTorsoHost.add(chestMedallion);
    chestMedallionGeo.dispose();

    const chestGemGeo = makeRoundedBox(0.024 * S, 0.036 * S, 0.018 * S, 0.009 * S, 2, 2.2);
    const chestGem = makeMesh('gorgon_chest_gem', chestGemGeo, matGaze, false);
    chestGem.position.set(chestEmblemPos[0], trunk.toUpperTorsoY(chestEmblemPos[1]), chestEmblemPos[2] + 0.014 * S);
    trunk.upperTorsoHost.add(chestGem);
    chestGemGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.138 * S, {
        overOuterGarment: true, thickness: 0.017 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('gorgon_serpent_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.096 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.068 * S, 0.056 * S, 0.024 * S, 0.010 * S, 2, 2.5);
    const buckleMesh = makeMesh('gorgon_belt_buckle', buckleGeo, matBronze);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.022 * S, 0.028 * S, 0.016 * S, 0.008 * S, 2, 2.2);
    const buckleGem = makeMesh('gorgon_buckle_gem', buckleGemGeo, matGaze, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.011 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, Math.PI * 0.36, 0.005 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -Math.PI * 0.42, 0.005 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.010 * S, strapWidth: 0.036 * S, strapThick: 0.011 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('gorgon_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const hipPouchPos = torsoSpec.evalOuterSurfaceAt(0.06 * S, -Math.PI * 0.56, 0.012 * S);
    const pouchGeo = makeRoundedBox(0.062 * S, 0.082 * S, 0.044 * S, 0.012 * S, 2, 2.4);
    const hipPouch = makeMesh('gorgon_venom_pouch', pouchGeo, matLeather);
    hipPouch.position.set(hipPouchPos[0], 0.05 * S, hipPouchPos[2]);
    hipPouch.rotation.set(0, -Math.PI * 0.48, -0.10);
    trunk.hipsPivot.add(hipPouch);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.020 * S, 0.024 * S, 0.012 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('gorgon_pouch_clasp', pouchClaspGeo, matBronze);
    pouchClasp.position.set(0, 0.012 * S, 0.022 * S);
    hipPouch.add(pouchClasp);
    pouchClaspGeo.dispose();

    const backPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, Math.PI, 0.006 * S);
    const aegisRimGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.104 * S, 0.010 * S], [0.096 * S, 0.024 * S], [0, 0.026 * S]
    ], 20);
    const aegisBackPlate = markNamedPart(makeMesh('gorgon_back_aegis', aegisRimGeo, matBronze));
    aegisBackPlate.rotation.x = -Math.PI * 0.5;
    aegisBackPlate.position.set(0, trunk.toUpperTorsoY(backPos[1]), backPos[2]);
    trunk.upperTorsoHost.add(aegisBackPlate);
    aegisRimGeo.dispose();

    mountSurfaceDecal('gorgon_aegis_emblem', aegisBackPlate, decalAegis, [0.165 * S, 0.165 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const tassetAngles = [-0.52, 0.0, 0.52, Math.PI - 0.52, Math.PI, Math.PI + 0.52];
    const tassetShape = [
        [-0.036 * S, 0], [0.036 * S, 0], [0.028 * S, -0.125 * S], [0, -0.145 * S], [-0.028 * S, -0.125 * S]
    ];
    for (let i = 0; i < tassetAngles.length; i++) {
        const ang = tassetAngles[i];
        const tPos = torsoSpec.evalOuterSurfaceAt(0.04 * S, ang, 0.004 * S);
        const tGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tassetShape, 0.014 * S, 0.004 * S, { bevelSegments: 2 }), 0.10);
        const tMesh = makeMesh(`gorgon_pteruges_${i + 1}`, tGeo, i % 2 === 0 ? matBronze : matScales);
        tMesh.position.set(tPos[0], 0.04 * S, tPos[2]);
        tMesh.rotation.set(0.14 + (rand() - 0.5) * 0.05, ang, (rand() - 0.5) * 0.04);
        trunk.hipsPivot.add(tMesh);
        tGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(L.rNeck * 0.94, L.rNeck * 1.08, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const torqueGeo = makeLatheProfile([
        [L.rNeck * 0.95, 0], [L.rNeck * 1.38, 0.004 * S], [L.rNeck * 1.44, 0.016 * S],
        [L.rNeck * 1.32, 0.028 * S], [L.rNeck * 0.95, 0.026 * S]
    ], 16);
    const torqueMesh = makeMesh('gorgon_neck_torque', torqueGeo, matBronze);
    torqueMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.008 * S), 0);
    trunk.upperTorsoHost.add(torqueMesh);
    torqueGeo.dispose();

    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('gorgon_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${sideTag}`, {
            radius: L.rEye, irisColor: gazeHex, pupilShape: 'slit',
            highlightStyle: 'anime_dual', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22
        });

        const blushGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.010 * S, 0.005 * S, 2, 2.2);
        const blushMesh = makeMesh(`blush_${sideTag}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.003 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin, lip: matLip }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'sculpted_cavity'
    });

    const scalpGeo = makeHairCap(L.headH, {
        crownExpand: 1.07, sideExpand: 1.08, backExpand: 1.10, frontCutRatio: 0.34, backCutRatio: -0.32
    });
    const scalpCap = markNamedPart(makeMesh('gorgon_serpent_scalp', scalpGeo, matScales));
    scalpCap.position.set(0, headCenterY, 0);
    trunk.headPivot.add(scalpCap);
    scalpGeo.dispose();

    const snakeSpecs = [
        { az: 0, el: 66, len: 0.24, lift: 0.14, sweepZ: 0.10, sweepX: 0.02, rBase: 0.026, hero: true },
        { az: 38, el: 56, len: 0.25, lift: 0.11, sweepZ: 0.09, sweepX: 0.14, rBase: 0.025, hero: true },
        { az: -38, el: 56, len: 0.25, lift: 0.12, sweepZ: 0.08, sweepX: -0.15, rBase: 0.025, hero: true },
        { az: 78, el: 34, len: 0.26, lift: 0.04, sweepZ: 0.06, sweepX: 0.16, rBase: 0.024, hero: true },
        { az: -78, el: 34, len: 0.26, lift: 0.05, sweepZ: 0.05, sweepX: -0.16, rBase: 0.024, hero: true },
        { az: 118, el: 28, len: 0.28, lift: -0.04, sweepZ: -0.12, sweepX: 0.14, rBase: 0.024, hero: false },
        { az: -118, el: 28, len: 0.28, lift: -0.05, sweepZ: -0.12, sweepX: -0.14, rBase: 0.024, hero: false },
        { az: 155, el: 44, len: 0.30, lift: 0.02, sweepZ: -0.18, sweepX: 0.08, rBase: 0.025, hero: false },
        { az: -155, el: 44, len: 0.30, lift: 0.01, sweepZ: -0.18, sweepX: -0.08, rBase: 0.025, hero: false },
        { az: 180, el: 16, len: 0.31, lift: -0.14, sweepZ: -0.16, sweepX: 0.03, rBase: 0.026, hero: false }
    ];

    const snakeHeadGeo = makeLatheProfile([
        [0, -0.012 * S], [0.018 * S, -0.008 * S], [0.025 * S, 0.006 * S],
        [0.016 * S, 0.028 * S], [0.008 * S, 0.040 * S], [0, 0.044 * S]
    ], 8, [1.18, 1.0, 0.68]);
    const snakeEyeGeo = new THREE.SphereGeometry(0.0052 * S, 6, 5);

    for (let i = 0; i < snakeSpecs.length; i++) {
        const sp = snakeSpecs[i];
        const pRoot = evalVinylHeadPoint(L.headH, sp.az, sp.el, -0.012 * S);
        const pOut = evalVinylHeadPoint(L.headH, sp.az, sp.el, 0.045 * S);
        const midX = pOut[0] + sp.sweepX * 0.55 * S + (rand() - 0.5) * 0.02 * S;
        const midY = pOut[1] + sp.lift * 0.68 * S;
        const midZ = pOut[2] + sp.sweepZ * 0.52 * S;
        const tipX = pOut[0] + sp.sweepX * S;
        const tipY = pOut[1] + sp.lift * S;
        const tipZ = pOut[2] + sp.sweepZ * S;

        const pts = [
            [pRoot[0], pRoot[1] + headCenterY, pRoot[2]],
            [pOut[0], pOut[1] + headCenterY, pOut[2]],
            [midX, midY + headCenterY, midZ],
            [tipX, tipY + headCenterY, tipZ]
        ];
        const radii = [sp.rBase * S, sp.rBase * 0.92 * S, sp.rBase * 0.78 * S, sp.rBase * 0.60 * S];
        const snakeGeo = makeTaperedTube(pts, radii, 10, 7, { capEnds: true });
        const snakeMesh = makeMesh(`gorgon_viper_${i + 1}`, snakeGeo, i % 3 === 0 ? matSnakeCrest : matScales);
        if (i === 0) markNamedPart(snakeMesh);
        trunk.headPivot.add(snakeMesh);
        snakeGeo.dispose();

        const vHead = makeMesh(`gorgon_viper_head_${i + 1}`, snakeHeadGeo, matScales);
        vHead.position.set(tipX, tipY + headCenterY, tipZ);
        const dirVec = new THREE.Vector3(tipX - midX, tipY - midY, tipZ - midZ).normalize();
        vHead.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dirVec);
        trunk.headPivot.add(vHead);

        if (sp.hero) {
            for (const es of [-1, 1]) {
                const vEye = makeMesh(`gorgon_viper_eye_${i + 1}_${es > 0 ? 'l' : 'r'}`, snakeEyeGeo, matGaze, false);
                vEye.position.set(es * 0.013 * S, 0.016 * S, 0.010 * S);
                vHead.add(vEye);
            }
        }
    }
    snakeHeadGeo.dispose();
    snakeEyeGeo.dispose();

    if (headgearStyle === 'laurel_diadem') {
        const bandPts = [];
        for (let i = 0; i <= 8; i++) {
            const az = -74 + (i / 8) * 148;
            const pt = evalVinylHeadPoint(L.headH, az, 38, 0.016 * S);
            bandPts.push([pt[0], pt[1] + headCenterY, pt[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.010 * S, 14, 7, { capEnds: true });
        trunk.headPivot.add(markNamedPart(makeMesh('gorgon_laurel_diadem', bandGeo, matBronze)));
        bandGeo.dispose();

        const leafPts = [[0, 0], [0.014 * S, 0.018 * S], [0, 0.046 * S], [-0.014 * S, 0.018 * S]];
        const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafPts, 0.007 * S, 0.002 * S, { bevelSegments: 2 }), 0.12);
        for (const sgn of [-1, 1]) {
            for (let k = 0; k < 3; k++) {
                const az = sgn * (22 + k * 22);
                const lp = evalVinylHeadPoint(L.headH, az, 41 + k * 2, 0.018 * S);
                const leaf = makeMesh(`gorgon_laurel_leaf_${sgn > 0 ? 'l' : 'r'}_${k + 1}`, leafGeo, matBronze);
                leaf.position.set(lp[0], lp[1] + headCenterY, lp[2]);
                leaf.rotation.set(-0.25, (az * Math.PI) / 180, -sgn * (0.48 + k * 0.14));
                trunk.headPivot.add(leaf);
            }
        }
        leafGeo.dispose();

        const centerPt = evalVinylHeadPoint(L.headH, 0, 40, 0.022 * S);
        const diademGemGeo = makeRoundedBox(0.026 * S, 0.034 * S, 0.016 * S, 0.008 * S, 2, 2.2);
        const diademGem = makeMesh('gorgon_diadem_gem', diademGemGeo, matGaze, false);
        diademGem.position.set(centerPt[0], centerPt[1] + headCenterY, centerPt[2]);
        trunk.headPivot.add(diademGem);
        diademGemGeo.dispose();
    } else if (headgearStyle === 'bronze_tiara') {
        const tiaraPts = [];
        for (let i = 0; i <= 8; i++) {
            const az = -82 + (i / 8) * 164;
            const pt = evalVinylHeadPoint(L.headH, az, 37, 0.018 * S);
            tiaraPts.push([pt[0], pt[1] + headCenterY, pt[2]]);
        }
        const tiaraBandGeo = makeTaperedTube(tiaraPts, 0.014 * S, 14, 7, { capEnds: true });
        trunk.headPivot.add(markNamedPart(makeMesh('gorgon_bronze_tiara', tiaraBandGeo, matBronze)));
        tiaraBandGeo.dispose();

        const crestPts = [
            [-0.056 * S, 0], [0.056 * S, 0], [0.034 * S, 0.068 * S], [0, 0.118 * S], [-0.034 * S, 0.068 * S]
        ];
        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.016 * S, 0.004 * S, { bevelSegments: 2 }), 0.14);
        const crownPt = evalVinylHeadPoint(L.headH, 0, 41, 0.018 * S);
        const tiaraCrest = makeMesh('gorgon_tiara_crest', crestGeo, matBronze);
        tiaraCrest.position.set(crownPt[0], crownPt[1] + headCenterY, crownPt[2]);
        tiaraCrest.rotation.x = -0.22;
        trunk.headPivot.add(tiaraCrest);
        crestGeo.dispose();

        const tiaraGemGeo = makeRoundedBox(0.024 * S, 0.044 * S, 0.018 * S, 0.008 * S, 2, 2.2);
        const tiaraGem = makeMesh('gorgon_tiara_gem', tiaraGemGeo, matGaze, false);
        tiaraGem.position.set(0, 0.046 * S, 0.010 * S);
        tiaraCrest.add(tiaraGem);
        tiaraGemGeo.dispose();

        for (const sgn of [-1, 1]) {
            const hBase = evalVinylHeadPoint(L.headH, sgn * 42, 42, 0.016 * S);
            const hornGeo = makeTaperedTube([
                [hBase[0], hBase[1] + headCenterY, hBase[2]],
                [hBase[0] + sgn * 0.048 * S, hBase[1] + headCenterY + 0.052 * S, hBase[2] + 0.012 * S],
                [hBase[0] + sgn * 0.064 * S, hBase[1] + headCenterY + 0.105 * S, hBase[2] - 0.018 * S]
            ], [0.015 * S, 0.011 * S, 0.005 * S], 8, 6, { capEnds: true });
            trunk.headPivot.add(makeMesh(`gorgon_tiara_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matBronze));
            hornGeo.dispose();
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

        const armletGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.42, yEndFrac: 0.66, clearance: 0.012 * S, flareTop: 0.005 * S, flareBot: 0.005 * S
        });
        arm.upperAttachFrame.add(makeMesh(`armlet_${side}`, armletGeo, matBronze));
        armletGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.86, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`serpent_bracer_${side}`, bracerGeo, matBronze)));
        bracerGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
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
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.10);
            const pH = 0.135 * S;
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, pH, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.72 }),
                0.12
            );
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matBronze));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const finGeo = makeTaperedTube([
                    [sgn * 0.02 * S, 0.034 * S, -0.045 * S],
                    [sgn * (pW * 0.48), 0.068 * S, 0],
                    [sgn * (pW * 0.74), 0.036 * S, 0.048 * S]
                ], [0.014 * S, 0.018 * S, 0.008 * S], 8, 6, { capEnds: true });
                pPivot.add(makeMesh(`pauldron_crest_${side}`, finGeo, matScales));
                finGeo.dispose();
            }
        }
    }

    const legLimitsScale = roleProfile.limitsScale || 1.0;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matScales, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [Math.round(-42 * legLimitsScale), Math.round(42 * legLimitsScale)], y: [-20, 20], z: [-24, 24] }
        });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.78, clearance: 0.013 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(markNamedPart(makeMesh(`greek_greave_${side}`, greaveGeo, matBronze)));
        greaveGeo.dispose();

        const kneeBossGeo = makeRoundedBox(0.054 * S, 0.058 * S, 0.024 * S, 0.010 * S, 2, 2.4);
        const kneeBoss = makeMesh(`knee_boss_${side}`, kneeBossGeo, matBronze);
        kneeBoss.position.set(0, -0.022 * S, 0.064 * S);
        leg.lowerAttachFrame.add(kneeBoss);
        kneeBossGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matDarkMetal, hardware: matBronze
        }, { leg, soleH: L.soleH, scale: S });
    }

    buildHumanoidScarf(torsoSpec, trunk, matSash, {
        scale: S, side: 'l', tasselMat: matBronze
    });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.18 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.56], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.hipSpreadX + 0.085 * S, 0.02 * S, -0.02 * S], [0.22, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });
    addSocket('quiver_slot', trunk.upperTorsoHost, [-0.08 * S, trunk.toUpperTorsoY(L.torsoH * 0.68), -L.torsoD * 0.54], [0, Math.PI, 0.28], {
        accepts: ['ammo_quiver']
    });

    addAutoCollider(animGroup, { name: 'col_gorgon_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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