// Asset: catfolk_guard | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl chibi feline city guard with articulated ears, skinned tail, layered plate cuirass, and heraldic emblem.

export const meta = {
    id: 'catfolk_guard',
    name: 'Catfolk Guard',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'catfolk', 'guard', 'beastkin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_tabby', options: ['royal_tabby', 'onyx_sentinel', 'snow_warden'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.92, max: 1.22, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'open_helm', options: ['open_helm', 'crest_circlet', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Tabby Guard', values: { colorway: 'royal_tabby', accentColor: '', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'open_helm', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Scout', values: { colorway: 'royal_tabby', accentColor: '', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Onyx Captain', values: { colorway: 'onyx_sentinel', accentColor: '', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'open_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Watch', values: { colorway: 'onyx_sentinel', accentColor: '#00E5FF', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'crest_circlet', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Snow Warden', values: { colorway: 'snow_warden', accentColor: '#FF9E2C', buildWidth: 0.98, pauldronsTier: 3, headgearStyle: 'crest_circlet', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['catfolk_halberd', 'lioncrest_kite_shield', 'guard_watch_lantern', 'medieval_gatehouse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell,
        makeBonePivot, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_tabby', 'onyx_sentinel', 'snow_warden'], 'royal_tabby');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.92, 1.22, 1.06);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['open_helm', 'crest_circlet', 'none'], 'open_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        royal_tabby: {
            fur: '#D99B5E', furLight: '#F7E3C6', earInner: '#F2A3A0', hair: '#5E3820',
            tunic: '#2F5FA8', leather: '#5A3A22', steel: '#B8C4D0', brass: '#D4A24C',
            eye: '#38B86A', gem: '#FF9E2C'
        },
        onyx_sentinel: {
            fur: '#3A3E48', furLight: '#B4BAC4', earInner: '#D48A94', hair: '#252830',
            tunic: '#8E2B3B', leather: '#332620', steel: '#7A8594', brass: '#E2B456',
            eye: '#F2B830', gem: '#00E5FF'
        },
        snow_warden: {
            fur: '#EAEFF5', furLight: '#FFFFFF', earInner: '#F4ACB2', hair: '#4A5464',
            tunic: '#2F6F5E', leather: '#4D3828', steel: '#C8D3DF', brass: '#D8A852',
            eye: '#3AA6E8', gem: '#FF9E2C'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.royal_tabby;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        tailLength: 0.56 * S
    });

    const matFur = makeMat('mat_cat_fur', 'organic_skin', { color: pal.fur, roughness: 0.50, metalness: 0.02, aoBottom: 0.74 });
    const matFurLight = makeMat('mat_cat_fur_light', 'organic_skin', { color: pal.furLight, roughness: 0.48, metalness: 0.02 });
    const matEarInner = makeMat('mat_cat_ear_inner', 'organic_skin', { color: pal.earInner, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_cat_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.46, metalness: 0.0 });
    const matHair = makeMat('mat_cat_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matTunic = makeMat('mat_guard_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_guard_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matSteel = makeMat('mat_guard_steel', 'metal_hardware', { color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30 });
    const matBrass = makeMat('mat_guard_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matGem = makeMat('mat_guard_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.25, nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_guard_crest_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.tunic;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.08;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.60, w * 0.17, h * 0.13, 0, 0, Math.PI * 2);
        ctx.fill();
        const toes = [
            [0.31, 0.43, -0.35],
            [0.44, 0.34, -0.12],
            [0.56, 0.34, 0.12],
            [0.69, 0.43, 0.35]
        ];
        for (const [tx, ty, rot] of toes) {
            ctx.beginPath();
            ctx.ellipse(w * tx, h * ty, w * 0.065, h * 0.085, rot, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_tabby;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_cat_fur) matByName.mat_cat_fur.color.set(p.fur);
        if (matByName.mat_cat_fur_light) matByName.mat_cat_fur_light.color.set(p.furLight);
        if (matByName.mat_cat_ear_inner) matByName.mat_cat_ear_inner.color.set(p.earInner);
        if (matByName.mat_cat_hair) matByName.mat_cat_hair.color.set(p.hair);
        if (matByName.mat_guard_tunic) matByName.mat_guard_tunic.color.set(p.tunic);
        if (matByName.mat_guard_leather) matByName.mat_guard_leather.color.set(p.leather);
        if (matByName.mat_guard_steel) matByName.mat_guard_steel.color.set(p.steel);
        if (matByName.mat_guard_brass) matByName.mat_guard_brass.color.set(p.brass);
        if (matByName.mat_guard_gem) {
            matByName.mat_guard_gem.color.set(g);
            setDayEmissive(matByName.mat_guard_gem, g, 0.25);
            setNightEmissive(matByName.mat_guard_gem, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matFur));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.94, { clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.026 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('guard_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.93, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S }), 0.10);
    const cuirassMesh = markNamedPart(makeMesh('guard_cuirass', cuirassGeo, matSteel));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(makeMesh('guard_belt', beltGeo, matLeather));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.092 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.062 * S, 0.052 * S, 0.022 * S, 0.009 * S, 2, 2.5);
    const buckleMesh = makeMesh('guard_belt_buckle', buckleGeo, matBrass, false);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matFurLight);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const gorgetGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.092 * S, 0.014 * S], [0.076 * S, 0.044 * S], [0.064 * S, 0.048 * S], [0, 0.048 * S]
    ], 18);
    const gorgetMesh = makeMesh('neck_gorget', gorgetGeo, matBrass);
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const medalPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.008 * S);
    const medalGeo = makeLatheProfile([
        [0, 0], [0.046 * S, 0], [0.048 * S, 0.012 * S], [0.042 * S, 0.018 * S], [0, 0.018 * S]
    ], 18);
    const chestMedallion = makeMesh('chest_medallion', medalGeo, matBrass, false);
    chestMedallion.rotation.x = Math.PI * 0.5;
    chestMedallion.position.set(medalPos[0], trunk.toUpperTorsoY(medalPos[1]), medalPos[2] - 0.006 * S);
    trunk.upperTorsoHost.add(chestMedallion);
    medalGeo.dispose();

    mountSurfaceDecal('decal_guard_crest', chestMedallion, matCrestDecal, [0.072 * S, 0.072 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: trunk.upperTorsoHost
    });

    const backPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, Math.PI, 0.004 * S);
    const backPlateGeo = makeRoundedBox(0.11 * S, 0.18 * S, 0.026 * S, 0.01 * S, 2, 2.3);
    const backPlate = makeMesh('back_spine_plate', backPlateGeo, matBrass);
    backPlate.position.set(0, trunk.toUpperTorsoY(backPos[1]), backPos[2] + 0.006 * S);
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();

    for (const [idx, dy] of [-0.055, 0, 0.055].entries()) {
        const rStud = 0.011 * S;
        const studGeo = new THREE.SphereGeometry(rStud, 8, 6);
        const stud = makeMesh(`back_rivet_${idx}`, studGeo, matSteel, false);
        stud.position.set(0, trunk.toUpperTorsoY(backPos[1] + dy * S), backPos[2] - 0.007 * S);
        trunk.upperTorsoHost.add(stud);
        studGeo.dispose();
    }

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.72, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.05, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', inBackMountSpace: false, strapWidth: 0.036 * S, strapThick: 0.010 * S, clearance: 0.012 * S
    });
    trunk.torsoPivot.add(makeMesh('bandolier_strap', bandolierGeo, matLeather));
    bandolierGeo.dispose();

    const claspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, 0.34, 0.016 * S);
    const claspGeo = makeRoundedBox(0.038 * S, 0.032 * S, 0.018 * S, 0.006 * S, 2, 2.4);
    const claspMesh = makeMesh('bandolier_clasp', claspGeo, matBrass, false);
    claspMesh.position.set(claspPos[0], claspPos[1], claspPos[2]);
    claspMesh.rotation.set(0, 0.34, -0.45);
    trunk.torsoPivot.add(claspMesh);
    claspGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.075 * S, -Math.PI * 0.52, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.095 * S, 0.088 * S, 0.016 * S, 2, 2.3);
    const pouchMesh = makeMesh('hip_pouch_r', pouchGeo, matLeather);
    pouchMesh.position.set(pouchPos[0] - 0.012 * S, pouchPos[1], pouchPos[2]);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.072 * S, 0.036 * S, 0.092 * S, 0.012 * S, 2, 2.3);
    const pouchFlap = makeMesh('hip_pouch_flap_r', pouchFlapGeo, matBrass, false);
    pouchFlap.position.set(pouchPos[0] - 0.014 * S, pouchPos[1] + 0.036 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchFlap);
    pouchFlapGeo.dispose();

    const lanternPos = torsoSpec.evalOuterSurfaceAt(0.07 * S, Math.PI * 0.56, 0.022 * S);
    const lanternFrameGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.036 * S, 0.016 * S], [0.028 * S, 0.022 * S], [0, 0.022 * S]
    ], 12);
    const lanternBase = makeMesh('belt_lantern_base_l', lanternFrameGeo, matBrass, false);
    lanternBase.position.set(lanternPos[0] + 0.012 * S, lanternPos[1] - 0.045 * S, lanternPos[2]);
    trunk.torsoPivot.add(lanternBase);
    lanternFrameGeo.dispose();

    const lanternCoreGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.052 * S, 10);
    const lanternCore = makeMesh('belt_lantern_gem_l', lanternCoreGeo, matGem, false);
    lanternCore.position.set(lanternPos[0] + 0.012 * S, lanternPos[1] - 0.005 * S, lanternPos[2]);
    trunk.torsoPivot.add(lanternCore);
    lanternCoreGeo.dispose();

    const lanternCapGeo = makeLatheProfile([
        [0, 0], [0.035 * S, 0], [0.026 * S, 0.024 * S], [0.010 * S, 0.032 * S], [0, 0.032 * S]
    ], 12);
    const lanternCap = makeMesh('belt_lantern_cap_l', lanternCapGeo, matBrass, false);
    lanternCap.position.set(lanternPos[0] + 0.012 * S, lanternPos[1] + 0.018 * S, lanternPos[2]);
    trunk.torsoPivot.add(lanternCap);
    lanternCapGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.115 * S, 0.145 * S, 0.016 * S, 2.2 / Math.max(0.05, 0.115 * S), 0.6 / Math.max(0.05, 0.145 * S), { oval: 0.45 }), 0.10);
        const tassetMesh = makeMesh(`tasset_${side}`, tassetGeo, matSteel);
        tassetMesh.position.set(sgn * (pelvisW * 0.50 + 0.008 * S), -0.02 * S, 0.035 * S);
        tassetMesh.rotation.set(0.08, sgn * Math.PI * 0.44, -sgn * 0.12);
        trunk.hipsPivot.add(tassetMesh);
        tassetGeo.dispose();
    }

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.04 * S, -(hipSlice.rz + 0.004 * S)], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 35], y: [-45, 45], z: [-25, 25] }
    });
    const tailPts = [
        [0, 0, 0.025 * S],
        [0, -0.04 * S, -0.14 * S],
        [0.025 * S, -0.02 * S, -0.32 * S],
        [0.045 * S, 0.10 * S, -0.46 * S],
        [0.035 * S, 0.22 * S, -0.50 * S]
    ];
    const tailRadii = [0.042 * S, 0.038 * S, 0.034 * S, 0.032 * S, 0.026 * S];
    const tailRig = makeSkinnedTube('catfolk_tail', tailPts, tailRadii, matFur, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, pinRoot: true, tubularSeg: 18, radialSeg: 10
    });
    const tailTipGeo = new THREE.SphereGeometry(0.032 * S, 10, 8);
    const tailTipMesh = makeMesh('tail_tip_tuft', tailTipGeo, matFurLight, false);
    tailTipMesh.scale.set(0.95, 1.25, 0.95);
    tailTipMesh.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2]);
    tailRig.tipBone.add(tailTipMesh);
    tailTipGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matFur));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${side}`, {
            radius: rEye, irisColor: pal.eye, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.fur, skinMat: matFur
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = new THREE.SphereGeometry(0.032 * L.headH, 10, 8);
        blushGeo.scale(1.35, 0.72, 0.35);
        const blushMesh = makeMesh(`blush_${side}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();

        const cBase = evalVinylHeadPoint(L.headH, sgn * 54, -14, -0.012 * S);
        const cMid = evalVinylHeadPoint(L.headH, sgn * 62, -16, 0.022 * S);
        const cTip = evalVinylHeadPoint(L.headH, sgn * 68, -20, 0.052 * S);
        const tuftGeo = makeTaperedTube([
            [cBase[0], L.headH * 0.46 + cBase[1], cBase[2]],
            [cMid[0], L.headH * 0.46 + cMid[1], cMid[2]],
            [cTip[0], L.headH * 0.46 + cTip[1], cTip[2]]
        ], [0.024 * S, 0.018 * S, 0.005 * S], 6, 8, { profile: 'blade_lock', widthHint: [0, 1, 0] });
        trunk.headPivot.add(makeMesh(`cheek_tuft_${side}`, tuftGeo, matFurLight, false));
        tuftGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matFur, nose: matEarInner, lip: matLeather }, {
        headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'cat_omega'
    });

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: headgearStyle === 'open_helm' });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalVinylHeadPoint(L.headH, sgn * 44, 48, -0.018 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, trunk.headPivot, [earBase[0], L.headH * 0.46 + earBase[1], earBase[2]], {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 30], z: side === 'l' ? [-20, 35] : [-35, 20] }
        });
        const earOuterGeo = makeLatheProfile([
            [0, -0.016 * S], [0.058 * S, -0.010 * S], [0.062 * S, 0.028 * S],
            [0.044 * S, 0.092 * S], [0.018 * S, 0.145 * S], [0, 0.165 * S]
        ], 12, [1.0, 1.0, 0.56]);
        const earOuter = markNamedPart(makeMesh(`ear_outer_${side}`, earOuterGeo, matFur));
        earOuter.rotation.set(0.14, sgn * 0.24, -sgn * 0.34);
        earPivot.add(earOuter);
        earOuterGeo.dispose();

        const earInnerGeo = makeLatheProfile([
            [0, 0.012 * S], [0.036 * S, 0.018 * S], [0.034 * S, 0.058 * S],
            [0.018 * S, 0.105 * S], [0, 0.122 * S]
        ], 10, [1.0, 1.0, 0.35]);
        const earInner = makeMesh(`ear_inner_${side}`, earInnerGeo, matEarInner, false);
        earInner.position.set(0, 0.004 * S, 0.018 * S);
        earOuter.add(earInner);
        earInnerGeo.dispose();

        const earTuftGeo = new THREE.ConeGeometry(0.014 * S, 0.038 * S, 8);
        const earTuft = makeMesh(`ear_tuft_${side}`, earTuftGeo, matFurLight, false);
        earTuft.position.set(0, 0.168 * S, 0);
        earOuter.add(earTuft);
        earTuftGeo.dispose();

        if (side === 'l') {
            const cuffGeo = new THREE.TorusGeometry(0.026 * S, 0.0065 * S, 8, 14);
            const cuffMesh = makeMesh('ear_cuff_l', cuffGeo, matBrass, false);
            cuffMesh.position.set(0.036 * S, 0.072 * S, 0.002 * S);
            cuffMesh.rotation.set(Math.PI * 0.5, 0.28, 0);
            earOuter.add(cuffMesh);
            cuffGeo.dispose();
        }
    }

    if (headgearStyle === 'open_helm') {
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, {
            style: 'open_face', faceOpenHalfWDeg: 60, browPeak: 0.016 * S, crownRidge: 0.014 * S, napeFlare: 0.012 * S
        }), 0.10);
        const helmMesh = markNamedPart(makeMesh('guard_helmet', helmGeo, matSteel));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const crestPts = [54, 72, 90, 112, 134].map((deg) => {
            const az = deg <= 90 ? 0 : 180;
            const el = deg <= 90 ? deg : 180 - deg;
            const p = evalVinylHeadPoint(L.headH, az, el, 0.044 * S);
            return [p[0], L.headH * 0.46 + p[1], p[2]];
        });
        const crestGeo = makeTaperedTube(crestPts, [0.014 * S, 0.024 * S, 0.028 * S, 0.022 * S, 0.012 * S], 12, 8, {
            profile: 'blade_lock', widthHint: [1, 0, 0]
        });
        trunk.headPivot.add(makeMesh('helm_crest_ridge', crestGeo, matBrass));
        crestGeo.dispose();

        const browGemPos = evalVinylHeadPoint(L.headH, 0, 44, 0.032 * S);
        const browGemGeo = makeRoundedBox(0.042 * S, 0.034 * S, 0.020 * S, 0.008 * S, 2, 2.4);
        const browGem = makeMesh('helm_brow_emblem', browGemGeo, matBrass, false);
        browGem.position.set(browGemPos[0], L.headH * 0.46 + browGemPos[1], browGemPos[2]);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();
    } else if (headgearStyle === 'crest_circlet') {
        const bandPts = [];
        for (let i = 0; i <= 12; i++) {
            const az = -110 + (220 * i) / 12;
            const p = evalVinylHeadPoint(L.headH, az, 38, 0.018 * S);
            bandPts.push([p[0], L.headH * 0.46 + p[1], p[2]]);
        }
        const circletGeo = makeTaperedTube(bandPts, 0.012 * S, 18, 8, { profile: 'strap', widthHint: [0, 1, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('guard_circlet', circletGeo, matBrass)));
        circletGeo.dispose();

        const gemPos = evalVinylHeadPoint(L.headH, 0, 40, 0.024 * S);
        const gemGeo = new THREE.OctahedronGeometry(0.022 * S, 0);
        const gemMesh = makeMesh('circlet_gem', gemGeo, matGem, false);
        gemMesh.position.set(gemPos[0], L.headH * 0.46 + gemPos[1], gemPos[2]);
        trunk.headPivot.add(gemMesh);
        gemGeo.dispose();
    }

    const legLimitsScale = pauldronsTier >= 3 ? 0.72 : 1.0;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.12, yEndFrac: 0.62, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.012 * S
        });
        arm.upperAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, sleeveCuffGeo, matLeather));
        sleeveCuffGeo.dispose();

        const bracerGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.84, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        }), 0.08);
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, bracerGeo, matSteel));
        bracerGeo.dispose();

        const rStud = 0.012 * S;
        const bStudGeo = new THREE.SphereGeometry(rStud, 8, 6);
        const bStud = makeMesh(`bracer_stud_${side}`, bStudGeo, matBrass, false);
        bStud.position.set(sgn * 0.056 * S, -L.lowerArmLen * 0.45, 0);
        arm.lowerAttachFrame.add(bStud);
        bStudGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matFur, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = makeBonePivot(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', kind: 'skinned_bone', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matSteel));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRimGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
            const pRim = makeMesh(`pauldron_rivet_${side}`, pRimGeo, matBrass, false);
            pRim.position.set(sgn * (pW * 0.46), 0.032 * S, 0.038 * S);
            pPivot.add(pRim);
            pRimGeo.dispose();

            if (pauldronsTier >= 3) {
                const subGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.88, 0.11 * S, 0.018 * S, 2.6 / Math.max(0.05, pW * 0.88), 1.2 / Math.max(0.05, 0.11 * S), { oval: 0.65 }), 0.10);
                const subMesh = makeMesh(`pauldron_lame_${side}`, subGeo, matBrass);
                subMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.62);
                subMesh.position.set(sgn * (pW * 0.52), -0.028 * S, 0);
                pPivot.add(subMesh);
                subGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const upperSpec = { ...leg.jointSpecs.upper };
        if (upperSpec.limitsDeg && upperSpec.limitsDeg.x) {
            upperSpec.limitsDeg = {
                ...upperSpec.limitsDeg,
                x: [Math.round(upperSpec.limitsDeg.x[0] * legLimitsScale), Math.round(upperSpec.limitsDeg.x[1] * legLimitsScale)]
            };
        }
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.072 * S, 0.036 * S, 0.014 * S, 2, 2.5), 0.10);
        const kneeMesh = makeMesh(`knee_pad_${side}`, kneeGeo, matSteel);
        kneeMesh.position.set(0, -0.018 * S, 0.048 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matHair, hardware: matBrass }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.54, 0.04 * S, -0.02 * S], [0, 0, 0], {
        accepts: ['weapon_melee']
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
            lowerArmLength: Number(L.lowerArmLen.toFixed(4)),
            tailLength: Number(L.tailLength.toFixed(4))
        }
    });
}