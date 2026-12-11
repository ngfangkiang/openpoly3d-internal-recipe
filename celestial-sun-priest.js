// Asset: celestial_sun_priest | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: Celestial Sun-Priest with Orbiting Astrolabe (vinyl_chibi biped_humanoid)
// Rig: 11/15-joint unified skeleton + skinned robe hem + rotating dorsal astrolabe & core_pivot

export const meta = {
    id: 'celestial_sun_priest',
    name: 'Celestial Sun-Priest with Orbiting Astrolabe',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'orbiting_astrolabe'],
    sceneTags: ['character', 'priest', 'mage', 'celestial', 'solar', 'astrolabe', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'solstice_ivory', options: ['solstice_ivory', 'eclipse_indigo', 'dawn_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.92, max: 1.20, step: 0.07 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'sun_crown', options: ['sun_crown', 'celestial_hood', 'circlet_only'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solstice High Priest', values: { colorway: 'solstice_ivory', accentColor: '', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'sun_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Acolyte Seer', values: { colorway: 'solstice_ivory', accentColor: '', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'circlet_only', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Archon of Zenith', values: { colorway: 'dawn_crimson', accentColor: '', buildWidth: 1.20, pauldronsTier: 3, headgearStyle: 'sun_crown', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Eclipse Oracle', values: { colorway: 'eclipse_indigo', accentColor: '#00E5FF', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'celestial_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Veiled Astronomer', values: { colorway: 'dawn_crimson', accentColor: '#FF9E2C', buildWidth: 0.99, pauldronsTier: 1, headgearStyle: 'celestial_hood', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['solar_astrolabe_staff', 'celestial_sun_shrine', 'astral_tome_relic', 'starlight_winged_mantle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeCurvedPatch,
        makeSubdividedSheet, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeVinylHead, makeHoodShell, evalVinylHeadPoint,
        mountPivotAtLocal, makeBonePivot, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['solstice_ivory', 'eclipse_indigo', 'dawn_crimson'], 'solstice_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.92, 1.20, 1.06);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['sun_crown', 'celestial_hood', 'circlet_only'], 'sun_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        solstice_ivory: { robe: '#EFE6D5', vestment: '#2B4375', trim: '#6E4726', brass: '#D4A24C', darkMetal: '#3A414A', skin: '#F4C6A8', hair: '#3B2820', gem: '#FF9E2C', iris: '#D4882A' },
        eclipse_indigo: { robe: '#2D354F', vestment: '#4A336E', trim: '#262A34', brass: '#B8C4D0', darkMetal: '#262B35', skin: '#EBC0A4', hair: '#262A34', gem: '#00E5FF', iris: '#00B8D4' },
        dawn_crimson: { robe: '#A83244', vestment: '#F3E7D3', trim: '#5A3A22', brass: '#E0AE4E', darkMetal: '#3A3236', skin: '#F2C1A0', hair: '#3A241E', gem: '#FFAE33', iris: '#D9534F' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.solstice_ivory;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.455 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        astrolabeY: 0.56 * S, astrolabeZ: -(0.12 * S + 0.145 * S),
        rAstroOuter: (0.285 + (pauldronsTier === 3 ? 0.035 : 0)) * S,
        rAstroMid: 0.215 * S,
        rAstroInner: 0.135 * S,
        rAstroCore: 0.056 * S
    });

    const matSkin = makeMat('mat_priest_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_priest_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.46, metalness: 0.0 });
    const matRobe = makeMat('mat_priest_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matVestment = makeMat('mat_priest_vestment', 'primary_surface', { color: pal.vestment, roughness: 0.82, metalness: 0.04, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_priest_leather', 'secondary_trim', { color: pal.trim, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_priest_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matDarkMetal = makeMat('mat_priest_dark_metal', 'metal_hardware', { color: pal.darkMetal, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86 });
    const matHair = makeMat('mat_priest_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matGem = makeMat('mat_priest_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30, nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matGlass = makeMat('mat_priest_glass', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.36, depthWrite: false
    });

    const matSunDecal = makeCanvasDecal('mat_sun_medallion_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'desert_sunburst', { bgColor: pal.vestment, primaryColor: pal.brass, accentColor: gemHex, transparentBg: false });
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.30, dayEmissive: gemHex, dayEmissiveIntensity: 0.10, nightEmissive: gemHex, nightEmissiveIntensity: 0.55, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.solstice_ivory;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_priest_robe) matByName.mat_priest_robe.color.set(p.robe);
        if (matByName.mat_priest_vestment) matByName.mat_priest_vestment.color.set(p.vestment);
        if (matByName.mat_priest_leather) matByName.mat_priest_leather.color.set(p.trim);
        if (matByName.mat_priest_brass) matByName.mat_priest_brass.color.set(p.brass);
        if (matByName.mat_priest_dark_metal) matByName.mat_priest_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_priest_hair) matByName.mat_priest_hair.color.set(p.hair);
        if (matByName.mat_priest_gem) {
            matByName.mat_priest_gem.color.set(g);
            setDayEmissive(matByName.mat_priest_gem, g, 0.30);
            setNightEmissive(matByName.mat_priest_gem, g, 1.45);
        }
        if (matByName.mat_sun_medallion_decal) {
            setDayEmissive(matByName.mat_sun_medallion_decal, g, 0.10);
            setNightEmissive(matByName.mat_sun_medallion_decal, g, 0.55);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matRobe);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('priest_torso', torsoSpec.makeTorsoGeo(), matRobe));
    trunk.torsoPivot.add(torsoMesh);

    const robeGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.94, { clearance: 0.013 * S, thickness: 0.015 * S, hemFlare: 0.024 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('priest_outer_robe', robeGeo, matRobe)));
    robeGeo.dispose();

    const stoleCuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.50, L.torsoH * 0.92, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S });
    const stoleCuirass = markNamedPart(makeMesh('priest_chest_vestment', stoleCuirassGeo, matVestment));
    stoleCuirass.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(stoleCuirass);
    stoleCuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(makeMesh('priest_sash_belt', beltGeo, matLeather));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.062 * S, 0.024 * S, 0.010 * S, 2, 2.5), 0.10);
    const buckleMesh = makeMesh('priest_belt_buckle', buckleGeo, matBrass);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const beltGem = makeMesh('priest_belt_gem', new THREE.OctahedronGeometry(0.018 * S, 1), matGem, false);
    beltGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(beltGem);

    const chestMedPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.006 * S);
    const medGeo = makeLatheProfile([
        [0, -0.008 * S], [0.052 * S, -0.008 * S], [0.056 * S, 0],
        [0.050 * S, 0.010 * S], [0.044 * S, 0.012 * S], [0, 0.012 * S]
    ], lodSeg(18, 12));
    medGeo.rotateX(Math.PI * 0.5);
    const medMesh = markNamedPart(makeMesh('priest_sun_medallion', medGeo, matBrass));
    medMesh.position.set(chestMedPos[0], trunk.toUpperTorsoY(chestMedPos[1]), chestMedPos[2]);
    trunk.upperTorsoHost.add(medMesh);
    medGeo.dispose();
    mountSurfaceDecal('sun_medallion_decal', medMesh, matSunDecal, [0.080 * S, 0.080 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 });

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, Math.PI * 0.24, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -Math.PI * 0.36, 0.006 * S);
    const sashGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, { mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.046 * S, strapThick: 0.012 * S, inBackMountSpace: false });
    trunk.torsoPivot.add(makeMesh('priest_diagonal_stole', sashGeo, matBrass));
    sashGeo.dispose();

    const pouchGroup = makeOffsetGroup(trunk.hipsPivot, 'astral_pouch_group', { rot: [0, 0, 0.08], pos: [pelvisW * 0.50 + 0.018 * S, 0.02 * S, 0.02 * S] });
    const pouchBodyGeo = makeRoundedBox(0.068 * S, 0.11 * S, 0.095 * S, 0.016 * S, 2, 2.4);
    pouchGroup.add(markNamedPart(makeMesh('belt_pouch_body', pouchBodyGeo, matLeather)));
    pouchBodyGeo.dispose();
    const pouchFlapGeo = makeRoundedBox(0.074 * S, 0.048 * S, 0.102 * S, 0.012 * S, 2, 2.3);
    const pouchFlap = makeMesh('belt_pouch_flap', pouchFlapGeo, matVestment);
    pouchFlap.position.set(0.006 * S, 0.036 * S, 0);
    pouchGroup.add(pouchFlap);
    pouchFlapGeo.dispose();
    const pouchClasp = makeMesh('belt_pouch_clasp', makeRoundedBox(0.016 * S, 0.022 * S, 0.024 * S, 0.004 * S, 1, 2.4), matBrass, false);
    pouchClasp.position.set(0.040 * S, 0.012 * S, 0);
    pouchGroup.add(pouchClasp);
    const scrollGeo = makeLatheProfile([[0, -0.055 * S], [0.014 * S, -0.055 * S], [0.014 * S, 0.055 * S], [0, 0.055 * S]], 10);
    scrollGeo.rotateX(Math.PI * 0.5);
    const scrollMesh = makeMesh('belt_pouch_scroll', scrollGeo, matRobe);
    scrollMesh.position.set(0.005 * S, 0.068 * S, 0);
    pouchGroup.add(scrollMesh);
    scrollGeo.dispose();

    const frontTabGeo = makeSubdividedSheet(0.145 * S, 0.36 * S, 0.012 * S, {
        segX: 5, segY: 8, topWidthRatio: 0.78, bottomWidthRatio: 1.08, curveZ: 0.03 * S, wrapCurvX: -0.4, pleatAmp: 0.006 * S, pleatCount: 2, centered: false
    });
    const frontTabMesh = makeMesh('priest_front_tabard', frontTabGeo, matVestment);
    frontTabMesh.position.set(0, 0.07 * S, Math.max(hipSlice.rz, 0.10 * S) + 0.022 * S);
    trunk.hipsPivot.add(frontTabMesh);
    frontTabGeo.dispose();

    const robeHemPivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.06 * S, -(Math.max(hipSlice.rz, 0.10 * S) + 0.022 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 38], y: [-18, 18], z: [-18, 18] }
    });
    const rearHemGeo = makeSubdividedSheet(0.32 * S * buildWidth, 0.52 * S, 0.014 * S, {
        segX: 8, segY: 10, topWidthRatio: 0.72, bottomWidthRatio: 1.24, curveZ: -0.065 * S, wrapCurvX: 1.35, pleatAmp: 0.009 * S, pleatCount: 3, centered: false
    });
    const rearHemRig = bindAutoSkinByAxis('priest_rear_robe_hem', rearHemGeo, matRobe, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robeHemPivot
    });
    rearHemGeo.dispose();
    if (rearHemRig && rearHemRig.bones) {
        rearHemRig.bones.forEach((b) => registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-15, 36], y: [-16, 16], z: [-16, 16] } }));
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.062 * S, 0], [0.106 * S, -0.008 * S], [0.116 * S, 0.020 * S],
        [0.098 * S, 0.056 * S], [0.072 * S, 0.052 * S], [0.062 * S, 0.012 * S]
    ], lodSeg(18, 12));
    const collarMesh = markNamedPart(makeMesh('priest_solar_collar', collarGeo, matBrass));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.020 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('priest_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.iris, highlightStyle: 'star', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
        const blushGeo = new THREE.SphereGeometry(0.020 * S, 8, 6);
        blushGeo.scale(1.35, 0.72, 0.42);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, {
        hasAhoge: headgearStyle !== 'celestial_hood',
        underHelmet: headgearStyle === 'celestial_hood'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'celestial_hood') {
        const hoodGeo = makeHoodShell(L.headH, { style: 'mage_deep', browPeak: 0.032 * S, browOverhang: 0.028 * S });
        const hoodMesh = markNamedPart(makeMesh('priest_celestial_hood', hoodGeo, matVestment));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();
        const browPt = evalVinylHeadPoint(L.headH, 0, 48, 0.056 * S);
        const hoodClasp = makeMesh('hood_brow_clasp', makeRoundedBox(0.044 * S, 0.036 * S, 0.022 * S, 0.007 * S, 2, 2.4), matBrass);
        hoodClasp.position.set(browPt[0], L.headH * 0.46 + browPt[1], browPt[2]);
        trunk.headPivot.add(hoodClasp);
        const hoodGem = makeMesh('hood_brow_gem', new THREE.OctahedronGeometry(0.014 * S, 1), matGem, false);
        hoodGem.position.set(browPt[0], L.headH * 0.46 + browPt[1], browPt[2] + 0.012 * S);
        trunk.headPivot.add(hoodGem);
    } else {
        const bandR = L.headRx * 1.07;
        const bandGeo = new THREE.TorusGeometry(bandR, 0.014 * S, 8, lodSeg(24, 14));
        bandGeo.rotateX(Math.PI * 0.5);
        bandGeo.scale(1.0, 1.0, L.headRz / L.headRx);
        const bandMesh = markNamedPart(makeMesh('priest_circlet_band', bandGeo, matBrass));
        bandMesh.position.set(0, L.headH * 0.72, 0);
        trunk.headPivot.add(bandMesh);
        bandGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 38, 0.022 * S);
        const browGem = makeMesh('crown_forehead_gem', new THREE.OctahedronGeometry(0.020 * S, 1), matGem, false);
        browGem.position.set(browPt[0], L.headH * 0.46 + browPt[1], browPt[2]);
        trunk.headPivot.add(browGem);

        if (headgearStyle === 'sun_crown') {
            const rayShape = [[-0.016 * S, 0], [0.016 * S, 0], [0.005 * S, 0.135 * S], [0, 0.160 * S], [-0.005 * S, 0.135 * S]];
            const rayGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rayShape, 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }), 0.12);
            const rayAngles = [-68, -45, -22, 0, 22, 45, 68];
            rayAngles.forEach((deg, idx) => {
                const rad = deg * Math.PI / 180;
                const scaleLen = idx === 3 ? 1.18 : (idx % 2 === 0 ? 0.96 : 0.80);
                const ray = makeMesh(`sun_crown_ray_${idx}`, rayGeo, matBrass);
                ray.scale.set(1, scaleLen, 1);
                ray.position.set(Math.sin(rad) * bandR * 0.94, L.headH * 0.76 + Math.cos(rad) * 0.035 * S, 0.015 * S);
                ray.rotation.set(-0.18, 0, -rad * 0.88);
                trunk.headPivot.add(ray);
            });
            rayGeo.dispose();
        } else {
            const cresGeo = new THREE.TorusGeometry(0.036 * S, 0.008 * S, 8, 16, Math.PI * 1.25);
            const cresMesh = makeMesh('circlet_crescent', cresGeo, matBrass);
            cresMesh.position.set(browPt[0], L.headH * 0.46 + browPt[1] + 0.036 * S, browPt[2] - 0.004 * S);
            cresMesh.rotation.z = Math.PI * 0.88;
            trunk.headPivot.add(cresMesh);
            cresGeo.dispose();
        }
    }

    // ---- Orbiting Dorsal Astrolabe Assembly ----
    const astroMountY = trunk.toUpperTorsoY(L.torsoH * 0.68);
    const astroMountZ = -(L.torsoD * 0.5 + 0.010 * S);
    const astroHubY = trunk.toUpperTorsoY(L.astrolabeY);

    const mountPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.15 * S, 0.038 * S, 0.012 * S, 2, 2.4), 0.10);
    const mountPlate = markNamedPart(makeMesh('astrolabe_dorsal_mount', mountPlateGeo, matDarkMetal));
    mountPlate.position.set(0, astroMountY, astroMountZ);
    trunk.upperTorsoHost.add(mountPlate);
    mountPlateGeo.dispose();

    const mountTrimGeo = makeLatheProfile([[0, -0.012 * S], [0.048 * S, -0.012 * S], [0.052 * S, 0.010 * S], [0, 0.012 * S]], 14);
    mountTrimGeo.rotateX(Math.PI * 0.5);
    const mountTrim = makeMesh('astrolabe_mount_boss', mountTrimGeo, matBrass);
    mountTrim.position.set(0, astroMountY, astroMountZ - 0.018 * S);
    trunk.upperTorsoHost.add(mountTrim);
    mountTrimGeo.dispose();

    const gimbalRadius = L.rAstroOuter + 0.026 * S;
    const gimbalArcGeo = new THREE.TorusGeometry(gimbalRadius, 0.012 * S, 8, lodSeg(26, 16), Math.PI * 1.30);
    const gimbalArc = markNamedPart(makeMesh('astrolabe_gimbal_cradle', gimbalArcGeo, matDarkMetal));
    gimbalArc.position.set(0, astroHubY, L.astrolabeZ);
    gimbalArc.rotation.z = Math.PI * 0.85;
    trunk.upperTorsoHost.add(gimbalArc);
    gimbalArcGeo.dispose();

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `astrolabe_bridge_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.042 * S, astroMountY + 0.02 * S, astroMountZ],
            [sgn * 0.105 * S, astroHubY - gimbalRadius * 0.86, L.astrolabeZ],
            [0.012 * S, 0.010 * S],
            matBrass,
            { embed: 0.020 * S, radialSeg: 8, parent: trunk.upperTorsoHost }
        );
    }

    const haloPivot = mountPivotAtLocal('halo_pivot', trunk.upperTorsoHost, [0, astroHubY, L.astrolabeZ], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'z', bobAmpMeters: 0.012, bobHz: 0.55 }
    });

    const outerRingGeo = new THREE.TorusGeometry(L.rAstroOuter, 0.014 * S, 10, lodSeg(32, 20));
    haloPivot.add(markNamedPart(makeMesh('astrolabe_ring_outer', outerRingGeo, matBrass)));
    outerRingGeo.dispose();

    const midRingGeo = new THREE.TorusGeometry(L.rAstroMid, 0.011 * S, 8, lodSeg(28, 16));
    const midRing = markNamedPart(makeMesh('astrolabe_ring_mid', midRingGeo, matBrass));
    midRing.rotation.set(0.32, 0.48, 0);
    haloPivot.add(midRing);
    midRingGeo.dispose();

    const innerRingGeo = new THREE.TorusGeometry(L.rAstroInner, 0.009 * S, 8, lodSeg(24, 14));
    const innerRing = makeMesh('astrolabe_ring_inner', innerRingGeo, matDarkMetal);
    innerRing.rotation.set(-0.42, 0.25, 0.35);
    haloPivot.add(innerRing);
    innerRingGeo.dispose();

    const pinGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, L.rAstroOuter * 2.02, 6);
    for (let i = 0; i < 2; i++) {
        const pin = makeMesh(`astrolabe_axis_pin_${i}`, pinGeo, matBrass, false);
        pin.rotation.z = i === 0 ? 0 : Math.PI * 0.5;
        haloPivot.add(pin);
    }
    pinGeo.dispose();

    const ptrShape = [[-0.010 * S, 0], [0.010 * S, 0], [0, 0.056 * S]];
    const ptrGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ptrShape, 0.009 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }), 0.10);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const ptr = makeMesh(`astrolabe_pointer_${i}`, ptrGeo, i % 2 === 0 ? matBrass : matGem, false);
        ptr.position.set(Math.cos(ang) * (L.rAstroOuter - 0.004 * S), Math.sin(ang) * (L.rAstroOuter - 0.004 * S), 0);
        ptr.rotation.z = ang - Math.PI * 0.5;
        haloPivot.add(ptr);
    }
    ptrGeo.dispose();

    if (pauldronsTier >= 3) {
        const zodiacR = L.rAstroOuter + 0.058 * S;
        const zodiacGeo = new THREE.TorusGeometry(zodiacR, 0.008 * S, 8, lodSeg(32, 18));
        const zodiacRing = makeMesh('astrolabe_zodiac_ring', zodiacGeo, matBrass);
        zodiacRing.rotation.set(0.22, -0.18, 0);
        haloPivot.add(zodiacRing);
        zodiacGeo.dispose();

        const orbGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + 0.4;
            const orb = makeMesh(`astrolabe_planet_orb_${i}`, orbGeo, i === 0 ? matGem : matBrass, false);
            orb.userData.allowFloat = true;
            orb.position.set(Math.cos(ang) * zodiacR, Math.sin(ang) * zodiacR, 0.02 * S * Math.sin(ang * 2));
            haloPivot.add(orb);
        }
        orbGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', haloPivot, [0, 0, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y' }
    });
    const coreSunGeo = new THREE.OctahedronGeometry(L.rAstroCore, 2);
    corePivot.add(markNamedPart(makeMesh('astrolabe_sun_core', coreSunGeo, matGem, false)));
    coreSunGeo.dispose();

    const coreLensGeo = new THREE.SphereGeometry(L.rAstroCore * 1.38, 14, 10);
    corePivot.add(makeMesh('astrolabe_core_lens', coreLensGeo, matGlass, false));
    coreLensGeo.dispose();

    // ---- Limbs, Ceremonial Cuffs, Pauldrons, Mitten Hands & Boots ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveCuffGeo = makeConformedLimbCuff(arm, { clearance: 0.015 * S, flareTop: 0.010 * S, flareBot: 0.022 * S });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, sleeveCuffGeo, matVestment));
        sleeveCuffGeo.dispose();

        const wristTrimGeo = makeConformedLimbCuff(arm, { yStartFrac: 0.78, yEndFrac: 0.96, clearance: 0.020 * S, flareTop: 0.008 * S, flareBot: 0.010 * S });
        arm.lowerAttachFrame.add(makeMesh(`wrist_trim_${side}`, wristTrimGeo, matBrass));
        wristTrimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.020 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.76 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matBrass));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pGem = makeMesh(`pauldron_gem_${side}`, new THREE.OctahedronGeometry(0.015 * S, 1), matGem, false);
            pGem.position.set(sgn * (pW * 0.42), 0.040 * S, 0);
            pPivot.add(pGem);

            if (pauldronsTier >= 3) {
                const finGeo = makeTaperedTube([[0, 0, 0], [sgn * 0.035 * S, 0.068 * S, -0.012 * S]], [0.014 * S, 0.003 * S], 6, 6, { profile: 'blade_lock', widthHint: [0, 0, 1] });
                const finMesh = makeMesh(`pauldron_crest_${side}`, finGeo, matBrass);
                finMesh.position.set(sgn * (pW * 0.28), 0.032 * S, 0);
                pPivot.add(finMesh);
                finGeo.dispose();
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
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matDarkMetal, hardware: matBrass }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    // ---- Standard & Role Sockets + Colliders ----
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, astroMountY, astroMountZ - 0.015 * S], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.52 + 0.02 * S, 0.02 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.95, trunk.toUpperTorsoY(L.shoulderLocalY + 0.08 * S), 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_priest_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addCollider({
        name: 'col_astrolabe_halo', type: 'sphere', parentNode: haloPivot,
        center: [0, 0, 0], radius: L.rAstroOuter + 0.03 * S, layer: 'equipment'
    });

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