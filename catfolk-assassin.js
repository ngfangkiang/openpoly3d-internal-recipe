// Asset: catfolk_assassin | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Pivot: bottom-center

export const meta = {
    id: 'catfolk_assassin',
    name: 'Catfolk Assassin',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'assassin', 'catfolk', 'beastkin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_lynx', options: ['obsidian_lynx', 'sand_caracal', 'snow_leopard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'assassin_hood', options: ['assassin_hood', 'ears_exposed', 'stealth_mask'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Stalker', values: { colorway: 'obsidian_lynx', accentColor: '', buildWidth: 1.0, pauldronsTier: 1, headgearStyle: 'assassin_hood', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Agile Scout', values: { colorway: 'sand_caracal', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'ears_exposed', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Shadow Captain', values: { colorway: 'obsidian_lynx', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'assassin_hood', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Blade', values: { colorway: 'snow_leopard', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'stealth_mask', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Dune Cutthroat', values: { colorway: 'sand_caracal', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 2, headgearStyle: 'ears_exposed', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['curved_shadow_dagger', 'assassin_throwing_knives', 'feline_guild_lantern', 'rooftop_chimney_perch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeCurvedPatch, makeLatheProfile,
        makeTaperedTube, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        mountPivotAtLocal, makeBonePivot, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, makeHoodShell,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand,
        buildStylizedBoot, buildHumanoidScarf, snapToSurface, registerJoint,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_lynx', 'sand_caracal', 'snow_leopard'], 'obsidian_lynx');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['assassin_hood', 'ears_exposed', 'stealth_mask'], 'assassin_hood');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        obsidian_lynx: {
            fur: '#58606E', furAccent: '#CFD6E0', innerEar: '#E69A96', nose: '#3B282C',
            tunic: '#2C3340', scarf: '#B83444', leather: '#4B3324', undersuit: '#232832',
            metal: '#C8A050', hair: '#262A34', gem: '#3FB950'
        },
        sand_caracal: {
            fur: '#D6A16E', furAccent: '#F5DFC2', innerEar: '#E8A598', nose: '#5C382B',
            tunic: '#3D5245', scarf: '#C94B38', leather: '#5A3A22', undersuit: '#342A24',
            metal: '#D4A24C', hair: '#3B2820', gem: '#FF9E2C'
        },
        snow_leopard: {
            fur: '#DCE2EA', furAccent: '#F4F7FB', innerEar: '#EBA8AA', nose: '#5A464C',
            tunic: '#30405A', scarf: '#2F6FD6', leather: '#3F3A44', undersuit: '#262C38',
            metal: '#B8C4D0', hair: '#3A4252', gem: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.obsidian_lynx;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.33 * S * buildWidth,
        torsoD: 0.235 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.19 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.092 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        tailLength: 0.56 * S
    });

    const matFur = makeMat('mat_cat_fur', 'organic_skin', { color: pal.fur, roughness: 0.46, metalness: 0.02 });
    const matFurAccent = makeMat('mat_cat_fur_accent', 'organic_skin', { color: pal.furAccent, roughness: 0.48, metalness: 0.02 });
    const matInnerEar = makeMat('mat_cat_inner_ear', 'organic_skin', { color: pal.innerEar, roughness: 0.44, metalness: 0.02 });
    const matNose = makeMat('mat_cat_nose', 'organic_skin', { color: pal.nose, roughness: 0.36, metalness: 0.04 });
    const matTunic = makeMat('mat_assassin_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matScarf = makeMat('mat_assassin_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matUndersuit = makeMat('mat_assassin_undersuit', 'primary_surface', { color: pal.undersuit, roughness: 0.82, metalness: 0.03, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_assassin_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_assassin_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matSteel = makeMat('mat_assassin_steel', 'metal_hardware', { color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92 });
    const matHair = makeMat('mat_cat_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matBlush = makeMat('mat_cat_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.45, metalness: 0.01 });
    const matGem = makeMat('mat_assassin_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.25,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    const matGuildDecal = makeCanvasDecal('mat_guild_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#1E242E';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.48, -Math.PI * 0.35, Math.PI * 1.15);
        ctx.arc(cx + rOuter * 0.18, cy - rOuter * 0.06, rOuter * 0.36, Math.PI * 1.15, -Math.PI * 0.35, true);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx - rOuter * 0.38, cy + rOuter * 0.34);
        ctx.lineTo(cx + rOuter * 0.38, cy - rOuter * 0.34);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.35, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_lynx;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_cat_fur) matByName.mat_cat_fur.color.set(p.fur);
        if (matByName.mat_cat_fur_accent) matByName.mat_cat_fur_accent.color.set(p.furAccent);
        if (matByName.mat_cat_inner_ear) matByName.mat_cat_inner_ear.color.set(p.innerEar);
        if (matByName.mat_cat_nose) matByName.mat_cat_nose.color.set(p.nose);
        if (matByName.mat_assassin_tunic) matByName.mat_assassin_tunic.color.set(p.tunic);
        if (matByName.mat_assassin_scarf) matByName.mat_assassin_scarf.color.set(p.scarf);
        if (matByName.mat_assassin_undersuit) matByName.mat_assassin_undersuit.color.set(p.undersuit);
        if (matByName.mat_assassin_leather) matByName.mat_assassin_leather.color.set(p.leather);
        if (matByName.mat_assassin_metal) matByName.mat_assassin_metal.color.set(p.metal);
        if (matByName.mat_cat_hair) matByName.mat_cat_hair.color.set(p.hair);
        if (matByName.mat_assassin_gem) {
            matByName.mat_assassin_gem.color.set(g);
            setDayEmissive(matByName.mat_assassin_gem, g, 0.25);
            setNightEmissive(matByName.mat_assassin_gem, g, 1.4);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matUndersuit);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matUndersuit));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.015 * S, openFrontDeg: 22, lapelFlare: 0.014 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const chestGuardGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.50, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S
    });
    const chestGuard = markNamedPart(makeMesh('char_chest_guard', chestGuardGeo, matLeather));
    chestGuard.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestGuard);
    chestGuardGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.092 * S, 0, 0.003 * S);
    const buckleGeo = makeRoundedBox(0.062 * S, 0.052 * S, 0.020 * S, 0.008 * S, 2, 2.4);
    const buckle = makeMesh('char_belt_buckle', buckleGeo, matMetal);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const beltGemGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.014 * S, 0.005 * S, 2, 2.6);
    const beltGem = makeMesh('char_belt_gem', beltGemGeo, matGem, false);
    beltGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.009 * S);
    trunk.torsoPivot.add(beltGem);
    beltGemGeo.dispose();

    const bandStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.85, 0.008 * S);
    const bandEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.15, 0.008 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, bandStart, bandEnd, {
        mode: 'cross_chest', clearance: 0.010 * S, strapWidth: 0.036 * S, strapThick: 0.011 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('assassin_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const claspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, 0.34, 0.012 * S);
    const claspGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.018 * S, 0.007 * S, 2, 2.4);
    const claspMesh = makeMesh('bandolier_clasp', claspGeo, matMetal);
    claspMesh.position.set(claspPos[0], claspPos[1], claspPos[2]);
    claspMesh.rotation.set(0, 0.34, -0.45);
    trunk.torsoPivot.add(claspMesh);
    claspGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const t = 0.25 + i * 0.24;
        const knifePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * (0.30 + t * 0.38), -0.45 + t * 0.85, 0.014 * S);
        const kGeo = makeRoundedBox(0.014 * S, 0.056 * S, 0.009 * S, 0.003 * S, 2, 2.2);
        const kMesh = makeMesh(`bandolier_knife_${i + 1}`, kGeo, matSteel);
        kMesh.position.set(knifePos[0], knifePos[1], knifePos[2]);
        kMesh.rotation.set(0.12, -0.35 + t * 0.7, -0.62);
        trunk.torsoPivot.add(kMesh);
        kGeo.dispose();
    }

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 1.38, 0.012 * S);
    const pouchGeo = makeRoundedBox(0.055 * S, 0.072 * S, 0.068 * S, 0.014 * S, 2, 2.4);
    const pouchMesh = markNamedPart(makeMesh('belt_pouch_l', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.062 * S, 0.030 * S, 0.074 * S, 0.008 * S, 2, 2.4);
    const pouchFlap = makeMesh('belt_pouch_flap_l', pouchFlapGeo, matTunic);
    pouchFlap.position.set(pouchPos[0] + 0.004 * S, pouchPos[1] + 0.022 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchFlap);
    pouchFlapGeo.dispose();

    const pouchStudGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.010 * S, 8);
    const pouchStud = makeMesh('belt_pouch_stud_l', pouchStudGeo, matMetal);
    pouchStud.rotation.z = Math.PI * 0.5;
    pouchStud.position.set(pouchPos[0] + 0.034 * S, pouchPos[1] + 0.012 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchStud);
    pouchStudGeo.dispose();

    const backPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.54, Math.PI, 0.008 * S);
    const backPlateGeo = makeRoundedBox(0.155 * S, 0.145 * S, 0.028 * S, 0.010 * S, 2, 2.4);
    const backPlate = markNamedPart(makeMesh('back_harness_plate', backPlateGeo, matLeather));
    backPlate.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.54), backPos[2] - 0.008 * S);
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();

    mountSurfaceDecal('back_guild_crest', backPlate, matGuildDecal, [0.095 * S, 0.095 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scabGeo = makeRoundedBox(0.034 * S, 0.24 * S, 0.022 * S, 0.008 * S, 2, 2.3);
        const scab = makeMesh(`back_scabbard_${side}`, scabGeo, matUndersuit);
        scab.position.set(sgn * 0.048 * S, trunk.toUpperTorsoY(L.torsoH * 0.54), backPos[2] - 0.022 * S);
        scab.rotation.set(0, 0, sgn * 0.36);
        trunk.upperTorsoHost.add(scab);
        scabGeo.dispose();

        const hiltGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0.004 * S], [0.010 * S, 0.022 * S],
            [0.012 * S, 0.068 * S], [0.017 * S, 0.080 * S], [0, 0.088 * S]
        ], 10);
        const hilt = makeMesh(`back_dagger_hilt_${side}`, hiltGeo, matMetal);
        hilt.position.set(sgn * 0.096 * S, trunk.toUpperTorsoY(L.torsoH * 0.66), backPos[2] - 0.022 * S);
        hilt.rotation.set(0, 0, sgn * 0.36);
        trunk.upperTorsoHost.add(hilt);
        hiltGeo.dispose();
    }

    const neckGeo = new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matFur);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0.062 * S, 0], [0.078 * S, 0.008 * S], [0.082 * S, 0.036 * S],
        [0.072 * S, 0.048 * S], [0.064 * S, 0.042 * S], [0.062 * S, 0]
    ], 16);
    const collarMesh = makeMesh('neck_collar', collarGeo, matTunic);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matFur));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.fur, skinMat: matFur
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.012 * S, 0.006 * S, 2, 2.5);
        const blushMesh = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.004 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matFur, nose: matNose, lip: matNose
    }, {
        headH: L.headH,
        noseStyle: 'vinyl_button',
        mouthStyle: headgearStyle === 'stealth_mask' ? 'none' : 'cat_omega'
    });

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, {
        underHelmet: headgearStyle === 'assassin_hood',
        hasAhoge: headgearStyle !== 'assassin_hood'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earOffset = headgearStyle === 'assassin_hood' ? 0.006 * S : -0.014 * S;
        const earBase = evalVinylHeadPoint(L.headH, sgn * 48, 52, earOffset);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [earBase[0], L.headH * 0.46 + earBase[1], earBase[2]], {
            role: 'ear_emote', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 25], z: side === 'l' ? [-20, 30] : [-30, 20] }
        });

        const outerEarPts = [
            [-0.044 * S, 0], [0.044 * S, 0], [0.028 * S, 0.088 * S],
            [0, 0.132 * S], [-0.028 * S, 0.088 * S]
        ];
        const outerEarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerEarPts, 0.028 * S, 0.008 * S, {
            axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
        }), 0.10);
        const outerEar = markNamedPart(makeMesh(`cat_ear_outer_${side}`, outerEarGeo, matFur));
        outerEar.rotation.set(0.14, sgn * 0.28, -sgn * 0.28);
        earPivot.add(outerEar);
        outerEarGeo.dispose();

        const innerEarPts = [
            [-0.026 * S, 0.012 * S], [0.026 * S, 0.012 * S], [0.016 * S, 0.072 * S],
            [0, 0.102 * S], [-0.016 * S, 0.072 * S]
        ];
        const innerEarGeo = makeBeveledExtrude(innerEarPts, 0.010 * S, 0.004 * S, {
            axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
        });
        const innerEar = makeMesh(`cat_ear_inner_${side}`, innerEarGeo, matInnerEar);
        innerEar.position.set(0, 0, 0.014 * S);
        innerEar.rotation.set(0.14, sgn * 0.28, -sgn * 0.28);
        earPivot.add(innerEar);
        innerEarGeo.dispose();

        const tuftGeo = makeTaperedTube([
            [0, 0.118 * S, 0], [sgn * 0.008 * S, 0.148 * S, -0.004 * S], [sgn * 0.014 * S, 0.168 * S, -0.010 * S]
        ], [0.010 * S, 0.006 * S, 0.002 * S], 6, 8);
        const tuft = makeMesh(`cat_ear_tuft_${side}`, tuftGeo, matFurAccent);
        tuft.rotation.set(0.14, sgn * 0.28, -sgn * 0.28);
        earPivot.add(tuft);
        tuftGeo.dispose();

        if (side === 'l') {
            const ringGeo = new THREE.TorusGeometry(0.014 * S, 0.0038 * S, 8, 14);
            const ring = makeMesh('ear_cuff_l', ringGeo, matMetal);
            ring.position.set(0.044 * S, 0.056 * S, 0.006 * S);
            ring.rotation.set(0.15, 0.45, 0.25);
            earPivot.add(ring);
            ringGeo.dispose();
        }
    }

    if (headgearStyle === 'assassin_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'assassin_cowl', faceOpenHalfWDeg: 52, browPeak: 0.032 * S, browOverhang: 0.022 * S,
            tailLength: 0.14 * S, neckDrapeDrop: 0.05 * S
        });
        const hoodMesh = markNamedPart(makeMesh('assassin_hood', hoodGeo, matTunic));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();
    } else if (headgearStyle === 'stealth_mask') {
        const maskPt = evalVinylHeadPoint(L.headH, 0, -22, 0.014 * S);
        const maskGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.24 * S, 0.115 * S, 0.016 * S, 3.8 / Math.max(0.05, 0.24 * S), 1.4 / Math.max(0.05, 0.115 * S), { oval: 0.65 }), 0.08);
        const maskMesh = markNamedPart(makeMesh('stealth_face_mask', maskGeo, matTunic));
        maskMesh.position.set(0, L.headH * 0.46 + maskPt[1], maskPt[2] - 0.006 * S);
        maskMesh.rotation.set(0.18, 0, 0);
        trunk.headPivot.add(maskMesh);
        maskGeo.dispose();

        const maskClaspGeo = makeRoundedBox(0.036 * S, 0.024 * S, 0.014 * S, 0.005 * S, 2, 2.4);
        const maskClasp = makeMesh('stealth_mask_clasp', maskClaspGeo, matGem, false);
        maskClasp.position.set(0, L.headH * 0.46 + maskPt[1] - 0.004 * S, maskPt[2] + 0.008 * S);
        trunk.headPivot.add(maskClasp);
        maskClaspGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matUndersuit, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.054 * S, rJoint: 0.045 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        const railGeo = makeRoundedBox(0.016 * S, 0.11 * S, 0.020 * S, 0.004 * S, 2, 2.2);
        const railMesh = makeMesh(`hidden_blade_rail_${side}`, railGeo, matMetal);
        railMesh.position.set(sgn * 0.052 * S, -L.lowerArmLen * 0.48, 0.012 * S);
        arm.lowerAttachFrame.add(railMesh);
        railGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matFur, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.032 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.115 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.125 * S, 0.020 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.125 * S), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matLeather));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const trimGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.78, 0.095 * S, 0.016 * S, 2.6 / Math.max(0.05, pW * 0.78), 1.3 / Math.max(0.05, 0.095 * S), { oval: 0.68 }), 0.12);
                const trimMesh = makeMesh(`pauldron_plate_${side}`, trimGeo, matMetal);
                trimMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
                trimMesh.position.set(sgn * (pW * 0.42), 0.036 * S, 0);
                pPivot.add(trimMesh);
                trimGeo.dispose();
            }
        }
    }

    let rightLeg = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matUndersuit, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        if (side === 'r') rightLeg = leg;

        const legUpperSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-48, 48], y: [-25, 25], z: [-28, 28] }
        };
        registerJoint(leg.upperBone, legUpperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.088 * S, 0.082 * S, 0.018 * S, 2.2 / Math.max(0.04, 0.088 * S), 1.6 / Math.max(0.04, 0.082 * S), { oval: 0.72 }), 0.10);
        const kneePad = makeMesh(`knee_pad_${side}`, kneeGeo, matLeather);
        kneePad.position.set(0, -0.018 * S, 0.058 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        if (side === 'r') {
            const strapGeo = makeConformedLimbCuff(leg, {
                segment: 'upper', yStartFrac: 0.36, yEndFrac: 0.56, clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
            });
            leg.upperAttachFrame.add(makeMesh('thigh_strap_r', strapGeo, matLeather));
            strapGeo.dispose();

            const holsterGeo = makeRoundedBox(0.026 * S, 0.11 * S, 0.046 * S, 0.007 * S, 2, 2.3);
            const holster = markNamedPart(makeMesh('thigh_holster_mesh_r', holsterGeo, matLeather));
            holster.position.set(-0.068 * S, -L.upperLegLen * 0.46, 0.008 * S);
            leg.upperAttachFrame.add(holster);
            holsterGeo.dispose();

            const kunaiGeo = makeRoundedBox(0.014 * S, 0.052 * S, 0.022 * S, 0.004 * S, 2, 2.2);
            const kunai = makeMesh('thigh_kunai_hilt_r', kunaiGeo, matMetal);
            kunai.position.set(-0.072 * S, -L.upperLegLen * 0.28, 0.008 * S);
            leg.upperAttachFrame.add(kunai);
            kunaiGeo.dispose();
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matUndersuit, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S });
    }

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.025 * S, -pelvisD * 0.42], {
        role: 'tail_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 45], y: [-45, 45], z: [-25, 25] }
    });
    const tailPts = [
        [0, 0, 0.02 * S],
        [0, -0.04 * S, -0.14 * S],
        [0.03 * S, -0.02 * S, -0.28 * S],
        [0.05 * S, 0.08 * S, -0.40 * S],
        [0.04 * S, 0.20 * S, -0.46 * S]
    ];
    const tailRadii = [0.034 * S, 0.030 * S, 0.026 * S, 0.024 * S, 0.020 * S];
    const tailRig = makeSkinnedTube('cat_tail', tailPts, tailRadii, matFur, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, pinRoot: true, ignoreGroundAlign: true
    });
    const tailTipGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0.014 * S], [0.024 * S, 0.046 * S], [0.012 * S, 0.082 * S], [0, 0.098 * S]
    ], 10);
    const tailTip = makeMesh('cat_tail_tip', tailTipGeo, matFurAccent);
    tailTip.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2]);
    tailTip.rotation.set(-0.35, 0, -0.12);
    tailRig.tipBone.add(tailTip);
    tailTipGeo.dispose();

    buildHumanoidScarf(torsoSpec, trunk, matScarf, {
        scale: S, side: 'l', tasselMat: matMetal
    });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.56], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('quiver_slot', trunk.upperTorsoHost, [0.09 * S, trunk.toUpperTorsoY(L.torsoH * 0.72), -L.torsoD * 0.54], [0, Math.PI, -0.35], {
        accepts: ['ammo_quiver', 'weapon_melee']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.54, 0.06 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });
    if (rightLeg) {
        addSocket('thigh_holster_r', rightLeg.upperBone, [-0.082 * S, -L.upperLegLen * 0.45, 0.008 * S], [0, -Math.PI * 0.5, 0], {
            accepts: ['weapon_melee']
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
            lowerArmLength: Number(L.lowerArmLen.toFixed(4)),
            tailLength: Number(L.tailLength.toFixed(4))
        }
    });
}