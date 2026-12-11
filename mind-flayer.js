// Asset: mind_flayer | Pack: character_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'mind_flayer',
    name: 'Mind Flayer',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'mage', 'mind_flayer', 'illithid', 'psionic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_violet', options: ['abyssal_violet', 'elder_indigo', 'astral_alhoon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'high_collar', options: ['high_collar', 'psionic_circlet', 'hooded_cowl'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Abyssal Illithid', values: { colorway: 'abyssal_violet', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'high_collar', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Acolyte Thrall', values: { colorway: 'abyssal_violet', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'hooded_cowl', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Ulitharid', values: { colorway: 'elder_indigo', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'psionic_circlet', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Psionic Surge', values: { colorway: 'astral_alhoon', accentColor: '#FF3B6B', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'psionic_circlet', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Underdark Arcanist', values: { colorway: 'elder_indigo', accentColor: '#00E5FF', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'high_collar', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['intellect_devourer_pet', 'psionic_mind_staff', 'elder_brain_vat', 'underdark_obelisk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, makeVinylHead,
        evalVinylHeadPoint, makeHoodShell, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildStylizedEye,
        buildHumanoidFacialFeatures, makeSkinnedLimb, makeConformedLimbCuff,
        buildVinylMittenHand, buildStylizedBoot, buildHumanoidCape,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_violet', 'elder_indigo', 'astral_alhoon'], 'abyssal_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['high_collar', 'psionic_circlet', 'hooded_cowl'], 'high_collar');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        abyssal_violet: { skin: '#8E6FA8', skinDark: '#6A4C85', robe: '#2A233A', trim: '#4E2A52', metal: '#C9A65B', gem: '#FF3B6B' },
        elder_indigo: { skin: '#757FA8', skinDark: '#525B84', robe: '#1E273B', trim: '#3D3059', metal: '#D4A24C', gem: '#00E5FF' },
        astral_alhoon: { skin: '#958CA2', skinDark: '#6B6278', robe: '#262934', trim: '#4B2446', metal: '#A6B2C2', gem: '#C06CFF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, roleHint: 'mage_chibi' });
    const pal = PALETTES[colorway] || PALETTES.abyssal_violet;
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
        hipSpreadX: 0.094 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_illithid_skin', 'organic_skin', { color: pal.skin, roughness: 0.42, metalness: 0.04, aoBottom: 0.76 });
    const matSkinDark = makeMat('mat_illithid_ridge', 'organic_skin', { color: pal.skinDark, roughness: 0.48, metalness: 0.04, microKind: 'hide_wrinkle', aoBottom: 0.70 });
    const matRobe = makeMat('mat_illithid_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_illithid_trim', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_illithid_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.32 });
    const matGlass = makeMat('mat_illithid_vial', 'glass_clear', { color: '#B8D8F8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false });
    const matGem = makeMat('mat_illithid_psionic', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.4,
        nightUseAccent: true
    });

    const sigilDecalMat = makeCanvasDecal('decal_psionic_sigil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#1D152B';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rOuter * 0.62, rOuter * 0.34, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rOuter * 0.14, rOuter * 0.28, 0, 0, Math.PI * 2);
        ctx.fill();
        for (let i = 0; i < 4; i++) {
            const ang = (Math.PI * 0.35) + (i - 1.5) * 0.34;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rOuter * 0.36, cy + Math.sin(ang) * rOuter * 0.36);
            ctx.lineTo(cx + Math.cos(ang) * rOuter * 0.72, cy + Math.sin(ang) * rOuter * 0.72);
            ctx.stroke();
        }
    }, {
        size: 256, clipCircle: true, roughness: 0.22, metalness: 0.18,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_violet;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_illithid_skin) matByName.mat_illithid_skin.color.set(p.skin);
        if (matByName.mat_illithid_ridge) matByName.mat_illithid_ridge.color.set(p.skinDark);
        if (matByName.mat_illithid_robe) matByName.mat_illithid_robe.color.set(p.robe);
        if (matByName.mat_illithid_trim) matByName.mat_illithid_trim.color.set(p.trim);
        if (matByName.mat_illithid_metal) matByName.mat_illithid_metal.color.set(p.metal);
        if (matByName.mat_illithid_psionic) {
            matByName.mat_illithid_psionic.color.set(g);
            setDayEmissive(matByName.mat_illithid_psionic, g, 0.28);
            setNightEmissive(matByName.mat_illithid_psionic, g, 1.4);
        }
        if (matByName.decal_psionic_sigil) {
            setDayEmissive(matByName.decal_psionic_sigil, g, 0.18);
            setNightEmissive(matByName.decal_psionic_sigil, g, 1.15);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.205 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matRobe);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matRobe));
    trunk.torsoPivot.add(torsoMesh);

    const robeShellGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.026 * S, openFrontDeg: 22, lapelFlare: 0.014 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('illithid_robe', robeShellGeo, matRobe)));
    robeShellGeo.dispose();

    const harnessGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.54, L.torsoH * 0.91, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S
    });
    const harnessMesh = markNamedPart(makeMesh('psionic_harness', harnessGeo, matTrim));
    harnessMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(harnessMesh);
    harnessGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('ceremonial_sash', beltGeo, matTrim)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.004 * S);
    const buckleFrameGeo = makeRoundedBox(0.064 * S, 0.056 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckleFrame = makeMesh('sash_buckle_frame', buckleFrameGeo, matMetal);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeLatheProfile([[0, -0.014 * S], [0.018 * S, 0], [0, 0.016 * S]], 8);
    const buckleGem = makeMesh('sash_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const sigilAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.74, 0, 0.005 * S);
    const sigilBezelGeo = makeLatheProfile([
        [0, -0.008 * S], [0.052 * S, -0.008 * S], [0.054 * S, 0.008 * S], [0.044 * S, 0.012 * S], [0, 0.012 * S]
    ], 16);
    const sigilBezel = markNamedPart(makeMesh('chest_sigil_medallion', sigilBezelGeo, matMetal));
    sigilBezel.rotation.x = Math.PI * 0.5;
    sigilBezel.position.set(sigilAnchor[0], trunk.toUpperTorsoY(sigilAnchor[1]), sigilAnchor[2]);
    trunk.upperTorsoHost.add(sigilBezel);
    sigilBezelGeo.dispose();
    mountSurfaceDecal('chest_sigil_glyph', sigilBezel, sigilDecalMat, [0.076 * S, 0.076 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false
    });

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.78, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.92, 0.006 * S);
    const stoleStrapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.014 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('asymmetric_psionic_stole', stoleStrapGeo, matMetal)));
    stoleStrapGeo.dispose();

    const hipLeftZ = 0.045 * S;
    const hipLeftX = pelvisW * 0.5 + 0.018 * S;
    const relicCapGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.030 * S, 0.018 * S], [0.016 * S, 0.032 * S], [0, 0.034 * S]], 10);
    const relicCap = makeMesh('hip_specimen_cap', relicCapGeo, matMetal);
    relicCap.position.set(hipLeftX, 0.012 * S, hipLeftZ);
    trunk.hipsPivot.add(relicCap);
    relicCapGeo.dispose();

    const relicCoreGeo = makeLatheProfile([[0, -0.042 * S], [0.019 * S, -0.025 * S], [0.021 * S, 0.004 * S], [0, 0.020 * S]], 10);
    const relicCore = makeMesh('hip_specimen_core', relicCoreGeo, matGem, false);
    relicCore.position.set(hipLeftX, -0.032 * S, hipLeftZ);
    trunk.hipsPivot.add(relicCore);
    relicCoreGeo.dispose();

    const relicJarGeo = makeLatheProfile([[0, -0.056 * S], [0.029 * S, -0.048 * S], [0.032 * S, 0.006 * S], [0.025 * S, 0.018 * S], [0, 0.018 * S]], 12);
    const relicJar = markNamedPart(makeMesh('hip_specimen_vial', relicJarGeo, matGlass, false));
    relicJar.position.set(hipLeftX, -0.028 * S, hipLeftZ);
    trunk.hipsPivot.add(relicJar);
    relicJarGeo.dispose();

    const scrollGeo = makeLatheProfile([[0, -0.068 * S], [0.020 * S, -0.064 * S], [0.020 * S, 0.064 * S], [0, 0.068 * S]], 10);
    const scrollMesh = makeMesh('hip_scroll_case', scrollGeo, matTrim);
    scrollMesh.rotation.set(0.32, 0, -0.42);
    scrollMesh.position.set(-(pelvisW * 0.5 + 0.012 * S), 0.005 * S, -0.03 * S);
    trunk.hipsPivot.add(scrollMesh);
    scrollGeo.dispose();

    const tabardFrontGeo = makeCurvedPatch(0.155 * S, 0.30 * S, 0.016 * S, 2.2, 0.35, { segX: 8, segY: 8 });
    const tabardFront = markNamedPart(makeMesh('robe_tabard_front', tabardFrontGeo, matTrim));
    tabardFront.position.set(0, -0.115 * S, Math.max(hipSlice.rz, 0.105 * S) + 0.018 * S);
    tabardFront.rotation.x = -0.08;
    trunk.hipsPivot.add(tabardFront);
    tabardFrontGeo.dispose();

    const tabardHemGeo = makeRoundedBox(0.135 * S, 0.026 * S, 0.022 * S, 0.006 * S, 2, 2.4);
    const tabardHem = makeMesh('robe_tabard_hem', tabardHemGeo, matMetal);
    tabardHem.position.set(0, -0.255 * S, Math.max(hipSlice.rz, 0.105 * S) + 0.032 * S);
    trunk.hipsPivot.add(tabardHem);
    tabardHemGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.054 * S, 0.062 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const gorgetGeo = makeLatheProfile([
        [0, -0.022 * S], [0.088 * S, -0.022 * S], [0.098 * S, 0.006 * S], [0.076 * S, 0.026 * S], [0, 0.026 * S]
    ], 16);
    const gorgetMesh = makeMesh('neck_gorget_ring', gorgetGeo, matMetal);
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.016 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const headCenterY = L.headH * 0.46;
    const ridgeConfigs = [
        { name: 'cranial_ridge_center', az: 180, elStart: 78, elEnd: -18, rMid: 0.028 * S },
        { name: 'cranial_ridge_l', az: 132, elStart: 66, elEnd: -10, rMid: 0.022 * S },
        { name: 'cranial_ridge_r', az: -132, elStart: 66, elEnd: -10, rMid: 0.022 * S }
    ];
    for (const rc of ridgeConfigs) {
        const pts = [];
        for (let i = 0; i <= 5; i++) {
            const t = i / 5;
            const el = rc.elStart + (rc.elEnd - rc.elStart) * t;
            const p = evalVinylHeadPoint(L.headH, rc.az, el, -0.006 * S + Math.sin(t * Math.PI) * 0.014 * S);
            pts.push([p[0], p[1] + headCenterY, p[2]]);
        }
        const rGeo = makeTaperedTube(pts, [0.008 * S, rc.rMid, rc.rMid * 0.9, 0.010 * S], 12, 8, {
            profile: 'd_trim', widthHint: [1, 0, 0]
        });
        trunk.headPivot.add(makeMesh(rc.name, rGeo, matSkinDark));
        rGeo.dispose();
    }

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, scleraColor: '#E8E0F5',
            pupilShape: 'slit', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.skinDark, skinMat: matSkinDark
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 23, elevationDeg: -2, normalOffset: -rEye * 0.20
        });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin, lip: matSkinDark }, {
        headH: L.headH, noseStyle: 'none', mouthStyle: 'none'
    });

    const oralRoot = evalVinylHeadPoint(L.headH, 0, -38, -0.008 * S);
    const beakGeo = makeLatheProfile([[0, -0.014 * S], [0.036 * S, -0.010 * S], [0.028 * S, 0.014 * S], [0, 0.018 * S]], 10);
    const beakMesh = makeMesh('oral_beak_mound', beakGeo, matSkinDark);
    beakMesh.rotation.x = Math.PI * 0.52;
    beakMesh.position.set(oralRoot[0], oralRoot[1] + headCenterY, oralRoot[2]);
    trunk.headPivot.add(beakMesh);
    beakGeo.dispose();

    const tentacleSpecs = [
        { name: 'face_tentacle_outer_l', az: 24, el: -34, spreadX: 0.088, dropY: -0.185, fwdZ: 0.085, curlX: 0.038, rBase: 0.026 },
        { name: 'face_tentacle_outer_r', az: -24, el: -34, spreadX: -0.096, dropY: -0.172, fwdZ: 0.078, curlX: -0.052, rBase: 0.026 },
        { name: 'face_tentacle_inner_l', az: 10, el: -42, spreadX: 0.036, dropY: -0.215, fwdZ: 0.098, curlX: 0.016, rBase: 0.023 },
        { name: 'face_tentacle_inner_r', az: -10, el: -42, spreadX: -0.044, dropY: -0.202, fwdZ: 0.092, curlX: -0.026, rBase: 0.023 }
    ];
    for (const ts of tentacleSpecs) {
        const rootPt = evalVinylHeadPoint(L.headH, ts.az, ts.el, -0.020 * S);
        const p0 = [rootPt[0], rootPt[1] + headCenterY, rootPt[2]];
        const p1 = [p0[0] + ts.spreadX * 0.42 * S, p0[1] + ts.dropY * 0.34 * S, p0[2] + ts.fwdZ * 0.56 * S];
        const p2 = [p0[0] + ts.spreadX * 0.88 * S, p0[1] + ts.dropY * 0.72 * S, p0[2] + ts.fwdZ * 0.86 * S];
        const p3 = [p0[0] + (ts.spreadX + ts.curlX) * S, p0[1] + ts.dropY * S, p0[2] + ts.fwdZ * 0.58 * S];
        const tGeo = makeTaperedTube([p0, p1, p2, p3], [ts.rBase * S, ts.rBase * 0.78 * S, ts.rBase * 0.48 * S, 0.006 * S], 14, 9);
        trunk.headPivot.add(markNamedPart(makeMesh(ts.name, tGeo, matSkin)));
        tGeo.dispose();

        for (let k = 0; k < 2; k++) {
            const frac = 0.42 + k * 0.28;
            const sGeo = new THREE.SphereGeometry((0.009 - k * 0.002) * S, 7, 5);
            const sucker = makeMesh(`${ts.name}_sucker_${k}`, sGeo, matSkinDark, false);
            sucker.position.set(
                p1[0] + (p2[0] - p1[0]) * frac * 0.7,
                p1[1] + (p2[1] - p1[1]) * frac,
                p1[2] + (p2[2] - p1[2]) * frac - 0.011 * S
            );
            trunk.headPivot.add(sucker);
            sGeo.dispose();
        }
    }

    if (headgearStyle === 'high_collar' || headgearStyle === 'psionic_circlet') {
        const collarH = (headgearStyle === 'high_collar' ? 0.28 : 0.20) * S;
        const collarW = (headgearStyle === 'high_collar' ? 0.36 : 0.30) * S;
        const collarFanGeo = bakeConvexEdgeHighlight(makeCurvedPatch(collarW, collarH, 0.020 * S, 4.2, -0.5, { segX: 12, segY: 8, oval: 0.45 }), 0.12);
        const collarFan = markNamedPart(makeMesh('illithid_high_collar', collarFanGeo, matTrim));
        collarFan.position.set(0, trunk.toUpperTorsoY(L.torsoH + collarH * 0.32), -(L.torsoD * 0.46 + 0.036 * S));
        collarFan.rotation.x = -0.22;
        trunk.upperTorsoHost.add(collarFan);
        collarFanGeo.dispose();

        for (const ribX of [-0.11, 0, 0.11]) {
            const ribLen = collarH * (ribX === 0 ? 0.92 : 0.78);
            const ribGeo = makeRoundedBox(0.018 * S, ribLen, 0.022 * S, 0.005 * S, 2, 2.4);
            const rib = makeMesh(`collar_rib_${ribX === 0 ? 'c' : ribX > 0 ? 'l' : 'r'}`, ribGeo, matMetal);
            rib.position.set(ribX * S, trunk.toUpperTorsoY(L.torsoH + collarH * 0.30), -(L.torsoD * 0.46 + 0.030 * S) + Math.abs(ribX) * 0.32 * S);
            rib.rotation.set(-0.22, 0, -ribX * 1.4);
            trunk.upperTorsoHost.add(rib);
            ribGeo.dispose();
        }

        const collarGemGeo = makeLatheProfile([[0, -0.015 * S], [0.014 * S, 0], [0, 0.018 * S]], 8);
        const collarGem = makeMesh('collar_crest_gem', collarGemGeo, matGem, false);
        collarGem.position.set(0, trunk.toUpperTorsoY(L.torsoH + collarH * 0.68), -(L.torsoD * 0.46 + 0.056 * S));
        trunk.upperTorsoHost.add(collarGem);
        collarGemGeo.dispose();
    }

    if (headgearStyle === 'psionic_circlet') {
        const bandPts = [];
        for (let i = 0; i <= 12; i++) {
            const az = -115 + (230 * i) / 12;
            const p = evalVinylHeadPoint(L.headH, az, 30, 0.006 * S);
            bandPts.push([p[0], p[1] + headCenterY, p[2]]);
        }
        const circletGeo = makeTaperedTube(bandPts, [0.009 * S, 0.014 * S, 0.016 * S, 0.014 * S, 0.009 * S], 18, 8, { profile: 'd_trim' });
        trunk.headPivot.add(markNamedPart(makeMesh('psionic_circlet_band', circletGeo, matMetal)));
        circletGeo.dispose();

        const browPos = evalVinylHeadPoint(L.headH, 0, 32, 0.014 * S);
        const browGemGeo = makeLatheProfile([[0, -0.024 * S], [0.018 * S, 0], [0, 0.028 * S]], 8);
        const browGem = makeMesh('psionic_brow_crystal', browGemGeo, matGem, false);
        browGem.position.set(browPos[0], browPos[1] + headCenterY, browPos[2]);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();

        for (const sgn of [-1, 1]) {
            const f0 = evalVinylHeadPoint(L.headH, sgn * 72, 28, 0.006 * S);
            const f1 = evalVinylHeadPoint(L.headH, sgn * 96, 46, 0.044 * S);
            const f2 = evalVinylHeadPoint(L.headH, sgn * 116, 62, 0.072 * S);
            const finGeo = makeTaperedTube(
                [[f0[0], f0[1] + headCenterY, f0[2]], [f1[0], f1[1] + headCenterY, f1[2]], [f2[0], f2[1] + headCenterY, f2[2]]],
                [0.014 * S, 0.011 * S, 0.004 * S], 10, 6, { profile: 'blade_lock', widthHint: [0, 1, 0] }
            );
            trunk.headPivot.add(makeMesh(`circlet_fin_${sgn > 0 ? 'l' : 'r'}`, finGeo, matMetal));
            finGeo.dispose();
        }
    }

    if (headgearStyle === 'hooded_cowl') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', faceOpenHalfWDeg: 56, browPeak: 0.024 * S, browOverhang: 0.016 * S, tailLength: 0.14 * S
        });
        const hoodMesh = markNamedPart(makeMesh('illithid_mage_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const hoodClaspPos = evalVinylHeadPoint(L.headH, 0, 58, 0.036 * S);
        const hoodClaspGeo = makeLatheProfile([[0, -0.012 * S], [0.016 * S, 0], [0, 0.014 * S]], 8);
        const hoodClasp = makeMesh('hood_brow_sigil', hoodClaspGeo, matGem, false);
        hoodClasp.position.set(hoodClaspPos[0], hoodClaspPos[1] + headCenterY, hoodClaspPos[2]);
        trunk.headPivot.add(hoodClasp);
        hoodClaspGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.018 * S });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, cuffGeo, matTrim));
        cuffGeo.dispose();

        const wristRingGeo = makeConformedLimbCuff(arm, { yStartFrac: 0.72, yEndFrac: 0.90, clearance: 0.020 * S, flareTop: 0.006 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(makeMesh(`wrist_band_${side}`, wristRingGeo, matMetal));
        wristRingGeo.dispose();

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
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.020 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matMetal);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const crestGeo = makeRoundedBox(0.024 * S, 0.068 * S, 0.11 * S, 0.006 * S, 2, 2.5, 0.72);
                const crest = makeMesh(`pauldron_crest_${side}`, crestGeo, matTrim);
                crest.position.set(sgn * (pW * 0.38), 0.062 * S, 0);
                crest.rotation.z = -sgn * 0.32;
                pPivot.add(crest);
                crestGeo.dispose();

                const studGeo = makeLatheProfile([[0, -0.010 * S], [0.014 * S, 0], [0, 0.014 * S]], 8);
                const stud = makeMesh(`pauldron_gem_${side}`, studGeo, matGem, false);
                stud.position.set(sgn * (pW * 0.52), 0.036 * S, 0.028 * S);
                pPivot.add(stud);
                studGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matRobe, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeCuffGeo = makeConformedLimbCuff(leg, { yStartFrac: 0.04, yEndFrac: 0.26, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.005 * S });
        leg.lowerAttachFrame.add(makeMesh(`knee_trim_${side}`, kneeCuffGeo, matTrim));
        kneeCuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matTrim, sole: matRobe, hardware: matMetal }, {
            leg, soleH: L.soleH, scale: S
        });
    }

    buildHumanoidCape(torsoSpec, trunk, matRobe, {
        scale: S, style: 'full_cape', length: 0.68 * S, flareZ: -0.10 * S,
        claspMat: matMetal, shoulderStrap: true
    });

    const dorsalPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.76, Math.PI, 0.014 * S);
    const dorsalClaspGeo = makeRoundedBox(0.088 * S, 0.062 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const dorsalClasp = makeMesh('dorsal_mantle_clasp', dorsalClaspGeo, matMetal);
    dorsalClasp.position.set(dorsalPos[0], trunk.toUpperTorsoY(dorsalPos[1]), dorsalPos[2]);
    trunk.upperTorsoHost.add(dorsalClasp);
    dorsalClaspGeo.dispose();

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [hipLeftX + 0.02 * S, 0.01 * S, hipLeftZ], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.82, trunk.toUpperTorsoY(L.torsoH * 0.92), -0.02 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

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