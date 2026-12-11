// Asset: catfolk_knight | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl Chibi Catfolk Knight (4.2x head ratio, articulated cat ears, skinned tail & cape)
// Rig: biped_humanoid (lite_11 / standard_15 trunk + ear_l/r_pivot, pauldron_l/r_pivot, tail_1..3_bone, cape_1..3_bone)

export const meta = {
    id: 'catfolk_knight',
    name: 'Catfolk Knight',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'articulated_ears', 'skinned_tail', 'skinned_cape'],
    sceneTags: ['character', 'catfolk', 'knight', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_tabby', options: ['royal_tabby', 'obsidian_panther', 'sunlit_calico'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.90, max: 1.22, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'open_helm', options: ['open_helm', 'circlet', 'bare_ears'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Tabby Knight', values: { colorway: 'royal_tabby', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'open_helm', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Squire Scout', values: { colorway: 'sunlit_calico', accentColor: '', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'bare_ears', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Paladin', values: { colorway: 'royal_tabby', accentColor: '#FF9E2C', buildWidth: 1.20, pauldronsTier: 3, headgearStyle: 'open_helm', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Moonlight Panther', values: { colorway: 'obsidian_panther', accentColor: '#00E5FF', buildWidth: 1.08, pauldronsTier: 3, headgearStyle: 'circlet', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunlit Duelist', values: { colorway: 'sunlit_calico', accentColor: '#FF3B6B', buildWidth: 1.00, pauldronsTier: 2, headgearStyle: 'circlet', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['feline_broadsword', 'paw_crest_kite_shield', 'royal_knight_helm_stand', 'medieval_castle_gatehouse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeSmoothBlob, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, mountPivotAtLocal, makeBonePivot, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_tabby', 'obsidian_panther', 'sunlit_calico'], 'royal_tabby');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.22, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['open_helm', 'circlet', 'bare_ears'], 'open_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        royal_tabby: {
            fur: '#D98C4A', furLight: '#FFF2DC', earInner: '#E8928C', armor: '#B8C4D0',
            brass: '#D4A24C', cape: '#C93B4B', leather: '#5A3A22', hair: '#4A2C1D', gem: '#3FB950', blush: '#FF8A80'
        },
        obsidian_panther: {
            fur: '#353B48', furLight: '#7A8496', earInner: '#9C6A72', armor: '#485263',
            brass: '#C8B078', cape: '#2F4880', leather: '#262A34', hair: '#232732', gem: '#00E5FF', blush: '#D97A86'
        },
        sunlit_calico: {
            fur: '#E6C69C', furLight: '#FFF8EB', earInner: '#F0A39A', armor: '#CFD6DE',
            brass: '#E2B24E', cape: '#3B8C5A', leather: '#6E4726', hair: '#6B3A24', gem: '#FF9E2C', blush: '#FF8A80'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.royal_tabby;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.245 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.096 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.046 * S
    });

    const matFur = makeMat('mat_cat_fur', 'organic_skin', { color: pal.fur, roughness: 0.48, metalness: 0.02 });
    const matFurLight = makeMat('mat_cat_fur_light', 'organic_skin', { color: pal.furLight, roughness: 0.50, metalness: 0.02 });
    const matEarInner = makeMat('mat_cat_ear_inner', 'organic_skin', { color: pal.earInner, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_cat_blush', 'organic_skin', { color: pal.blush, roughness: 0.46, metalness: 0.0 });
    const matArmor = makeMat('mat_knight_armor', 'metal_hardware', { color: pal.armor, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.30 });
    const matBrass = makeMat('mat_knight_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matCape = makeMat('mat_knight_cape', 'cloth_accent', { color: pal.cape, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_knight_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matHair = makeMat('mat_cat_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGem = makeMat('mat_knight_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.40 : 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.25,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_knight_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = pal.cape;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.ellipse(cx, cy + h * 0.09, w * 0.16, h * 0.13, 0, 0, Math.PI * 2);
        ctx.fill();
        const toes = [[-0.18, -0.07, -0.25], [-0.06, -0.15, -0.08], [0.06, -0.15, 0.08], [0.18, -0.07, 0.25]];
        for (const [tx, ty, rot] of toes) {
            ctx.save();
            ctx.translate(cx + w * tx, cy + h * ty);
            ctx.rotate(rot);
            ctx.beginPath();
            ctx.ellipse(0, 0, w * 0.055, h * 0.075, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_tabby;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_cat_fur) matByName.mat_cat_fur.color.set(p.fur);
        if (matByName.mat_cat_fur_light) matByName.mat_cat_fur_light.color.set(p.furLight);
        if (matByName.mat_cat_ear_inner) matByName.mat_cat_ear_inner.color.set(p.earInner);
        if (matByName.mat_cat_blush) matByName.mat_cat_blush.color.set(p.blush);
        if (matByName.mat_knight_armor) matByName.mat_knight_armor.color.set(p.armor);
        if (matByName.mat_knight_brass) matByName.mat_knight_brass.color.set(p.brass);
        if (matByName.mat_knight_cape) matByName.mat_knight_cape.color.set(p.cape);
        if (matByName.mat_knight_leather) matByName.mat_knight_leather.color.set(p.leather);
        if (matByName.mat_cat_hair) matByName.mat_cat_hair.color.set(p.hair);
        if (matByName.mat_knight_gem) {
            matByName.mat_knight_gem.color.set(g);
            setDayEmissive(matByName.mat_knight_gem, g, 0.25);
            setNightEmissive(matByName.mat_knight_gem, g, 1.40);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.32);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.205 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.115 * S, 0.135 * S, 0.016 * S, 1.8 / S, 0.6 / S, { oval: 0.45 }), 0.10);
        const tasset = makeMesh(`hip_tasset_${side}`, tassetGeo, matArmor);
        tasset.position.set(sgn * (pelvisW * 0.50 + 0.008 * S), 0.015 * S, 0.015 * S);
        tasset.rotation.set(0.08, sgn * Math.PI * 0.48, -sgn * 0.14);
        trunk.hipsPivot.add(tasset);
        tassetGeo.dispose();
    }

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.014 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matCape)));
    tunicGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.40, L.torsoH * 0.93, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('char_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const chestTrimGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.39, L.torsoH * 0.44, {
        isTrimBand: true, thickness: 0.010 * S
    });
    const chestTrim = makeMesh('cuirass_lower_trim', chestTrimGeo, matBrass);
    chestTrim.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestTrim);
    chestTrimGeo.dispose();

    const rMedallion = 0.052 * S;
    const medPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.004 * S);
    const medGeo = makeLatheProfile([
        [0, 0], [rMedallion * 1.06, 0], [rMedallion * 1.06, 0.012 * S], [rMedallion * 0.96, 0.018 * S], [0, 0.018 * S]
    ], 18);
    const medMesh = markNamedPart(makeMesh('chest_medallion', medGeo, matBrass));
    medMesh.rotation.set(Math.PI * 0.5, 0, 0);
    medMesh.position.set(medPos[0], trunk.toUpperTorsoY(medPos[1]), medPos[2] - 0.004 * S);
    trunk.upperTorsoHost.add(medMesh);
    medGeo.dispose();

    const decalD = rMedallion * 1.66;
    mountSurfaceDecal('chest_crest_decal', medMesh, matCrestDecal, [decalD, decalD], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false, parent: medMesh
    });

    const backPlatePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, Math.PI, 0.006 * S);
    const backSpineGeo = makeRoundedBox(0.068 * S, 0.16 * S, 0.024 * S, 0.010 * S, 2, 2.4);
    const backSpine = makeMesh('back_spine_plate', backSpineGeo, matBrass);
    backSpine.position.set(backPlatePos[0], trunk.toUpperTorsoY(backPlatePos[1]), backPlatePos[2] + 0.004 * S);
    trunk.upperTorsoHost.add(backSpine);
    backSpineGeo.dispose();

    const backGem = makeMesh('back_spine_gem', makeRoundedBox(0.030 * S, 0.044 * S, 0.018 * S, 0.007 * S, 2, 2.6), matGem, false);
    backGem.position.set(backPlatePos[0], trunk.toUpperTorsoY(backPlatePos[1]), backPlatePos[2] - 0.008 * S);
    trunk.upperTorsoHost.add(backGem);

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.42, 0.004 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -Math.PI * 0.44, 0.004 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.028 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S
    });
    const bandolier = markNamedPart(makeMesh('knight_bandolier', strapGeo, matLeather));
    trunk.torsoPivot.add(bandolier);
    strapGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.06 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.102 * S, 0, 0.003 * S);
    const buckleGeo = makeRoundedBox(0.064 * S, 0.056 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckle = makeMesh('char_belt_buckle', buckleGeo, matBrass);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const buckleGem = makeMesh('belt_buckle_gem', makeRoundedBox(0.028 * S, 0.028 * S, 0.014 * S, 0.006 * S, 2, 2.6), matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(buckleGem);

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, -Math.PI * 0.48, 0.014 * S);
    const pouchGeo = makeRoundedBox(0.044 * S, 0.072 * S, 0.068 * S, 0.012 * S, 2, 2.4);
    const pouchMesh = markNamedPart(makeMesh('belt_pouch_r', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.set(0, 0.12, 0.08);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClasp = makeMesh('belt_pouch_clasp', makeRoundedBox(0.016 * S, 0.020 * S, 0.022 * S, 0.004 * S, 2, 2.4), matBrass, false);
    pouchClasp.position.set(pouchPos[0] - 0.020 * S, pouchPos[1] + 0.006 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.115 * S, 12), matFur);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const gorgetGeo = makeLatheProfile([
        [0, -0.024 * S], [0.096 * S, -0.024 * S], [0.104 * S, -0.004 * S], [0.086 * S, 0.026 * S], [0.066 * S, 0.026 * S], [0, 0.020 * S]
    ], 18);
    const gorgetMesh = makeMesh('neck_gorget', gorgetGeo, matArmor);
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.004 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matFur));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const muzzlePos = evalVinylHeadPoint(L.headH, 0, -16, -0.012 * S);
    const muzzleGeo = makeSmoothBlob(0.058 * S, { scaleX: 1.38, scaleY: 0.78, scaleZ: 0.72, amp: 0.02, seed: 11 });
    const muzzleMesh = makeMesh('cat_muzzle_pad', muzzleGeo, matFurLight);
    muzzleMesh.position.set(muzzlePos[0], L.headH * 0.46 + muzzlePos[1], muzzlePos[2]);
    trunk.headPivot.add(muzzleMesh);
    muzzleGeo.dispose();

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.fur, skinMat: matFur
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushPos = evalVinylHeadPoint(L.headH, sgn * 31, -15, -0.002 * S);
        const blushMesh = makeMesh(`cheek_blush_${tag}`, new THREE.SphereGeometry(0.020 * S, 10, 8), matBlush, false);
        blushMesh.scale.set(1.3, 0.65, 0.35);
        blushMesh.position.set(blushPos[0], L.headH * 0.46 + blushPos[1], blushPos[2]);
        blushMesh.rotation.set(0, sgn * 0.52, 0);
        trunk.headPivot.add(blushMesh);

        const tuftPos = evalVinylHeadPoint(L.headH, sgn * 72, -16, -0.008 * S);
        const tuftGeo = makeSmoothBlob(0.036 * S, { scaleX: 1.15, scaleY: 0.75, scaleZ: 0.85, amp: 0.06, seed: 21 + sgn });
        const tuftMesh = makeMesh(`cheek_tuft_${tag}`, tuftGeo, matFurLight);
        tuftMesh.position.set(tuftPos[0], L.headH * 0.46 + tuftPos[1], tuftPos[2]);
        tuftMesh.rotation.set(0, sgn * 0.2, -sgn * 0.28);
        trunk.headPivot.add(tuftMesh);
        tuftGeo.dispose();

        for (let wi = 0; wi < 2; wi++) {
            const wBase = evalVinylHeadPoint(L.headH, sgn * 34, -13 - wi * 5, -0.004 * S);
            const wGeo = makeTaperedTube([
                [0, 0, 0], [sgn * 0.032 * S, (0.004 - wi * 0.009) * S, 0.010 * S], [sgn * 0.058 * S, (0.002 - wi * 0.016) * S, 0.006 * S]
            ], [0.0032 * S, 0.0022 * S, 0.0012 * S], 6, 6);
            const whisker = makeMesh(`whisker_${tag}_${wi + 1}`, wGeo, matFurLight, false);
            whisker.position.set(wBase[0], L.headH * 0.46 + wBase[1], wBase[2]);
            trunk.headPivot.add(whisker);
            wGeo.dispose();
        }
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matFur, nose: matEarInner, lip: matHair }, {
        headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'cat_omega'
    });

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        underHelmet: headgearStyle === 'open_helm', hasAhoge: headgearStyle !== 'open_helm'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    const earOuterPts = [
        [-0.056 * S, -0.012 * S], [0.056 * S, -0.012 * S], [0.036 * S, 0.095 * S], [0, 0.148 * S], [-0.036 * S, 0.095 * S]
    ];
    const earInnerPts = [
        [-0.036 * S, 0.006 * S], [0.036 * S, 0.006 * S], [0.022 * S, 0.075 * S], [0, 0.112 * S], [-0.022 * S, 0.075 * S]
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 50, 48, -0.014 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [
            earAnchor[0], L.headH * 0.46 + earAnchor[1], earAnchor[2]
        ], {
            role: 'ear_twitch', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 25], z: [-18, 18] }
        });
        const outerGeo = makeBeveledExtrude(earOuterPts, 0.032 * S, 0.008 * S, { cornerRadius: 0.010 * S, bevelSegments: 2 });
        const earOuter = markNamedPart(makeMesh(`cat_ear_outer_${side}`, outerGeo, matFur));
        earOuter.rotation.set(0.12, sgn * 0.28, -sgn * 0.34);
        earPivot.add(earOuter);
        outerGeo.dispose();

        const innerGeo = makeBeveledExtrude(earInnerPts, 0.012 * S, 0.004 * S, { cornerRadius: 0.006 * S, bevelSegments: 2 });
        const earInner = makeMesh(`cat_ear_inner_${side}`, innerGeo, matEarInner, false);
        earInner.position.set(0, 0.002 * S, 0.013 * S);
        earOuter.add(earInner);
        innerGeo.dispose();

        if (side === 'l') {
            const ringGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 8, 14);
            const earRing = makeMesh('ear_cuff_l', ringGeo, matBrass, false);
            earRing.position.set(0.034 * S, 0.078 * S, 0.004 * S);
            earRing.rotation.set(0, Math.PI * 0.5, 0.25);
            earOuter.add(earRing);
            ringGeo.dispose();
        }
    }

    if (headgearStyle === 'open_helm') {
        const helmCfg = {
            style: 'open_face', faceOpenHalfWDeg: 58, faceTopElevDeg: 32, faceBotElevDeg: -36,
            crownRidge: 0.016 * S, browPeak: 0.015 * S, browOverhang: 0.014 * S, napeDropDeg: 22
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('knight_helmet', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const crestPts = [];
        for (let i = 0; i <= 5; i++) {
            const el = 42 + i * 16;
            const az = el <= 90 ? 0 : 180;
            const eVal = el <= 90 ? el : 180 - el;
            const pt = evalVinylHeadPoint(L.headH, az, eVal, 0.032 * S);
            crestPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        const crestGeo = makeTaperedTube(crestPts, [0.010 * S, 0.018 * S, 0.020 * S, 0.018 * S, 0.014 * S, 0.008 * S], 12, 8, {
            profile: 'd_trim', widthHint: [1, 0, 0]
        });
        trunk.headPivot.add(makeMesh('helmet_crest_ridge', crestGeo, matBrass));
        crestGeo.dispose();

        const plumeBase = evalVinylHeadPoint(L.headH, 180, 62, 0.024 * S);
        const plumeGeo = makeTaperedTube([
            [plumeBase[0], L.headH * 0.46 + plumeBase[1], plumeBase[2]],
            [0, L.headH * 0.46 + plumeBase[1] + 0.055 * S, plumeBase[2] - 0.065 * S],
            [0, L.headH * 0.46 + plumeBase[1] + 0.015 * S, plumeBase[2] - 0.145 * S]
        ], [0.014 * S, 0.026 * S, 0.008 * S], 10, 8, { profile: 'blade_lock', widthHint: [1, 0, 0] });
        trunk.headPivot.add(makeMesh('helmet_plume', plumeGeo, matCape));
        plumeGeo.dispose();
    } else if (headgearStyle === 'circlet') {
        const bandPts = [];
        for (let i = -4; i <= 4; i++) {
            const pt = evalVinylHeadPoint(L.headH, i * 24, 28, 0.014 * S);
            bandPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        const circletGeo = makeTaperedTube(bandPts, 0.010 * S, 16, 8, { profile: 'd_trim' });
        trunk.headPivot.add(markNamedPart(makeMesh('knight_circlet', circletGeo, matBrass)));
        circletGeo.dispose();

        const crownPt = evalVinylHeadPoint(L.headH, 0, 32, 0.020 * S);
        const crownGem = makeMesh('circlet_gem', makeRoundedBox(0.026 * S, 0.036 * S, 0.018 * S, 0.006 * S, 2, 2.6), matGem, false);
        crownGem.position.set(crownPt[0], L.headH * 0.46 + crownPt[1], crownPt[2]);
        trunk.headPivot.add(crownGem);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matFur, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.10, yEndFrac: 0.78, clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.004 * S });
        arm.upperAttachFrame.add(makeMesh(`arm_sleeve_${side}`, sleeveGeo, matCape));
        sleeveGeo.dispose();

        const vambraceGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`vambrace_${side}`, vambraceGeo, matArmor)));
        vambraceGeo.dispose();

        const wristTrimGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.74, yEndFrac: 0.90, clearance: 0.018 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
        arm.lowerAttachFrame.add(makeMesh(`wrist_trim_${side}`, wristTrimGeo, matBrass));
        wristTrimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matFurLight, {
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
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.11);
            const pH = 0.135 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.020 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrimGeo = makeCurvedPatch(pW * 1.04, pH * 0.26, 0.012 * S, 2.8 / Math.max(0.05, pW), 1.2 / Math.max(0.05, pH), { oval: 0.35 });
            const pTrim = makeMesh(`pauldron_trim_${side}`, pTrimGeo, matBrass);
            pTrim.position.set(0, -pH * 0.36, 0.008 * S);
            pMesh.add(pTrim);
            pTrimGeo.dispose();

            if (pauldronsTier === 3) {
                const upperGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.76, pH * 0.70, 0.018 * S, 3.0 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.78 }), 0.12);
                const upperPlate = makeMesh(`pauldron_crest_${side}`, upperGeo, matBrass);
                upperPlate.position.set(0, pH * 0.14, 0.014 * S);
                pMesh.add(upperPlate);
                upperGeo.dispose();
            }
        }
    }

    const legPitchLim = pauldronsTier >= 2 ? 28 : 40;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: { x: [-legPitchLim, legPitchLim], z: [-18, 18] } });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const poleynGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.088 * S, 0.084 * S, 0.018 * S, 4.0 / S, 2.2 / S, { oval: 0.78 }), 0.12);
        const poleyn = makeMesh(`knee_poleyn_${side}`, poleynGeo, matArmor);
        poleyn.position.set(0, -0.012 * S, 0.056 * S);
        leg.lowerAttachFrame.add(poleyn);
        poleynGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matArmor, sole: matLeather, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.025 * S, -(pelvisD * 0.44)], {
        role: 'tail_base', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    });
    const tailPts = [
        [0, 0, 0.02 * S],
        [0.03 * S, -0.03 * S, -0.14 * S],
        [0.10 * S, -0.01 * S, -0.28 * S],
        [0.15 * S, 0.11 * S, -0.35 * S],
        [0.12 * S, 0.24 * S, -0.31 * S]
    ];
    const tailRig = makeSkinnedTube('cat_tail', tailPts, [0.034 * S, 0.030 * S, 0.028 * S, 0.026 * S, 0.022 * S], matFur, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, pinRoot: true, tubularSeg: 16, radialSeg: 10
    });
    for (const tb of tailRig.bones) {
        registerJoint(tb, { role: 'tail_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-28, 28], y: [-35, 35] } });
    }
    const tailTipGeo = makeSmoothBlob(0.028 * S, { scaleX: 0.9, scaleY: 1.25, scaleZ: 0.9, amp: 0.04, seed: 77 });
    const tailTip = makeMesh('cat_tail_tip', tailTipGeo, matFurLight);
    tailTip.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2]);
    tailRig.tipBone.add(tailTip);
    tailTipGeo.dispose();

    if (pauldronsTier >= 2 && roleProfile.recommendCape !== false) {
        buildHumanoidCape(torsoSpec, trunk, matCape, {
            scale: S, style: 'full_cape', length: 0.62 * S, flareZ: -0.11 * S, claspMat: matBrass, shoulderStrap: true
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
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.54, 0.02 * S, -0.02 * S], [0.35, Math.PI * 0.5, 0], {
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
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}