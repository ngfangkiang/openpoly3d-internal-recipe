// Asset: dullahan | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: Headless Dark Knight (Vinyl Chibi · Spectral Flame-Tethered Neck · Gothic Plate)
// Rig: biped_humanoid (lite_11 / standard_15) + pauldron_l/r_pivot + skinned cape chain

export const meta = {
    id: 'dullahan',
    name: 'Dullahan Dark Knight',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'knight', 'paladin', 'dullahan', 'dark_fantasy', 'undead', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'phantom_iron', options: ['phantom_iron', 'harvest_ember', 'abyssal_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.92, max: 1.22, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'spectral_flame', options: ['spectral_flame', 'cursed_helm', 'hooded_reaper'] },
        hasCape: { type: 'boolean', group: 'structure', default: true },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Phantom Knight',
            values: { colorway: 'phantom_iron', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'spectral_flame', hasCape: true, scale: 1.0 }
        },
        compact_min: {
            label: 'Agile Wraith',
            values: { colorway: 'phantom_iron', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'hooded_reaper', hasCape: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Dread Sovereign',
            values: { colorway: 'harvest_ember', accentColor: '', buildWidth: 1.20, pauldronsTier: 3, headgearStyle: 'cursed_helm', hasCape: true, scale: 1.2 }
        },
        night_or_state: {
            label: 'Spectral Midnight',
            values: { colorway: 'abyssal_frost', accentColor: '#00E5FF', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'cursed_helm', hasCape: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Hooded Rider',
            values: { colorway: 'harvest_ember', accentColor: '#FF6A2B', buildWidth: 1.02, pauldronsTier: 3, headgearStyle: 'hooded_reaper', hasCape: true, scale: 1.05 }
        }
    },
    relatedAssets: ['dullahan_greatsword', 'phantom_warhorse', 'soul_reliquary_lantern', 'gothic_stone_archway'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeHelmetShell, makeHoodShell, evalVinylHeadPoint,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, buildHumanoidCape,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['phantom_iron', 'harvest_ember', 'abyssal_frost'], 'phantom_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.92, 1.22, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['spectral_flame', 'cursed_helm', 'hooded_reaper'], 'spectral_flame');
    const hasCape = options.hasCape !== undefined ? Boolean(options.hasCape) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, hasCape, scale: S });

    const PALETTES = {
        phantom_iron: {
            armor: '#383E4A', cloth: '#2B2338', leather: '#4C3628', brass: '#C9A050',
            skin: '#C8D6DE', hair: '#262A34', flame: '#00E5FF', sole: '#23262E'
        },
        harvest_ember: {
            armor: '#3B3438', cloth: '#5A222B', leather: '#4F3320', brass: '#D4A24C',
            skin: '#D9C5B2', hair: '#3B2820', flame: '#FF7A24', sole: '#241F1E'
        },
        abyssal_frost: {
            armor: '#2B3748', cloth: '#1F2C40', leather: '#2E3440', brass: '#B8C4D0',
            skin: '#C2D4E8', hair: '#232938', flame: '#47E6FF', sole: '#1B222E'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.phantom_iron;
    const flameHex = resolveHex(accentColor, pal.flame);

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
        neckLocalY: 0.455 * S,
        shoulderLocalY: 0.375 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.096 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.046 * S
    });

    const matSkin = makeMat('mat_dullahan_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.04, aoMode: 'cool' });
    const matArmor = makeMat('mat_dullahan_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.32, weathering: 'subtle'
    });
    const matCloth = makeMat('mat_dullahan_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_dullahan_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_dullahan_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.36
    });
    const matHair = makeMat('mat_dullahan_hair', 'secondary_trim', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matSole = makeMat('mat_dullahan_sole', 'stone_mineral', { color: pal.sole, roughness: 0.88, metalness: 0.04 });
    const matFlame = makeMat('mat_dullahan_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.08,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.48,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.48,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSigilDecal = makeCanvasDecal('mat_dullahan_sigil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = flameHex;
        ctx.lineWidth = w * 0.036;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.72);
        ctx.lineTo(cx + rOuter * 0.56, cy);
        ctx.lineTo(cx, cy + rOuter * 0.72);
        ctx.lineTo(cx - rOuter * 0.56, cy);
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = flameHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.22, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.28, metalness: 0.35,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.15 : 0.32,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.32,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.phantom_iron;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_dullahan_skin) matByName.mat_dullahan_skin.color.set(p.skin);
        if (matByName.mat_dullahan_armor) matByName.mat_dullahan_armor.color.set(p.armor);
        if (matByName.mat_dullahan_cloth) matByName.mat_dullahan_cloth.color.set(p.cloth);
        if (matByName.mat_dullahan_leather) matByName.mat_dullahan_leather.color.set(p.leather);
        if (matByName.mat_dullahan_brass) matByName.mat_dullahan_brass.color.set(p.brass);
        if (matByName.mat_dullahan_hair) matByName.mat_dullahan_hair.color.set(p.hair);
        if (matByName.mat_dullahan_sole) matByName.mat_dullahan_sole.color.set(p.sole);
        if (matByName.mat_dullahan_flame) {
            matByName.mat_dullahan_flame.color.set(f);
            setDayEmissive(matByName.mat_dullahan_flame, f, 0.48);
            setNightEmissive(matByName.mat_dullahan_flame, f, 1.55);
        }
        if (matByName.mat_dullahan_sigil) {
            setDayEmissive(matByName.mat_dullahan_sigil, f, 0.32);
            setNightEmissive(matByName.mat_dullahan_sigil, f, 1.15);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    // Pelvis & armored hip tassets
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.070 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.115 * S, 0.145 * S, 0.016 * S, 2.4 / (0.115 * S), 0.7 / (0.145 * S), { oval: 0.42 }), 0.12);
        const tasset = makeMesh(`hip_tasset_${side}`, tassetGeo, matArmor);
        tasset.position.set(sgn * (pelvisW * 0.48 + 0.008 * S), 0.015 * S, 0.015 * S);
        tasset.rotation.set(0.08, sgn * Math.PI * 0.5, sgn * 0.16);
        trunk.hipsPivot.add(tasset);
        tassetGeo.dispose();
    }

    // Core torso + 3-layer gothic armor (surcoat, cuirass, waist belt)
    const torsoMesh = markNamedPart(makeMesh('dullahan_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('dullahan_surcoat', tunicGeo, matCloth)));
    tunicGeo.dispose();

    const chestPlateGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.93, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    }), 0.12);
    const chestPlate = markNamedPart(makeMesh('dullahan_cuirass', chestPlateGeo, matArmor));
    chestPlate.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestPlate);
    chestPlateGeo.dispose();

    for (const [idx, ribFrac] of [0.54, 0.74].entries()) {
        const ribY = L.torsoH * ribFrac;
        const ribGeo = makeConformedGarmentShell(torsoSpec, ribY - 0.013 * S, ribY + 0.013 * S, {
            isTrimBand: true, thickness: 0.011 * S
        });
        const ribMesh = markNamedPart(makeMesh(`cuirass_rib_${idx + 1}`, ribGeo, matBrass));
        ribMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
        trunk.upperTorsoHost.add(ribMesh);
        ribGeo.dispose();
    }

    mountSurfaceDecal('chest_sigil_decal', chestPlate, matSigilDecal, [0.098 * S, 0.098 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto',
        offsetUV: [0, 0.018 * S], parent: trunk.upperTorsoHost
    });

    // Dedicated back-view focal anchor: gothic dorsal spine ridge + brass fins
    const backAnchorMid = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, Math.PI, 0.004 * S);
    const spineGeo = makeRoundedBox(0.058 * S, 0.22 * S, 0.036 * S, 0.010 * S, 2, 2.4, 0.85);
    const spinePlate = markNamedPart(makeMesh('dorsal_spine_plate', spineGeo, matArmor));
    spinePlate.position.set(0, trunk.toUpperTorsoY(backAnchorMid[1]), backAnchorMid[2] - 0.008 * S);
    trunk.upperTorsoHost.add(spinePlate);
    spineGeo.dispose();

    for (const [idx, yOff] of [-0.065 * S, 0, 0.065 * S].entries()) {
        const finGeo = makeRoundedBox(0.022 * S, 0.042 * S, 0.042 * S, 0.006 * S, 2, 2.3, 0.72);
        const fin = makeMesh(`dorsal_spine_fin_${idx + 1}`, finGeo, matBrass);
        fin.position.set(0, trunk.toUpperTorsoY(backAnchorMid[1] + yOff), backAnchorMid[2] - 0.026 * S);
        trunk.upperTorsoHost.add(fin);
        finGeo.dispose();
    }

    // Heavy waist belt + gothic buckle + glowing soul gem
    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.135 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('dullahan_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.092 * S, 0, 0.003 * S);
    const buckleFrameGeo = makeRoundedBox(0.068 * S, 0.058 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matBrass);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.034 * S, 0.030 * S, 0.018 * S, 0.008 * S, 2, 2.4);
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matFlame, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    // Hero Asymmetry 1: Diagonal soul-chain bandolier + right-hip soul reliquary lantern
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.68, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.18, 0.008 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.016 * S, strapWidth: 0.042 * S, strapThick: 0.012 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('soul_bandolier_strap', strapGeo, matLeather)));
    strapGeo.dispose();

    const reliquaryAnchor = torsoSpec.evalOuterSurfaceAt(0.085 * S, -1.42, 0.022 * S);
    const reliquaryGroup = K.makeGroup('hip_soul_reliquary');
    reliquaryGroup.position.set(reliquaryAnchor[0], reliquaryAnchor[1] - 0.045 * S, reliquaryAnchor[2]);
    trunk.torsoPivot.add(reliquaryGroup);

    const rLantern = 0.034 * S;
    const lanCapGeo = makeLatheProfile([
        [0, 0.062 * S], [0.014 * S, 0.056 * S], [rLantern * 1.15, 0.036 * S], [rLantern * 0.92, 0.026 * S], [0, 0.026 * S]
    ], 10);
    reliquaryGroup.add(makeMesh('reliquary_cap', lanCapGeo, matBrass));
    lanCapGeo.dispose();

    const lanCoreGeo = makeLatheProfile([
        [0, -0.028 * S], [rLantern * 0.78, -0.024 * S], [rLantern * 0.92, 0], [rLantern * 0.78, 0.026 * S], [0, 0.028 * S]
    ], 10);
    reliquaryGroup.add(makeMesh('reliquary_core', lanCoreGeo, matFlame, false));
    lanCoreGeo.dispose();

    const lanBaseGeo = makeLatheProfile([
        [0, -0.058 * S], [0.012 * S, -0.046 * S], [rLantern * 1.08, -0.026 * S], [0, -0.026 * S]
    ], 10);
    reliquaryGroup.add(makeMesh('reliquary_base', lanBaseGeo, matBrass));
    lanBaseGeo.dispose();

    const lanStrapGeo = makeRoundedBox(0.016 * S, 0.055 * S, 0.016 * S, 0.004 * S, 1, 2.2);
    const lanStrap = makeMesh('reliquary_hanger', lanStrapGeo, matLeather);
    lanStrap.position.set(0, 0.072 * S, 0);
    reliquaryGroup.add(lanStrap);
    lanStrapGeo.dispose();

    // High gothic gorget collar + spectral flame-tethered neck column (bridges torso to head with zero gap)
    const gorgetGeo = makeLatheProfile([
        [0.068 * S, 0], [0.118 * S, 0], [0.128 * S, 0.026 * S],
        [0.106 * S, 0.064 * S], [0.088 * S, 0.064 * S], [0.068 * S, 0.016 * S], [0.068 * S, 0]
    ], 16);
    const gorgetMesh = markNamedPart(makeMesh('dullahan_gorget', gorgetGeo, matArmor));
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.026 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const rStud = 0.011 * S;
    for (const [idx, ang] of [0.55, -0.55, 2.55, -2.55].entries()) {
        const studGeo = new THREE.SphereGeometry(rStud, 8, 6);
        const stud = makeMesh(`gorget_stud_${idx + 1}`, studGeo, matBrass, false);
        stud.position.set(Math.sin(ang) * 0.115 * S, trunk.toUpperTorsoY(L.torsoH + 0.014 * S), Math.cos(ang) * 0.115 * S);
        trunk.upperTorsoHost.add(stud);
        studGeo.dispose();
    }

    const rNeck = 0.056 * S;
    const neckMesh = markNamedPart(makeMesh('neck_column', new THREE.CylinderGeometry(rNeck * 0.92, rNeck * 1.08, 0.12 * S, 12), matFlame, false));
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.018 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    for (const [idx, ang] of [0.35, 1.95, 3.55, 5.15].entries()) {
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const wispGeo = makeTaperedTube([
            [sa * 0.058 * S, trunk.toUpperTorsoY(L.torsoH - 0.005 * S), ca * 0.058 * S],
            [sa * 0.072 * S, trunk.toUpperTorsoY(L.torsoH + 0.032 * S), ca * 0.072 * S],
            [sa * 0.052 * S, trunk.toUpperTorsoY(L.torsoH + 0.074 * S), ca * 0.052 * S]
        ], [0.016 * S, 0.012 * S, 0.004 * S], 8, 6, { profile: 'blade_lock' });
        trunk.upperTorsoHost.add(makeMesh(`neck_flame_wisp_${idx + 1}`, wispGeo, matFlame, false));
        wispGeo.dispose();
    }

    // Dullahan Head (strict vinyl_chibi 4.2-4.5 ratio + glowing eyes + facial morphs)
    const headMesh = markNamedPart(makeMesh('dullahan_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: flameHex, scleraColor: '#1E2430',
            pupilShape: 'slit', highlightStyle: 'single', showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    // Headgear variants (all respect evalVinylHeadPoint axes & zero face occlusion)
    const headCenterY = L.headH * 0.46;
    if (headgearStyle === 'spectral_flame') {
        const bandPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = (i / 16) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 46, 0.008 * S);
            bandPts.push([pt[0], pt[1] + headCenterY, pt[2]]);
        }
        const crownBandGeo = makeTaperedTube(bandPts, 0.015 * S, 24, 8, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('dullahan_crown_band', crownBandGeo, matBrass)));
        crownBandGeo.dispose();

        const plumeSpecs = [
            { az: 180, el: 56, h: 0.14 * S, backZ: -0.09 * S, sideX: 0.015 * S },
            { az: 135, el: 58, h: 0.125 * S, backZ: -0.07 * S, sideX: 0.04 * S },
            { az: -135, el: 58, h: 0.115 * S, backZ: -0.07 * S, sideX: -0.04 * S },
            { az: 85, el: 62, h: 0.11 * S, backZ: -0.04 * S, sideX: 0.045 * S },
            { az: -85, el: 62, h: 0.105 * S, backZ: -0.04 * S, sideX: -0.045 * S }
        ];
        for (const [idx, ps] of plumeSpecs.entries()) {
            const p0 = evalVinylHeadPoint(L.headH, ps.az, ps.el, -0.004 * S);
            const p1 = [p0[0] + ps.sideX * 0.5, p0[1] + ps.h * 0.55, p0[2] + ps.backZ * 0.45];
            const p2 = [p0[0] + ps.sideX, p0[1] + ps.h, p0[2] + ps.backZ];
            const plumeGeo = makeTaperedTube(
                [[p0[0], p0[1] + headCenterY, p0[2]], [p1[0], p1[1] + headCenterY, p1[2]], [p2[0], p2[1] + headCenterY, p2[2]]],
                [0.030 * S, 0.022 * S, 0.005 * S], 10, 6, { profile: 'blade_lock', widthHint: [1, 0, 0] }
            );
            trunk.headPivot.add(makeMesh(`crown_flame_plume_${idx + 1}`, plumeGeo, matFlame, false));
            plumeGeo.dispose();
        }

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const h0 = evalVinylHeadPoint(L.headH, sgn * 58, 48, -0.004 * S);
            const h1 = [h0[0] + sgn * 0.048 * S, h0[1] + 0.055 * S, h0[2] - 0.015 * S];
            const h2 = [h0[0] + sgn * 0.065 * S, h0[1] + 0.125 * S, h0[2] - 0.055 * S];
            const hornGeo = makeTaperedTube(
                [[h0[0], h0[1] + headCenterY, h0[2]], [h1[0], h1[1] + headCenterY, h1[2]], [h2[0], h2[1] + headCenterY, h2[2]]],
                [0.024 * S, 0.015 * S, 0.004 * S], 10, 8
            );
            trunk.headPivot.add(makeMesh(`crown_horn_${side}`, hornGeo, matArmor));
            hornGeo.dispose();
        }
    } else if (headgearStyle === 'cursed_helm') {
        const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        underHair.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(underHair.group);

        const helmCfg = {
            style: 'combat_helm', faceOpenHalfWDeg: 52, faceTopElevDeg: 30, faceBotElevDeg: -38,
            expand: 1.08, crownRidge: 0.020 * S, browPeak: 0.018 * S, chinGuard: false
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.14);
        const helmMesh = markNamedPart(makeMesh('dullahan_cursed_helm', helmGeo, matArmor));
        helmMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const h0 = evalVinylHeadPoint(L.headH, sgn * 72, 42, 0.012 * S);
            const h1 = [h0[0] + sgn * 0.068 * S, h0[1] + 0.050 * S, h0[2] - 0.020 * S];
            const h2 = [h0[0] + sgn * 0.095 * S, h0[1] + 0.135 * S, h0[2] - 0.075 * S];
            const hornGeo = makeTaperedTube(
                [[h0[0], h0[1] + headCenterY, h0[2]], [h1[0], h1[1] + headCenterY, h1[2]], [h2[0], h2[1] + headCenterY, h2[2]]],
                [0.028 * S, 0.018 * S, 0.005 * S], 10, 8
            );
            trunk.headPivot.add(makeMesh(`helm_horn_${side}`, hornGeo, matBrass));
            hornGeo.dispose();
        }
    } else {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', faceOpenHalfWDeg: 54, browPeak: 0.024 * S, tailLength: 0.16 * S
        });
        const hoodMesh = markNamedPart(makeMesh('dullahan_reaper_hood', hoodGeo, matCloth));
        hoodMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 44, 0.028 * S);
        const browGemGeo = makeRoundedBox(0.032 * S, 0.024 * S, 0.016 * S, 0.006 * S, 2, 2.4);
        const browGem = makeMesh('hood_brow_clasp', browGemGeo, matBrass);
        browGem.position.set(browPt[0], browPt[1] + headCenterY, browPt[2]);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();
    }

    // Skinned Arms, Gothic Vambraces, Armored Mitten Hands & Tiered Articulated Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCloth, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const vambraceGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.94, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
        }), 0.12);
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`gauntlet_vambrace_${side}`, vambraceGeo, matArmor)));
        vambraceGeo.dispose();

        const wristTrimGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.24, clearance: 0.019 * S, flareTop: 0.005 * S, flareBot: 0.004 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`gauntlet_trim_${side}`, wristTrimGeo, matBrass));
        wristTrimGeo.dispose();

        const rondelGeo = makeRoundedBox(0.036 * S, 0.044 * S, 0.022 * S, 0.008 * S, 2, 2.4);
        const rondel = makeMesh(`elbow_rondel_${side}`, rondelGeo, matBrass);
        rondel.position.set(sgn * 0.046 * S, -0.02 * S, -0.012 * S);
        arm.lowerAttachFrame.add(rondel);
        rondelGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matArmor, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capGeo = makeCurvedPatch(0.105 * S, 0.11 * S, 0.018 * S, 2.4 / (0.105 * S), 1.4 / (0.11 * S), { oval: 0.72 });
            const cap = makeMesh(`shoulder_cap_${side}`, capGeo, matArmor);
            cap.position.set(sgn * (L.shoulderHalfW + 0.012 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0);
            cap.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.45);
            trunk.upperTorsoHost.add(cap);
            capGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.040 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.132 * S * (0.88 + pauldronsTier * 0.11);
            const pH = 0.145 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.74 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const rimGeo = makeRoundedBox(pW * 0.82, 0.018 * S, pH * 0.72, 0.006 * S, 2, 2.3);
            const rim = makeMesh(`pauldron_rim_${side}`, rimGeo, matBrass);
            rim.position.set(sgn * (pW * 0.38), 0.044 * S, 0);
            rim.rotation.set(0, 0, -sgn * 0.38);
            pPivot.add(rim);
            rimGeo.dispose();

            if (pauldronsTier >= 3) {
                const lameGeo = makeCurvedPatch(pW * 0.92, pH * 0.78, 0.018 * S, 2.5 / Math.max(0.05, pW * 0.92), 1.2 / Math.max(0.05, pH * 0.78), { oval: 0.65 });
                const lame = makeMesh(`pauldron_lame_${side}`, lameGeo, matArmor);
                lame.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.58);
                lame.position.set(sgn * (pW * 0.56), -0.022 * S, 0);
                pPivot.add(lame);
                lameGeo.dispose();

                // Hero Asymmetry 2: Heavy trophy horn spike on left pauldron only
                if (side === 'l') {
                    const spikeGeo = makeTaperedTube([
                        [0.055 * S, 0.032 * S, 0],
                        [0.105 * S, 0.095 * S, -0.018 * S],
                        [0.125 * S, 0.165 * S, -0.045 * S]
                    ], [0.022 * S, 0.014 * S, 0.004 * S], 10, 8);
                    pPivot.add(makeMesh('pauldron_trophy_horn_l', spikeGeo, matBrass));
                    spikeGeo.dispose();
                }
            }
        }
    }

    // Skinned Legs (armor-tightened hip limits by 30%), Greaves & Armored Sabaton Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: { x: [-24, 24], y: [-18, 18], z: [-18, 18] } });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const cuisseGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.24, yEndFrac: 0.86, clearance: 0.013 * S, flareTop: 0.006 * S, flareBot: 0.008 * S
        });
        leg.upperAttachFrame.add(makeMesh(`thigh_cuisse_${side}`, cuisseGeo, matArmor));
        cuisseGeo.dispose();

        const poleynGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.074 * S, 0.036 * S, 0.014 * S, 2, 2.5), 0.12);
        const poleyn = makeMesh(`knee_poleyn_${side}`, poleynGeo, matBrass);
        poleyn.position.set(0, -0.012 * S, 0.056 * S);
        leg.lowerAttachFrame.add(poleyn);
        poleynGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matArmor, sole: matSole, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Skinned Gothic Cape (called AFTER all outer armor/belt/collar shells)
    if (hasCape) {
        buildHumanoidCape(torsoSpec, trunk, matCloth, {
            scale: S, style: 'full_cape', length: 0.72 * S, flareZ: -0.11 * S, claspMat: matBrass
        });
    }

    // Mandatory Sockets + Paladin Role Extension Socket
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.54, 0.04 * S, -0.02 * S], [0.22, 0, 0.18], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_dullahan_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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