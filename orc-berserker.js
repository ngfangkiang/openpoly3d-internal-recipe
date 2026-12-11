// Asset: orc_berserker | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Orc Berserker with articulated jaw/tusks, ear pivots, tiered asymmetric pauldrons, and back war-totem.

export const meta = {
    id: 'orc_berserker',
    name: 'Orc Berserker',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'berserker_rage'],
    sceneTags: ['character', 'orc', 'berserker', 'fantasy', 'monster', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ironhide_clan', options: ['ironhide_clan', 'bloodfang_raider', 'ash_berserker'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.24, min: 1.06, max: 1.36, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'mohawk_topknot', options: ['mohawk_topknot', 'iron_jaw_helm', 'war_horn_crown'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ironhide Berserker', values: { colorway: 'ironhide_clan', accentColor: '', buildWidth: 1.24, pauldronsTier: 2, headgearStyle: 'mohawk_topknot', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Raider', values: { colorway: 'ironhide_clan', accentColor: '', buildWidth: 1.06, pauldronsTier: 1, headgearStyle: 'mohawk_topknot', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Warchief Juggernaut', values: { colorway: 'bloodfang_raider', accentColor: '', buildWidth: 1.36, pauldronsTier: 3, headgearStyle: 'war_horn_crown', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Bloodrage Fury', values: { colorway: 'ash_berserker', accentColor: '#FF3B6B', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'iron_jaw_helm', nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Ironhelm Marauder', values: { colorway: 'bloodfang_raider', accentColor: '#FF9E2C', buildWidth: 1.18, pauldronsTier: 2, headgearStyle: 'iron_jaw_helm', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['orc_war_cleaver', 'spiked_iron_pauldron', 'warband_totem_banner', 'orc_raider_wolf'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeSubdividedSheet,
        makeLatheProfile, makeHelmetShell, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        mountPivotAtLocal, makeBonePivot, bindAutoSkinByAxis,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ironhide_clan', 'bloodfang_raider', 'ash_berserker'], 'ironhide_clan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.06, 1.36, 1.24);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['mohawk_topknot', 'iron_jaw_helm', 'war_horn_crown'], 'mohawk_topknot');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        ironhide_clan: { skin: '#5B8A4E', cloth: '#A8323B', leather: '#5A3A22', metal: '#3A414A', brass: '#D4A24C', bone: '#E6DCC8', hair: '#262A34', rage: '#FF9E2C', paint: '#C93B4B' },
        bloodfang_raider: { skin: '#4E7A48', cloth: '#C93B4B', leather: '#4B2E1E', metal: '#4A4F58', brass: '#C8923C', bone: '#ECE2CE', hair: '#2A2220', rage: '#FF3B6B', paint: '#E6DCC8' },
        ash_berserker: { skin: '#68756C', cloth: '#7A2E3A', leather: '#3A322E', metal: '#2E333B', brass: '#B8985A', bone: '#DED6C6', hair: '#232732', rage: '#00E5FF', paint: '#FF3B6B' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.ironhide_clan;
    const rageHex = resolveHex(accentColor, pal.rage);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.224 * S,
        headRz: 0.208 * S,
        headCenterY: 0.42 * S * 0.46,
        torsoH: 0.45 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.26 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.202 * S * buildWidth,
        upperArmLen: 0.23 * S,
        lowerArmLen: 0.22 * S,
        hipSpreadX: 0.10 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.046 * S,
        rArmTop: 0.068 * S,
        rArmJoint: 0.056 * S,
        rArmEnd: 0.048 * S,
        rLegTop: 0.076 * S,
        rLegJoint: 0.062 * S,
        rLegEnd: 0.052 * S,
        pauldronsTier
    });

    const matSkin = makeMat('mat_orc_skin', 'organic_skin', { color: pal.skin, roughness: 0.46, metalness: 0.02 });
    const matCloth = makeMat('mat_orc_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_orc_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_orc_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.25 });
    const matBrass = makeMat('mat_orc_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matBone = makeMat('mat_orc_bone', 'stone_mineral', { color: pal.bone, roughness: 0.62, metalness: 0.03, microKind: 'horn_bone' });
    const matHair = makeMat('mat_orc_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matRage = makeMat('mat_orc_rage', 'emissive_core', {
        color: rageHex, roughness: 0.14, metalness: 0.10,
        emissive: rageHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: rageHex, dayEmissiveIntensity: 0.22,
        nightEmissive: rageHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalChestPaint = makeCanvasDecal('decal_orc_warpaint', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.paint;
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.22);
        ctx.lineTo(w * 0.42, h * 0.34);
        ctx.lineTo(w * 0.36, h * 0.48);
        ctx.lineTo(w * 0.14, h * 0.36);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.52);
        ctx.lineTo(w * 0.46, h * 0.62);
        ctx.lineTo(w * 0.40, h * 0.76);
        ctx.lineTo(w * 0.18, h * 0.66);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#2B1B18';
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        ctx.moveTo(w * 0.56, h * 0.20);
        ctx.lineTo(w * 0.80, h * 0.78);
        ctx.stroke();
    }, { size: 256, roughness: 0.76, metalness: 0.02 });

    const decalClanShield = makeCanvasDecal('decal_clan_totem', (ctx, w, h) => {
        ctx.fillStyle = '#3A2418';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.cloth;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.18);
        ctx.lineTo(w * 0.74, h * 0.46);
        ctx.lineTo(w * 0.64, h * 0.78);
        ctx.lineTo(w * 0.36, h * 0.78);
        ctx.lineTo(w * 0.26, h * 0.46);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.bone;
        ctx.beginPath();
        ctx.moveTo(w * 0.38, h * 0.64);
        ctx.lineTo(w * 0.30, h * 0.38);
        ctx.lineTo(w * 0.44, h * 0.56);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(w * 0.62, h * 0.64);
        ctx.lineTo(w * 0.70, h * 0.38);
        ctx.lineTo(w * 0.56, h * 0.56);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.64, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ironhide_clan;
        const g = rHex(applied.accentColor, p.rage);
        if (matByName.mat_orc_skin) matByName.mat_orc_skin.color.set(p.skin);
        if (matByName.mat_orc_cloth) matByName.mat_orc_cloth.color.set(p.cloth);
        if (matByName.mat_orc_leather) matByName.mat_orc_leather.color.set(p.leather);
        if (matByName.mat_orc_metal) matByName.mat_orc_metal.color.set(p.metal);
        if (matByName.mat_orc_brass) matByName.mat_orc_brass.color.set(p.brass);
        if (matByName.mat_orc_bone) matByName.mat_orc_bone.color.set(p.bone);
        if (matByName.mat_orc_hair) matByName.mat_orc_hair.color.set(p.hair);
        if (matByName.mat_orc_rage) {
            matByName.mat_orc_rage.color.set(g);
            setDayEmissive(matByName.mat_orc_rage, g, 0.22);
            setNightEmissive(matByName.mat_orc_rage, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth,
        chestRx: L.torsoW * 0.5,
        chestRz: L.torsoD * 0.5,
        waistTuck: 0.14
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + L.rLegTop * 1.35);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.22 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.15 * S, pelvisD, 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matLeather));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('orc_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    mountSurfaceDecal('orc_chest_warpaint', torsoMesh, decalChestPaint, [0.16 * S, 0.14 * S], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0.02 * S, 0.06 * S], conformToSurface: 'auto', parent: trunk.torsoPivot
    });

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, 0.15 * S, { overOuterGarment: true, thickness: 0.020 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('orc_war_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const beltTrimGeo = makeConformedGarmentShell(torsoSpec, 0.08 * S, 0.11 * S, { isTrimBand: true, thickness: 0.012 * S });
    trunk.torsoPivot.add(makeMesh('orc_belt_iron_band', beltTrimGeo, matMetal));
    beltTrimGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.006 * S);
    const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.076 * S, 0.028 * S, 0.012 * S, 2, 2.3), 0.14);
    const buckleFrame = markNamedPart(makeMesh('orc_belt_buckle', buckleFrameGeo, matMetal));
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.032 * S, 0.032 * S, 0.018 * S, 0.008 * S, 2, 2.2);
    const buckleGem = makeMesh('orc_belt_gem', buckleGemGeo, matRage, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.014 * S);
    buckleGem.rotation.z = Math.PI * 0.25;
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    for (const angDeg of [-62, -36, 36, 62]) {
        const studPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, (angDeg * Math.PI) / 180, 0.006 * S);
        const studGeo = new THREE.CylinderGeometry(0.011 * S, 0.014 * S, 0.016 * S, 8);
        const stud = makeMesh(`belt_stud_${angDeg > 0 ? 'l' : 'r'}_${Math.abs(angDeg)}`, studGeo, matBrass, false);
        stud.position.set(studPos[0], studPos[1], studPos[2]);
        stud.rotation.set(Math.PI * 0.5, 0, -(angDeg * Math.PI) / 180);
        trunk.torsoPivot.add(stud);
        studGeo.dispose();
    }

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, -Math.PI * 0.44, 0.016 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.086 * S, 0.056 * S, 0.014 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('hip_trophy_pouch_r', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1] - 0.01 * S, pouchPos[2]);
    pouchMesh.rotation.set(0.08, -Math.PI * 0.44, 0.14);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.022 * S, 0.024 * S, 0.012 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp_r', pouchClaspGeo, matBrass, false);
    pouchClasp.position.set(pouchPos[0] - 0.032 * S, pouchPos[1] - 0.01 * S, pouchPos[2] + 0.008 * S);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const loinFrontGeo = makeSubdividedSheet(0.16 * S, 0.24 * S, 0.014 * S, {
        segX: 4, segY: 6, topWidthRatio: 0.92, bottomWidthRatio: 1.18, curveZ: 0.025 * S, wrapCurvX: 1.1, centered: false
    });
    const loinFront = markNamedPart(makeMesh('orc_loincloth_front', loinFrontGeo, matCloth));
    loinFront.position.set(0, 0.055 * S, pelvisD * 0.5 + 0.012 * S);
    trunk.hipsPivot.add(loinFront);
    loinFrontGeo.dispose();

    const tassetPivot = makeBonePivot('tasset_pivot', trunk.hipsPivot, [0, 0.055 * S, -(pelvisD * 0.5 + 0.014 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 38], z: [-18, 18] }
    });
    const loinBackGeo = makeSubdividedSheet(0.18 * S, 0.26 * S, 0.014 * S, {
        segX: 4, segY: 6, topWidthRatio: 0.92, bottomWidthRatio: 1.24, curveZ: -0.04 * S, wrapCurvX: -0.9, centered: false
    });
    const loinBackRig = bindAutoSkinByAxis('orc_loincloth_back', loinBackGeo, matCloth, {
        boneCount: 2, bonePrefix: 'tasset', axis: 'y', invert: true, parent: tassetPivot
    });
    loinBackRig.mesh.receiveShadow = false;
    loinBackGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.55, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.10 * S, -1.15, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.012 * S, strapWidth: 0.054 * S, strapThick: 0.015 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('orc_bandolier_strap', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const u = 0.28 + i * 0.22;
        const yS = 0.14 * S + u * (L.torsoH * 0.72);
        const angS = -0.68 + u * 1.12;
        const sp = torsoSpec.evalOuterSurfaceAt(yS, angS, 0.022 * S);
        const rivetGeo = new THREE.CylinderGeometry(0.010 * S, 0.013 * S, 0.012 * S, 8);
        const rivet = makeMesh(`bandolier_stud_${i}`, rivetGeo, matBrass, false);
        rivet.position.set(sp[0], sp[1], sp[2]);
        rivet.rotation.set(Math.PI * 0.5, 0, -angS);
        trunk.torsoPivot.add(rivet);
        rivetGeo.dispose();
    }

    const backZ = -(L.torsoD * 0.5 + 0.026 * S);
    const backShieldGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.125 * S, 0.016 * S], [0.112 * S, 0.032 * S], [0, 0.036 * S]
    ], 16);
    const backShield = markNamedPart(makeMesh('back_war_totem_shield', backShieldGeo, matMetal));
    backShield.rotation.x = -Math.PI * 0.5;
    backShield.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.62), backZ);
    trunk.upperTorsoHost.add(backShield);
    backShieldGeo.dispose();

    mountSurfaceDecal('back_totem_emblem', backShield, decalClanShield, [0.19 * S, 0.19 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: backShield
    });

    for (const sgn of [-1, 1]) {
        const boneGeo = makeTaperedTube([
            [sgn * 0.03 * S, trunk.toUpperTorsoY(L.torsoH * 0.58), backZ - 0.012 * S],
            [sgn * 0.10 * S, trunk.toUpperTorsoY(L.torsoH * 0.78), backZ - 0.038 * S],
            [sgn * 0.14 * S, trunk.toUpperTorsoY(L.torsoH * 0.94), backZ - 0.052 * S]
        ], [0.022 * S, 0.016 * S, 0.005 * S], 10, 8);
        trunk.upperTorsoHost.add(makeMesh(`back_trophy_horn_${sgn > 0 ? 'l' : 'r'}`, boneGeo, matBone));
        boneGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.62), backZ - 0.038 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });
    const rageCrystalGeo = makeLatheProfile([
        [0, -0.028 * S], [0.022 * S, -0.004 * S], [0.026 * S, 0.008 * S], [0, 0.032 * S]
    ], 6);
    const rageCrystal = markNamedPart(makeMesh('back_rage_totem_core', rageCrystalGeo, matRage, false));
    corePivot.add(rageCrystal);
    rageCrystalGeo.dispose();

    const neckGeo = new THREE.CylinderGeometry(0.068 * S, 0.078 * S, 0.12 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const necklacePts = [];
    for (let i = 0; i <= 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        necklacePts.push([Math.sin(a) * 0.086 * S, trunk.toUpperTorsoY(L.torsoH - 0.006 * S) - Math.cos(a) * 0.016 * S, Math.cos(a) * 0.084 * S]);
    }
    const necklaceGeo = makeTaperedTube(necklacePts, 0.012 * S, 18, 6, { closed: true });
    trunk.upperTorsoHost.add(makeMesh('orc_fang_necklace', necklaceGeo, matLeather));
    necklaceGeo.dispose();

    for (const angDeg of [-32, -16, 0, 16, 32]) {
        const a = (angDeg * Math.PI) / 180;
        const fangGeo = makeLatheProfile([[0, 0], [0.009 * S, 0.004 * S], [0.005 * S, 0.024 * S], [0, 0.034 * S]], 6);
        const fang = makeMesh(`necklace_fang_${angDeg + 40}`, fangGeo, matBone, false);
        fang.position.set(Math.sin(a) * 0.090 * S, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), Math.cos(a) * 0.088 * S);
        fang.rotation.set(Math.PI + 0.25, a, 0);
        trunk.upperTorsoHost.add(fang);
        fangGeo.dispose();
    }

    const headMesh = markNamedPart(makeMesh('orc_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const headPt = (az, el, off = 0) => {
        const p = evalVinylHeadPoint(L.headH, az, el, off);
        return [p[0], p[1] + L.headCenterY, p[2]];
    };

    const rEye = 0.062 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: rageHex, pupilShape: 'slit', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const browGeo = makeTaperedTube([
            headPt(sgn * 8, 10, 0.010 * S),
            headPt(sgn * 20, 15, 0.014 * S),
            headPt(sgn * 34, 13, 0.006 * S)
        ], [0.014 * S, 0.018 * S, 0.010 * S], 8, 8);
        trunk.headPivot.add(makeMesh(`orc_brow_ridge_${sgn > 0 ? 'l' : 'r'}`, browGeo, matSkin));
        browGeo.dispose();
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin, teeth: matBone }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle,
        mouthStyle: roleProfile.mouthStyle
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earRoot = headPt(sgn * 90, -2, -0.014 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, earRoot, {
            role: 'ear_twitch', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-20, 20], z: [-18, 18] }
        });
        const earGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.048 * S, 0.018 * S, -0.016 * S],
            [sgn * 0.095 * S, 0.042 * S, -0.036 * S]
        ], [0.024 * S, 0.016 * S, 0.005 * S], 8, 8, { profile: 'blade_lock', widthHint: [0, 1, 0] });
        earPivot.add(markNamedPart(makeMesh(`orc_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();

        if (side === 'l') {
            const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
            const earRing = makeMesh('orc_ear_ring_l', ringGeo, matBrass, false);
            earRing.position.set(sgn * 0.052 * S, 0.006 * S, -0.016 * S);
            earRing.rotation.y = Math.PI * 0.35;
            earPivot.add(earRing);
            ringGeo.dispose();
        }
    }

    if (headgearStyle === 'mohawk_topknot') {
        const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBrass });
        hair.group.position.set(0, L.headCenterY, 0);
        trunk.headPivot.add(hair.group);

        const browBandPts = [];
        for (let i = -5; i <= 5; i++) {
            browBandPts.push(headPt(i * 22, 24 + Math.abs(i) * 1.2, 0.008 * S));
        }
        const browBandGeo = makeTaperedTube(browBandPts, 0.012 * S, 16, 6, { profile: 'strap' });
        trunk.headPivot.add(makeMesh('orc_war_headband', browBandGeo, matLeather));
        browBandGeo.dispose();
    } else if (headgearStyle === 'iron_jaw_helm') {
        const hairUnder = buildStylizedHairstyle(L.headH, 'topknot', matHair, { underHelmet: true, claspMat: matBrass });
        hairUnder.group.position.set(0, L.headCenterY, 0);
        trunk.headPivot.add(hairUnder.group);

        const helmGeo = makeHelmetShell(L.headH, {
            style: 'combat_helm', expand: 1.07, faceOpenHalfWDeg: 56,
            browOverhang: 0.022 * S, crownRidge: 0.020 * S, cheekDropDeg: 18
        });
        const helmMesh = markNamedPart(makeMesh('orc_iron_helm', helmGeo, matMetal));
        helmMesh.position.set(0, L.headCenterY, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const browGemPt = headPt(0, 34, 0.030 * S);
        const browGemGeo = makeRoundedBox(0.026 * S, 0.032 * S, 0.016 * S, 0.006 * S, 2, 2.2);
        const browGem = makeMesh('orc_helm_rune_gem', browGemGeo, matRage, false);
        browGem.position.set(browGemPt[0], browGemPt[1], browGemPt[2]);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();
    } else {
        const hairUnder = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { underHelmet: true, hasTail: true, claspMat: matBrass });
        hairUnder.group.position.set(0, L.headCenterY, 0);
        trunk.headPivot.add(hairUnder.group);

        const crownGeo = makeHelmetShell(L.headH, {
            style: 'dome_helm', expand: 1.06, frontCutRatio: 0.16, crownRidge: 0.018 * S
        });
        const crownMesh = markNamedPart(makeMesh('orc_war_crown', crownGeo, matMetal));
        crownMesh.position.set(0, L.headCenterY, 0);
        trunk.headPivot.add(crownMesh);
        crownGeo.dispose();

        const hornLRoot = headPt(56, 36, 0.010 * S);
        const hornLGeo = makeTaperedTube([
            hornLRoot,
            [hornLRoot[0] + 0.085 * S, hornLRoot[1] + 0.032 * S, hornLRoot[2] + 0.018 * S],
            [hornLRoot[0] + 0.125 * S, hornLRoot[1] + 0.118 * S, hornLRoot[2] + 0.048 * S]
        ], [0.030 * S, 0.020 * S, 0.006 * S], 12, 8);
        trunk.headPivot.add(markNamedPart(makeMesh('orc_crown_horn_l', hornLGeo, matBone)));
        hornLGeo.dispose();

        const hornRRoot = headPt(-56, 36, 0.010 * S);
        const hornRGeo = makeTaperedTube([
            hornRRoot,
            [hornRRoot[0] - 0.072 * S, hornRRoot[1] + 0.024 * S, hornRRoot[2] + 0.014 * S],
            [hornRRoot[0] - 0.095 * S, hornRRoot[1] + 0.062 * S, hornRRoot[2] + 0.022 * S]
        ], [0.030 * S, 0.022 * S, 0.016 * S], 10, 8);
        trunk.headPivot.add(markNamedPart(makeMesh('orc_crown_horn_broken_r', hornRGeo, matBone)));
        hornRGeo.dispose();

        const repairBandGeo = new THREE.CylinderGeometry(0.025 * S, 0.027 * S, 0.024 * S, 10);
        const repairBand = makeMesh('orc_horn_iron_band_r', repairBandGeo, matBrass, false);
        repairBand.position.set(hornRRoot[0] - 0.045 * S, hornRRoot[1] + 0.014 * S, hornRRoot[2] + 0.008 * S);
        repairBand.rotation.z = Math.PI * 0.42;
        trunk.headPivot.add(repairBand);
        repairBandGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: L.rArmTop, rJoint: L.rArmJoint, rEnd: L.rArmEnd,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.84,
            clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
        });
        const bracer = markNamedPart(makeMesh(`orc_bracer_${side}`, bracerGeo, matMetal));
        arm.lowerAttachFrame.add(bracer);
        bracerGeo.dispose();

        for (let k = 0; k < 2; k++) {
            const spikeGeo = makeLatheProfile([[0, 0], [0.011 * S, 0.004 * S], [0, 0.032 * S]], 6);
            const spike = makeMesh(`bracer_spike_${side}_${k}`, spikeGeo, matBrass, false);
            spike.position.set(sgn * (L.rArmJoint + 0.014 * S), -(0.07 + k * 0.07) * S, 0);
            spike.rotation.z = -sgn * Math.PI * 0.5;
            arm.lowerAttachFrame.add(spike);
            spikeGeo.dispose();
        }

        if (side === 'l') {
            const bicepBandGeo = makeConformedLimbCuff(arm, {
                segment: 'upper', yStartFrac: 0.34, yEndFrac: 0.58,
                clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
            });
            arm.upperAttachFrame.add(makeMesh('orc_bicep_band_l', bicepBandGeo, matBrass));
            bicepBandGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S * 1.06
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const isHeroSide = side === 'l' || pauldronsTier === 3;
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.018 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.040 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });

            const pW = (isHeroSide ? 0.165 : 0.125) * S * (0.90 + pauldronsTier * 0.08);
            const pH = (isHeroSide ? 0.175 : 0.135) * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.026 * S, 2.6 / Math.max(0.05, pW), 1.5 / Math.max(0.05, pH), { oval: 0.78 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`orc_pauldron_${side}`, pGeo, isHeroSide ? matMetal : matLeather));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (isHeroSide) {
                const spikeCount = pauldronsTier === 3 ? 3 : 2;
                for (let j = 0; j < spikeCount; j++) {
                    const zOff = (j - (spikeCount - 1) * 0.5) * 0.052 * S;
                    const pSpikeGeo = makeLatheProfile([[0, 0], [0.016 * S, 0.005 * S], [0.008 * S, 0.044 * S], [0, 0.068 * S]], 7);
                    const pSpike = makeMesh(`pauldron_spike_${side}_${j}`, pSpikeGeo, pauldronsTier === 3 ? matBone : matBrass);
                    pSpike.position.set(sgn * (pW * 0.42), 0.048 * S, zOff);
                    pSpike.rotation.set(zOff * 2.2, 0, -sgn * 0.56);
                    pPivot.add(pSpike);
                    pSpikeGeo.dispose();
                }
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: L.rLegTop, rJoint: L.rLegJoint, rEnd: L.rLegEnd,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.10, yEndFrac: 0.52,
            clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(markNamedPart(makeMesh(`orc_greave_${side}`, greaveGeo, matMetal)));
        greaveGeo.dispose();

        const kneeBossGeo = makeRoundedBox(0.056 * S, 0.052 * S, 0.028 * S, 0.014 * S, 2, 2.2);
        const kneeBoss = makeMesh(`orc_knee_guard_${side}`, kneeBossGeo, matBrass, false);
        kneeBoss.position.set(0, -0.024 * S, L.rLegJoint + 0.014 * S);
        leg.lowerAttachFrame.add(kneeBoss);
        kneeBossGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matMetal, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), -(L.torsoD * 0.5 + 0.064 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.52, 0.04 * S, -0.02 * S], [0.22, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });
    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, -0.012 * S, 0.088 * S], [0, 0, 0], {
            accepts: ['vfx_breath']
        });
    }

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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