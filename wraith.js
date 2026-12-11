// Asset: wraith | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Spectral Wraith humanoid character (vinyl_chibi 4.2x head ratio, biped_humanoid hybrid rig, 3 headgear modes)
export const meta = {
    id: 'wraith',
    name: 'Spectral Wraith',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'wraith', 'undead', 'spectral', 'dark_fantasy', 'mage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_cyan', options: ['abyssal_cyan', 'crypt_amethyst', 'ashen_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 0.95, min: 0.88, max: 1.16, step: 0.07 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'deep_hood', options: ['deep_hood', 'iron_crown', 'bare_skull'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Abyssal Wraith', values: { colorway: 'abyssal_cyan', accentColor: '', buildWidth: 0.95, pauldronsTier: 2, headgearStyle: 'deep_hood', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lean Shade', values: { colorway: 'abyssal_cyan', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'bare_skull', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Dread Sovereign', values: { colorway: 'ashen_crimson', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'iron_crown', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Soulfire Night', values: { colorway: 'abyssal_cyan', accentColor: '#00E5FF', buildWidth: 0.95, pauldronsTier: 3, headgearStyle: 'deep_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crypt Regent', values: { colorway: 'crypt_amethyst', accentColor: '#C056FF', buildWidth: 1.02, pauldronsTier: 2, headgearStyle: 'iron_crown', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['spectral_reaper_scythe', 'cursed_soul_lantern', 'tattered_shadow_wings', 'gothic_crypt_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, makeHoodShell,
        evalVinylHeadPoint, mountPivotAtLocal, makeBonePivot, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, bindAutoSkinByAxis, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_cyan', 'crypt_amethyst', 'ashen_crimson'], 'abyssal_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 0.95);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['deep_hood', 'iron_crown', 'bare_skull'], 'deep_hood');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        abyssal_cyan: { robe: '#252C3D', leather: '#322B3B', iron: '#3E4654', silver: '#9FB2C6', skin: '#B8C7D6', hair: '#273142', core: '#00E5FF' },
        crypt_amethyst: { robe: '#2E223B', leather: '#2B2033', iron: '#473D54', silver: '#B4A7C8', skin: '#C9BEDB', hair: '#2A1F38', core: '#C056FF' },
        ashen_crimson: { robe: '#2B2427', leather: '#382528', iron: '#443A3E', silver: '#B8ABA6', skin: '#D4C8BF', hair: '#2E2326', core: '#FF3B6B' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.abyssal_cyan;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.45 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.19 * S, neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S, shoulderHalfW: 0.196 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.094 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S
    });

    const matRobe = makeMat('mat_wraith_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_wraith_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matIron = makeMat('mat_wraith_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.25 });
    const matSilver = makeMat('mat_wraith_silver', 'primary_surface', { color: pal.silver, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matSkin = makeMat('mat_wraith_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matHair = makeMat('mat_wraith_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matCore = makeMat('mat_wraith_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35, nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matGlass = makeMat('mat_wraith_glass', 'glass_clear', {
        color: '#AEE8F8', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.42, depthWrite: false
    });

    const sigilDecalMat = makeCanvasDecal('decal_wraith_sigil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = Math.max(4, w * 0.032);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.12);
        ctx.lineTo(w * 0.78, h * 0.5);
        ctx.lineTo(w * 0.5, h * 0.88);
        ctx.lineTo(w * 0.22, h * 0.5);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.16, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.26);
        ctx.lineTo(w * 0.5, h * 0.74);
        ctx.stroke();
    }, {
        size: 256, roughness: 0.35, metalness: 0.15,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.15 : 0.25,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.25, nightEmissive: coreHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_cyan;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_wraith_robe) matByName.mat_wraith_robe.color.set(p.robe);
        if (matByName.mat_wraith_leather) matByName.mat_wraith_leather.color.set(p.leather);
        if (matByName.mat_wraith_iron) matByName.mat_wraith_iron.color.set(p.iron);
        if (matByName.mat_wraith_silver) matByName.mat_wraith_silver.color.set(p.silver);
        if (matByName.mat_wraith_skin) matByName.mat_wraith_skin.color.set(p.skin);
        if (matByName.mat_wraith_hair) matByName.mat_wraith_hair.color.set(p.hair);
        if (matByName.mat_wraith_core) {
            matByName.mat_wraith_core.color.set(c);
            setDayEmissive(matByName.mat_wraith_core, c, 0.35);
            setNightEmissive(matByName.mat_wraith_core, c, 1.45);
        }
        if (matByName.decal_wraith_sigil) {
            setDayEmissive(matByName.decal_wraith_sigil, c, 0.25);
            setNightEmissive(matByName.decal_wraith_sigil, c, 1.15);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matRobe);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    trunk.torsoPivot.add(markNamedPart(makeMesh('wraith_torso', torsoSpec.makeTorsoGeo(), matLeather)));

    const robeGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.95, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 22, lapelFlare: 0.014 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('wraith_robe', robeGeo, matRobe)));
    robeGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.50, L.torsoH * 0.93, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('wraith_cuirass', cuirassGeo, matIron));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.06 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('wraith_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    // Ribcage silver trim bars on upper cuirass
    for (let i = 0; i < 2; i++) {
        const ribY = L.torsoH * (0.64 + i * 0.13);
        for (const sgn of [-1, 1]) {
            const p0 = torsoSpec.evalOuterSurfaceAt(ribY, sgn * 0.24, 0.004 * S);
            const p1 = torsoSpec.evalOuterSurfaceAt(ribY + 0.018 * S, sgn * 0.78, 0.005 * S);
            const ribGeo = makeTaperedTube([p0, p1], [0.009 * S, 0.006 * S], 8, 6, { profile: 'd_trim' });
            const ribMesh = makeMesh(`chest_rib_${sgn > 0 ? 'l' : 'r'}_${i}`, ribGeo, matSilver);
            ribMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
            trunk.upperTorsoHost.add(ribMesh);
            ribGeo.dispose();
        }
    }

    // Standard energy core node (core_pivot) mounted on front chest
    const corePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.73, 0, 0.006 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [corePos[0], trunk.toUpperTorsoY(corePos[1]), corePos[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const bezelGeo = makeLatheProfile([[0, -0.008 * S], [0.036 * S, -0.008 * S], [0.042 * S, 0.006 * S], [0.030 * S, 0.012 * S], [0, 0.012 * S]], 12);
    const bezelMesh = makeMesh('soul_core_bezel', bezelGeo, matSilver);
    bezelMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(bezelMesh);
    bezelGeo.dispose();
    const gemRaw = new THREE.OctahedronGeometry(0.025 * S, 0);
    gemRaw.scale(0.85, 1.25, 0.65);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRaw), 0.14);
    const gemMesh = markNamedPart(makeMesh('soul_core_gem', gemGeo, matCore, false));
    gemMesh.position.set(0, 0, 0.012 * S);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    // Diagonal asymmetric chain bandolier across torso
    const bandStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.58, 0.010 * S);
    const bandEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.92, 0.010 * S);
    const bandGeo = makeTorsoConformedStrap(torsoSpec, bandStart, bandEnd, {
        mode: 'cross_chest', clearance: 0.010 * S, strapWidth: 0.026 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('wraith_bandolier', bandGeo, matIron)));
    bandGeo.dispose();
    for (let i = 0; i < 3; i++) {
        const t = 0.25 + i * 0.25;
        const mY = bandStart[1] + (bandEnd[1] - bandStart[1]) * t;
        const mAng = 0.58 + (-0.92 - 0.58) * t;
        const mPos = torsoSpec.evalOuterSurfaceAt(mY, mAng, 0.014 * S);
        const linkGeo = makeRoundedBox(0.022 * S, 0.028 * S, 0.012 * S, 0.004 * S, 2, 2.2);
        const linkMesh = makeMesh(`bandolier_clasp_${i}`, linkGeo, matSilver);
        linkMesh.position.set(mPos[0], mPos[1], mPos[2]);
        linkMesh.rotation.y = mAng;
        trunk.torsoPivot.add(linkMesh);
        linkGeo.dispose();
    }

    // Belt buckle, front arcane tabard + decal, and asymmetric hip gear
    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.102 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.062 * S, 0.056 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckleMesh = makeMesh('wraith_belt_buckle', buckleGeo, matSilver);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const tabardGeo = makeSubdividedSheet(0.14 * S, 0.34 * S, 0.012 * S, {
        segX: 6, segY: 8, topWidthRatio: 0.85, bottomWidthRatio: 1.15, curveZ: 0.03 * S, wrapCurvX: 0.9, centered: false
    });
    const tabardMesh = markNamedPart(makeMesh('wraith_front_tabard', tabardGeo, matRobe));
    tabardMesh.position.set(0, 0.045 * S, pelvisD * 0.5 + 0.018 * S);
    trunk.hipsPivot.add(tabardMesh);
    tabardGeo.dispose();
    mountSurfaceDecal('tabard_sigil_decal', tabardMesh, sigilDecalMat, [0.10 * S, 0.14 * S], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -0.02 * S], conformToSurface: 'auto'
    });

    // Asymmetric left-hip spectral soul lantern
    const lanternPos = torsoSpec.evalOuterSurfaceAt(0.06 * S, 1.38, 0.036 * S);
    const lanternGroup = K.makeGroup('hip_soul_lantern');
    lanternGroup.position.set(lanternPos[0], lanternPos[1], lanternPos[2]);
    lanternGroup.rotation.z = 0.16;
    const rLantern = 0.036 * S;
    const lCapGeo = makeLatheProfile([[0, 0], [rLantern * 1.15, 0], [rLantern * 0.72, 0.028 * S], [0, 0.034 * S]], 8);
    const lCap = makeMesh('lantern_cap', lCapGeo, matIron);
    lCap.position.set(0, 0.038 * S, 0);
    lanternGroup.add(lCap);
    lCapGeo.dispose();
    const lBaseGeo = makeLatheProfile([[0, -0.026 * S], [rLantern * 0.95, -0.022 * S], [rLantern * 1.1, 0], [0, 0]], 8);
    const lBase = makeMesh('lantern_base', lBaseGeo, matIron);
    lBase.position.set(0, -0.042 * S, 0);
    lanternGroup.add(lBase);
    lBaseGeo.dispose();
    const lGlassGeo = new THREE.CylinderGeometry(rLantern * 0.88, rLantern * 0.78, 0.082 * S, 8);
    lanternGroup.add(makeMesh('lantern_glass', lGlassGeo, matGlass, false));
    lGlassGeo.dispose();
    const lFlameGeo = makeFaceted(new THREE.OctahedronGeometry(rLantern * 0.46, 0));
    lanternGroup.add(makeMesh('lantern_soul_flame', lFlameGeo, matCore, false));
    lFlameGeo.dispose();
    for (let k = 0; k < 4; k++) {
        const ang = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
        const barGeo = new THREE.CylinderGeometry(0.0038 * S, 0.0038 * S, 0.090 * S, 6);
        const barMesh = makeMesh(`lantern_bar_${k}`, barGeo, matSilver);
        barMesh.position.set(Math.cos(ang) * rLantern * 0.92, 0, Math.sin(ang) * rLantern * 0.92);
        lanternGroup.add(barMesh);
        barGeo.dispose();
    }
    trunk.hipsPivot.add(lanternGroup);

    // Asymmetric right-hip grimoire pouch
    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.07 * S, -1.32, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.046 * S, 0.095 * S, 0.088 * S, 0.012 * S, 2, 2.3);
    const pouchMesh = makeMesh('hip_grimoire_pouch', pouchGeo, matLeather);
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.z = -0.14;
    trunk.hipsPivot.add(pouchMesh);
    pouchGeo.dispose();
    const claspGeo = makeRoundedBox(0.014 * S, 0.024 * S, 0.024 * S, 0.004 * S, 2, 2.2);
    const claspMesh = makeMesh('hip_pouch_clasp', claspGeo, matSilver);
    claspMesh.position.set(-0.024 * S, 0.006 * S, 0);
    pouchMesh.add(claspMesh);
    claspGeo.dispose();

    // Skinned rear tattered robe coattail (pure Bone->Bone under hipsPivot)
    const robeHemPivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.014 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 42], z: [-18, 18] }
    });
    const rearHemGeo = makeSubdividedSheet(0.32 * S * buildWidth, 0.48 * S, 0.014 * S, {
        segX: 8, segY: 10, topWidthRatio: 0.82, bottomWidthRatio: 1.38, curveZ: -0.06 * S, wrapCurvX: 1.25, pleatAmp: 0.014 * S, pleatCount: 4, centered: false
    });
    const rearHemRig = bindAutoSkinByAxis('wraith_robe_hem', rearHemGeo, matRobe, {
        boneCount: 3, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robeHemPivot, shadow: true
    });
    rearHemGeo.dispose();
    if (rearHemRig.mesh) rearHemRig.mesh.receiveShadow = false;
    rearHemRig.bones.forEach((b) => registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 35], z: [-16, 16] } }));

    // Neck column + sculpted gothic high collar (never makeConformedGarmentShell for narrow neck collars)
    const rNeck = 0.056 * S;
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(rNeck, rNeck * 1.1, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, -0.025 * S], [0.095 * S, -0.025 * S], [0.128 * S, 0.042 * S],
        [0.114 * S, 0.048 * S], [0.072 * S, 0.008 * S], [0, 0.008 * S]
    ], 14, [1.05, 1.0, 0.92]);
    const collarMesh = makeMesh('wraith_high_collar', collarGeo, matIron);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.005 * S), -0.012 * S);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // Head, glowing spectral eyes, facial morphs & 3 headgear modes
    const headMesh = markNamedPart(makeMesh('wraith_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.072 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: coreHex, scleraColor: '#1B2230',
            pupilShape: 'slit', highlightStyle: 'star', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin, lip: matLeather }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle === 'vinyl_button' ? 'chiseled_bridge' : roleProfile.noseStyle, mouthStyle: 'stoic_line'
    });

    if (headgearStyle === 'deep_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', expand: 1.10, crownExpand: 1.14, sideExpand: 1.10, backExpand: 1.14,
            faceOpenHalfWDeg: 52, faceTopElevDeg: 38, faceBotElevDeg: -48,
            browPeak: 0.055, browOverhang: 0.058, tailLength: 0.26, tailDroop: 0.14, shoulderFlare: 0.05
        });
        const hoodMesh = markNamedPart(makeMesh('wraith_deep_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const browPinPos = evalVinylHeadPoint(L.headH, 0, 44, 0.052 * S);
        const browPinGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), 0.14);
        const browPin = makeMesh('hood_brow_clasp', browPinGeo, matSilver);
        browPin.position.set(browPinPos[0], L.headH * 0.46 + browPinPos[1], browPinPos[2]);
        browPin.scale.set(0.75, 1.35, 0.65);
        trunk.headPivot.add(browPin);
        browPinGeo.dispose();
    } else if (headgearStyle === 'iron_crown') {
        const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const crownY = L.headH * 0.46 + L.headH * 0.34;
        const bandGeo = makeLatheProfile([
            [0, -0.018 * S], [L.headRx * 0.96, -0.018 * S], [L.headRx * 1.02, 0.020 * S],
            [L.headRx * 0.90, 0.022 * S], [0, 0.018 * S]
        ], 16, [1.0, 1.0, 0.95]);
        const bandMesh = markNamedPart(makeMesh('wraith_iron_crown', bandGeo, matIron));
        bandMesh.position.set(0, crownY, -0.006 * S);
        trunk.headPivot.add(bandMesh);
        bandGeo.dispose();

        const spireAngles = [-1.15, -0.58, 0, 0.58, 1.15];
        for (let idx = 0; idx < spireAngles.length; idx++) {
            const ang = spireAngles[idx];
            const isCenter = idx === 2;
            const sH = (isCenter ? 0.125 : (idx === 1 || idx === 3 ? 0.095 : 0.072)) * S;
            const spireGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.011 * S, sH * 0.55], [0, sH]], 6);
            const spireMesh = makeMesh(`crown_spire_${idx}`, spireGeo, isCenter ? matSilver : matIron);
            spireMesh.position.set(Math.sin(ang) * L.headRx * 0.96, crownY + 0.012 * S, Math.cos(ang) * L.headRz * 0.96 - 0.006 * S);
            spireMesh.rotation.z = -Math.sin(ang) * 0.14;
            spireMesh.rotation.x = Math.cos(ang) * 0.10;
            trunk.headPivot.add(spireMesh);
            spireGeo.dispose();
        }
        const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)), 0.15);
        const crownGem = makeMesh('crown_center_gem', crownGemGeo, matCore, false);
        crownGem.position.set(0, crownY + 0.018 * S, L.headRz * 1.02);
        trunk.headPivot.add(crownGem);
        crownGemGeo.dispose();
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const markPos = evalVinylHeadPoint(L.headH, 0, 26, 0.006 * S);
        const markGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), 0.14);
        const markMesh = makeMesh('forehead_soul_mark', markGeo, matCore, false);
        markMesh.position.set(markPos[0], L.headH * 0.46 + markPos[1], markPos[2]);
        markMesh.scale.set(0.65, 1.35, 0.45);
        trunk.headPivot.add(markMesh);
        markGeo.dispose();
    }

    // Skinned arms, flared sleeves, gauntlets, mittens & tiered articulated gothic pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 21, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.62, clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.018 * S });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, sleeveGeo, matRobe));
        sleeveGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.56, yEndFrac: 0.94, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.005 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, bracerGeo, matIron));
        bracerGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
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
            const pW = 0.13 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.14 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.70 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.020 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const ridgeGeo = makeRoundedBox(pW * 0.72, 0.016 * S, 0.020 * S, 0.005 * S, 2, 2.2);
            const ridgeMesh = makeMesh(`pauldron_ridge_${side}`, ridgeGeo, matSilver);
            ridgeMesh.position.set(sgn * (pW * 0.34), 0.038 * S, 0);
            ridgeMesh.rotation.z = -sgn * 0.32;
            pPivot.add(ridgeMesh);
            ridgeGeo.dispose();

            if (pauldronsTier >= 3) {
                const finGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.012 * S, 0.055 * S], [0, 0.088 * S]], 6);
                const finMesh = makeMesh(`pauldron_spike_${side}`, finGeo, matSilver);
                finMesh.position.set(sgn * (pW * 0.42), 0.040 * S, 0);
                finMesh.rotation.z = -sgn * 0.38;
                pPivot.add(finMesh);
                finGeo.dispose();

                const orbGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
                const orbMesh = makeMesh(`pauldron_gem_${side}`, orbGeo, matCore, false);
                orbMesh.position.set(sgn * (pW * 0.52), 0.006 * S, 0.048 * S);
                pPivot.add(orbMesh);
                orbGeo.dispose();
            }
        }
    }

    // Skinned legs, gothic knee guards & boots planted flat on y = 0
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.078 * S, 0.034 * S, 0.014 * S, 2, 2.4), 0.12);
        const kneeMesh = makeMesh(`knee_guard_${side}`, kneeGeo, matIron);
        kneeMesh.position.set(0, -0.022 * S, 0.046 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matIron, hardware: matSilver }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    // Flowing tattered spectral cape + back spine reliquary anchor (called AFTER outer robe/cuirass/belt shells)
    buildHumanoidCape(torsoSpec, trunk, matRobe, {
        scale: S, namePrefix: 'wraith_cape', style: 'full_cape',
        length: 0.72 * S, topWidth: L.torsoW * 1.12, bottomWidthRatio: 1.48,
        flareZ: -0.11 * S, pleatAmp: 0.018 * S, pleatCount: 5, claspMat: matSilver, shoulderStrap: true
    });

    const backCrestPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.74, Math.PI, 0.014 * S);
    const backFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.135 * S, 0.026 * S, 0.008 * S, 2, 2.3), 0.12);
    const backFrame = markNamedPart(makeMesh('back_spine_reliquary', backFrameGeo, matIron));
    backFrame.position.set(backCrestPos[0], trunk.toUpperTorsoY(backCrestPos[1]), backCrestPos[2]);
    trunk.upperTorsoHost.add(backFrame);
    backFrameGeo.dispose();

    const backGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)), 0.14);
    const backGem = makeMesh('back_reliquary_core', backGemGeo, matCore, false);
    backGem.position.set(0, 0, -0.016 * S);
    backGem.scale.set(0.8, 1.35, 0.65);
    backFrame.add(backGem);
    backGemGeo.dispose();

    // Mandatory humanoid sockets + 2 role-specific sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -(L.torsoD * 0.54)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.hipSpreadX + 0.09 * S, 0.06 * S, 0.04 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-(L.shoulderHalfW + 0.02 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.10 * S), 0], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_wraith_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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