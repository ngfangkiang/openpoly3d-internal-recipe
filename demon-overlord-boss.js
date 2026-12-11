// Asset: demon_overlord_boss | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Demon Overlord Boss with articulated tusked jaw, asymmetric horns,
// tiered spiked pauldrons, skinned spade tail, and bat-dragon wings.
export const meta = {
    id: 'demon_overlord_boss',
    name: 'Demon Overlord Boss',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['boss_enemy', 'playable_character', 'equippable_sockets', 'facial_morphs', 'articulated_wings'],
    sceneTags: ['character', 'demon', 'boss', 'overlord', 'monster', 'dark_fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_abyss', options: ['crimson_abyss', 'obsidian_dread', 'void_sovereign'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.22, min: 1.04, max: 1.34, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 3, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'iron_crown', options: ['iron_crown', 'horned_helm', 'bare_horns'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Overlord', values: { colorway: 'crimson_abyss', accentColor: '', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'iron_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lesser Fiend', values: { colorway: 'crimson_abyss', accentColor: '', buildWidth: 1.04, pauldronsTier: 1, headgearStyle: 'bare_horns', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Obsidian Dreadlord', values: { colorway: 'obsidian_dread', accentColor: '', buildWidth: 1.34, pauldronsTier: 3, headgearStyle: 'horned_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Void Awakening', values: { colorway: 'void_sovereign', accentColor: '#FF3B6B', buildWidth: 1.22, pauldronsTier: 2, headgearStyle: 'iron_crown', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Iron Warlord', values: { colorway: 'obsidian_dread', accentColor: '#FF9E2C', buildWidth: 1.16, pauldronsTier: 2, headgearStyle: 'horned_helm', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['hellfire_greatsword', 'obsidian_demon_throne', 'abyssal_rune_circle_vfx', 'volcanic_citadel_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight, makeVinylHead,
        evalVinylHeadPoint, makeHelmetShell, mountPivotAtLocal, makeBonePivot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, bindAutoSkinByAxis,
        makeBackMountWingChain, makeSkinnedWingMembrane,
        makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_abyss', 'obsidian_dread', 'void_sovereign'], 'crimson_abyss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.04, 1.34, 1.22);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 3);
    const headgearStyle = pick(options.headgearStyle, ['iron_crown', 'horned_helm', 'bare_horns'], 'iron_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.3, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crimson_abyss: {
            skin: '#9E2A2B', armor: '#2E333D', trim: '#C9973E', horn: '#D8C7A8',
            cloth: '#6E1D2A', leather: '#3A261C', wing: '#5E1B24', hair: '#262A34', core: '#FF6A00'
        },
        obsidian_dread: {
            skin: '#4A434E', armor: '#23262E', trim: '#A6B0BD', horn: '#5E5650',
            cloth: '#4F1E28', leather: '#2E221D', wing: '#34242A', hair: '#232732', core: '#FF9E2C'
        },
        void_sovereign: {
            skin: '#543266', armor: '#292438', trim: '#D4A24C', horn: '#C7B8D6',
            cloth: '#3A1E4D', leather: '#2D2038', wing: '#431F54', hair: '#262238', core: '#FF3B6B'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crimson_abyss;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.45 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.225 * S,
        lowerArmLen: 0.215 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.046 * S,
        tailLen: 0.56 * S,
        wingHumerusLen: 0.30 * S,
        wingRadiusLen: 0.34 * S,
        wingManusLen: 0.30 * S
    });

    const matSkin = makeMat('mat_demon_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.44, metalness: 0.04, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matArmor = makeMat('mat_demon_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.25
    });
    const matTrim = makeMat('mat_demon_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35
    });
    const matHorn = makeMat('mat_demon_horn', 'stone_mineral', {
        color: pal.horn, roughness: 0.72, metalness: 0.03, microKind: 'horn_bone'
    });
    const matCloth = makeMat('mat_demon_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_demon_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matWing = makeMat('mat_demon_wing', 'cloth_accent', {
        color: pal.wing, roughness: 0.62, metalness: 0.03, side: THREE.DoubleSide, microKind: 'leather'
    });
    const matHair = makeMat('mat_demon_hair', 'primary_surface', {
        color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72
    });
    const matCore = makeMat('mat_demon_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.12,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.25] });

    const matSigil = makeCanvasDecal('mat_demon_sigil', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.42;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = Math.max(4, w * 0.045);
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = Math.max(3, w * 0.032);
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
            const a = -Math.PI * 0.5 + (i * 4 * Math.PI) / 5;
            const px = cx + Math.cos(a) * rOut * 0.86;
            const py = cy + Math.sin(a) * rOut * 0.86;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.18, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.22, metalness: 0.15,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.3 : 0.3,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.3,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.3, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_abyss;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_demon_skin) matByName.mat_demon_skin.color.set(p.skin);
        if (matByName.mat_demon_armor) matByName.mat_demon_armor.color.set(p.armor);
        if (matByName.mat_demon_trim) matByName.mat_demon_trim.color.set(p.trim);
        if (matByName.mat_demon_horn) matByName.mat_demon_horn.color.set(p.horn);
        if (matByName.mat_demon_cloth) matByName.mat_demon_cloth.color.set(p.cloth);
        if (matByName.mat_demon_leather) matByName.mat_demon_leather.color.set(p.leather);
        if (matByName.mat_demon_wing) matByName.mat_demon_wing.color.set(p.wing);
        if (matByName.mat_demon_hair) matByName.mat_demon_hair.color.set(p.hair);
        if (matByName.mat_demon_core) {
            matByName.mat_demon_core.color.set(c);
            setDayEmissive(matByName.mat_demon_core, c, 0.35);
            setNightEmissive(matByName.mat_demon_core, c, 1.55);
        }
        if (matByName.mat_demon_sigil) {
            setDayEmissive(matByName.mat_demon_sigil, c, 0.3);
            setNightEmissive(matByName.mat_demon_sigil, c, 1.3);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.35);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.22 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.15 * S, pelvisD, 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matArmor);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('demon_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.92, {
        clearance: 0.013 * S, thickness: 0.014 * S, openFrontDeg: 28, lapelFlare: 0.010 * S, hemFlare: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('demon_under_tunic', tunicGeo, matCloth)));
    tunicGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.94, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.020 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('demon_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    for (let rIdx = 0; rIdx < 2; rIdx++) {
        const ribY = L.torsoH * (0.28 + rIdx * 0.11);
        const ribGeo = makeConformedGarmentShell(torsoSpec, ribY - 0.022 * S, ribY + 0.022 * S, {
            isTrimBand: true, thickness: 0.011 * S
        });
        trunk.torsoPivot.add(markNamedPart(makeMesh(`abdomen_rib_${rIdx + 1}`, ribGeo, matTrim)));
        ribGeo.dispose();
    }

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('demon_war_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.004 * S);
    const buckleGroup = K.makeGroup('belt_buckle_group');
    buckleGroup.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    const bucklePlate = makeMesh('belt_buckle_plate', makeRoundedBox(0.088 * S, 0.072 * S, 0.028 * S, 0.010 * S, 2, 2.5), matTrim);
    const buckleGem = makeMesh('belt_buckle_gem', makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), matCore, false);
    buckleGem.position.set(0, 0, 0.016 * S);
    buckleGroup.add(bucklePlate, buckleGem);
    for (const sgn of [-1, 1]) {
        const bHorn = makeMesh(`buckle_horn_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(
            [[sgn * 0.032 * S, 0.022 * S, 0.004 * S], [sgn * 0.056 * S, 0.044 * S, 0.014 * S], [sgn * 0.046 * S, 0.064 * S, 0.008 * S]],
            [0.010 * S, 0.007 * S, 0.003 * S], 8, 6
        ), matHorn);
        buckleGroup.add(bHorn);
    }
    trunk.torsoPivot.add(buckleGroup);

    // Front & rear armored waist tassets (zero Z-fighting, clean back-3/4 silhouette)
    const frontTassetGeo = makeSubdividedSheet(0.18 * S * buildWidth, 0.23 * S, 0.014 * S, {
        segX: 6, segY: 6, topWidthRatio: 0.92, bottomWidthRatio: 0.68, curveZ: 0.032 * S, wrapCurvX: 1.1, centered: false
    });
    const frontTasset = makeMesh('front_war_tasset', frontTassetGeo, matCloth);
    frontTasset.position.set(0, 0.035 * S, pelvisD * 0.5 + 0.016 * S);
    trunk.hipsPivot.add(frontTasset);
    frontTassetGeo.dispose();

    const rearTassetGeo = makeSubdividedSheet(0.24 * S * buildWidth, 0.27 * S, 0.014 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.96, bottomWidthRatio: 1.18, curveZ: -0.05 * S, wrapCurvX: -1.0, pleatAmp: 0.010 * S, pleatCount: 3, centered: false
    });
    const rearTassetRig = bindAutoSkinByAxis('rear_war_tasset', rearTassetGeo, matCloth, {
        boneCount: 2, bonePrefix: 'tasset_rear', axis: 'y', invert: true, pinRoot: true, parent: trunk.hipsPivot
    });
    rearTassetRig.group.position.set(0, 0.04 * S, -(pelvisD * 0.5 + 0.016 * S));
    rearTassetGeo.dispose();

    // Hero Asymmetry: Diagonal iron war bandolier + left-hip trophy skull pouch
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.52, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.10 * S, -0.78, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.010 * S, strapWidth: 0.044 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('war_bandolier_strap', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const hipPouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 1.32, 0.016 * S);
    const hipTrophy = makeMesh('hip_trophy_pouch', makeRoundedBox(0.072 * S, 0.088 * S, 0.058 * S, 0.018 * S, 2, 2.4), matLeather);
    hipTrophy.position.set(hipPouchPos[0], hipPouchPos[1], hipPouchPos[2]);
    hipTrophy.rotation.set(0, 0.25, -0.15);
    const hipTrophyClasp = makeMesh('hip_trophy_clasp', makeRoundedBox(0.032 * S, 0.024 * S, 0.016 * S, 0.006 * S, 2, 2.4), matTrim);
    hipTrophyClasp.position.set(0.028 * S, 0.012 * S, 0);
    hipTrophy.add(hipTrophyClasp);
    trunk.torsoPivot.add(hipTrophy);

    // Chest Hellfire Core (core_pivot) + circular infernal sigil decal
    const corePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.70, 0, 0.006 * S);
    const corePivot = markNamedPart(makeBonePivot('core_pivot', trunk.upperTorsoHost, [corePos[0], trunk.toUpperTorsoY(corePos[1]), corePos[2]], {
        role: 'energy_core', kind: 'skinned_bone', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreBezelGeo = makeLatheProfile([
        [0, -0.014 * S], [0.058 * S, -0.014 * S], [0.062 * S, 0.008 * S], [0.048 * S, 0.016 * S], [0, 0.016 * S]
    ], 8);
    coreBezelGeo.rotateX(Math.PI * 0.5);
    const coreBezel = makeMesh('chest_core_bezel', coreBezelGeo, matTrim);
    const coreCrystal = makeMesh('chest_core_crystal', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)), 0.14), matCore, false);
    coreCrystal.position.set(0, 0, 0.018 * S);
    corePivot.add(coreBezel, coreCrystal);
    coreBezelGeo.dispose();

    mountSurfaceDecal('chest_sigil_decal', coreBezel, matSigil, [0.088 * S, 0.088 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false, parent: corePivot
    });

    // Back-3/4 Dorsal Spine Plates
    for (let sIdx = 0; sIdx < 4; sIdx++) {
        const sy = L.torsoH * (0.28 + sIdx * 0.17);
        const sPos = torsoSpec.evalOuterSurfaceAt(sy, Math.PI, 0.004 * S);
        const spineW = (0.068 - sIdx * 0.005) * S;
        const spinePlate = makeMesh(`dorsal_spine_${sIdx + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(spineW, 0.052 * S, 0.044 * S, 0.012 * S, 2, 2.5, 0.82), 0.10), matArmor);
        spinePlate.position.set(0, trunk.toUpperTorsoY(sPos[1]), sPos[2] - 0.010 * S);
        spinePlate.rotation.set(-0.22, 0, 0);
        trunk.upperTorsoHost.add(spinePlate);
    }

    // Neck Bridge & Spiked Iron Gorget
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.058 * S, 0.066 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const gorgetGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.108 * S, 0.022 * S], [0.086 * S, 0.044 * S], [0.068 * S, 0.046 * S], [0, 0.046 * S]
    ], 14);
    const gorgetMesh = makeMesh('iron_gorget', gorgetGeo, matArmor);
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    // Head, Slit Eyes, Brow Ridges, 3D Tusked Jaw & Asymmetric Demon Horns
    const headMesh = markNamedPart(makeMesh('demon_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: coreHex, pupilShape: 'slit', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -3, normalOffset: -rEye * 0.22
        });

        const browA = evalVinylHeadPoint(L.headH, sgn * 10, 9, 0.004 * S);
        const browB = evalVinylHeadPoint(L.headH, sgn * 32, 16, 0.006 * S);
        const browGeo = makeTaperedTube([
            [browA[0], browA[1] + L.headH * 0.46, browA[2]],
            [browB[0], browB[1] + L.headH * 0.46, browB[2]]
        ], [0.015 * S, 0.009 * S], 8, 6);
        trunk.headPivot.add(makeMesh(`brow_ridge_${tag}`, browGeo, matSkin));
        browGeo.dispose();

        // Pointed Demon Ears
        const earBase = evalVinylHeadPoint(L.headH, sgn * 86, 2, -0.010 * S);
        const earGeo = makeTaperedTube([
            [earBase[0], earBase[1] + L.headH * 0.46, earBase[2]],
            [earBase[0] + sgn * 0.065 * S, earBase[1] + L.headH * 0.46 + 0.025 * S, earBase[2] - 0.024 * S],
            [earBase[0] + sgn * 0.105 * S, earBase[1] + L.headH * 0.46 + 0.056 * S, earBase[2] - 0.055 * S]
        ], [0.026 * S, 0.015 * S, 0.004 * S], 10, 6);
        trunk.headPivot.add(makeMesh(`demon_ear_${tag}`, earGeo, matSkin));
        earGeo.dispose();
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin, teeth: matHorn }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });
    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, -0.02 * S, L.headRz * 0.85], [0, 0, 0], {
            accepts: ['vfx_breath']
        });
    }

    // Asymmetric Demon Horns (Left: full towering swept horn with brass ring; Right: battle-cracked shorter horn)
    const hornBaseL = evalVinylHeadPoint(L.headH, 50, 44, -0.018 * S);
    const hornPtsL = [
        [hornBaseL[0], hornBaseL[1] + L.headH * 0.46, hornBaseL[2]],
        [hornBaseL[0] + 0.085 * S, hornBaseL[1] + L.headH * 0.46 + 0.068 * S, hornBaseL[2] - 0.032 * S],
        [hornBaseL[0] + 0.135 * S, hornBaseL[1] + L.headH * 0.46 + 0.165 * S, hornBaseL[2] - 0.015 * S],
        [hornBaseL[0] + 0.095 * S, hornBaseL[1] + L.headH * 0.46 + 0.255 * S, hornBaseL[2] + 0.052 * S]
    ];
    const hornGeoL = makeTaperedTube(hornPtsL, [0.044 * S, 0.032 * S, 0.019 * S, 0.005 * S], 14, 8);
    trunk.headPivot.add(markNamedPart(makeMesh('demon_horn_l', hornGeoL, matHorn)));
    hornGeoL.dispose();

    const hornRingL = makeMesh('horn_ring_l', makeLatheProfile([
        [0, -0.014 * S], [0.038 * S, -0.014 * S], [0.040 * S, 0.014 * S], [0, 0.014 * S]
    ], 10), matTrim);
    hornRingL.position.set(hornPtsL[1][0], hornPtsL[1][1], hornPtsL[1][2]);
    hornRingL.rotation.set(0.25, 0, -0.58);
    trunk.headPivot.add(hornRingL);

    const hornBaseR = evalVinylHeadPoint(L.headH, -50, 44, -0.018 * S);
    const hornPtsR = [
        [hornBaseR[0], hornBaseR[1] + L.headH * 0.46, hornBaseR[2]],
        [hornBaseR[0] - 0.082 * S, hornBaseR[1] + L.headH * 0.46 + 0.062 * S, hornBaseR[2] - 0.028 * S],
        [hornBaseR[0] - 0.118 * S, hornBaseR[1] + L.headH * 0.46 + 0.132 * S, hornBaseR[2] - 0.010 * S]
    ];
    const hornGeoR = makeTaperedTube(hornPtsR, [0.044 * S, 0.031 * S, 0.022 * S], 12, 8);
    trunk.headPivot.add(markNamedPart(makeMesh('demon_horn_r_scarred', hornGeoR, matHorn)));
    hornGeoR.dispose();

    // Headgear Variants
    if (headgearStyle === 'iron_crown') {
        const crownY = L.headH * 0.46 + L.headH * 0.38;
        const bandGeo = makeLatheProfile([
            [0, -0.018 * S], [0.132 * S, -0.018 * S], [0.142 * S, 0.024 * S], [0.120 * S, 0.024 * S], [0, 0.012 * S]
        ], 14);
        const crownBand = markNamedPart(makeMesh('overlord_crown_band', bandGeo, matArmor));
        crownBand.position.set(0, crownY, -0.008 * S);
        trunk.headPivot.add(crownBand);
        bandGeo.dispose();

        const spikeShape = [[-0.020 * S, 0], [0.020 * S, 0], [0.005 * S, 0.095 * S], [0, 0.115 * S], [-0.005 * S, 0.095 * S]];
        for (let i = 0; i < 5; i++) {
            const ang = (i - 2) * 0.56;
            const sScale = i === 2 ? 1.25 : (Math.abs(i - 2) === 1 ? 0.95 : 0.78);
            const spGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spikeShape, 0.016 * S, 0.003 * S), 0.10);
            const spMesh = makeMesh(`crown_spike_${i + 1}`, spGeo, i === 2 ? matTrim : matArmor);
            spMesh.position.set(Math.sin(ang) * 0.128 * S, crownY + 0.014 * S, Math.cos(ang) * 0.128 * S - 0.008 * S);
            spMesh.rotation.set(-0.16, ang, 0);
            spMesh.scale.set(1, sScale, 1);
            trunk.headPivot.add(spMesh);
            spGeo.dispose();
        }
        const crownGem = makeMesh('crown_brow_gem', makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), matCore, false);
        crownGem.position.set(0, crownY + 0.022 * S, 0.132 * S);
        trunk.headPivot.add(crownGem);
    } else if (headgearStyle === 'horned_helm') {
        const helmCfg = {
            style: 'combat_helm', crownExpand: 1.09, sideExpand: 1.07, backExpand: 1.08,
            faceOpenHalfWDeg: 52, browPeak: 0.024 * S, napeFlare: 0.018 * S
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('overlord_war_helm', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const crestPts = [[-0.08 * S, 0], [0.08 * S, 0], [0.06 * S, 0.065 * S], [-0.04 * S, 0.085 * S]];
        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.022 * S, 0.004 * S, { axis: 'x' }), 0.12);
        const crestMesh = makeMesh('helm_dorsal_crest', crestGeo, matTrim);
        crestMesh.position.set(0, L.headH * 0.96, -0.01 * S);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();
    } else {
        const mohawk = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matTrim });
        mohawk.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(mohawk.group);
    }

    // Skinned Arms, Armored Bracers, Mitten Hands & Tiered Articulated Spiked Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.88,
            clearance: 0.014 * S, flareTop: 0.014 * S, flareBot: 0.008 * S
        });
        const bracerMesh = markNamedPart(makeMesh(`demon_bracer_${side}`, bracerGeo, matArmor));
        arm.lowerAttachFrame.add(bracerMesh);
        bracerGeo.dispose();

        if (pauldronsTier >= 2) {
            const bracerSpike = makeMesh(`bracer_spike_${side}`, makeTaperedTube(
                [[sgn * 0.042 * S, -L.lowerArmLen * 0.35, 0], [sgn * 0.095 * S, -L.lowerArmLen * 0.28, -0.02 * S]],
                [0.014 * S, 0.004 * S], 8, 6
            ), matTrim);
            arm.lowerAttachFrame.add(bracerSpike);
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S * 1.08
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.012 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-8, 38] } : { z: [-38, 8] }
            });
            const pW = 0.15 * S * (0.88 + pauldronsTier * 0.14);
            const pH = 0.16 * S * (0.90 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.026 * S, 2.5 / Math.max(0.05, pW), 1.3 / Math.max(0.05, pH), { oval: 0.72 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`demon_pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.026 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrim = makeMesh(`pauldron_rim_${side}`, makeRoundedBox(pW * 0.72, 0.024 * S, pH * 0.82, 0.008 * S, 2, 2.5), matTrim);
            pTrim.position.set(sgn * (pW * 0.34), 0.042 * S, 0);
            pTrim.rotation.set(0, 0, -sgn * 0.44);
            pPivot.add(pTrim);

            const spikeCount = pauldronsTier === 3 ? 2 : 1;
            for (let k = 0; k < spikeCount; k++) {
                const spLen = (k === 0 ? 0.125 : 0.088) * S;
                const spZ = (k === 0 ? 0 : -0.042 * S);
                const spGeo = makeTaperedTube([
                    [sgn * (pW * 0.36), 0.036 * S, spZ],
                    [sgn * (pW * 0.56 + spLen * 0.65), 0.036 * S + spLen * 0.82, spZ - 0.015 * S]
                ], [0.020 * S, 0.004 * S], 8, 6);
                pPivot.add(makeMesh(`pauldron_spike_${side}_${k + 1}`, spGeo, matHorn));
                spGeo.dispose();
            }
        }
    }

    // Skinned Legs, Armored Greaves & Stylized Boots (flat on y = 0)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matArmor, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.078 * S, rJoint: 0.062 * S, rEnd: 0.052 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-28, 28], y: [-18, 18], z: side === 'l' ? [-12, 26] : [-26, 12] }
        });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneePad = makeMesh(`knee_guard_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.088 * S, 0.056 * S, 0.020 * S, 2, 2.4, 0.88), 0.12), matTrim);
        kneePad.position.set(0, -0.012 * S, 0.048 * S);
        leg.lowerAttachFrame.add(kneePad);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matArmor, sole: matLeather, hardware: matTrim
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Skinned Demon Spade Tail (tail_pivot -> tail_1..3_bone)
    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.02 * S, -(pelvisD * 0.44)], {
        role: 'tail_base', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    }));
    const tailPts = [
        [0, 0, 0.02 * S],
        [0, -0.06 * S, -L.tailLen * 0.34],
        [0.04 * S, -0.02 * S, -L.tailLen * 0.70],
        [0.08 * S, 0.09 * S, -L.tailLen]
    ];
    const tailRig = makeSkinnedTube('demon_tail', tailPts, [0.036 * S, 0.026 * S, 0.018 * S, 0.012 * S], matSkin, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, pinRoot: true, tubularSeg: 14, radialSeg: 8
    });
    const spadePts = [[0, 0], [0.042 * S, -0.022 * S], [0, 0.095 * S], [-0.042 * S, -0.022 * S]];
    const spadeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spadePts, 0.016 * S, 0.004 * S), 0.12);
    const spadeMesh = markNamedPart(makeMesh('demon_tail_spade', spadeGeo, matTrim));
    spadeMesh.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2]);
    spadeMesh.rotation.set(-Math.PI * 0.42, 0, 0);
    tailRig.tipBone.add(spadeMesh);
    spadeGeo.dispose();

    // Articulated Bat-Dragon Demon Wings (pauldronsTier === 3)
    if (pauldronsTier === 3) {
        const wingHubBone = markNamedPart(makeBonePivot('wing_hub_bone', trunk.upperTorsoHost, [
            0, trunk.toUpperTorsoY(L.torsoH * 0.72), -(L.torsoD * 0.48)
        ], {
            role: 'wing_hub', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-10, 12] }
        }));
        const hubPlate = makeMesh('wing_dorsal_hub', makeRoundedBox(0.16 * S, 0.14 * S, 0.052 * S, 0.016 * S, 2, 2.5), matArmor);
        wingHubBone.add(hubPlate);

        for (const side of ['l', 'r']) {
            const chain = makeBackMountWingChain(side, wingHubBone, {
                space: 'humanoid_back', wingType: 'bat_dragon', scale: S * 1.08, archScale: 1.06,
                scapulaHalfW: 0.075 * S, humerusLength: L.wingHumerusLen,
                radiusLength: L.wingRadiusLen, manusLength: L.wingManusLen, foldAmount: 0.14
            });
            const sgn = chain.sgn;
            chain.shoulderHost.add(makeMesh(`wing_humerus_${side}`, makeTaperedTube([[0, 0, 0], chain.humerusEndLocal], [0.026 * S, 0.020 * S], 10, 8), matSkin));
            chain.elbowHost.add(makeMesh(`wing_radius_${side}`, makeTaperedTube([[0, 0, 0], chain.radiusEndLocal], [0.020 * S, 0.015 * S], 10, 8), matSkin));
            chain.wristHost.add(makeMesh(`wing_manus_${side}`, makeTaperedTube([[0, 0, 0], chain.manusEndLocal], [0.015 * S, 0.006 * S], 10, 8), matSkin));

            const thumbClaw = makeMesh(`wing_claw_${side}`, makeTaperedTube(
                [[0, 0, 0], [sgn * 0.032 * S, 0.072 * S, -0.028 * S]], [0.013 * S, 0.003 * S], 8, 6
            ), matHorn);
            chain.wristHost.add(thumbClaw);

            let fIdx = 0;
            for (const spar of chain.fingerSparsInWrist) {
                if (spar.isLeadingEdge) continue;
                fIdx++;
                chain.wristHost.add(makeMesh(`wing_finger_${fIdx}_${side}`, makeTaperedTube([spar.start, spar.end], [0.011 * S, 0.004 * S], 8, 6), matSkin));
            }
            makeSkinnedWingMembrane(`demon_wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matWing, {
                scallopDepth: 0.24, camber: 0.034, billow: 0.022, curvesInRootBoneSpace: true, receiveShadow: false
            });
            addCollider({
                name: `col_wing_${side}`, type: 'box', parentNode: chain.elbowPivot,
                center: [chain.radiusEndLocal[0] * 0.5, chain.radiusEndLocal[1] * 0.5 - 0.12 * S, chain.radiusEndLocal[2] * 0.5],
                halfExtents: [L.wingRadiusLen * 0.62, 0.26 * S, 0.06 * S], layer: 'character'
            });
        }
    }

    // Mandatory Sockets & Colliders
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -(L.torsoD * 0.52)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.54, 0.02 * S, -0.02 * S], [0.18, 0, 0.12], {
        accepts: ['weapon_melee']
    });
    addAutoCollider(animGroup, { name: 'col_demon_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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
            ...(pauldronsTier === 3 ? {
                wingSpan: Number(((0.075 * S + L.wingHumerusLen + L.wingRadiusLen + L.wingManusLen) * 2).toFixed(4))
            } : {})
        }
    });
}