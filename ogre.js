// Asset: ogre | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi Ogre Brute with orc_monster rig, tusked jaw, gut-plate, and modular headgear.
export const meta = {
    id: 'ogre',
    name: 'Ogre Brute',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'ogre', 'orc', 'monster', 'brute', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'swamp_moss', options: ['swamp_moss', 'ashen_mountain', 'crimson_warlord'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.24, min: 1.08, max: 1.36, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'mohawk', options: ['mohawk', 'horned_helm', 'iron_band'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Swamp Ogre', values: { colorway: 'swamp_moss', accentColor: '', buildWidth: 1.24, pauldronsTier: 2, headgearStyle: 'mohawk', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Grunt', values: { colorway: 'swamp_moss', accentColor: '', buildWidth: 1.08, pauldronsTier: 1, headgearStyle: 'iron_band', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Warlord Boss', values: { colorway: 'crimson_warlord', accentColor: '', buildWidth: 1.36, pauldronsTier: 3, headgearStyle: 'horned_helm', nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Ashen Berserker', values: { colorway: 'ashen_mountain', accentColor: '#FF9E2C', buildWidth: 1.20, pauldronsTier: 2, headgearStyle: 'horned_helm', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Iron Breaker', values: { colorway: 'ashen_mountain', accentColor: '#00E5FF', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'iron_band', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['spiked_war_club', 'ogre_bone_shield', 'swamp_totem_brazier', 'troll_cave_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile,
        makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, makeBonePivot, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['swamp_moss', 'ashen_mountain', 'crimson_warlord'], 'swamp_moss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.08, 1.36, 1.24);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['mohawk', 'horned_helm', 'iron_band'], 'mohawk');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        swamp_moss: { skin: '#6F9B58', leather: '#5E3D26', cloth: '#7C4B32', iron: '#434A54', brass: '#CFA049', bone: '#E8DEC8', hair: '#2A2523', gem: '#FF9E2C' },
        ashen_mountain: { skin: '#7D878E', leather: '#453831', cloth: '#54616E', iron: '#3A414A', brass: '#B89048', bone: '#E4DFD3', hair: '#252932', gem: '#00E5FF' },
        crimson_warlord: { skin: '#A64B42', leather: '#4A2C22', cloth: '#6E282B', iron: '#333840', brass: '#D9A74A', bone: '#EFE5D1', hair: '#242228', gem: '#FF3B6B' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.swamp_moss;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.225 * S,
        headRz: 0.208 * S,
        torsoH: 0.45 * S,
        torsoW: 0.36 * S * buildWidth,
        torsoD: 0.28 * S,
        hipY: 0.66 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.215 * S * buildWidth,
        upperArmLen: 0.23 * S,
        lowerArmLen: 0.22 * S,
        hipSpreadX: 0.105 * S * buildWidth,
        upperLegLen: 0.31 * S,
        lowerLegLen: 0.31 * S,
        soleH: 0.048 * S,
        buildWidth,
        pauldronsTier
    });

    const matSkin = makeMat('mat_ogre_skin', 'organic_skin', { color: pal.skin, roughness: 0.48, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matLeather = makeMat('mat_ogre_leather', 'secondary_trim', { color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_ogre_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matIron = makeMat('mat_ogre_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_ogre_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.25 });
    const matBone = makeMat('mat_ogre_bone', 'primary_surface', { color: pal.bone, roughness: 0.62, metalness: 0.02, microKind: 'horn_bone' });
    const matHair = makeMat('mat_ogre_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matDark = makeMat('mat_ogre_dark', 'secondary_trim', { color: '#262426', roughness: 0.84, metalness: 0.04 });
    const matGem = makeMat('mat_ogre_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalGutEmblem = makeCanvasDecal('decal_ogre_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2C3138';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#CFA049';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E8DEC8';
        ctx.beginPath();
        ctx.moveTo(w * 0.26, h * 0.64);
        ctx.quadraticCurveTo(w * 0.22, h * 0.30, w * 0.39, h * 0.24);
        ctx.quadraticCurveTo(w * 0.34, h * 0.46, w * 0.39, h * 0.64);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(w * 0.74, h * 0.64);
        ctx.quadraticCurveTo(w * 0.78, h * 0.30, w * 0.61, h * 0.24);
        ctx.quadraticCurveTo(w * 0.66, h * 0.46, w * 0.61, h * 0.64);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FF9E2C';
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.34);
        ctx.lineTo(w * 0.58, h * 0.52);
        ctx.lineTo(w * 0.50, h * 0.72);
        ctx.lineTo(w * 0.42, h * 0.52);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.swamp_moss;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_ogre_skin) matByName.mat_ogre_skin.color.set(p.skin);
        if (matByName.mat_ogre_leather) matByName.mat_ogre_leather.color.set(p.leather);
        if (matByName.mat_ogre_cloth) matByName.mat_ogre_cloth.color.set(p.cloth);
        if (matByName.mat_ogre_iron) matByName.mat_ogre_iron.color.set(p.iron);
        if (matByName.mat_ogre_brass) matByName.mat_ogre_brass.color.set(p.brass);
        if (matByName.mat_ogre_hair) matByName.mat_ogre_hair.color.set(p.hair);
        if (matByName.mat_ogre_gem) {
            matByName.mat_ogre_gem.color.set(g);
            setDayEmissive(matByName.mat_ogre_gem, g, 0.22);
            setNightEmissive(matByName.mat_ogre_gem, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth,
        chestRx: L.torsoW * 0.5,
        chestRz: L.torsoD * 0.5,
        waistTuck: 0.04,
        hipFlare: 0.14
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.082 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.24 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.15 * S, pelvisD, 0.045 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const loinFrontGeo = makeSubdividedSheet(0.18 * S * buildWidth, 0.22 * S, 0.018 * S, {
        segX: 6, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.78, curveZ: 0.025 * S, wrapCurvX: 1.4, centered: false
    });
    const loinFront = makeMesh('loincloth_front', loinFrontGeo, matCloth);
    loinFront.position.set(0, 0.06 * S, pelvisD * 0.48);
    trunk.hipsPivot.add(loinFront);
    loinFrontGeo.dispose();

    const loinBackGeo = makeSubdividedSheet(0.20 * S * buildWidth, 0.21 * S, 0.018 * S, {
        segX: 6, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.85, curveZ: -0.03 * S, wrapCurvX: -1.2, centered: false
    });
    const loinBack = makeMesh('loincloth_back', loinBackGeo, matCloth);
    loinBack.position.set(0, 0.06 * S, -pelvisD * 0.48);
    trunk.hipsPivot.add(loinBack);
    loinBackGeo.dispose();

    const pouchGeo = makeRoundedBox(0.085 * S, 0.105 * S, 0.068 * S, 0.020 * S, 2, 2.3);
    const hipPouch = markNamedPart(makeMesh('hip_pouch_r', pouchGeo, matLeather));
    hipPouch.position.set(-(pelvisW * 0.5 + 0.018 * S), 0.04 * S, 0.025 * S);
    hipPouch.rotation.set(0.06, -0.18, 0.14);
    trunk.hipsPivot.add(hipPouch);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.028 * S, 0.026 * S, 0.016 * S, 0.005 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp', pouchClaspGeo, matBrass, false);
    pouchClasp.position.set(-0.040 * S, 0.010 * S, 0.004 * S);
    hipPouch.add(pouchClasp);
    pouchClaspGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, L.torsoH * 0.92, {
        openFrontDeg: 118, clearance: 0.014 * S, thickness: 0.016 * S, lapelFlare: 0.018 * S, hemFlare: 0.020 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('ogre_vest', vestGeo, matLeather)));
    vestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.15 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('ogre_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const gutPos = torsoSpec.evalOuterSurfaceAt(0.11 * S, 0, 0.006 * S);
    const gutRimGeo = makeLatheProfile([
        [0, -0.014 * S], [0.088 * S, -0.014 * S], [0.098 * S, -0.002 * S],
        [0.094 * S, 0.016 * S], [0.072 * S, 0.026 * S], [0, 0.028 * S]
    ], 18);
    const gutRim = markNamedPart(makeMesh('gut_plate_rim', gutRimGeo, matIron));
    gutRim.rotation.x = Math.PI * 0.5;
    gutRim.position.set(gutPos[0], gutPos[1], gutPos[2]);
    trunk.torsoPivot.add(gutRim);
    gutRimGeo.dispose();

    const gutDiscGeo = makeRoundedBox(0.128 * S, 0.128 * S, 0.022 * S, 0.010 * S, 2, 2.5);
    const gutDisc = makeMesh('gut_plate_disc', gutDiscGeo, matIron, false);
    gutDisc.position.set(gutPos[0], gutPos[1], gutPos[2] + 0.016 * S);
    trunk.torsoPivot.add(gutDisc);
    gutDiscGeo.dispose();

    mountSurfaceDecal('decal_gut_emblem', gutDisc, decalGutEmblem, [0.112 * S, 0.112 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const rStud = 0.010 * S;
    const studGeo = new THREE.CylinderGeometry(rStud * 0.72, rStud, 0.014 * S, 8);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const stud = makeMesh(`gut_rivet_${i}`, studGeo, matBrass, false);
        stud.rotation.x = Math.PI * 0.5;
        stud.position.set(gutPos[0] + Math.cos(ang) * 0.078 * S, gutPos[1] + Math.sin(ang) * 0.078 * S, gutPos[2] + 0.020 * S);
        trunk.torsoPivot.add(stud);
    }
    studGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, Math.PI * 0.28, 0.010 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -Math.PI * 0.34, 0.010 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.014 * S, strapWidth: 0.052 * S, strapThick: 0.016 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('bandolier_strap', bandolierGeo, matCloth)));
    bandolierGeo.dispose();

    const claspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.58, Math.PI * 0.05, 0.022 * S);
    const bandClaspGeo = makeRoundedBox(0.056 * S, 0.044 * S, 0.022 * S, 0.008 * S, 2, 2.4);
    const bandClasp = makeMesh('bandolier_buckle', bandClaspGeo, matBrass, false);
    bandClasp.position.set(claspPos[0], claspPos[1], claspPos[2]);
    bandClasp.rotation.z = -0.62;
    trunk.torsoPivot.add(bandClasp);
    bandClaspGeo.dispose();

    for (let i = 0; i < 2; i++) {
        const tPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * (0.46 - i * 0.12), -Math.PI * (0.04 + i * 0.12), 0.024 * S);
        const toothGeo = makeTaperedTube([[0, 0, 0], [0.006 * S, -0.028 * S, 0.014 * S], [0.012 * S, -0.056 * S, 0.020 * S]], [0.012 * S, 0.009 * S, 0.003 * S], 8, 8);
        const tooth = makeMesh(`bandolier_tooth_${i}`, toothGeo, matBone, false);
        tooth.position.set(tPos[0], tPos[1], tPos[2]);
        trunk.torsoPivot.add(tooth);
        toothGeo.dispose();
    }

    const backZ = -(L.torsoD * 0.5 + 0.024 * S);
    const rackGeo = makeRoundedBox(0.24 * S * buildWidth, 0.18 * S, 0.056 * S, 0.016 * S, 2, 2.4);
    const backRack = markNamedPart(makeMesh('back_trophy_rack', rackGeo, matLeather));
    backRack.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.62), backZ);
    trunk.upperTorsoHost.add(backRack);
    rackGeo.dispose();

    const rackFrameGeo = makeRoundedBox(0.26 * S * buildWidth, 0.048 * S, 0.068 * S, 0.012 * S, 2, 2.5);
    const rackFrame = makeMesh('back_rack_bar', rackFrameGeo, matIron);
    rackFrame.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.68), backZ - 0.004 * S);
    trunk.upperTorsoHost.add(rackFrame);
    rackFrameGeo.dispose();

    for (const sgn of [-1, 1]) {
        const hGeo = makeTaperedTube([
            [sgn * 0.07 * S, 0, 0],
            [sgn * 0.14 * S, 0.06 * S, -0.04 * S],
            [sgn * 0.17 * S, 0.15 * S, -0.02 * S]
        ], [0.024 * S, 0.017 * S, 0.005 * S], 10, 8);
        const backHorn = makeMesh(`back_trophy_horn_${sgn > 0 ? 'l' : 'r'}`, hGeo, matBone);
        backHorn.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.68), backZ - 0.018 * S);
        trunk.upperTorsoHost.add(backHorn);
        hGeo.dispose();
    }

    const corePivot = makeBonePivot('core_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.62), backZ - 0.032 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 8, spinAxis: 'z', bobAmpMeters: 0.0, bobHz: 0 }
    });
    const runeGeo = makeLatheProfile([[0, -0.036 * S], [0.034 * S, -0.010 * S], [0.034 * S, 0.010 * S], [0, 0.036 * S]], 6);
    const runeCore = markNamedPart(makeMesh('back_totem_core', runeGeo, matGem, false));
    runeCore.rotation.x = Math.PI * 0.5;
    corePivot.add(runeCore);
    runeGeo.dispose();

    const rNeck = 0.070 * S;
    const neckGeo = new THREE.CylinderGeometry(rNeck * 0.92, rNeck * 1.08, 0.12 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const collarPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        collarPts.push([Math.cos(a) * (rNeck + 0.016 * S), 0, Math.sin(a) * (rNeck + 0.016 * S)]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.018 * S, 16, 8, { closed: true });
    const neckCollar = makeMesh('neck_bone_collar', collarGeo, matLeather);
    neckCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.008 * S), 0);
    trunk.upperTorsoHost.add(neckCollar);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.062 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit',
            highlightStyle: 'single', showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const bInner = evalVinylHeadPoint(L.headH, sgn * 7, 10, 0.008 * S);
        const bOuter = evalVinylHeadPoint(L.headH, sgn * 32, 16, 0.006 * S);
        const browGeo = makeTaperedTube([
            [bInner[0], bInner[1] + L.headH * 0.46, bInner[2]],
            [bOuter[0], bOuter[1] + L.headH * 0.46, bOuter[2]]
        ], [0.019 * S, 0.013 * S], 8, 8);
        trunk.headPivot.add(makeMesh(`ogre_brow_${sgn > 0 ? 'l' : 'r'}`, browGeo, matSkin));
        browGeo.dispose();

        const earBase = evalVinylHeadPoint(L.headH, sgn * 90, -2, -0.010 * S);
        const earPivot = makeBonePivot(`ear_${sgn > 0 ? 'l' : 'r'}_pivot`, trunk.headPivot, [earBase[0], earBase[1] + L.headH * 0.46, earBase[2]], {
            role: 'ear_twitch', order: 'XYZ', axes: ['z', 'y'],
            limitsDeg: { z: [-18, 18], y: [-15, 15] }
        });
        const earGeo = makeTaperedTube([
            [0, 0, 0], [sgn * 0.042 * S, 0.018 * S, -0.010 * S], [sgn * 0.078 * S, 0.042 * S, -0.022 * S]
        ], [0.024 * S, 0.018 * S, 0.005 * S], 8, 8, { profile: 'ribbon', aspect: 1.4, normalHint: [0, 1, 0] });
        earPivot.add(markNamedPart(makeMesh(`ogre_ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, matSkin)));
        earGeo.dispose();

        if (sgn > 0) {
            const ringPts = [];
            for (let k = 0; k < 10; k++) {
                const a = (k / 10) * Math.PI * 2;
                ringPts.push([0.048 * S + Math.cos(a) * 0.018 * S, -0.006 * S + Math.sin(a) * 0.018 * S, -0.008 * S]);
            }
            const earRingGeo = makeTaperedTube(ringPts, 0.0045 * S, 12, 6, { closed: true });
            earPivot.add(makeMesh('ogre_ear_ring_l', earRingGeo, matBrass, false));
            earRingGeo.dispose();
        }
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matSkin, nose: matSkin, lip: matLeather, oralCavity: matDark, teeth: matBone, tongue: matCloth
    }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle,
        mouthStyle: roleProfile.mouthStyle,
        accentColor: gemHex
    });

    if (headgearStyle === 'mohawk') {
        const mohawk = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBrass });
        mohawk.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(mohawk.group);
    } else if (headgearStyle === 'horned_helm') {
        const helmCfg = { style: 'open_face', faceOpenHalfWDeg: 62, crownExpand: 1.10, sideExpand: 1.09, wallThick: 0.022 * S, browOverhang: 0.022 * S };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('ogre_horned_helm', helmGeo, matIron));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        underHair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(underHair.group);

        for (const sgn of [-1, 1]) {
            const hBase = evalVinylHeadPoint(L.headH, sgn * 72, 36, 0.018 * S);
            const isChipped = sgn < 0;
            const hornPts = isChipped
                ? [[0, 0, 0], [sgn * 0.068 * S, 0.035 * S, 0.015 * S], [sgn * 0.105 * S, 0.088 * S, 0.032 * S]]
                : [[0, 0, 0], [sgn * 0.078 * S, 0.042 * S, 0.018 * S], [sgn * 0.135 * S, 0.128 * S, 0.052 * S], [sgn * 0.118 * S, 0.195 * S, 0.075 * S]];
            const hornRadii = isChipped ? [0.030 * S, 0.022 * S, 0.014 * S] : [0.030 * S, 0.023 * S, 0.014 * S, 0.005 * S];
            const hGeo = makeTaperedTube(hornPts, hornRadii, 12, 10);
            const hornMesh = makeMesh(`helm_horn_${sgn > 0 ? 'l' : 'r'}`, hGeo, matBone);
            hornMesh.position.set(hBase[0], hBase[1] + L.headH * 0.46, hBase[2]);
            trunk.headPivot.add(hornMesh);
            hGeo.dispose();
        }
    } else {
        const topknot = buildStylizedHairstyle(L.headH, 'topknot', matHair, { claspMat: matBrass });
        topknot.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(topknot.group);

        const bandPts = [];
        for (let i = 0; i < 16; i++) {
            const az = (i / 16) * 360 - 180;
            const pt = evalVinylHeadPoint(L.headH, az, 26, 0.010 * S);
            bandPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.016 * S, 20, 8, { closed: true, profile: 'strap', aspect: 1.5, normalHint: [0, 1, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('ogre_iron_band', bandGeo, matIron)));
        bandGeo.dispose();

        const bossPt = evalVinylHeadPoint(L.headH, 0, 26, 0.020 * S);
        const bossGeo = makeRoundedBox(0.054 * S, 0.048 * S, 0.022 * S, 0.008 * S, 2, 2.5);
        const bossMesh = makeMesh('iron_band_boss', bossGeo, matBrass, false);
        bossMesh.position.set(bossPt[0], bossPt[1] + L.headH * 0.46, bossPt[2]);
        trunk.headPivot.add(bossMesh);
        bossGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.072 * S, rJoint: 0.060 * S, rEnd: 0.052 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matIron)));
        bracerGeo.dispose();

        const bSpikeGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.009 * S, 0.018 * S], [0, 0.032 * S]], 8);
        const bSpike = makeMesh(`bracer_spike_${side}`, bSpikeGeo, matBrass, false);
        bSpike.position.set(sgn * 0.062 * S, -L.lowerArmLen * 0.46, 0.010 * S);
        bSpike.rotation.z = -sgn * Math.PI * 0.5;
        arm.lowerAttachFrame.add(bSpike);
        bSpikeGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S * 1.12
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = makeBonePivot(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.14 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.15 * S, 0.026 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.15 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.026 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const spGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.014 * S, 0.036 * S], [0, 0.072 * S]], 8);
                for (const zOff of [-0.032 * S, 0.032 * S]) {
                    const sp = makeMesh(`pauldron_spike_${side}_${zOff > 0 ? 'f' : 'b'}`, spGeo, matBone);
                    sp.position.set(sgn * (pW * 0.42), 0.056 * S, zOff);
                    sp.rotation.z = -sgn * 0.46;
                    pPivot.add(sp);
                }
                spGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.082 * S, rJoint: 0.068 * S, rEnd: 0.056 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = makeCurvedPatch(0.088 * S, 0.082 * S, 0.018 * S, 3.2, 2.0, { oval: 0.78 });
        const kneePlate = makeMesh(`knee_guard_${side}`, kneeGeo, matIron);
        kneePlate.position.set(0, -0.020 * S, 0.064 * S);
        leg.lowerAttachFrame.add(kneePlate);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matDark, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.5 + 0.054 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, 0, 0.14 * S], [0, 0, 0], {
            accepts: ['vfx_breath']
        });
    }
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.025 * S, 0.02 * S, -0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_ogre_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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