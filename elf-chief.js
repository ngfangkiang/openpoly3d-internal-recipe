// Asset: elf_chief | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid (Hybrid Skinned + 6-Channel Morphs)
// Direction: Vinyl Chibi Royal Elven Chieftain with Antler Circlet, Leaf Armor & Skinned Cape

export const meta = {
    id: 'elf_chief',
    name: 'Elf Chief',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'elf', 'chief', 'fantasy', 'elven', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sylvan_sovereign', options: ['sylvan_sovereign', 'autumn_elder', 'moonlit_warden'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'antler_circlet', options: ['antler_circlet', 'laurel_crown', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sylvan Sovereign', values: { colorway: 'sylvan_sovereign', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'antler_circlet', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Woodland Envoy', values: { colorway: 'sylvan_sovereign', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'High Arch-Elder', values: { colorway: 'autumn_elder', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'antler_circlet', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Warden', values: { colorway: 'moonlit_warden', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'laurel_crown', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Laurel Strategist', values: { colorway: 'autumn_elder', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 3, headgearStyle: 'laurel_crown', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['elven_sunleaf_staff', 'elven_leaf_cape', 'elven_archery_quiver', 'elven_council_pavilion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        mountPivotAtLocal, inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildHumanoidCape,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sylvan_sovereign', 'autumn_elder', 'moonlit_warden'], 'sylvan_sovereign');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.18, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['antler_circlet', 'laurel_crown', 'none'], 'antler_circlet');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        sylvan_sovereign: {
            tunic: '#2E6F40', cape: '#235634', leather: '#5A3A22', wood: '#8B623D',
            metal: '#D4A24C', skin: '#F4C6A8', blush: '#FF8A80', hair: '#DDD5C4', gem: '#3FE088'
        },
        autumn_elder: {
            tunic: '#9B3B34', cape: '#6E2623', leather: '#4B2E1B', wood: '#7A4F2B',
            metal: '#E2B44F', skin: '#F2C1A0', blush: '#FF8A7A', hair: '#7A3E26', gem: '#FF9E2C'
        },
        moonlit_warden: {
            tunic: '#2A3B59', cape: '#1D2940', leather: '#242934', wood: '#697282',
            metal: '#B8C4D0', skin: '#EDD0BE', blush: '#F29CA8', hair: '#C8D6E8', gem: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.sylvan_sovereign;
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
        neckLocalY: 0.455 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.196 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rEye: 0.066 * 0.42 * S,
        rNeckTop: 0.055 * S,
        rNeckBot: 0.063 * S,
        rCollar: 0.078 * S
    });

    const matSkin = makeMat('mat_elf_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_elf_blush', 'organic_skin', { color: pal.blush, roughness: 0.50, metalness: 0.0 });
    const matTunic = makeMat('mat_elf_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matCape = makeMat('mat_elf_cape', 'cloth_accent', { color: pal.cape, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matLeather = makeMat('mat_elf_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matWood = makeMat('mat_elf_antler', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'horn_bone' });
    const matMetal = makeMat('mat_elf_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_elf_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGem = makeMat('mat_elf_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.14,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('decal_elf_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.cape,
            primaryColor: pal.metal,
            accentColor: gemHex,
            transparentBg: false
        });
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.34,
        metalness: 0.35,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.08,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 0.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sylvan_sovereign;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_elf_skin) matByName.mat_elf_skin.color.set(p.skin);
        if (matByName.mat_elf_blush) matByName.mat_elf_blush.color.set(p.blush);
        if (matByName.mat_elf_tunic) matByName.mat_elf_tunic.color.set(p.tunic);
        if (matByName.mat_elf_cape) matByName.mat_elf_cape.color.set(p.cape);
        if (matByName.mat_elf_leather) matByName.mat_elf_leather.color.set(p.leather);
        if (matByName.mat_elf_antler) matByName.mat_elf_antler.color.set(p.wood);
        if (matByName.mat_elf_metal) matByName.mat_elf_metal.color.set(p.metal);
        if (matByName.mat_elf_hair) matByName.mat_elf_hair.color.set(p.hair);
        if (matByName.mat_elf_gem) {
            matByName.mat_elf_gem.color.set(g);
            setDayEmissive(matByName.mat_elf_gem, g, 0.28);
            setNightEmissive(matByName.mat_elf_gem, g, 1.45);
        }
        if (matByName.decal_elf_crest) {
            setDayEmissive(matByName.decal_elf_crest, g, 0.08);
            setNightEmissive(matByName.decal_elf_crest, g, 0.55);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth,
        chestRx: L.torsoW * 0.5,
        chestRz: L.torsoD * 0.5
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('elf_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S,
        thickness: 0.016 * S,
        hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('elf_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.50, L.torsoH * 0.91, {
        isArmorPlate: true,
        clearance: 0.008 * S,
        thickness: 0.018 * S
    }), 0.10);
    const cuirassMesh = markNamedPart(makeMesh('elf_leaf_cuirass', cuirassGeo, matMetal));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    mountSurfaceDecal('elf_chest_emblem', cuirassMesh, matCrestDecal, [0.095 * S, 0.095 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        offsetUV: [0, 0.015 * S],
        conformToSurface: 'auto',
        parent: trunk.upperTorsoHost
    });

    const chestGemPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.80, 0, 0.005 * S);
    const chestGemGeo = makeBeveledExtrude([[0, 0.026 * S], [0.016 * S, 0], [0, -0.026 * S], [-0.016 * S, 0]], 0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 });
    const chestGem = makeMesh('elf_chest_gem', chestGemGeo, matGem, false);
    chestGem.position.set(chestGemPos[0], trunk.toUpperTorsoY(chestGemPos[1]), chestGemPos[2]);
    trunk.upperTorsoHost.add(chestGem);
    chestGemGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.06 * S, 0.145 * S, {
        overOuterGarment: true,
        thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('elf_waist_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.102 * S, 0, 0.003 * S);
    const buckleFrameGeo = makeRoundedBox(0.068 * S, 0.056 * S, 0.020 * S, 0.009 * S, 2, 2.5);
    const buckleFrame = makeMesh('elf_belt_buckle', buckleFrameGeo, matMetal);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.030 * S, 0.030 * S, 0.016 * S, 0.007 * S, 2, 2.6);
    const buckleGem = makeMesh('elf_belt_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.008 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const tabardGeo = makeSubdividedSheet(0.145 * S, 0.28 * S, 0.012 * S, {
        segX: 6, segY: 8, topWidthRatio: 0.78, bottomWidthRatio: 1.15,
        wrapCurvX: 1.2, curveZ: 0.025 * S, pleatAmp: 0.006 * S, pleatCount: 2, centered: false
    });
    const tabardMesh = markNamedPart(makeMesh('elf_front_tabard', tabardGeo, matCape));
    tabardMesh.position.set(0, 0.075 * S, hipSlice.rz + 0.044 * S);
    trunk.torsoPivot.add(tabardMesh);
    tabardGeo.dispose();

    const tabardTrimGeo = makeBeveledExtrude([[0, 0.024 * S], [0.052 * S, 0.008 * S], [0, -0.032 * S], [-0.052 * S, 0.008 * S]], 0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 2 });
    const tabardTrim = makeMesh('elf_tabard_tip', tabardTrimGeo, matMetal);
    tabardTrim.position.set(0, -0.175 * S, hipSlice.rz + 0.072 * S);
    trunk.torsoPivot.add(tabardTrim);
    tabardTrimGeo.dispose();

    const sashGeo = makeTorsoConformedStrap(torsoSpec, [L.torsoW * 0.36, L.torsoH * 0.90, 0], [-L.torsoW * 0.46, 0.10 * S, 0], {
        mode: 'cross_chest',
        inBackMountSpace: false,
        clearance: 0.018 * S,
        strapWidth: 0.042 * S,
        strapThick: 0.012 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('elf_diagonal_sash', sashGeo, matLeather)));
    sashGeo.dispose();

    const broochPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.76, 0.42, 0.012 * S);
    const broochGeo = makeBeveledExtrude([[0, 0.032 * S], [0.022 * S, 0.004 * S], [0, -0.028 * S], [-0.022 * S, 0.004 * S]], 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });
    const broochMesh = makeMesh('elf_leaf_brooch', broochGeo, matMetal);
    broochMesh.position.set(broochPos[0], broochPos[1], broochPos[2]);
    broochMesh.rotation.y = 0.38;
    trunk.torsoPivot.add(broochMesh);
    broochGeo.dispose();

    const hipPouchGroup = makeMesh('elf_scroll_case', makeLatheProfile([
        [0, -0.068 * S], [0.026 * S, -0.068 * S], [0.030 * S, -0.052 * S],
        [0.028 * S, 0.052 * S], [0.030 * S, 0.064 * S], [0, 0.068 * S]
    ], 12), matLeather);
    hipPouchGroup.position.set(-(pelvisW * 0.5 + 0.020 * S), 0.02 * S, 0.035 * S);
    hipPouchGroup.rotation.set(0.32, 0.15, -0.18);
    trunk.hipsPivot.add(hipPouchGroup);

    const scrollCapGeo = makeLatheProfile([
        [0, 0], [0.033 * S, 0], [0.033 * S, 0.020 * S], [0, 0.022 * S]
    ], 12);
    const scrollCap = makeMesh('elf_scroll_cap', scrollCapGeo, matMetal);
    scrollCap.position.set(-(pelvisW * 0.5 + 0.018 * S), 0.072 * S, 0.056 * S);
    scrollCap.rotation.set(0.32, 0.15, -0.18);
    trunk.hipsPivot.add(scrollCap);
    scrollCapGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(L.rNeckTop, L.rNeckBot, 0.12 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [L.rCollar * 1.05, 0], [L.rCollar * 1.18, 0.018 * S],
        [L.rCollar * 1.12, 0.044 * S], [L.rCollar * 0.92, 0.048 * S], [0, 0.046 * S]
    ], 16);
    const collarMesh = markNamedPart(makeMesh('elf_high_collar', collarGeo, matTunic));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const collarRimGeo = new THREE.TorusGeometry(L.rCollar * 1.14, 0.008 * S, 8, 20);
    const collarRim = makeMesh('elf_collar_trim', collarRimGeo, matMetal);
    collarRim.rotation.x = Math.PI * 0.5;
    collarRim.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.026 * S), 0);
    trunk.upperTorsoHost.add(collarRim);
    collarRimGeo.dispose();

    const headMesh = markNamedPart(makeMesh('elf_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: L.rEye,
            irisColor: gemHex,
            highlightStyle: 'anime_dual',
            showLash: true,
            showEyelid: true,
            eyelidColor: pal.skin,
            skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot,
            azimuthDeg: sgn * 22,
            elevationDeg: -4,
            normalOffset: -L.rEye * 0.22
        });

        const blushGeo = makeRoundedBox(0.042 * S, 0.020 * S, 0.012 * S, 0.006 * S, 2, 2.4);
        const blush = makeMesh(`cheek_blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, {
            parent: trunk.headPivot,
            azimuthDeg: sgn * 30,
            elevationDeg: -14,
            normalOffset: -0.003 * S
        });
        blushGeo.dispose();

        const earBase = evalVinylHeadPoint(L.headH, sgn * 88, -4, -0.016 * S);
        const earPivot = mountPivotAtLocal(`ear_${tag}_pivot`, trunk.headPivot, [earBase[0], earBase[1] + L.headH * 0.46, earBase[2]], {
            role: 'ear_expressive',
            order: 'XYZ',
            axes: ['z', 'y'],
            limitsDeg: { z: [-18, 18], y: [-15, 15] }
        });
        const earPts = [
            [0, 0, 0],
            [sgn * 0.045 * S, 0.012 * S, -0.014 * S],
            [sgn * 0.105 * S, 0.032 * S, -0.038 * S],
            [sgn * 0.158 * S, 0.056 * S, -0.062 * S]
        ];
        const earGeo = makeTaperedTube(earPts, [0.028 * S, 0.024 * S, 0.015 * S, 0.004 * S], 10, 8, {
            profile: 'blade_lock',
            aspect: 0.62,
            normalHint: [0, 1, 0]
        });
        earPivot.add(markNamedPart(makeMesh(`elf_ear_${tag}`, earGeo, matSkin)));
        earGeo.dispose();

        const cuffGeo = new THREE.TorusGeometry(0.019 * S, 0.005 * S, 8, 14);
        const earCuff = makeMesh(`elf_ear_cuff_${tag}`, cuffGeo, matMetal);
        earCuff.position.set(sgn * 0.072 * S, 0.022 * S, -0.024 * S);
        earCuff.rotation.set(0.18, sgn * 1.15, 0.25);
        earPivot.add(earCuff);
        cuffGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle,
        mouthStyle: roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, {
        hasAhoge: false,
        claspMat: matMetal
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    const braidStart = evalVinylHeadPoint(L.headH, 74, 18, 0.014 * S);
    const braidGeo = makeTaperedTube([
        [braidStart[0], braidStart[1] + L.headH * 0.46, braidStart[2]],
        [braidStart[0] + 0.022 * S, braidStart[1] + L.headH * 0.24, braidStart[2] + 0.032 * S],
        [braidStart[0] + 0.018 * S, braidStart[1] + L.headH * 0.04, braidStart[2] + 0.056 * S],
        [braidStart[0] + 0.006 * S, braidStart[1] - L.headH * 0.10, braidStart[2] + 0.068 * S]
    ], [0.022 * S, 0.020 * S, 0.016 * S, 0.009 * S], 12, 8, { profile: 'round' });
    trunk.headPivot.add(makeMesh('elf_hair_braid_l', braidGeo, matHair));
    braidGeo.dispose();

    const beadGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
    const braidBead = makeMesh('elf_braid_clasp_l', beadGeo, matMetal);
    braidBead.position.set(braidStart[0] + 0.014 * S, braidStart[1] + L.headH * 0.02, braidStart[2] + 0.058 * S);
    braidBead.rotation.x = Math.PI * 0.45;
    trunk.headPivot.add(braidBead);
    beadGeo.dispose();

    if (headgearStyle !== 'none') {
        const bandPts = [];
        for (let i = -6; i <= 6; i++) {
            const az = i * 22;
            const el = 30 - Math.abs(i) * 2.2;
            const pt = evalVinylHeadPoint(L.headH, az, el, 0.020 * S);
            bandPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const circletGeo = makeTaperedTube(bandPts, 0.014 * S, 20, 8, { profile: 'd_trim', normalHint: [0, 1, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('elf_circlet_band', circletGeo, matMetal)));
        circletGeo.dispose();

        const crestPt = evalVinylHeadPoint(L.headH, 0, 32, 0.026 * S);
        const crestFrameGeo = makeBeveledExtrude([
            [0, 0.044 * S], [0.026 * S, 0.008 * S], [0.018 * S, -0.024 * S],
            [0, -0.036 * S], [-0.018 * S, -0.024 * S], [-0.026 * S, 0.008 * S]
        ], 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });
        const crestFrame = makeMesh('elf_circlet_crest', crestFrameGeo, matMetal);
        crestFrame.position.set(crestPt[0], crestPt[1] + L.headH * 0.46, crestPt[2]);
        crestFrame.rotation.x = -0.32;
        trunk.headPivot.add(crestFrame);
        crestFrameGeo.dispose();

        const crestGemGeo = makeBeveledExtrude([
            [0, 0.028 * S], [0.014 * S, 0.002 * S], [0, -0.024 * S], [-0.014 * S, 0.002 * S]
        ], 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });
        const crestGem = makeMesh('elf_circlet_gem', crestGemGeo, matGem, false);
        crestGem.position.set(crestPt[0], crestPt[1] + L.headH * 0.46, crestPt[2] + 0.008 * S);
        crestGem.rotation.x = -0.32;
        trunk.headPivot.add(crestGem);
        crestGemGeo.dispose();

        if (headgearStyle === 'antler_circlet') {
            for (const sgn of [-1, 1]) {
                const tag = sgn > 0 ? 'l' : 'r';
                const rootPt = evalVinylHeadPoint(L.headH, sgn * 48, 52, 0.012 * S);
                const rx = rootPt[0];
                const ry = rootPt[1] + L.headH * 0.46;
                const rz = rootPt[2];

                const sockGeo = makeLatheProfile([
                    [0, 0], [0.022 * S, 0], [0.020 * S, 0.022 * S], [0, 0.024 * S]
                ], 10);
                const sock = makeMesh(`elf_antler_socket_${tag}`, sockGeo, matMetal);
                sock.position.set(rx, ry, rz);
                sock.rotation.z = -sgn * 0.42;
                trunk.headPivot.add(sock);
                sockGeo.dispose();

                const mainPts = [
                    [rx, ry, rz],
                    [rx + sgn * 0.055 * S, ry + 0.075 * S, rz - 0.020 * S],
                    [rx + sgn * 0.115 * S, ry + 0.165 * S, rz - 0.048 * S],
                    [rx + sgn * 0.140 * S, ry + 0.255 * S, rz - 0.032 * S]
                ];
                const mainGeo = makeTaperedTube(mainPts, [0.017 * S, 0.014 * S, 0.011 * S, 0.004 * S], 12, 8);
                trunk.headPivot.add(markNamedPart(makeMesh(`elf_antler_main_${tag}`, mainGeo, matWood)));
                mainGeo.dispose();

                const tine1Geo = makeTaperedTube([
                    [rx + sgn * 0.052 * S, ry + 0.072 * S, rz - 0.018 * S],
                    [rx + sgn * 0.068 * S, ry + 0.135 * S, rz + 0.028 * S],
                    [rx + sgn * 0.062 * S, ry + 0.185 * S, rz + 0.048 * S]
                ], [0.011 * S, 0.008 * S, 0.003 * S], 8, 7);
                trunk.headPivot.add(makeMesh(`elf_antler_tine_fwd_${tag}`, tine1Geo, matWood));
                tine1Geo.dispose();

                const tine2Geo = makeTaperedTube([
                    [rx + sgn * 0.105 * S, ry + 0.150 * S, rz - 0.044 * S],
                    [rx + sgn * 0.155 * S, ry + 0.188 * S, rz - 0.065 * S],
                    [rx + sgn * 0.188 * S, ry + 0.228 * S, rz - 0.058 * S]
                ], [0.010 * S, 0.007 * S, 0.003 * S], 8, 7);
                trunk.headPivot.add(makeMesh(`elf_antler_tine_out_${tag}`, tine2Geo, matWood));
                tine2Geo.dispose();
            }
        } else if (headgearStyle === 'laurel_crown') {
            const leafGeo = makeBeveledExtrude([
                [0, 0], [0.020 * S, 0.024 * S], [0.014 * S, 0.068 * S],
                [0, 0.095 * S], [-0.014 * S, 0.068 * S], [-0.020 * S, 0.024 * S]
            ], 0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 2 });
            for (const az of [-72, -46, -22, 0, 22, 46, 72]) {
                const pt = evalVinylHeadPoint(L.headH, az, 36, 0.022 * S);
                const leaf = makeMesh(`elf_laurel_leaf_${az}`, leafGeo, matMetal);
                leaf.position.set(pt[0], pt[1] + L.headH * 0.46, pt[2]);
                leaf.rotation.set(-0.36, (az * Math.PI) / 180, -(az * Math.PI) / 420);
                trunk.headPivot.add(leaf);
            }
            leafGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: 0.058 * S,
            rJoint: 0.048 * S,
            rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20,
            lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`,
            lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower',
            clearance: 0.014 * S,
            flareTop: 0.012 * S,
            flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`elf_bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        const vambraceGeo = makeRoundedBox(0.018 * S, L.lowerArmLen * 0.62, 0.044 * S, 0.006 * S, 2, 2.5);
        const vambrace = makeMesh(`elf_vambrace_trim_${side}`, vambraceGeo, matMetal);
        vambrace.position.set(sgn * 0.054 * S, -L.lowerArmLen * 0.48, 0);
        arm.lowerAttachFrame.add(vambrace);
        vambraceGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen,
            endRestRot: arm.endRestRot,
            scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.016 * S),
                trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S),
                0
            ], {
                role: 'pauldron_hinge',
                order: 'XYZ',
                axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.020 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.78 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`elf_pauldron_${side}`, pGeo, matMetal));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const lameW = pW * 0.92;
                const lameGeo = makeCurvedPatch(lameW, 0.095 * S, 0.016 * S, 2.6 / Math.max(0.05, lameW), 1.3 / Math.max(0.05, 0.095 * S), { oval: 0.72 });
                const lameMesh = makeMesh(`elf_pauldron_lame_${side}`, lameGeo, matTunic);
                lameMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.62);
                lameMesh.position.set(sgn * (pW * 0.48), -0.022 * S, 0);
                pPivot.add(lameMesh);
                lameGeo.dispose();

                const pGemGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.024 * S, 0.008 * S, 2, 2.5);
                const pGem = makeMesh(`elf_pauldron_gem_${side}`, pGemGeo, matGem, false);
                pGem.position.set(sgn * (pW * 0.36), 0.040 * S, 0);
                pPivot.add(pGem);
                pGemGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: 0.068 * S,
            rJoint: 0.056 * S,
            rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0],
            isLeg: true,
            profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = makeConformedLimbCuff(leg, {
            segment: 'lower',
            yStartFrac: 0.08,
            yEndFrac: 0.56,
            clearance: 0.014 * S,
            flareTop: 0.014 * S,
            flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`elf_greave_cuff_${side}`, greaveGeo, matMetal));
        greaveGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather,
            sole: matWood,
            hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    const capeRes = buildHumanoidCape(torsoSpec, trunk, matCape, {
        scale: S,
        style: 'full_cape',
        length: 0.72 * S,
        flareZ: -0.11 * S,
        claspMat: matMetal,
        shoulderStrap: true
    });
    if (capeRes && capeRes.capePivot) {
        const backCrestGeo = makeBeveledExtrude([
            [0, 0.052 * S], [0.036 * S, 0.012 * S], [0.022 * S, -0.042 * S],
            [0, -0.060 * S], [-0.022 * S, -0.042 * S], [-0.036 * S, 0.012 * S]
        ], 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });
        const backCrest = markNamedPart(makeMesh('elf_cape_back_crest', backCrestGeo, matMetal));
        backCrest.position.set(0, -0.055 * S, -0.022 * S);
        capeRes.capePivot.add(backCrest);
        backCrestGeo.dispose();
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('quiver_slot', trunk.upperTorsoHost, [-0.06 * S, trunk.toUpperTorsoY(L.torsoH * 0.72), -L.torsoD * 0.56], [0, Math.PI, -0.28], {
        accepts: ['ammo_quiver']
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.54, 0.02 * S, 0.02 * S], [0.35, 0, 0], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_elf_chief_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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