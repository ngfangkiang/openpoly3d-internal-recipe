// Asset: arctic_yeti_hide_hunter | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Direction: vinyl_chibi
// Features: Yeti-hide fur parka, sculpted back crossbow quiver with 5 bolts, horn hood / snow-goggle cap, scarf & bandolier

export const meta = {
    id: 'arctic_yeti_hide_hunter',
    name: 'Arctic Yeti-Hide Hunter with Crossbow Quiver',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'hunter', 'ranger', 'arctic', 'yeti', 'crossbow', 'quiver', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacier_yeti', options: ['glacier_yeti', 'aurora_stalker', 'tundra_pelt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.92, max: 1.22, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'yeti_hood', options: ['yeti_hood', 'goggle_cap', 'bare_head'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Glacier Yeti Hunter',
            values: { colorway: 'glacier_yeti', accentColor: '', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'yeti_hood', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Tundra Scout',
            values: { colorway: 'tundra_pelt', accentColor: '', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'bare_head', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Alpha Yeti Tracker',
            values: { colorway: 'glacier_yeti', accentColor: '', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'yeti_hood', nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Aurora Night Stalker',
            values: { colorway: 'aurora_stalker', accentColor: '#00E5FF', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'goggle_cap', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tundra Goggle Marksman',
            values: { colorway: 'tundra_pelt', accentColor: '#FF9E2C', buildWidth: 0.98, pauldronsTier: 3, headgearStyle: 'goggle_cap', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['arctic_heavy_crossbow', 'frost_yeti_mount', 'tundra_hunter_camp_tent', 'bone_ice_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeStrutBetween,
        makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
        makeVinylHead, makeHoodShell, makeHelmetShell, makeHelmetVisor, evalVinylHeadPoint,
        mountPivotAtLocal, inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, buildHumanoidScarf,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier_yeti', 'aurora_stalker', 'tundra_pelt'], 'glacier_yeti');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.92, 1.22, 1.06);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['yeti_hood', 'goggle_cap', 'bare_head'], 'yeti_hood');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        glacier_yeti: {
            fur: '#E6EEF5', parka: '#31546D', leather: '#5C3B24', bone: '#DDD5C4',
            metal: '#B8C4D0', brass: '#D4A24C', skin: '#F4C6A8', hair: '#2A2F3A',
            wood: '#8E623A', fletch: '#C93B4B', glass: '#7FD4F2', gem: '#00E5FF'
        },
        aurora_stalker: {
            fur: '#CFD9E6', parka: '#243248', leather: '#3B2B26', bone: '#CBD2DC',
            metal: '#96A6B8', brass: '#C99A4E', skin: '#EBC0A4', hair: '#232732',
            wood: '#6E4726', fletch: '#3B8C5A', glass: '#5EE8FF', gem: '#00E5FF'
        },
        tundra_pelt: {
            fur: '#DDD2C0', parka: '#3B5E4A', leather: '#6B4226', bone: '#E6D9BE',
            metal: '#AEB8C2', brass: '#D9A441', skin: '#F2C1A0', hair: '#3B2820',
            wood: '#9C6B3F', fletch: '#D96B2B', glass: '#F4C97A', gem: '#FF9E2C'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.glacier_yeti;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.345 * S * buildWidth,
        torsoD: 0.245 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.096 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rNeck: 0.058 * S,
        rEye: 0.065 * 0.42 * S,
        quiverLen: 0.36 * S,
        rQuiverTop: 0.062 * S,
        rQuiverBot: 0.042 * S,
        pouchW: 0.068 * S,
        pouchH: 0.105 * S,
        pouchD: 0.095 * S
    });

    const matYetiFur = makeMat('mat_yeti_fur', 'primary_surface', {
        color: pal.fur, roughness: 0.90, metalness: 0.02, microKind: 'hide_wrinkle', aoBottom: 0.78
    });
    const matParka = makeMat('mat_arctic_parka', 'cloth_accent', {
        color: pal.parka, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_hunter_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matBone = makeMat('mat_yeti_bone', 'stone_mineral', {
        color: pal.bone, roughness: 0.56, metalness: 0.04, microKind: 'horn_bone'
    });
    const matWood = makeMat('mat_bolt_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matFletch = makeMat('mat_bolt_fletch', 'cloth_accent', {
        color: pal.fletch, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_steel_hardware', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matSkin = makeMat('mat_char_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.44, metalness: 0.02
    });
    const matBlush = makeMat('mat_char_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.48, metalness: 0.02
    });
    const matHair = makeMat('mat_char_hair', 'primary_surface', {
        color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72
    });
    const matGlass = makeMat('mat_goggle_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.24, transparent: true, opacity: 0.78, depthWrite: false
    });
    const matGem = makeMat('mat_frost_core', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.25,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matClanDecal = makeCanvasDecal('mat_clan_medallion', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.fillStyle = '#2A3848';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#E6EEF5';
        ctx.lineWidth = w * 0.05;
        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI) / 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rOuter * 0.16, cy + Math.sin(ang) * rOuter * 0.16);
            ctx.lineTo(cx + Math.cos(ang) * rOuter * 0.66, cy + Math.sin(ang) * rOuter * 0.66);
            ctx.stroke();
        }
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.18, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier_yeti;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_yeti_fur) matByName.mat_yeti_fur.color.set(p.fur);
        if (matByName.mat_arctic_parka) matByName.mat_arctic_parka.color.set(p.parka);
        if (matByName.mat_hunter_leather) matByName.mat_hunter_leather.color.set(p.leather);
        if (matByName.mat_yeti_bone) matByName.mat_yeti_bone.color.set(p.bone);
        if (matByName.mat_steel_hardware) matByName.mat_steel_hardware.color.set(p.metal);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_bolt_fletch) matByName.mat_bolt_fletch.color.set(p.fletch);
        if (matByName.mat_goggle_glass) matByName.mat_goggle_glass.color.set(p.glass);
        if (matByName.mat_frost_core) {
            matByName.mat_frost_core.color.set(g);
            setDayEmissive(matByName.mat_frost_core, g, 0.25);
            setNightEmissive(matByName.mat_frost_core, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.070 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.205 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('hunter_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const parkaGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.95, {
        clearance: 0.015 * S, thickness: 0.018 * S, hemFlare: 0.028 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('parka_tunic', parkaGeo, matParka)));
    parkaGeo.dispose();

    const yetiMantleGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.54, L.torsoH * 0.94, {
        isArmorPlate: true, clearance: 0.010 * S, thickness: 0.022 * S, hemFlare: 0.016 * S
    });
    const yetiMantle = markNamedPart(makeMesh('yeti_hide_mantle', yetiMantleGeo, matYetiFur));
    yetiMantle.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(yetiMantle);
    yetiMantleGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.065 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('hunter_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const hemSlice = torsoSpec.evalOuterAtY(0.025 * S, 0.008 * S);
    const furHemPts = [];
    for (let i = 0; i <= 16; i++) {
        const ang = (i / 16) * Math.PI * 2;
        furHemPts.push([Math.sin(ang) * (hemSlice.rx + 0.012 * S), 0.024 * S, Math.cos(ang) * (hemSlice.rz + 0.012 * S) + hemSlice.cz]);
    }
    const furHemGeo = makeTaperedTube(furHemPts, 0.022 * S, 24, 8, { closed: true, profile: 'round' });
    trunk.torsoPivot.add(makeMesh('parka_fur_hem', furHemGeo, matYetiFur));
    furHemGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.105 * S, 0, 0.004 * S);
    const buckleFrameGeo = makeRoundedBox(0.064 * S, 0.054 * S, 0.022 * S, 0.010 * S, 2, 2.5);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matBrass, false);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.030 * S, 0.030 * S, 0.016 * S, 0.008 * S, 2, 2.2);
    const buckleGem = makeMesh('belt_frost_rune', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.009 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const bandStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, -0.58, 0.012 * S);
    const bandEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, 1.15, 0.012 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, bandStart, bandEnd, {
        inBackMountSpace: false, clearance: 0.014 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('hunter_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (const [idx, uAng] of [[-0.22, L.torsoH * 0.72], [0.32, L.torsoH * 0.44]].entries()) {
        const claspPos = torsoSpec.evalOuterSurfaceAt(uAng[1], uAng[0], 0.020 * S);
        const claspGeo = makeLatheProfile([
            [0, -0.016 * S], [0.007 * S, -0.012 * S], [0.009 * S, 0], [0.007 * S, 0.012 * S], [0, 0.016 * S]
        ], 10);
        const clasp = makeMesh(`bandolier_bone_toggle_${idx + 1}`, claspGeo, matBone, false);
        clasp.position.set(claspPos[0], claspPos[1], claspPos[2]);
        clasp.rotation.set(0.15, uAng[0], 0.65);
        trunk.torsoPivot.add(clasp);
        claspGeo.dispose();
    }

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, Math.PI * 0.5, 0.016 * S);
    const pouchGroup = makeGroup('hip_pouch_l');
    pouchGroup.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    const pouchBodyGeo = makeRoundedBox(L.pouchW, L.pouchH, L.pouchD, 0.016 * S, 2, 2.4);
    const pouchBody = markNamedPart(makeMesh('hip_pouch_body', pouchBodyGeo, matLeather));
    pouchGroup.add(pouchBody);
    pouchBodyGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(L.pouchW * 1.06, L.pouchH * 0.42, L.pouchD * 1.05, 0.014 * S, 2, 2.3);
    const pouchFlap = makeMesh('hip_pouch_flap', pouchFlapGeo, matYetiFur);
    pouchFlap.position.set(0.006 * S, L.pouchH * 0.28, 0);
    pouchGroup.add(pouchFlap);
    pouchFlapGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.014 * S, 0.022 * S, 0.020 * S, 0.004 * S, 2, 2.2);
    const pouchClasp = makeMesh('hip_pouch_clasp', pouchClaspGeo, matBrass, false);
    pouchClasp.position.set(L.pouchW * 0.52, 0.004 * S, 0);
    pouchGroup.add(pouchClasp);
    pouchClaspGeo.dispose();
    trunk.torsoPivot.add(pouchGroup);

    const chestMedallionPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0.36, 0.014 * S);
    const medallionGeo = makeLatheProfile([
        [0, -0.008 * S], [0.028 * S, -0.008 * S], [0.032 * S, 0], [0.028 * S, 0.008 * S], [0, 0.008 * S]
    ], 16);
    const medallionMesh = makeMesh('chest_clan_medallion', medallionGeo, matBrass, false);
    medallionMesh.position.set(chestMedallionPos[0], trunk.toUpperTorsoY(chestMedallionPos[1]), chestMedallionPos[2]);
    medallionMesh.rotation.set(Math.PI * 0.5, 0, -0.36);
    trunk.upperTorsoHost.add(medallionMesh);
    medallionGeo.dispose();

    mountSurfaceDecal('clan_medallion_decal', medallionMesh, matClanDecal, [0.048 * S, 0.048 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(L.rNeck * 0.94, L.rNeck * 1.06, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.064 * S, -0.022 * S], [0.108 * S, -0.020 * S], [0.118 * S, 0.005 * S],
        [0.104 * S, 0.030 * S], [0.066 * S, 0.026 * S], [0.064 * S, -0.022 * S]
    ], 18);
    const furCollar = markNamedPart(makeMesh('yeti_fur_collar', collarGeo, matYetiFur));
    furCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.004 * S), 0);
    trunk.upperTorsoHost.add(furCollar);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('hunter_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22
        });

        const blushGeo = makeRoundedBox(0.044 * S, 0.020 * S, 0.012 * S, 0.008 * S, 2, 2.4);
        const blush = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    if (headgearStyle === 'yeti_hood') {
        const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        underHair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(underHair.group);

        const hoodGeo = makeHoodShell(L.headH, {
            style: 'ranger_pointed', expand: 0.14, crownExpand: 0.16, sideExpand: 0.14, backExpand: 0.16,
            wallThick: 0.024 * S, faceOpenHalfWDeg: 56, faceTopElevDeg: 38, faceBotElevDeg: -36,
            browOverhang: 0.024 * S, tailLength: 0.16 * S, tailDroop: 0.06 * S
        });
        const hoodMesh = markNamedPart(makeMesh('yeti_hide_hood', hoodGeo, matYetiFur));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        for (const sgn of [-1, 1]) {
            const hBase = evalVinylHeadPoint(L.headH, sgn * 50, 56, 0.026 * S);
            const hornLenScale = sgn > 0 ? 1.0 : 0.86;
            const hornPts = [
                [hBase[0], hBase[1] + L.headH * 0.46, hBase[2]],
                [hBase[0] + sgn * 0.065 * S * hornLenScale, hBase[1] + L.headH * 0.46 + 0.048 * S * hornLenScale, hBase[2] + 0.022 * S],
                [hBase[0] + sgn * 0.098 * S * hornLenScale, hBase[1] + L.headH * 0.46 + 0.105 * S * hornLenScale, hBase[2] + 0.054 * S]
            ];
            const hornGeo = makeTaperedTube(hornPts, [0.026 * S, 0.017 * S, 0.005 * S], 12, 8, { capEnds: true });
            trunk.headPivot.add(markNamedPart(makeMesh(`yeti_hood_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matBone)));
            hornGeo.dispose();

            const ringGeo = makeLatheProfile([
                [0.020 * S, -0.008 * S], [0.028 * S, -0.008 * S], [0.028 * S, 0.008 * S], [0.020 * S, 0.008 * S], [0.020 * S, -0.008 * S]
            ], 12);
            const hornRing = makeMesh(`horn_brass_band_${sgn > 0 ? 'l' : 'r'}`, ringGeo, matBrass, false);
            hornRing.position.set(hBase[0] + sgn * 0.018 * S, hBase[1] + L.headH * 0.46 + 0.012 * S, hBase[2] + 0.006 * S);
            hornRing.rotation.set(0.3, 0, -sgn * 0.8);
            trunk.headPivot.add(hornRing);
            ringGeo.dispose();
        }
    } else if (headgearStyle === 'goggle_cap') {
        const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        underHair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(underHair.group);

        const helmCfg = {
            style: 'combat_helm', expand: 0.11, crownExpand: 0.13, sideExpand: 0.11, backExpand: 0.12,
            wallThick: 0.020 * S, faceOpenHalfWDeg: 60, faceTopElevDeg: 32, faceBotElevDeg: -34,
            chinGuard: false, cheekDropDeg: -10, napeDropDeg: -18
        };
        const capGeo = makeHelmetShell(L.headH, helmCfg);
        const capMesh = markNamedPart(makeMesh('arctic_fur_cap', capGeo, matYetiFur));
        capMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(capMesh);
        capGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle', visorThick: 0.012 * S });
        const visorMesh = markNamedPart(makeMesh('arctic_snow_goggles', visorGeo, matGlass));
        visorMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();

        const browGeo = makeRoundedBox(0.18 * S, 0.026 * S, 0.036 * S, 0.008 * S, 2, 2.4);
        const browBar = makeMesh('goggle_brow_bar', browGeo, matBrass, false);
        const browPt = evalVinylHeadPoint(L.headH, 0, 32, 0.044 * S);
        browBar.position.set(browPt[0], browPt[1] + L.headH * 0.46, browPt[2]);
        trunk.headPivot.add(browBar);
        browGeo.dispose();
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, { hasAhoge: true, claspMat: matBrass });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const circletPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + (i / 16) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 46, 0.026 * S);
            circletPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const bandGeo = makeTaperedTube(circletPts, 0.014 * S, 24, 8, { closed: true, profile: 'strap', aspect: 1.5 });
        trunk.headPivot.add(markNamedPart(makeMesh('hunter_fur_headband', bandGeo, matYetiFur)));
        bandGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matParka, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.25, yEndFrac: 0.88,
            clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, bracerGeo, matLeather));
        bracerGeo.dispose();

        const furCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.06, yEndFrac: 0.28,
            clearance: 0.018 * S, flareTop: 0.014 * S, flareBot: 0.010 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`fur_arm_cuff_${side}`, furCuffGeo, matYetiFur));
        furCuffGeo.dispose();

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
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.13 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(
                pW, 0.145 * S, 0.026 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.145 * S), { oval: 0.74 }
            ), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_yeti_${side}`, pGeo, matYetiFur));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimPlateGeo = bakeConvexEdgeHighlight(makeCurvedPatch(
                pW * 0.72, 0.085 * S, 0.016 * S, 2.5 / Math.max(0.05, pW * 0.72), 1.2 / Math.max(0.05, 0.085 * S), { oval: 0.65 }
            ), 0.14);
            const trimPlate = makeMesh(`pauldron_bone_plate_${side}`, trimPlateGeo, matBone);
            trimPlate.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            trimPlate.position.set(sgn * (pW * 0.38), 0.036 * S, 0);
            pPivot.add(trimPlate);
            trimPlateGeo.dispose();

            if (pauldronsTier >= 3) {
                const spikePts = [
                    [sgn * (pW * 0.34), 0.032 * S, 0],
                    [sgn * (pW * 0.62), 0.072 * S, -0.012 * S],
                    [sgn * (pW * 0.78), 0.112 * S, -0.022 * S]
                ];
                const spikeGeo = makeTaperedTube(spikePts, [0.020 * S, 0.012 * S, 0.004 * S], 10, 8, { capEnds: true });
                pPivot.add(makeMesh(`pauldron_tusk_${side}`, spikeGeo, matBone));
                spikeGeo.dispose();
            }
        }
    }

    let rightLegRef = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        if (side === 'r') rightLegRef = leg;
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeFurGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.06, yEndFrac: 0.34,
            clearance: 0.018 * S, flareTop: 0.016 * S, flareBot: 0.010 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`boot_fur_cuff_${side}`, kneeFurGeo, matYetiFur));
        kneeFurGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    const quiverGroup = makeGroup('crossbow_quiver_pack');
    const qMountY = trunk.toUpperTorsoY(L.torsoH * 0.62);
    const qMountZ = -(L.torsoD * 0.5 + 0.064 * S);
    quiverGroup.position.set(-0.04 * S, qMountY, qMountZ);
    quiverGroup.rotation.set(0.10, 0.06, -0.34);

    const quiverBodyGeo = makeLatheProfile([
        [0, -L.quiverLen * 0.5],
        [L.rQuiverBot * 0.92, -L.quiverLen * 0.5],
        [L.rQuiverBot, -L.quiverLen * 0.42],
        [L.rQuiverTop * 0.94, L.quiverLen * 0.38],
        [L.rQuiverTop * 1.06, L.quiverLen * 0.50],
        [L.rQuiverTop * 0.84, L.quiverLen * 0.50],
        [L.rQuiverTop * 0.80, L.quiverLen * 0.34],
        [0, L.quiverLen * 0.32]
    ], 16);
    quiverGroup.add(markNamedPart(makeMesh('crossbow_quiver_body', quiverBodyGeo, matLeather)));
    quiverBodyGeo.dispose();

    const quiverFurGeo = makeLatheProfile([
        [L.rQuiverTop * 0.86, L.quiverLen * 0.36],
        [L.rQuiverTop * 1.24, L.quiverLen * 0.39],
        [L.rQuiverTop * 1.28, L.quiverLen * 0.48],
        [L.rQuiverTop * 1.12, L.quiverLen * 0.54],
        [L.rQuiverTop * 0.84, L.quiverLen * 0.50],
        [L.rQuiverTop * 0.86, L.quiverLen * 0.36]
    ], 16);
    quiverGroup.add(markNamedPart(makeMesh('quiver_fur_rim', quiverFurGeo, matYetiFur)));
    quiverFurGeo.dispose();

    for (const [idx, yFrac] of [-0.26, 0.16].entries()) {
        const rBand = (L.rQuiverBot + (L.rQuiverTop - L.rQuiverBot) * (yFrac + 0.5)) * 1.05;
        const bandGeo = makeLatheProfile([
            [rBand - 0.004 * S, -0.012 * S], [rBand + 0.005 * S, -0.012 * S],
            [rBand + 0.005 * S, 0.012 * S], [rBand - 0.004 * S, 0.012 * S], [rBand - 0.004 * S, -0.012 * S]
        ], 16);
        const band = makeMesh(`quiver_brass_band_${idx + 1}`, bandGeo, matBrass, false);
        band.position.set(0, L.quiverLen * yFrac, 0);
        quiverGroup.add(band);
        bandGeo.dispose();
    }

    const boltOffsets = [
        [0, 0, 0.012 * S],
        [-0.022 * S, 0.016 * S, 0.004 * S],
        [0.022 * S, 0.014 * S, -0.006 * S],
        [-0.018 * S, -0.018 * S, -0.008 * S],
        [0.020 * S, -0.016 * S, 0.008 * S]
    ];
    for (let i = 0; i < boltOffsets.length; i++) {
        const [bx, bz, dy] = boltOffsets[i];
        const boltLen = 0.20 * S + dy;
        const shaft = makeMesh(`crossbow_bolt_shaft_${i + 1}`, new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, boltLen, 8), matWood);
        shaft.position.set(bx, L.quiverLen * 0.42 + boltLen * 0.36, bz);
        shaft.rotation.set((rand() - 0.5) * 0.10, i * 0.9, (rand() - 0.5) * 0.10);
        quiverGroup.add(shaft);

        const fletchGeo = makeRoundedBox(0.026 * S, 0.052 * S, 0.006 * S, 0.002 * S, 1, 2.0);
        const fletch = makeMesh(`crossbow_bolt_fletch_${i + 1}`, fletchGeo, matFletch, false);
        fletch.position.set(bx, L.quiverLen * 0.42 + boltLen * 0.68, bz);
        fletch.rotation.set(shaft.rotation.x, shaft.rotation.y, shaft.rotation.z);
        quiverGroup.add(fletch);
        fletchGeo.dispose();

        const nockGeo = makeRoundedBox(0.012 * S, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.0);
        const nock = makeMesh(`crossbow_bolt_nock_${i + 1}`, nockGeo, matMetal, false);
        nock.position.set(bx, L.quiverLen * 0.42 + boltLen * 0.86, bz);
        quiverGroup.add(nock);
        nockGeo.dispose();
    }

    const charmGeo = makeLatheProfile([
        [0, -0.024 * S], [0.016 * S, -0.004 * S], [0.018 * S, 0.010 * S], [0, 0.026 * S]
    ], 8);
    const charmMesh = markNamedPart(makeMesh('quiver_frost_charm', charmGeo, matGem, false));
    charmMesh.position.set(-L.rQuiverTop * 1.15, L.quiverLen * 0.14, -0.012 * S);
    quiverGroup.add(charmMesh);
    charmGeo.dispose();

    trunk.upperTorsoHost.add(quiverGroup);

    makeStrutBetween('quiver_mount_strut_top', [-0.02 * S, qMountY + 0.06 * S, -L.torsoD * 0.36], [-0.04 * S, qMountY + 0.05 * S, qMountZ], 0.018 * S, matLeather, {
        embed: 0.020 * S, radialSeg: 8, parent: trunk.upperTorsoHost
    });
    makeStrutBetween('quiver_mount_strut_bot', [-0.04 * S, qMountY - 0.09 * S, -L.torsoD * 0.34], [-0.05 * S, qMountY - 0.09 * S, qMountZ], 0.016 * S, matLeather, {
        embed: 0.020 * S, radialSeg: 8, parent: trunk.upperTorsoHost
    });

    buildHumanoidScarf(torsoSpec, trunk, matParka, {
        scale: S, side: 'l', cowlYFrac: 0.94, hasFrontDrape: true, hasTail: true,
        tailLen: 0.34 * S, tasselMat: matYetiFur
    });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('quiver_slot', trunk.upperTorsoHost, [-0.04 * S, qMountY, qMountZ - 0.02 * S], [0, Math.PI, -0.34], {
        accepts: ['ammo_quiver']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.48, 0.08 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });
    if (rightLegRef) {
        addSocket('thigh_holster_r', rightLegRef.upperBone, [-0.072 * S, -L.upperLegLen * 0.45, 0.02 * S], [0, -Math.PI * 0.5, 0], {
            accepts: ['weapon_melee', 'tool']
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