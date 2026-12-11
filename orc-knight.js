// Asset: orc_knight | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Orc Knight — Heavy Plate Cuirass, Articulated Pauldrons, Tusked Jaw & War-Helm

export const meta = {
    id: 'orc_knight',
    name: 'Orc Knight',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'orc', 'knight', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_clan', options: ['iron_clan', 'blood_vanguard', 'obsidian_warlord'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.20, min: 1.04, max: 1.32, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'horned_helm', options: ['horned_helm', 'war_helm', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Iron Clan Champion', values: { colorway: 'iron_clan', accentColor: '', buildWidth: 1.20, pauldronsTier: 2, headgearStyle: 'horned_helm', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Unhelmed Grunt', values: { colorway: 'iron_clan', accentColor: '', buildWidth: 1.04, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Blood Warlord', values: { colorway: 'blood_vanguard', accentColor: '', buildWidth: 1.32, pauldronsTier: 3, headgearStyle: 'horned_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Obsidian Night Guard', values: { colorway: 'obsidian_warlord', accentColor: '#FF9E2C', buildWidth: 1.20, pauldronsTier: 2, headgearStyle: 'war_helm', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Siege Vanguard', values: { colorway: 'blood_vanguard', accentColor: '#FF3B6B', buildWidth: 1.12, pauldronsTier: 3, headgearStyle: 'war_helm', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['orc_battle_greataxe', 'spiked_iron_tower_shield', 'orc_war_boar_mount', 'orc_war_banner_standard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor,
        mountPivotAtLocal, makeOffsetGroup, inferHumanoidRoleProfile, buildHumanoidRigTrunk,
        createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_clan', 'blood_vanguard', 'obsidian_warlord'], 'iron_clan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.04, 1.32, 1.20);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['horned_helm', 'war_helm', 'none'], 'horned_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        iron_clan: { skin: '#5E8447', armor: '#4A525E', trim: '#D4A24C', leather: '#5A3A22', cloth: '#B83842', bone: '#EAE0C8', hair: '#262A34', rune: '#FF9E2C' },
        blood_vanguard: { skin: '#567841', armor: '#5C3A3D', trim: '#D8A852', leather: '#47291D', cloth: '#962834', bone: '#EDE3CD', hair: '#2B2220', rune: '#FF3B6B' },
        obsidian_warlord: { skin: '#4D6B4B', armor: '#2E3440', trim: '#94A6B8', leather: '#2C2625', cloth: '#453263', bone: '#DED7C5', hair: '#1F232C', rune: '#00E5FF' }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.iron_clan;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.255 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.375 * S,
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.225 * S,
        lowerArmLen: 0.215 * S,
        hipSpreadX: 0.10 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.048 * S
    });

    const matSkin = makeMat('mat_orc_skin', 'organic_skin', { color: pal.skin, roughness: 0.46, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matArmor = makeMat('mat_orc_armor', 'primary_surface', { color: pal.armor, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.25 });
    const matTrim = makeMat('mat_orc_trim', 'metal_hardware', { color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matLeather = makeMat('mat_orc_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_orc_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matBone = makeMat('mat_orc_bone', 'stone_mineral', { color: pal.bone, roughness: 0.58, metalness: 0.02, microKind: 'horn_bone' });
    const matHair = makeMat('mat_orc_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matRune = makeMat('mat_orc_rune', 'emissive_core', {
        color: runeHex, roughness: 0.12, metalness: 0.10,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_clan;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_orc_skin) matByName.mat_orc_skin.color.set(p.skin);
        if (matByName.mat_orc_armor) matByName.mat_orc_armor.color.set(p.armor);
        if (matByName.mat_orc_trim) matByName.mat_orc_trim.color.set(p.trim);
        if (matByName.mat_orc_leather) matByName.mat_orc_leather.color.set(p.leather);
        if (matByName.mat_orc_cloth) matByName.mat_orc_cloth.color.set(p.cloth);
        if (matByName.mat_orc_bone) matByName.mat_orc_bone.color.set(p.bone);
        if (matByName.mat_orc_hair) matByName.mat_orc_hair.color.set(p.hair);
        if (matByName.mat_orc_rune) {
            matByName.mat_orc_rune.color.set(r);
            setDayEmissive(matByName.mat_orc_rune, r, 0.22);
            setNightEmissive(matByName.mat_orc_rune, r, 1.40);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.078 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.22 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.044 * S, 2, 2.35, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.92, { clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.020 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matCloth)));
    tunicGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(
        makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.95, { isArmorPlate: true, clearance: 0.009 * S, thickness: 0.020 * S }),
        0.10
    );
    const cuirassMesh = markNamedPart(makeMesh('char_chest_plate', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.064 * S, 0.028 * S, 0.010 * S, 2, 2.4), 0.12);
    const buckleMesh = makeMesh('char_belt_buckle', buckleGeo, matTrim);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.030 * S, 0.026 * S, 0.016 * S, 0.005 * S, 2, 2.3);
    const buckleGem = makeMesh('belt_buckle_core', buckleGemGeo, matRune, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    for (const sgn of [-1, 1]) {
        const studPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, sgn * 0.65, 0.003 * S);
        const stud = makeMesh(`belt_stud_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.012 * S, 0.014 * S, 0.014 * S, 8), matTrim);
        stud.rotation.set(Math.PI * 0.5, 0, -sgn * 0.65);
        stud.position.set(studPos[0], studPos[1], studPos[2]);
        trunk.torsoPivot.add(stud);
    }

    const frontTassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.15 * S, 0.16 * S, 0.018 * S, 3.2, 0.8, { oval: 0.55 }), 0.10);
    const frontTasset = makeMesh('tasset_front', frontTassetGeo, matArmor);
    frontTasset.position.set(0, -0.025 * S, pelvisD * 0.5 + 0.016 * S);
    frontTasset.rotation.x = -0.14;
    trunk.hipsPivot.add(frontTasset);
    frontTassetGeo.dispose();

    const rearTassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.16 * S, 0.15 * S, 0.018 * S, 3.0, 0.7, { oval: 0.50 }), 0.10);
    const rearTasset = makeMesh('tasset_rear', rearTassetGeo, matArmor);
    rearTasset.position.set(0, -0.022 * S, -(pelvisD * 0.5 + 0.016 * S));
    rearTasset.rotation.set(0.14, Math.PI, 0);
    trunk.hipsPivot.add(rearTasset);
    rearTassetGeo.dispose();

    const hipPouchGeo = makeRoundedBox(0.068 * S, 0.092 * S, 0.072 * S, 0.016 * S, 2, 2.4);
    const hipPouch = makeMesh('hip_pouch_l', hipPouchGeo, matLeather);
    hipPouch.position.set(pelvisW * 0.5 + 0.018 * S, 0.01 * S, 0.02 * S);
    hipPouch.rotation.z = -0.12;
    trunk.hipsPivot.add(hipPouch);
    hipPouchGeo.dispose();

    const pouchClasp = makeMesh('hip_pouch_clasp', makeRoundedBox(0.018 * S, 0.024 * S, 0.028 * S, 0.004 * S, 2, 2.4), matTrim);
    pouchClasp.position.set(pelvisW * 0.5 + 0.050 * S, 0.015 * S, 0.02 * S);
    trunk.hipsPivot.add(pouchClasp);

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 1.05, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.12 * S, -1.15, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.012 * S, strapWidth: 0.044 * S, strapThick: 0.014 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('bandolier_strap', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const chestCorePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.006 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [chestCorePos[0], trunk.toUpperTorsoY(chestCorePos[1]), chestCorePos[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const coreBezelGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.046 * S, 0.010 * S], [0.036 * S, 0.020 * S], [0, 0.020 * S]
    ], 12);
    const coreBezel = makeMesh('chest_core_bezel', coreBezelGeo, matTrim);
    coreBezel.rotation.x = Math.PI * 0.5;
    corePivot.add(coreBezel);
    coreBezelGeo.dispose();

    const coreGemGeo = makeLatheProfile([
        [0, 0.008 * S], [0.028 * S, 0.012 * S], [0.022 * S, 0.026 * S], [0, 0.032 * S]
    ], 8);
    const coreGem = makeMesh('chest_core_gem', coreGemGeo, matRune, false);
    coreGem.rotation.x = Math.PI * 0.5;
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    const dorsalPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, Math.PI, 0.005 * S);
    const dorsalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.22 * S, 0.034 * S, 0.012 * S, 2, 2.3), 0.10);
    const dorsalPlate = makeMesh('dorsal_spine_plate', dorsalGeo, matArmor);
    dorsalPlate.position.set(dorsalPos[0], trunk.toUpperTorsoY(dorsalPos[1]), dorsalPos[2] - 0.006 * S);
    trunk.upperTorsoHost.add(dorsalPlate);
    dorsalGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const rib = makeMesh(`dorsal_rib_${i}`, makeRoundedBox(0.092 * S, 0.024 * S, 0.022 * S, 0.006 * S, 2, 2.4), matTrim);
        rib.position.set(0, trunk.toUpperTorsoY(dorsalPos[1] + (1 - i) * 0.058 * S), dorsalPos[2] - 0.022 * S);
        trunk.upperTorsoHost.add(rib);
    }

    const gorgetGeo = makeLatheProfile([
        [0, 0], [0.092 * S, 0], [0.102 * S, 0.022 * S], [0.088 * S, 0.044 * S], [0.064 * S, 0.044 * S], [0, 0.044 * S]
    ], 16);
    const gorgetMesh = makeMesh('armor_gorget', gorgetGeo, matTrim);
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.060 * S, 0.068 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.016 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: runeHex, pupilShape: 'slit', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -3, normalOffset: -rEye * 0.22 });

        const browPt = evalVinylHeadPoint(L.headH, sgn * 21, 13, 0.008 * S);
        const browGeo = makeRoundedBox(0.068 * S, 0.022 * S, 0.024 * S, 0.008 * S, 2, 2.3);
        const browMesh = makeMesh(`orc_brow_${sgn > 0 ? 'l' : 'r'}`, browGeo, matSkin);
        browMesh.position.set(browPt[0], browPt[1] + L.headH * 0.46, browPt[2]);
        browMesh.rotation.set(0.08, sgn * 0.26, -sgn * 0.22);
        trunk.headPivot.add(browMesh);
        browGeo.dispose();

        const earBase = evalVinylHeadPoint(L.headH, sgn * 90, -4, -0.012 * S);
        const earGeo = makeTaperedTube([
            [earBase[0], earBase[1] + L.headH * 0.46, earBase[2]],
            [earBase[0] + sgn * 0.052 * S, earBase[1] + L.headH * 0.46 + 0.014 * S, earBase[2] - 0.016 * S],
            [earBase[0] + sgn * 0.096 * S, earBase[1] + L.headH * 0.46 + 0.036 * S, earBase[2] - 0.038 * S]
        ], [0.024 * S, 0.016 * S, 0.004 * S], 8, 8, { profile: 'd_trim', normalHint: [0, 1, 0] });
        trunk.headPivot.add(makeMesh(`orc_ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, matSkin));
        earGeo.dispose();

        if (sgn > 0) {
            const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 12);
            const earRing = makeMesh('orc_ear_ring_l', ringGeo, matTrim);
            earRing.position.set(earBase[0] + 0.058 * S, earBase[1] + L.headH * 0.46 - 0.004 * S, earBase[2] - 0.018 * S);
            earRing.rotation.y = Math.PI * 0.4;
            trunk.headPivot.add(earRing);
            ringGeo.dispose();
        }
    }

    const faceRes = buildHumanoidFacialFeatures(
        headMesh, trunk.headPivot,
        { skin: matSkin, teeth: matBone },
        { headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw', accentColor: runeHex }
    );

    const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, {
        underHelmet: headgearStyle !== 'none',
        hasTail: true,
        claspMat: matTrim
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle !== 'none') {
        const helmCfg = {
            style: 'combat_helm',
            faceOpenHalfWDeg: 56,
            faceTopElevDeg: 22,
            faceBotElevDeg: -38,
            crownExpand: 1.07,
            sideExpand: 1.06,
            backExpand: 1.08,
            wallThick: 0.018 * S,
            browPeak: 0.018 * S,
            browOverhang: 0.020 * S,
            crownRidge: 0.016 * S,
            napeFlare: 0.014 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('orc_war_helm', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const browCrestPt = evalVinylHeadPoint(L.headH, 0, 28, 0.028 * S);
        const browCrestGeo = makeRoundedBox(0.056 * S, 0.068 * S, 0.032 * S, 0.008 * S, 2, 2.3);
        const browCrest = makeMesh('helm_brow_crest', browCrestGeo, matTrim);
        browCrest.position.set(browCrestPt[0], browCrestPt[1] + L.headH * 0.46, browCrestPt[2]);
        browCrest.rotation.x = -0.32;
        trunk.headPivot.add(browCrest);
        browCrestGeo.dispose();

        const helmRune = makeMesh('helm_brow_rune', makeRoundedBox(0.020 * S, 0.026 * S, 0.014 * S, 0.004 * S, 2, 2.3), matRune, false);
        helmRune.position.set(browCrestPt[0], browCrestPt[1] + L.headH * 0.46, browCrestPt[2] + 0.014 * S);
        helmRune.rotation.x = -0.32;
        trunk.headPivot.add(helmRune);

        if (headgearStyle === 'horned_helm') {
            for (const sgn of [-1, 1]) {
                const isChipped = sgn < 0;
                const hBase = evalVinylHeadPoint(L.headH, sgn * 66, 38, 0.008 * S);
                const yOff = L.headH * 0.46;
                const hornPts = isChipped
                    ? [
                        [hBase[0], hBase[1] + yOff, hBase[2]],
                        [hBase[0] + sgn * 0.072 * S, hBase[1] + yOff + 0.042 * S, hBase[2] + 0.018 * S],
                        [hBase[0] + sgn * 0.118 * S, hBase[1] + yOff + 0.105 * S, hBase[2] + 0.042 * S]
                    ]
                    : [
                        [hBase[0], hBase[1] + yOff, hBase[2]],
                        [hBase[0] + sgn * 0.082 * S, hBase[1] + yOff + 0.046 * S, hBase[2] + 0.022 * S],
                        [hBase[0] + sgn * 0.132 * S, hBase[1] + yOff + 0.138 * S, hBase[2] + 0.058 * S],
                        [hBase[0] + sgn * 0.115 * S, hBase[1] + yOff + 0.215 * S, hBase[2] + 0.088 * S]
                    ];
                const hornRadii = isChipped
                    ? [0.030 * S, 0.022 * S, 0.014 * S]
                    : [0.030 * S, 0.023 * S, 0.014 * S, 0.004 * S];
                const hornGeo = makeTaperedTube(hornPts, hornRadii, 10, 10, { profile: 'round' });
                trunk.headPivot.add(markNamedPart(makeMesh(`helm_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matBone)));
                hornGeo.dispose();

                const ferruleGeo = makeLatheProfile([
                    [0, 0], [0.036 * S, 0], [0.034 * S, 0.024 * S], [0, 0.024 * S]
                ], 10);
                const ferrule = makeMesh(`helm_horn_ferrule_${sgn > 0 ? 'l' : 'r'}`, ferruleGeo, matTrim);
                ferrule.position.set(hBase[0], hBase[1] + yOff, hBase[2]);
                ferrule.rotation.set(0.18, 0, -sgn * 1.05);
                trunk.headPivot.add(ferrule);
                ferruleGeo.dispose();
            }
        } else if (headgearStyle === 'war_helm') {
            const visorPivotOrigin = [0, 0.04 * S, 0.02 * S];
            const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [visorPivotOrigin[0], L.headH * 0.46 + visorPivotOrigin[1], visorPivotOrigin[2]], {
                role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 0] }
            });
            const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', { rot: [-0.08, 0, 0] });
            const visorGeo = bakeConvexEdgeHighlight(makeHelmetVisor(L.headH, {
                ...helmCfg, visorStyle: 'combat_goggle', pivotOrigin: visorPivotOrigin
            }), 0.12);
            visorOffset.add(markNamedPart(makeMesh('helm_battle_visor', visorGeo, matTrim)));
            visorGeo.dispose();
        }
    }

    const armLimitScale = Math.max(0.68, roleProfile.limitsScale * 0.78);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = bakeConvexEdgeHighlight(
            makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.88, clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.006 * S }),
            0.10
        );
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matArmor)));
        bracerGeo.dispose();

        const wristTrimGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.80, yEndFrac: 0.94, clearance: 0.020 * S, flareTop: 0.006 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`wrist_trim_${side}`, wristTrimGeo, matTrim));
        wristTrimGeo.dispose();

        const elbowCopGeo = makeRoundedBox(0.058 * S, 0.062 * S, 0.048 * S, 0.014 * S, 2, 2.3);
        const elbowCop = makeMesh(`elbow_cop_${side}`, elbowCopGeo, matArmor);
        elbowCop.position.set(0, -0.012 * S, -0.046 * S);
        arm.lowerAttachFrame.add(elbowCop);
        elbowCopGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        const knuckleGeo = makeRoundedBox(0.056 * S, 0.036 * S, 0.022 * S, 0.006 * S, 2, 2.3);
        const knucklePlate = makeMesh(`gauntlet_knuckle_${side}`, knuckleGeo, matTrim);
        knucklePlate.position.set(mitten.gripLocalPos[0] + sgn * 0.028 * S, mitten.gripLocalPos[1] + 0.012 * S, mitten.gripLocalPos[2]);
        mitten.host.add(knucklePlate);
        knuckleGeo.dispose();

        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, Math.round(42 * armLimitScale)] } : { z: [-Math.round(42 * armLimitScale), 10] }
                }
            );
            const pW = 0.145 * S * (0.86 + pauldronsTier * 0.10);
            const pH = 0.155 * S * (0.88 + pauldronsTier * 0.08);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const spikeGeo = makeLatheProfile([
                [0, 0], [0.020 * S, 0], [0.012 * S, 0.042 * S], [0, 0.072 * S]
            ], 8);
            const spike = makeMesh(`pauldron_spike_${side}`, spikeGeo, matTrim);
            spike.position.set(sgn * (pW * 0.42), 0.058 * S, 0);
            spike.rotation.z = -sgn * 0.45;
            pPivot.add(spike);
            spikeGeo.dispose();

            if (pauldronsTier >= 3) {
                const tier2Geo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.82, pH * 0.84, 0.020 * S, 2.5 / Math.max(0.05, pW), 1.3 / Math.max(0.05, pH), { oval: 0.70 }), 0.12);
                const tier2 = makeMesh(`pauldron_tier2_${side}`, tier2Geo, matTrim);
                tier2.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.30);
                tier2.position.set(sgn * (pW * 0.20), 0.056 * S, 0);
                pPivot.add(tier2);
                tier2Geo.dispose();

                if (side === 'l') {
                    const trophyGeo = makeLatheProfile([
                        [0, 0], [0.024 * S, 0], [0.015 * S, 0.058 * S], [0, 0.098 * S]
                    ], 8);
                    const trophySpike = makeMesh('pauldron_trophy_horn_l', trophyGeo, matBone);
                    trophySpike.position.set(pW * 0.24, 0.088 * S, 0.022 * S);
                    trophySpike.rotation.set(0.20, 0, -0.35);
                    pPivot.add(trophySpike);
                    trophyGeo.dispose();
                }
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.078 * S, rJoint: 0.062 * S, rEnd: 0.052 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: { x: [-26, 26], y: [-18, 18], z: [-16, 16] } });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = bakeConvexEdgeHighlight(
            makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.64, clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.006 * S }),
            0.10
        );
        leg.lowerAttachFrame.add(markNamedPart(makeMesh(`greave_${side}`, greaveGeo, matArmor)));
        greaveGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.092 * S, 0.096 * S, 0.018 * S, 4.2, 2.2, { oval: 0.72 }), 0.12);
        const kneePad = makeMesh(`knee_guard_${side}`, kneeGeo, matTrim);
        kneePad.position.set(0, -0.010 * S, 0.066 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(
            side, footPivot ?? leg.lowerAttachFrame,
            { leather: matArmor, sole: matLeather, hardware: matTrim },
            { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true }
        );
    }

    if (pauldronsTier >= 2) {
        buildHumanoidCape(torsoSpec, trunk, matCloth, {
            scale: S, style: 'full_cape', length: 0.66 * S, flareZ: -0.10 * S,
            claspMat: matTrim, shoulderStrap: true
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
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.52, 0.01 * S, -0.03 * S], [0, 0, -0.25], {
        accepts: ['weapon_melee']
    });
    addSocket('mouth_fx', faceRes?.jawPivot ?? trunk.headPivot, [0, faceRes?.jawPivot ? -0.01 * S : L.headH * 0.30, 0.14 * S], [0, 0, 0], {
        accepts: ['vfx_breath']
    });

    addAutoCollider(animGroup, { name: 'col_orc_knight_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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