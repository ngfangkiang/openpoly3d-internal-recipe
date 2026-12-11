// Asset: goblin_berserker | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi feral goblin berserker with articulated pointed ears, tusked jaw, spiked pauldrons & back trophy plate.
// Rig: biped_humanoid (11-joint / standard_15 tiered trunk + ear/pauldron/jaw/kilt/core extensions).

export const meta = {
    id: 'goblin_berserker',
    name: 'Goblin Berserker',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'goblin', 'orc', 'berserker', 'fantasy', 'monster', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moss_raider', options: ['moss_raider', 'crimson_fury', 'ash_warlord'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.94, max: 1.28, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'mohawk', options: ['mohawk', 'war_helm', 'horned_band'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Moss Raider',
            values: { colorway: 'moss_raider', accentColor: '', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'mohawk', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Lean Skirmisher',
            values: { colorway: 'moss_raider', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'mohawk', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Ash Warlord',
            values: { colorway: 'ash_warlord', accentColor: '', buildWidth: 1.28, pauldronsTier: 3, headgearStyle: 'war_helm', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Bloodmoon Fury',
            values: { colorway: 'crimson_fury', accentColor: '#FF3B6B', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'horned_band', nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Ironclad Raider',
            values: { colorway: 'crimson_fury', accentColor: '#FF9E2C', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'war_helm', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['goblin_cleaver_axe', 'spiked_war_buckler', 'tribal_war_banner', 'dungeon_brazier_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, mountPivotAtLocal, makeBonePivot, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moss_raider', 'crimson_fury', 'ash_warlord'], 'moss_raider');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.28, 1.12);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['mohawk', 'war_helm', 'horned_band'], 'mohawk');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        moss_raider: {
            skin: '#6B9E4A', cloth: '#B83A3E', leather: '#5A3A22', iron: '#434A54',
            brass: '#D4A24C', hair: '#2B2624', bone: '#E6DCC8', gem: '#FF9E2C'
        },
        crimson_fury: {
            skin: '#8C5242', cloth: '#9E2A38', leather: '#422B20', iron: '#3A414A',
            brass: '#DC9A42', hair: '#242228', bone: '#EFE5D0', gem: '#FF3B6B'
        },
        ash_warlord: {
            skin: '#6F7D6E', cloth: '#543A66', leather: '#3B302A', iron: '#525B68',
            brass: '#C9A85B', hair: '#2C313A', bone: '#DDD5C5', gem: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.moss_raider;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.35 * S * buildWidth, torsoD: 0.25 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        earLen: 0.24 * S, rEarBase: 0.034 * S,
        backDiscDia: 0.21 * S, backDiscThick: 0.026 * S
    });

    const matSkin = makeMat('mat_char_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matCloth = makeMat('mat_char_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_char_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matIron = makeMat('mat_char_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.25 });
    const matBrass = makeMat('mat_char_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_char_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matBone = makeMat('mat_char_bone', 'primary_surface', { color: pal.bone, roughness: 0.56, metalness: 0.02, microKind: 'horn_bone' });
    const matGem = makeMat('mat_char_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_goblin_crest_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx2d.fillStyle = '#2B2420';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = w * 0.055;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.cloth;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - r * 0.62);
        ctx2d.lineTo(cx + r * 0.44, cy + r * 0.08);
        ctx2d.lineTo(cx + r * 0.24, cy + r * 0.54);
        ctx2d.lineTo(cx - r * 0.24, cy + r * 0.54);
        ctx2d.lineTo(cx - r * 0.44, cy + r * 0.08);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.bone;
        ctx2d.beginPath();
        ctx2d.arc(cx - r * 0.16, cy - r * 0.04, r * 0.11, 0, Math.PI * 2);
        ctx2d.arc(cx + r * 0.16, cy - r * 0.04, r * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.bone;
        ctx2d.lineWidth = w * 0.04;
        ctx2d.beginPath();
        ctx2d.moveTo(cx - r * 0.22, cy + r * 0.30);
        ctx2d.lineTo(cx - r * 0.12, cy + r * 0.16);
        ctx2d.lineTo(cx, cy + r * 0.30);
        ctx2d.lineTo(cx + r * 0.12, cy + r * 0.16);
        ctx2d.lineTo(cx + r * 0.22, cy + r * 0.30);
        ctx2d.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.55, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moss_raider;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_char_skin) matByName.mat_char_skin.color.set(p.skin);
        if (matByName.mat_char_cloth) matByName.mat_char_cloth.color.set(p.cloth);
        if (matByName.mat_char_leather) matByName.mat_char_leather.color.set(p.leather);
        if (matByName.mat_char_iron) matByName.mat_char_iron.color.set(p.iron);
        if (matByName.mat_char_brass) matByName.mat_char_brass.color.set(p.brass);
        if (matByName.mat_char_hair) matByName.mat_char_hair.color.set(p.hair);
        if (matByName.mat_char_bone) matByName.mat_char_bone.color.set(p.bone);
        if (matByName.mat_char_gem) {
            matByName.mat_char_gem.color.set(g);
            setDayEmissive(matByName.mat_char_gem, g, 0.28);
            setNightEmissive(matByName.mat_char_gem, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, L.torsoH * 0.90, {
        openFrontDeg: 112, clearance: 0.014 * S, thickness: 0.016 * S, lapelFlare: 0.014 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_war_vest', vestGeo, matLeather)));
    vestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.045 * S, 0.14 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_war_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.064 * S, 0.026 * S, 0.010 * S, 2, 2.4), 0.12);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matIron);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const bucklePinGeo = makeRoundedBox(0.036 * S, 0.030 * S, 0.018 * S, 0.006 * S, 2, 2.5);
    const bucklePin = makeMesh('belt_buckle_pin', bucklePinGeo, matBrass, false);
    bucklePin.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(bucklePin);
    bucklePinGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const [idx, ang] of [-0.62, -0.34, 0.34, 0.62].entries()) {
        const sp = torsoSpec.evalOuterSurfaceAt(0.095 * S, ang, 0.003 * S);
        const stud = makeMesh(`belt_stud_${idx}`, studGeo, matBrass, false);
        stud.position.set(sp[0], sp[1], sp[2]);
        trunk.torsoPivot.add(stud);
    }
    studGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.07 * S, Math.PI * 0.44, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.082 * S, 0.078 * S, 0.016 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('hip_trophy_pouch_l', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1] - 0.01 * S, pouchPos[2]);
    pouchMesh.rotation.z = 0.12;
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.062 * S, 0.034 * S, 0.084 * S, 0.010 * S, 2, 2.4);
    const pouchFlap = makeMesh('hip_pouch_flap_l', pouchFlapGeo, matCloth, false);
    pouchFlap.position.set(pouchPos[0] + 0.005 * S, pouchPos[1] + 0.024 * S, pouchPos[2]);
    pouchFlap.rotation.z = 0.12;
    trunk.torsoPivot.add(pouchFlap);
    pouchFlapGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.016 * S, 0.018 * S, 0.020 * S, 0.004 * S, 2, 2.5);
    const pouchClasp = makeMesh('hip_pouch_clasp_l', pouchClaspGeo, matBrass, false);
    pouchClasp.position.set(pouchPos[0] + 0.030 * S, pouchPos[1] + 0.010 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const bandStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, Math.PI * 0.36, 0.010 * S);
    const bandEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -Math.PI * 0.40, 0.010 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, bandStart, bandEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.018 * S, strapWidth: 0.056 * S, strapThick: 0.014 * S
    });
    const bandolierMesh = markNamedPart(makeMesh('chest_bandolier', bandolierGeo, matLeather));
    trunk.torsoPivot.add(bandolierMesh);
    bandolierGeo.dispose();

    const amuletPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.58, 0.04, 0.022 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [
        amuletPos[0], trunk.toUpperTorsoY(amuletPos[1]), amuletPos[2]
    ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const coreBezelGeo = makeLatheProfile([
        [0, -0.012 * S], [0.036 * S, -0.012 * S], [0.040 * S, 0], [0.034 * S, 0.012 * S], [0, 0.012 * S]
    ], 12);
    const coreBezel = makeMesh('rage_core_bezel', coreBezelGeo, matIron, false);
    coreBezel.rotation.x = Math.PI * 0.5;
    corePivot.add(coreBezel);
    coreBezelGeo.dispose();

    const coreGemGeo = makeLatheProfile([
        [0, -0.006 * S], [0.024 * S, 0.004 * S], [0.014 * S, 0.020 * S], [0, 0.026 * S]
    ], 8);
    const coreGem = markNamedPart(makeMesh('rage_core_gem', coreGemGeo, matGem, false));
    coreGem.rotation.x = Math.PI * 0.5;
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    const frontTabardGeo = makeSubdividedSheet(0.145 * S, 0.24 * S, 0.014 * S, {
        segX: 4, segY: 5, topWidthRatio: 0.84, bottomWidthRatio: 1.08, curveZ: 0.022 * S, wrapCurvX: -0.9, centered: false
    });
    const frontTabard = markNamedPart(makeMesh('loincloth_front', frontTabardGeo, matCloth));
    frontTabard.position.set(0, 0.045 * S, pelvisD * 0.5 + 0.014 * S);
    trunk.hipsPivot.add(frontTabard);
    frontTabardGeo.dispose();

    const kiltPivot = makeBonePivot('kilt_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.016 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-15, 42], z: [-18, 18] }
    });
    const kiltGeo = makeSubdividedSheet(0.18 * S, 0.26 * S, 0.014 * S, {
        segX: 5, segY: 6, topWidthRatio: 0.86, bottomWidthRatio: 1.15, curveZ: -0.045 * S, wrapCurvX: 1.15, centered: false
    });
    const kiltRig = bindAutoSkinByAxis('loincloth_back', kiltGeo, matCloth, {
        boneCount: 2, bonePrefix: 'kilt', axis: 'y', invert: true, parent: kiltPivot, ignoreGroundAlign: true
    });
    kiltRig.mesh.receiveShadow = false;
    for (const kb of kiltRig.bones) {
        registerJoint(kb, {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-12, 35], z: [-15, 15] }
        });
    }
    kiltGeo.dispose();

    const backPlateZ = -(L.torsoD * 0.5 + 0.040 * S);
    const backPlateY = trunk.toUpperTorsoY(L.torsoH * 0.58);
    const rBackDisc = L.backDiscDia * 0.5;
    const backDiscGeo = makeLatheProfile([
        [0, -L.backDiscThick * 0.5], [rBackDisc * 0.94, -L.backDiscThick * 0.5],
        [rBackDisc, -L.backDiscThick * 0.25], [rBackDisc, L.backDiscThick * 0.25],
        [rBackDisc * 0.94, L.backDiscThick * 0.5], [0, L.backDiscThick * 0.5]
    ], 18);
    const backDiscMesh = markNamedPart(makeMesh('back_trophy_plate', backDiscGeo, matIron));
    backDiscMesh.rotation.x = Math.PI * 0.5;
    backDiscMesh.position.set(0, backPlateY, backPlateZ);
    trunk.upperTorsoHost.add(backDiscMesh);
    backDiscGeo.dispose();

    const crestDia = L.backDiscDia * 0.84;
    mountSurfaceDecal('back_crest_decal', backDiscMesh, matCrestDecal, [crestDia, crestDia], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    const trophySpikeGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0.004 * S], [0.013 * S, 0.065 * S], [0.005 * S, 0.135 * S], [0, 0.155 * S]
    ], 8);
    for (const [idx, sgn] of [-1, 1].entries()) {
        const spk = makeMesh(`back_bone_trophy_${idx}`, trophySpikeGeo, matBone);
        spk.position.set(sgn * (rBackDisc * 0.55), backPlateY + rBackDisc * 0.48, backPlateZ + 0.008 * S);
        spk.rotation.set(-0.22, 0, -sgn * 0.52);
        trunk.upperTorsoHost.add(spk);
    }
    trophySpikeGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.058 * S, 0.066 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarRingGeo = makeLatheProfile([
        [0.066 * S, -0.014 * S], [0.092 * S, -0.012 * S], [0.094 * S, 0.012 * S], [0.066 * S, 0.014 * S], [0.066 * S, -0.014 * S]
    ], 16);
    const collarRing = makeMesh('neck_fang_collar', collarRingGeo, matLeather);
    collarRing.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.005 * S), 0.004 * S);
    trunk.upperTorsoHost.add(collarRing);
    collarRingGeo.dispose();

    const fangCharmGeo = makeLatheProfile([
        [0, 0], [0.010 * S, -0.004 * S], [0.007 * S, -0.028 * S], [0, -0.044 * S]
    ], 7);
    for (const [idx, ang] of [-0.42, 0, 0.42].entries()) {
        const fc = makeMesh(`collar_fang_${idx}`, fangCharmGeo, matBone, false);
        fc.position.set(Math.sin(ang) * 0.088 * S, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), Math.cos(ang) * 0.088 * S + 0.004 * S);
        fc.rotation.set(0.28, ang, 0);
        trunk.upperTorsoHost.add(fc);
    }
    fangCharmGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
        const browGeo = makeRoundedBox(0.062 * S, 0.018 * S, 0.020 * S, 0.006 * S, 2, 2.3);
        const browMesh = makeMesh(`brow_ridge_${sgn > 0 ? 'l' : 'r'}`, browGeo, matSkin, false);
        const bp = evalVinylHeadPoint(L.headH, sgn * 22, 10, 0.004 * S);
        browMesh.position.set(bp[0], L.headH * 0.46 + bp[1], bp[2]);
        browMesh.rotation.set(0.10, sgn * 0.28, -sgn * 0.24);
        trunk.headPivot.add(browMesh);
        browGeo.dispose();
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin, teeth: matBone }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle === 'feral_snout' ? 'feral_snout' : 'feral_snout',
        mouthStyle: 'tusked_jaw'
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 88, 2, -0.016 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [
            earAnchor[0], L.headH * 0.46 + earAnchor[1], earAnchor[2]
        ], {
            role: 'ear_twitch', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-24, 24], z: [-18, 22] }
        });
        const earOffset = makeOffsetGroup(earPivot, `ear_${side}_offset`, { rot: [0, -sgn * 0.22, sgn * 0.16] });
        const earPts = [
            [0, 0, 0],
            [sgn * L.earLen * 0.35, 0.022 * S, -0.012 * S],
            [sgn * L.earLen * 0.72, 0.056 * S, -0.032 * S],
            [sgn * L.earLen, 0.095 * S, -0.052 * S]
        ];
        const earGeo = makeTaperedTube(earPts, [L.rEarBase, L.rEarBase * 0.92, L.rEarBase * 0.56, 0.006 * S], 10, 10, {
            profile: 'blade_lock', aspect: 0.48, normalHint: [0, 0, 1]
        });
        earOffset.add(markNamedPart(makeMesh(`goblin_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();
        if (side === 'l') {
            const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 14);
            const ringMesh = makeMesh('ear_ring_l', ringGeo, matBrass, false);
            ringMesh.position.set(L.earLen * 0.48, 0.014 * S, -0.016 * S);
            ringMesh.rotation.set(0.15, 0.45, 0);
            earOffset.add(ringMesh);
            ringGeo.dispose();
        }
    }

    if (headgearStyle === 'mohawk') {
        const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBrass });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);
    } else if (headgearStyle === 'war_helm') {
        const helmCfg = {
            style: 'combat_helm', expand: 1.07, wallThick: 0.016 * S,
            faceOpenHalfWDeg: 56, faceTopElevDeg: 22, chinGuard: false, browPeak: 0.020 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.14);
        const helmMesh = markNamedPart(makeMesh('goblin_war_helm', helmGeo, matIron));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const underHair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { underHelmet: true, hasTail: false });
        underHair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(underHair.group);

        const crownSpikeGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0.005 * S], [0.012 * S, 0.055 * S], [0, 0.095 * S]
        ], 8);
        const crownSpike = makeMesh('helm_crown_spike', crownSpikeGeo, matBrass);
        crownSpike.position.set(0, L.headH * 0.96, 0.01 * S);
        trunk.headPivot.add(crownSpike);
        crownSpikeGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const hBase = evalVinylHeadPoint(L.headH, sgn * 52, 34, 0.014 * S);
            const isBroken = side === 'r';
            const hornPts = isBroken
                ? [
                    [hBase[0], L.headH * 0.46 + hBase[1], hBase[2]],
                    [hBase[0] + sgn * 0.055 * S, L.headH * 0.46 + hBase[1] + 0.032 * S, hBase[2] + 0.015 * S]
                ]
                : [
                    [hBase[0], L.headH * 0.46 + hBase[1], hBase[2]],
                    [hBase[0] + sgn * 0.068 * S, L.headH * 0.46 + hBase[1] + 0.035 * S, hBase[2] + 0.020 * S],
                    [hBase[0] + sgn * 0.105 * S, L.headH * 0.46 + hBase[1] + 0.095 * S, hBase[2] + 0.048 * S]
                ];
            const hornRadii = isBroken ? [0.024 * S, 0.016 * S] : [0.024 * S, 0.017 * S, 0.004 * S];
            const hornGeo = makeTaperedTube(hornPts, hornRadii, 8, 8);
            trunk.headPivot.add(markNamedPart(makeMesh(`helm_horn_${side}`, hornGeo, matBone)));
            hornGeo.dispose();
        }
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'topknot', matHair, { claspMat: matBrass });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const bandPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + (360 * i) / 16;
            const bp = evalVinylHeadPoint(L.headH, az, 24, 0.010 * S);
            bandPts.push([bp[0], L.headH * 0.46 + bp[1], bp[2]]);
        }
        const browBandGeo = makeTaperedTube(bandPts, 0.015 * S, 24, 8, { closed: true, profile: 'strap', aspect: 1.5 });
        trunk.headPivot.add(markNamedPart(makeMesh('war_brow_band', browBandGeo, matIron)));
        browBandGeo.dispose();

        const browGemPos = evalVinylHeadPoint(L.headH, 0, 24, 0.022 * S);
        const browGemGeo = makeRoundedBox(0.036 * S, 0.032 * S, 0.020 * S, 0.006 * S, 2, 2.4);
        const browGem = makeMesh('brow_band_gem', browGemGeo, matGem, false);
        browGem.position.set(browGemPos[0], L.headH * 0.46 + browGemPos[1], browGemPos[2]);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const hBase = evalVinylHeadPoint(L.headH, sgn * 44, 28, 0.008 * S);
            const hornPts = [
                [hBase[0], L.headH * 0.46 + hBase[1], hBase[2]],
                [hBase[0] + sgn * 0.055 * S, L.headH * 0.46 + hBase[1] + 0.045 * S, hBase[2] + 0.030 * S],
                [hBase[0] + sgn * 0.080 * S, L.headH * 0.46 + hBase[1] + 0.115 * S, hBase[2] + 0.055 * S]
            ];
            const hornGeo = makeTaperedTube(hornPts, [0.022 * S, 0.015 * S, 0.004 * S], 8, 8);
            trunk.headPivot.add(markNamedPart(makeMesh(`band_horn_${side}`, hornGeo, matBone)));
            hornGeo.dispose();
        }
    }

    const armSpikeGeo = makeLatheProfile([
        [0, 0], [0.012 * S, 0.003 * S], [0.007 * S, 0.028 * S], [0, 0.044 * S]
    ], 7);
    const pauldronSpikeGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0.004 * S], [0.010 * S, 0.044 * S], [0, 0.072 * S]
    ], 8);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.062 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bicepRingGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.42, yEndFrac: 0.62, clearance: 0.012 * S, flareTop: 0.005 * S, flareBot: 0.005 * S
        });
        arm.upperAttachFrame.add(makeMesh(`bicep_band_${side}`, bicepRingGeo, matIron));
        bicepRingGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.84, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`war_bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        for (const [idx, yFrac] of [0.35, 0.65].entries()) {
            const sp = makeMesh(`bracer_spike_${side}_${idx}`, armSpikeGeo, matIron, false);
            sp.position.set(sgn * 0.056 * S, -L.lowerArmLen * yFrac, 0);
            sp.rotation.z = -sgn * Math.PI * 0.5;
            arm.lowerAttachFrame.add(sp);
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1 && side === 'l') {
            const strapPadGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.11 * S, 0.11 * S, 0.018 * S, 2.4 / (0.11 * S), 1.4 / (0.11 * S), { oval: 0.72 }), 0.10);
            const strapPad = makeMesh('shoulder_guard_l', strapPadGeo, matLeather);
            strapPad.rotation.set(-Math.PI * 0.5, 0, -0.45);
            strapPad.position.set(L.shoulderHalfW + 0.018 * S, trunk.toUpperTorsoY(L.shoulderLocalY + 0.048 * S), 0);
            trunk.upperTorsoHost.add(strapPad);
            strapPadGeo.dispose();
        } else if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.135 * S * (0.90 + pauldronsTier * 0.06);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.74 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const spikeOffsets = pauldronsTier >= 3 ? [-0.032 * S, 0, 0.032 * S] : [0];
            for (const [sIdx, zOff] of spikeOffsets.entries()) {
                const pSpike = makeMesh(`pauldron_spike_${side}_${sIdx}`, pauldronSpikeGeo, sIdx === 0 && pauldronsTier >= 3 ? matBone : matBrass);
                pSpike.position.set(sgn * (pW * 0.42), 0.042 * S, zOff);
                pSpike.rotation.z = -sgn * 0.55;
                pPivot.add(pSpike);
            }
            if (pauldronsTier >= 3) {
                const trimStudGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
                const trimStud = makeMesh(`pauldron_gem_${side}`, trimStudGeo, matGem, false);
                trimStud.position.set(sgn * (pW * 0.56), 0.020 * S, 0.028 * S);
                pPivot.add(trimStud);
                trimStudGeo.dispose();
            }
        }
    }
    armSpikeGeo.dispose();
    pauldronSpikeGeo.dispose();

    const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.076 * S, 0.032 * S, 0.014 * S, 2, 2.3), 0.12);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeMesh = makeMesh(`knee_guard_${side}`, kneeGeo, matIron);
        kneeMesh.position.set(0, -0.016 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneeMesh);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matIron, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }
    kneeGeo.dispose();

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.5 + 0.055 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.52, 0.04 * S, -0.02 * S], [0.22, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });
    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, -0.02 * S, L.headRz * 0.95], [0, 0, 0], {
            accepts: ['vfx_breath']
        });
    }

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