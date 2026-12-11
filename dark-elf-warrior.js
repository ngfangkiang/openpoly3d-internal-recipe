// Asset: dark_elf_warrior | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Dark Elf Warrior — Vinyl Chibi Hybrid-Rigged Fantasy Character (biped_humanoid)
// Features: Pointed elf ears, sculpted cuirass, layered pauldrons, circlet/cowl headgear, cape/scarf & elven filigree medallion

export const meta = {
    id: 'dark_elf_warrior',
    name: 'Dark Elf Warrior',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'dark_elf', 'warrior', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_dusk', options: ['obsidian_dusk', 'blood_moon', 'twilight_silver'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'circlet', options: ['none', 'circlet', 'assassin_cowl'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Blade', values: { colorway: 'obsidian_dusk', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'circlet', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Shadow Skirmisher', values: { colorway: 'obsidian_dusk', accentColor: '', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Dread Warlord', values: { colorway: 'blood_moon', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'circlet', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Eclipse Stalker', values: { colorway: 'obsidian_dusk', accentColor: '#C44DFF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'assassin_cowl', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Silver Vanguard', values: { colorway: 'twilight_silver', accentColor: '#00E5FF', buildWidth: 0.98, pauldronsTier: 3, headgearStyle: 'assassin_cowl', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['obsidian_elven_scimitar', 'drow_crescent_buckler', 'shadow_elf_cloak', 'elven_watchtower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHoodShell,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, inferHumanoidRoleProfile, buildHumanoidRigTrunk,
        createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, buildHumanoidScarf, snapToSurface, registerJoint,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_dusk', 'blood_moon', 'twilight_silver'], 'obsidian_dusk');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['none', 'circlet', 'assassin_cowl'], 'circlet');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        obsidian_dusk: {
            skin: '#8E85A6',
            tunic: '#2E2A42',
            cape: '#3D274D',
            leather: '#23202E',
            armor: '#363C4A',
            metal: '#A6B2C4',
            hair: '#DCE2EC',
            blush: '#A86E9E',
            gem: '#B84DFF'
        },
        blood_moon: {
            skin: '#847C98',
            tunic: '#6B2135',
            cape: '#4A1828',
            leather: '#28222B',
            armor: '#322C36',
            metal: '#CFA052',
            hair: '#D7D2E2',
            blush: '#B56B85',
            gem: '#FF3B6B'
        },
        twilight_silver: {
            skin: '#9A94B2',
            tunic: '#253652',
            cape: '#1E2C42',
            leather: '#29303E',
            armor: '#465266',
            metal: '#C4D0DE',
            hair: '#E6EDF5',
            blush: '#9C7BA8',
            gem: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.obsidian_dusk;
    const gemHex = resolveHex(accentColor, pal.gem);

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
        soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_delf_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matTunic = makeMat('mat_delf_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matCape = makeMat('mat_delf_cape', 'cloth_accent', { color: pal.cape, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matLeather = makeMat('mat_delf_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matArmor = makeMat('mat_delf_armor', 'primary_surface', { color: pal.armor, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, hdrClearcoat: 0.25 });
    const matMetal = makeMat('mat_delf_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_delf_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.74 });
    const matBlush = makeMat('mat_delf_blush', 'organic_skin', { color: pal.blush, roughness: 0.50, metalness: 0.0 });
    const matGem = makeMat('mat_delf_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_delf_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.armor,
            primaryColor: pal.metal,
            accentColor: gemHex,
            transparentBg: false
        });
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.28,
        metalness: 0.45,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_dusk;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_delf_skin) matByName.mat_delf_skin.color.set(p.skin);
        if (matByName.mat_delf_tunic) matByName.mat_delf_tunic.color.set(p.tunic);
        if (matByName.mat_delf_cape) matByName.mat_delf_cape.color.set(p.cape);
        if (matByName.mat_delf_leather) matByName.mat_delf_leather.color.set(p.leather);
        if (matByName.mat_delf_armor) matByName.mat_delf_armor.color.set(p.armor);
        if (matByName.mat_delf_metal) matByName.mat_delf_metal.color.set(p.metal);
        if (matByName.mat_delf_hair) matByName.mat_delf_hair.color.set(p.hair);
        if (matByName.mat_delf_blush) matByName.mat_delf_blush.color.set(p.blush);
        if (matByName.mat_delf_gem) {
            matByName.mat_delf_gem.color.set(g);
            setDayEmissive(matByName.mat_delf_gem, g, 0.30);
            setNightEmissive(matByName.mat_delf_gem, g, 1.45);
        }
        if (matByName.mat_delf_crest_decal) {
            setDayEmissive(matByName.mat_delf_crest_decal, g, 0.12);
            setNightEmissive(matByName.mat_delf_crest_decal, g, 0.85);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.205 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.93, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    }), 0.10);
    const cuirass = markNamedPart(makeMesh('char_cuirass', cuirassGeo, matArmor));
    cuirass.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirass);
    cuirassGeo.dispose();

    for (const [idx, ribFrac] of [0.54, 0.72].entries()) {
        const ribY = L.torsoH * ribFrac;
        const ribGeo = makeConformedGarmentShell(torsoSpec, ribY - 0.012 * S, ribY + 0.012 * S, {
            isTrimBand: true, thickness: 0.010 * S
        });
        const ribMesh = markNamedPart(makeMesh(`cuirass_rib_${idx + 1}`, ribGeo, matMetal));
        ribMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
        trunk.upperTorsoHost.add(ribMesh);
        ribGeo.dispose();
    }

    const rMedallion = 0.042 * S;
    const medPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.78, 0, 0.005 * S);
    const medGeo = makeLatheProfile([
        [0, -0.008 * S], [rMedallion * 1.06, -0.008 * S], [rMedallion * 1.06, 0.004 * S],
        [rMedallion * 0.94, 0.010 * S], [0, 0.010 * S]
    ], 20);
    const medMesh = markNamedPart(makeMesh('chest_medallion', medGeo, matMetal));
    medMesh.rotation.x = Math.PI * 0.5;
    medMesh.position.set(medPos[0], trunk.toUpperTorsoY(medPos[1]), medPos[2]);
    trunk.upperTorsoHost.add(medMesh);
    medGeo.dispose();

    mountSurfaceDecal('chest_crest_decal', medMesh, matCrestDecal, [rMedallion * 1.72, rMedallion * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false
    });

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.72, 0.004 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.82, 0.004 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.032 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    const bandolier = markNamedPart(makeMesh('chest_bandolier', bandolierGeo, matLeather));
    trunk.torsoPivot.add(bandolier);
    bandolierGeo.dispose();

    for (const [idx, sY] of [L.torsoH * 0.64, L.torsoH * 0.34].entries()) {
        const sAng = idx === 0 ? 0.24 : -0.34;
        const sPos = torsoSpec.evalOuterSurfaceAt(sY, sAng, 0.012 * S);
        const studGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.014 * S, 0.005 * S, 2, 2.4);
        const stud = makeMesh(`bandolier_stud_${idx + 1}`, studGeo, matMetal, false);
        stud.position.set(sPos[0], sPos[1], sPos[2]);
        trunk.torsoPivot.add(stud);
        studGeo.dispose();
    }

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.062 * S, 0.056 * S, 0.022 * S, 0.009 * S, 2, 2.5);
    const buckle = makeMesh('char_belt_buckle', buckleGeo, matMetal);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.028 * S, 0.032 * S, 0.014 * S, 0.006 * S, 2, 2.2);
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, -1.25, 0.010 * S);
    const pouchGeo = makeRoundedBox(0.058 * S, 0.088 * S, 0.072 * S, 0.014 * S, 2, 2.4);
    const pouch = markNamedPart(makeMesh('hip_pouch_r', pouchGeo, matLeather));
    pouch.position.set(pouchPos[0] - 0.018 * S, pouchPos[1] - 0.02 * S, pouchPos[2]);
    pouch.rotation.z = -0.14;
    trunk.hipsPivot.add(pouch);
    pouchGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.064 * S, 0.036 * S, 0.076 * S, 0.010 * S, 2, 2.4);
    const pouchFlap = makeMesh('hip_pouch_flap_r', pouchFlapGeo, matArmor, false);
    pouchFlap.position.set(pouchPos[0] - 0.020 * S, pouchPos[1] + 0.016 * S, pouchPos[2]);
    pouchFlap.rotation.z = -0.14;
    trunk.hipsPivot.add(pouchFlap);
    pouchFlapGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.115 * S, 0.145 * S, 0.016 * S, 2.4 / Math.max(0.05, 0.115 * S), 0.9 / Math.max(0.05, 0.145 * S), { oval: 0.55 }), 0.10);
        const tasset = makeMesh(`tasset_${side}`, tassetGeo, matArmor);
        tasset.position.set(sgn * (pelvisW * 0.52), -0.02 * S, 0.025 * S);
        tasset.rotation.set(0.08, sgn * Math.PI * 0.42, sgn * 0.18);
        trunk.hipsPivot.add(tasset);
        tassetGeo.dispose();
    }

    const frontTassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.11 * S, 0.155 * S, 0.014 * S, 1.8 / Math.max(0.05, 0.11 * S), 0.7 / Math.max(0.05, 0.155 * S), { oval: 0.45 }), 0.10);
    const frontTasset = makeMesh('tasset_front', frontTassetGeo, matTunic);
    frontTasset.position.set(0, -0.03 * S, Math.max(hipSlice.rz, 0.105 * S) + 0.022 * S);
    frontTasset.rotation.x = -0.10;
    trunk.hipsPivot.add(frontTasset);
    frontTassetGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [0.078 * S, 0], [0.086 * S, 0.024 * S], [0.076 * S, 0.052 * S],
        [0.062 * S, 0.052 * S], [0.060 * S, 0.008 * S], [0, 0.008 * S]
    ], 18);
    const collarMesh = makeMesh('armor_collar', collarGeo, matArmor);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${side}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.036 * S, 0.016 * S, 0.008 * S, 0.004 * S, 2, 2.2);
        const blushMesh = makeMesh(`blush_${side}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalVinylHeadPoint(L.headH, sgn * 88, -3, -0.006 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [earBase[0], earBase[1] + L.headH * 0.46, earBase[2]], {
            role: 'ear_sway', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-12, 12], z: [-10, 10] }
        });
        const earGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.055 * S, 0.018 * S, -0.025 * S],
            [sgn * 0.118 * S, 0.044 * S, -0.052 * S],
            [sgn * 0.168 * S, 0.068 * S, -0.072 * S]
        ], [0.024 * S, 0.020 * S, 0.013 * S, 0.003 * S], 10, 8, {
            profile: 'blade_lock', aspect: 0.52, normalHint: [0, 0, 1]
        });
        earPivot.add(markNamedPart(makeMesh(`elf_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();

        const cuffGeo = new THREE.TorusGeometry(0.015 * S, 0.004 * S, 6, 12);
        const earCuff = makeMesh(`ear_cuff_${side}`, cuffGeo, matMetal, false);
        earCuff.position.set(sgn * 0.086 * S, 0.031 * S, -0.038 * S);
        earCuff.rotation.set(0.3, sgn * 0.45, sgn * 1.18);
        earPivot.add(earCuff);
        cuffGeo.dispose();
    }

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        hasAhoge: false,
        underHelmet: headgearStyle === 'assassin_cowl'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'circlet') {
        const bandPts = [];
        for (let i = -4; i <= 4; i++) {
            const az = i * 20;
            const el = 30 - Math.abs(i) * 1.8 - (i === 0 ? 7 : 0);
            const pt = evalVinylHeadPoint(L.headH, az, el, 0.016 * S);
            bandPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const circletGeo = makeTaperedTube(bandPts, [0.006 * S, 0.009 * S, 0.011 * S, 0.013 * S, 0.016 * S, 0.013 * S, 0.011 * S, 0.009 * S, 0.006 * S], 18, 8, {
            profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0]
        });
        trunk.headPivot.add(markNamedPart(makeMesh('elven_circlet', circletGeo, matMetal)));
        circletGeo.dispose();

        const browGemPt = evalVinylHeadPoint(L.headH, 0, 23, 0.022 * S);
        const browGemGeo = makeRoundedBox(0.024 * S, 0.038 * S, 0.016 * S, 0.006 * S, 2, 2.2);
        const browGem = makeMesh('circlet_gem', browGemGeo, matGem, false);
        browGem.position.set(browGemPt[0], browGemPt[1] + L.headH * 0.46, browGemPt[2]);
        browGem.rotation.x = -0.22;
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();
    } else if (headgearStyle === 'assassin_cowl') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'assassin_cowl', expand: 1.07, faceOpenHalfWDeg: 52, browPeak: 0.024 * S, tailLength: 0.14 * S
        });
        const hoodMesh = markNamedPart(makeMesh('elven_cowl', hoodGeo, matCape));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const cowlGemPt = evalVinylHeadPoint(L.headH, 0, 44, 0.036 * S);
        const cowlBroochGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.014 * S, 0.005 * S, 2, 2.2);
        const cowlBrooch = makeMesh('cowl_brow_clasp', cowlBroochGeo, matMetal, false);
        cowlBrooch.position.set(cowlGemPt[0], cowlGemPt[1] + L.headH * 0.46, cowlGemPt[2]);
        trunk.headPivot.add(cowlBrooch);
        cowlBroochGeo.dispose();
    }

    const legLimits = pauldronsTier >= 3 ? { x: [-28, 28], y: [-18, 18], z: [-18, 18] } : { x: [-44, 44], y: [-24, 24], z: [-24, 24] };

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const upperCuffGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.25, yEndFrac: 0.85, clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.005 * S });
        arm.upperAttachFrame.add(makeMesh(`armguard_${side}`, upperCuffGeo, matLeather));
        upperCuffGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matArmor)));
        bracerGeo.dispose();

        const wristTrimGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.72, yEndFrac: 0.90, clearance: 0.018 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_trim_${side}`, wristTrimGeo, matMetal, false));
        wristTrimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.012 * S),
                trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S),
                0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });

            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.14 * S, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.35 / Math.max(0.05, 0.14 * S), { oval: 0.68 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrimGeo = makeRoundedBox(pW * 0.84, 0.018 * S, 0.022 * S, 0.005 * S, 2, 2.4);
            const pTrim = makeMesh(`pauldron_crest_${side}`, pTrimGeo, matMetal);
            pTrim.position.set(sgn * (pW * 0.34), 0.048 * S, 0);
            pTrim.rotation.z = -sgn * 0.36;
            pPivot.add(pTrim);
            pTrimGeo.dispose();

            if (pauldronsTier >= 3) {
                const wingGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.92, 0.12 * S, 0.018 * S, 2.2 / Math.max(0.05, pW), 1.1 / Math.max(0.05, 0.12 * S), { oval: 0.52 }), 0.12);
                const wingMesh = makeMesh(`pauldron_tier2_${side}`, wingGeo, matMetal);
                wingMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.22);
                wingMesh.position.set(sgn * (pW * 0.52), 0.058 * S, 0);
                pPivot.add(wingMesh);
                wingGeo.dispose();

                const pGemGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.022 * S, 0.005 * S, 2, 2.2);
                const pGem = makeMesh(`pauldron_gem_${side}`, pGemGeo, matGem, false);
                pGem.position.set(sgn * (pW * 0.42), 0.072 * S, 0.016 * S);
                pPivot.add(pGem);
                pGemGeo.dispose();
            }
        }
    }

    let legR = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        if (side === 'r') legR = leg;
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: legLimits });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.078 * S, 0.088 * S, 0.018 * S, 3.2 / Math.max(0.04, 0.078 * S), 1.4 / Math.max(0.04, 0.088 * S), { oval: 0.64 }), 0.12);
        const kneePad = makeMesh(`kneepad_${side}`, kneeGeo, matArmor);
        kneePad.position.set(0, -0.012 * S, 0.062 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        const greaveGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.64, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.004 * S });
        leg.lowerAttachFrame.add(makeMesh(`greave_${side}`, greaveGeo, matArmor));
        greaveGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matArmor, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    if (pauldronsTier >= 2) {
        buildHumanoidCape(torsoSpec, trunk, matCape, {
            scale: S, style: 'full_cape', length: 0.66 * S, flareZ: -0.10 * S, claspMat: matMetal
        });
    } else {
        buildHumanoidScarf(torsoSpec, trunk, matCape, { scale: S, side: 'l', tasselMat: matMetal });
        const backPlatePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, Math.PI, 0.006 * S);
        const backPlateGeo = makeRoundedBox(0.11 * S, 0.16 * S, 0.022 * S, 0.008 * S, 2, 2.4);
        const backPlate = markNamedPart(makeMesh('back_spine_guard', backPlateGeo, matArmor));
        backPlate.position.set(backPlatePos[0], trunk.toUpperTorsoY(backPlatePos[1]), backPlatePos[2]);
        trunk.upperTorsoHost.add(backPlate);
        backPlateGeo.dispose();
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.54, 0.01 * S, -0.02 * S], [0.22, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });
    if (legR) {
        addSocket('thigh_holster_r', legR.upperBone, [-0.082 * S, -L.upperLegLen * 0.36, 0.01 * S], [0, -Math.PI * 0.5, 0], {
            accepts: ['weapon_melee']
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