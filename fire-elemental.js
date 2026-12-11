// Asset: fire_elemental | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Fire Elemental: basalt body, forged bronze bindings, recessed chest magma core, dorsal brazier, and modular headgear/pauldrons.
// Rig: biped_humanoid (hybrid_skinned) + articulated pauldrons, spinning core_pivot, and skinned rear ember coattail.

export const meta = {
    id: 'fire_elemental',
    name: 'Fire Elemental',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'elemental_core'],
    sceneTags: ['character', 'elemental', 'fire', 'fantasy', 'volcanic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'magma_fury', options: ['magma_fury', 'blue_inferno', 'void_cinder'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.94, max: 1.24, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'flame_crown', options: ['flame_crown', 'horned_crest', 'brazier_helm'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Magma Fury', values: { colorway: 'magma_fury', accentColor: '', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'flame_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cinder Sprite', values: { colorway: 'magma_fury', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'flame_crown', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Inferno Lord', values: { colorway: 'magma_fury', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'horned_crest', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Blue Inferno', values: { colorway: 'blue_inferno', accentColor: '#00E5FF', buildWidth: 1.12, pauldronsTier: 3, headgearStyle: 'brazier_helm', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Void Cinder', values: { colorway: 'void_cinder', accentColor: '#FF3B6B', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'brazier_helm', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['obsidian_flame_greatsword', 'magma_brazier_pedestal', 'ember_familiar_wisp', 'volcanic_citadel_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, makeHelmetShell,
        makeTorsoConformedStrap, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeBonePivot, registerJoint, registerStyleUpdater, registerMaterialEffect,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        evalVinylHeadPoint, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, bindAutoSkinByAxis,
        snapToSurface, markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['magma_fury', 'blue_inferno', 'void_cinder'], 'magma_fury');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.24, 1.12);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['flame_crown', 'horned_crest', 'brazier_helm'], 'flame_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        magma_fury: {
            skin: '#2F2A32', crust: '#5E2422', metal: '#D49A42', darkIron: '#3A414A',
            flame: '#E85D24', core: '#FF9E2C', runeBg: '#2B1B18'
        },
        blue_inferno: {
            skin: '#242A38', crust: '#2B3A5E', metal: '#8E99A8', darkIron: '#2B313D',
            flame: '#1D8FE1', core: '#00E5FF', runeBg: '#152030'
        },
        void_cinder: {
            skin: '#2A2330', crust: '#522244', metal: '#CFA04C', darkIron: '#332C3C',
            flame: '#C92A6A', core: '#FF3B6B', runeBg: '#261426'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.magma_fury;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        buildWidth,
        pauldronsTier,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.245 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.225 * S,
        lowerArmLen: 0.215 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rNeck: 0.058 * S,
        rCore: 0.046 * S
    });

    const matSkin = makeMat('mat_elem_basalt', 'stone_mineral', {
        color: pal.skin, roughness: 0.88, metalness: 0.03, microKind: 'stone', aoMode: 'warm', aoBottom: 0.72
    });
    const matCrust = makeMat('mat_elem_crust', 'primary_surface', {
        color: pal.crust, roughness: 0.72, metalness: 0.05, microKind: 'stone', aoMode: 'warm'
    });
    const matMetal = makeMat('mat_elem_bronze', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30
    });
    const matIron = makeMat('mat_elem_iron', 'secondary_trim', {
        color: pal.darkIron, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82
    });
    const matFlame = makeMat('mat_elem_flame', 'cloth_accent', {
        color: pal.flame, roughness: 0.44, metalness: 0.04,
        emissive: pal.flame, emissiveIntensity: nightMode ? 0.75 : 0.22,
        dayEmissive: pal.flame, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.flame, nightEmissiveIntensity: 0.75
    });
    const matCore = makeMat('mat_elem_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.12,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.45,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.85, pulseAmpRange: [0.78, 1.25] });

    const matRuneDecal = makeCanvasDecal('mat_elem_rune_seal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = pal.runeBg;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.045;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.58);
        ctx.lineTo(cx + rad * 0.42, cy + rad * 0.34);
        ctx.lineTo(cx - rad * 0.42, cy + rad * 0.34);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.arc(cx, cy + rad * 0.04, rad * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.25,
        emissive: coreHex, emissiveIntensity: nightMode ? 0.95 : 0.25,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.25,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.magma_fury;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_elem_basalt) matByName.mat_elem_basalt.color.set(p.skin);
        if (matByName.mat_elem_crust) matByName.mat_elem_crust.color.set(p.crust);
        if (matByName.mat_elem_bronze) matByName.mat_elem_bronze.color.set(p.metal);
        if (matByName.mat_elem_iron) matByName.mat_elem_iron.color.set(p.darkIron);
        if (matByName.mat_elem_flame) {
            matByName.mat_elem_flame.color.set(p.flame);
            setDayEmissive(matByName.mat_elem_flame, p.flame, 0.22);
            setNightEmissive(matByName.mat_elem_flame, p.flame, 0.75);
        }
        if (matByName.mat_elem_core) {
            matByName.mat_elem_core.color.set(cHex);
            setDayEmissive(matByName.mat_elem_core, cHex, 0.45);
            setNightEmissive(matByName.mat_elem_core, cHex, 1.55);
        }
        if (matByName.mat_elem_rune_seal) {
            setDayEmissive(matByName.mat_elem_rune_seal, cHex, 0.25);
            setNightEmissive(matByName.mat_elem_rune_seal, cHex, 0.95);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.35, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matSkin);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('elem_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const mantleGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, L.torsoH * 0.93, {
        clearance: 0.013 * S, thickness: 0.016 * S, openFrontDeg: 44, lapelFlare: 0.012 * S, hemFlare: 0.020 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('elem_magma_mantle', mantleGeo, matCrust)));
    mantleGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.50, L.torsoH * 0.91, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('elem_chest_cuirass', cuirassGeo, matIron));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const girdleGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.14 * S, {
        overOuterGarment: true, thickness: 0.017 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('elem_waist_girdle', girdleGeo, matMetal)));
    girdleGeo.dispose();

    const beltBucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.004 * S);
    const beltDiscGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.046 * S, 0.012 * S], [0.038 * S, 0.020 * S], [0, 0.020 * S]
    ], 16);
    beltDiscGeo.rotateX(Math.PI * 0.5);
    const beltMedallion = makeMesh('elem_belt_medallion', beltDiscGeo, matIron);
    beltMedallion.position.set(beltBucklePos[0], beltBucklePos[1], beltBucklePos[2]);
    trunk.torsoPivot.add(beltMedallion);
    beltDiscGeo.dispose();
    mountSurfaceDecal('elem_belt_rune_decal', beltMedallion, matRuneDecal, [0.068 * S, 0.068 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.torsoPivot
    });

    const chestCoreSurface = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.70, 0, 0.008 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [
        chestCoreSurface[0], trunk.toUpperTorsoY(chestCoreSurface[1]), chestCoreSurface[2]
    ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    });
    const coreBezelGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rCore * 1.38, -0.012 * S], [L.rCore * 1.48, 0.006 * S],
        [L.rCore * 1.15, 0.018 * S], [L.rCore * 0.85, 0.008 * S], [0, 0.008 * S]
    ], 14);
    coreBezelGeo.rotateX(Math.PI * 0.5);
    const coreBezel = makeMesh('elem_core_bezel', coreBezelGeo, matMetal);
    coreBezel.position.set(0, trunk.toUpperTorsoY(chestCoreSurface[1]), chestCoreSurface[2] - 0.004 * S);
    trunk.upperTorsoHost.add(coreBezel);
    coreBezelGeo.dispose();

    const rawCrystalGeo = new THREE.OctahedronGeometry(L.rCore * 0.88, 0);
    rawCrystalGeo.scale(0.85, 1.15, 0.65);
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(rawCrystalGeo), 0.16);
    const coreCrystal = markNamedPart(makeMesh('elem_magma_core', crystalGeo, matCore, false));
    coreCrystal.position.set(0, 0, 0.014 * S);
    corePivot.add(coreCrystal);
    crystalGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.62, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.82, 0.008 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.034 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('elem_chain_bandolier', bandolierGeo, matMetal)));
    bandolierGeo.dispose();

    const hipCenserPos = [-L.hipSpreadX - 0.088 * S, 0.015 * S, 0.03 * S];
    const censerGeo = makeLatheProfile([
        [0, -0.055 * S], [0.026 * S, -0.048 * S], [0.042 * S, -0.018 * S],
        [0.036 * S, 0.022 * S], [0.020 * S, 0.042 * S], [0, 0.046 * S]
    ], 12);
    const censerMesh = makeMesh('elem_hip_censer', censerGeo, matMetal);
    censerMesh.position.set(hipCenserPos[0], hipCenserPos[1], hipCenserPos[2]);
    censerMesh.rotation.z = 0.14;
    trunk.hipsPivot.add(censerMesh);
    censerGeo.dispose();
    const censerEmber = makeMesh('elem_censer_ember', new THREE.OctahedronGeometry(0.020 * S, 0), matCore, false);
    censerEmber.position.set(hipCenserPos[0] - 0.006 * S, hipCenserPos[1] + 0.048 * S, hipCenserPos[2]);
    trunk.hipsPivot.add(censerEmber);

    const brazierZ = -(L.torsoD * 0.50 + 0.032 * S);
    const brazierY = trunk.toUpperTorsoY(L.torsoH * 0.66);
    const brazierHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.18 * S, 0.11 * S, 0.024 * S, 2, 2.2, 1.12), 0.10);
    const brazierHousing = markNamedPart(makeMesh('elem_back_brazier', brazierHousingGeo, matIron));
    brazierHousing.position.set(0, brazierY, brazierZ);
    trunk.upperTorsoHost.add(brazierHousing);
    brazierHousingGeo.dispose();

    const brazierGrate = makeMesh('elem_brazier_core', makeRoundedBox(0.11 * S, 0.095 * S, 0.030 * S, 0.010 * S, 2, 2.4), matCore, false);
    brazierGrate.position.set(0, brazierY + 0.01 * S, brazierZ - 0.048 * S);
    trunk.upperTorsoHost.add(brazierGrate);

    for (const sgn of [-1, 1]) {
        const ventGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.032 * S, 0.065 * S], [0.038 * S, 0.11 * S],
            [0.024 * S, 0.115 * S], [0, 0.105 * S]
        ], 10);
        const ventMesh = makeMesh(`elem_back_vent_${sgn > 0 ? 'l' : 'r'}`, ventGeo, matMetal);
        ventMesh.position.set(sgn * 0.072 * S, brazierY + 0.055 * S, brazierZ - 0.01 * S);
        ventMesh.rotation.set(-0.26, 0, -sgn * 0.28);
        trunk.upperTorsoHost.add(ventMesh);
        ventGeo.dispose();

        const plumeGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.016 * S, 0.065 * S, -0.022 * S],
            [sgn * 0.028 * S, 0.135 * S, -0.042 * S],
            [sgn * 0.012 * S, 0.195 * S, -0.055 * S]
        ], [0.022 * S, 0.020 * S, 0.013 * S, 0.003 * S], 10, 8, {
            profile: 'blade_lock', widthHint: [1, 0, 0]
        });
        const plume = makeMesh(`elem_back_flame_${sgn > 0 ? 'l' : 'r'}`, plumeGeo, matFlame, false);
        plume.position.set(sgn * 0.088 * S, brazierY + 0.13 * S, brazierZ - 0.03 * S);
        trunk.upperTorsoHost.add(plume);
        plumeGeo.dispose();
    }

    for (let i = 0; i < 3; i++) {
        const spY = L.torsoH * (0.20 + i * 0.12);
        const spPt = torsoSpec.evalOuterSurfaceAt(spY, Math.PI, -0.004 * S);
        const spGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry((0.028 - i * 0.003) * S, 0.065 * S, 5)), 0.12);
        const spMesh = makeMesh(`elem_spine_plate_${i + 1}`, spGeo, matCrust);
        spMesh.position.set(0, spPt[1], spPt[2] - 0.016 * S);
        spMesh.rotation.x = -Math.PI * 0.62;
        trunk.torsoPivot.add(spMesh);
        spGeo.dispose();
    }

    const tailPivot = makeBonePivot('ember_tail_pivot', trunk.hipsPivot, [0, 0.05 * S, -(Math.max(hipSlice.rz, 0.105 * S) + 0.016 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 42], y: [-24, 24], z: [-18, 18] }
    });
    const tailSheetGeo = makeSubdividedSheet(0.19 * S, 0.36 * S, 0.016 * S, {
        segX: 6, segY: 8, topWidthRatio: 0.72, bottomWidthRatio: 1.18,
        curveZ: -0.055 * S, slopeZ: -0.06 * S, wrapCurvX: 1.35, pleatAmp: 0.012 * S, pleatCount: 2, centered: false
    });
    const tailRig = bindAutoSkinByAxis('elem_ember_coattail', tailSheetGeo, matCrust, {
        boneCount: 3, bonePrefix: 'ember_tail', axis: 'y', invert: true, pinRoot: true, parent: tailPivot
    });
    tailRig.bones.forEach((b) => registerJoint(b, {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 38], y: [-22, 22], z: [-18, 18] }
    }));
    tailSheetGeo.dispose();

    const neckCol = makeMesh('neck_column', new THREE.CylinderGeometry(L.rNeck * 0.96, L.rNeck * 1.12, 0.115 * S, 12), matSkin);
    neckCol.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckCol);

    const collarRingGeo = makeLatheProfile([
        [0, 0], [L.rNeck * 1.48, 0], [L.rNeck * 1.68, 0.018 * S],
        [L.rNeck * 1.46, 0.044 * S], [L.rNeck * 1.14, 0.036 * S], [0, 0.020 * S]
    ], 16);
    const collarRing = makeMesh('elem_neck_collar', collarRingGeo, matMetal);
    collarRing.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0);
    trunk.upperTorsoHost.add(collarRing);
    collarRingGeo.dispose();

    const headMesh = markNamedPart(makeMesh('elem_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: coreHex, scleraColor: '#241418',
            pupilShape: 'slit', highlightStyle: 'star',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
        const cheekEmber = makeMesh(`elem_cheek_mark_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.028 * S, 0.012 * S, 0.010 * S, 0.004 * S, 2, 2.4), matCore, false);
        snapToSurface(cheekEmber, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 31, elevationDeg: -14, normalOffset: 0.001 * S
        });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matSkin, lip: matCrust, nose: matSkin, oralCavity: matCore
    }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    if (headgearStyle === 'flame_crown') {
        const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matFlame, { hasAhoge: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const circletPts = [];
        for (let i = 0; i <= 18; i++) {
            const az = -180 + i * 20;
            circletPts.push(evalVinylHeadPoint(L.headH, az, 38, 0.010 * S));
        }
        const circletGeo = makeTaperedTube(circletPts, 0.014 * S, 20, 8, { profile: 'd_trim', closed: true });
        const circlet = markNamedPart(makeMesh('elem_bronze_circlet', circletGeo, matMetal));
        circlet.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(circlet);
        circletGeo.dispose();

        const plumeSpecs = [
            { az: 0, el: 72, h: 0.17 * S, r: 0.026 * S, leanZ: -0.045 * S, leanX: 0 },
            { az: 48, el: 62, h: 0.145 * S, r: 0.022 * S, leanZ: -0.035 * S, leanX: 0.04 * S },
            { az: -48, el: 62, h: 0.145 * S, r: 0.022 * S, leanZ: -0.035 * S, leanX: -0.04 * S },
            { az: 145, el: 56, h: 0.135 * S, r: 0.022 * S, leanZ: -0.06 * S, leanX: 0.03 * S },
            { az: -145, el: 56, h: 0.135 * S, r: 0.022 * S, leanZ: -0.06 * S, leanX: -0.03 * S }
        ];
        plumeSpecs.forEach((ps, idx) => {
            const basePt = evalVinylHeadPoint(L.headH, ps.az, ps.el, -0.010 * S);
            const pGeo = makeTaperedTube([
                basePt,
                [basePt[0] + ps.leanX * 0.45, basePt[1] + ps.h * 0.45, basePt[2] + ps.leanZ * 0.45],
                [basePt[0] + ps.leanX * 0.9, basePt[1] + ps.h * 0.85, basePt[2] + ps.leanZ * 0.85],
                [basePt[0] + ps.leanX * 0.75, basePt[1] + ps.h, basePt[2] + ps.leanZ * 1.15]
            ], [ps.r, ps.r * 0.88, ps.r * 0.52, 0.003 * S], 10, 8, {
                profile: 'blade_lock', widthHint: [1, 0, 0]
            });
            const pMesh = makeMesh(`elem_crown_plume_${idx + 1}`, pGeo, idx === 0 ? matCore : matFlame, false);
            pMesh.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(pMesh);
            pGeo.dispose();
        });
    } else if (headgearStyle === 'horned_crest') {
        const hair = buildStylizedHairstyle(L.headH, 'mohawk', matFlame, { hasTail: true, claspMat: matMetal });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        for (const sgn of [-1, 1]) {
            const hBase = evalVinylHeadPoint(L.headH, sgn * 60, 40, -0.012 * S);
            const hornGeo = makeTaperedTube([
                hBase,
                [hBase[0] + sgn * 0.068 * S, hBase[1] + 0.052 * S, hBase[2] + 0.015 * S],
                [hBase[0] + sgn * 0.118 * S, hBase[1] + 0.128 * S, hBase[2] - 0.012 * S],
                [hBase[0] + sgn * 0.095 * S, hBase[1] + 0.205 * S, hBase[2] - 0.032 * S]
            ], [0.032 * S, 0.025 * S, 0.016 * S, 0.004 * S], 12, 10, { profile: 'round' });
            const hornMesh = markNamedPart(makeMesh(`elem_volcanic_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matCrust));
            hornMesh.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(hornMesh);
            hornGeo.dispose();

            const hRingGeo = makeLatheProfile([
                [0, 0], [0.036 * S, 0], [0.038 * S, 0.024 * S], [0.034 * S, 0.028 * S], [0, 0.024 * S]
            ], 12);
            const hRing = makeMesh(`elem_horn_cuff_${sgn > 0 ? 'l' : 'r'}`, hRingGeo, matMetal);
            hRing.position.set(hBase[0] + sgn * 0.022 * S, L.headH * 0.46 + hBase[1] + 0.016 * S, hBase[2] + 0.004 * S);
            hRing.rotation.z = -sgn * 0.72;
            trunk.headPivot.add(hRing);
            hRingGeo.dispose();
        }
    } else {
        const helmCfg = {
            style: 'open_face', expand: 1.07, wallThick: 0.018 * S,
            faceOpenHalfWDeg: 56, faceTopElevDeg: 34, faceBotElevDeg: -48,
            crownRidge: 0.024 * S, browPeak: 0.020 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('elem_brazier_helm', helmGeo, matIron));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matFlame, { underHelmet: true });
        underHair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(underHair.group);

        const crownTop = evalVinylHeadPoint(L.headH, 0, 88, 0.018 * S);
        const crownCupGeo = makeLatheProfile([
            [0, 0], [0.056 * S, 0], [0.072 * S, 0.026 * S], [0.082 * S, 0.058 * S],
            [0.064 * S, 0.062 * S], [0.054 * S, 0.024 * S], [0, 0.018 * S]
        ], 14);
        const crownCup = markNamedPart(makeMesh('elem_helm_brazier_cup', crownCupGeo, matMetal));
        crownCup.position.set(0, L.headH * 0.46 + crownTop[1] - 0.006 * S, crownTop[2]);
        trunk.headPivot.add(crownCup);
        crownCupGeo.dispose();

        for (let i = -1; i <= 1; i++) {
            const pGeo = makeTaperedTube([
                [i * 0.024 * S, 0, 0],
                [i * 0.036 * S, 0.065 * S, -0.018 * S],
                [i * 0.022 * S, 0.145 * S, -0.042 * S]
            ], [0.022 * S, 0.016 * S, 0.003 * S], 10, 8, { profile: 'blade_lock', widthHint: [1, 0, 0] });
            const pMesh = makeMesh(`elem_helm_flame_${i + 2}`, pGeo, i === 0 ? matCore : matFlame, false);
            pMesh.position.set(0, L.headH * 0.46 + crownTop[1] + 0.014 * S, crownTop[2]);
            trunk.headPivot.add(pMesh);
            pGeo.dispose();
        }
    }

    const legLimitsScale = pauldronsTier >= 3 ? 0.78 : roleProfile.limitsScale;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.062 * S, rJoint: 0.052 * S, rEnd: 0.046 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const upperBandGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.34, yEndFrac: 0.64,
            clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.008 * S
        });
        arm.upperAttachFrame.add(makeMesh(`elem_armband_${side}`, upperBandGeo, matMetal));
        upperBandGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.84,
            clearance: 0.015 * S, flareTop: 0.014 * S, flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`elem_bracer_${side}`, bracerGeo, matIron)));
        bracerGeo.dispose();

        const bracerTrimGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.44, yEndFrac: 0.56,
            clearance: 0.022 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`elem_bracer_glow_${side}`, bracerTrimGeo, matCore, false));
        bracerTrimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matCrust, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capW = 0.115 * S;
            const capGeo = bakeConvexEdgeHighlight(makeCurvedPatch(capW, 0.11 * S, 0.020 * S, 2.4 / capW, 1.3 / (0.11 * S), { oval: 0.78 }), 0.10);
            const capMesh = makeMesh(`elem_shoulder_cap_${side}`, capGeo, matCrust);
            capMesh.position.set(sgn * (L.shoulderHalfW + 0.012 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0);
            capMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.48);
            trunk.upperTorsoHost.add(capMesh);
            capGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0
            ], {
                role: 'pauldron_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.132 * S * (0.88 + pauldronsTier * 0.10);
            const pH = 0.145 * S * (0.90 + pauldronsTier * 0.06);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.6 / pW, 1.4 / pH, { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`elem_pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRim = makeMesh(`elem_pauldron_rim_${side}`, makeRoundedBox(pW * 0.72, 0.022 * S, pH * 0.42, 0.008 * S, 2, 2.3), matMetal);
            pRim.position.set(sgn * (pW * 0.42), 0.044 * S, 0);
            pRim.rotation.z = -sgn * 0.34;
            pPivot.add(pRim);

            const pVent = makeMesh(`elem_pauldron_vent_${side}`, makeRoundedBox(pW * 0.44, 0.016 * S, 0.026 * S, 0.005 * S, 2, 2.4), matCore, false);
            pVent.position.set(sgn * (pW * 0.44), 0.056 * S, 0);
            pVent.rotation.z = -sgn * 0.34;
            pPivot.add(pVent);

            if (pauldronsTier >= 3) {
                const spikeGeo = makeTaperedTube([
                    [0, 0, 0],
                    [sgn * 0.036 * S, 0.055 * S, -0.008 * S],
                    [sgn * 0.024 * S, 0.125 * S, -0.022 * S]
                ], [0.022 * S, 0.015 * S, 0.003 * S], 10, 8, { profile: 'round' });
                const spike = makeMesh(`elem_pauldron_spike_${side}`, spikeGeo, matCrust);
                spike.position.set(sgn * (pW * 0.52), 0.042 * S, -0.01 * S);
                pPivot.add(spike);
                spikeGeo.dispose();

                const shardRaw = new THREE.OctahedronGeometry(0.024 * S, 0);
                shardRaw.scale(0.85, 1.45, 0.75);
                const shardGeo = bakeConvexEdgeHighlight(makeFaceted(shardRaw), 0.14);
                const shard = makeMesh(`elem_floating_shard_${side}`, shardGeo, matCore, false);
                shard.position.set(sgn * (pW * 0.68), 0.155 * S + (rand() - 0.5) * 0.01 * S, -0.015 * S);
                shard.rotation.set(0.22, sgn * 0.35, -sgn * 0.18);
                shard.userData.allowFloat = true;
                pPivot.add(shard);
                shardGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSkin, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const upperLegSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: {
                x: [Math.round(-42 * legLimitsScale), Math.round(36 * legLimitsScale)],
                y: [-20, 20],
                z: side === 'l' ? [-10, 32] : [-32, 10]
            }
        };
        registerJoint(leg.upperBone, upperLegSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.088 * S, 0.086 * S, 0.020 * S, 2.8 / (0.088 * S), 1.6 / (0.086 * S), { oval: 0.78 }), 0.12);
        const kneeGuard = makeMesh(`elem_knee_guard_${side}`, kneeGeo, matMetal);
        kneeGuard.position.set(0, -0.024 * S, 0.062 * S);
        leg.lowerAttachFrame.add(kneeGuard);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matCrust, sole: matIron, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.50 + 0.085 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.hipSpreadX + 0.075 * S, 0.04 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });

    addAutoCollider(animGroup, { name: 'col_elem_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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