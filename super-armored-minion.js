// Asset: super_armored_minion | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: Heavy vinyl_chibi siege-armored minion with hinged tactical visor, articulated pauldrons & dorsal reactor pack.
// Rig: biped_humanoid (lite_11 / standard_15) with unified skeleton, 6-channel facial morphs & blind-plug sockets.

export const meta = {
    id: 'super_armored_minion',
    name: 'Super Armored Minion',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.54, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'articulated_visor'],
    sceneTags: ['character', 'minion', 'knight', 'paladin', 'armored', 'heavy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_citadel', options: ['iron_citadel', 'crimson_siege', 'obsidian_vanguard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.14, min: 0.98, max: 1.28, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'siege_helm', options: ['siege_helm', 'open_combat', 'crest_captain'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Iron Citadel', values: { colorway: 'iron_citadel', accentColor: '', buildWidth: 1.14, pauldronsTier: 2, headgearStyle: 'siege_helm', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Footman', values: { colorway: 'iron_citadel', accentColor: '', buildWidth: 0.98, pauldronsTier: 1, headgearStyle: 'open_combat', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Siege Captain', values: { colorway: 'crimson_siege', accentColor: '', buildWidth: 1.28, pauldronsTier: 3, headgearStyle: 'crest_captain', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Obsidian Night', values: { colorway: 'obsidian_vanguard', accentColor: '#00E5FF', buildWidth: 1.14, pauldronsTier: 3, headgearStyle: 'siege_helm', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Guard', values: { colorway: 'crimson_siege', accentColor: '#FF9E2C', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'crest_captain', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['heavy_siege_warhammer', 'tower_bulwark_shield', 'fortress_banner_standard', 'citadel_armory_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeBeveledExtrude,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeVinylHead, makeHelmetShell, makeHelmetVisor, evalVinylHeadPoint,
        mountPivotAtLocal, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_citadel', 'crimson_siege', 'obsidian_vanguard'], 'iron_citadel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.98, 1.28, 1.14);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['siege_helm', 'open_combat', 'crest_captain'], 'siege_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        iron_citadel: { armor: '#6D7B8D', trim: '#38404B', hardware: '#D4A24C', cloth: '#2F5AA8', skin: '#F4C6A8', hair: '#262A34', visor: '#1E2836', core: '#00E5FF', sole: '#2B3038' },
        crimson_siege: { armor: '#A8323E', trim: '#3D2E32', hardware: '#E2B456', cloth: '#4C2A2E', skin: '#F2C1A0', hair: '#2D2422', visor: '#241B20', core: '#FF9E2C', sole: '#2D2729' },
        obsidian_vanguard: { armor: '#39414E', trim: '#232832', hardware: '#9AA7B8', cloth: '#2A3342', skin: '#E9BEA4', hair: '#232732', visor: '#151C26', core: '#FF3B6B', sole: '#1E222A' }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.iron_citadel;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.255 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.10 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.048 * S,
        packW: 0.25 * S * Math.min(1.12, buildWidth),
        packH: 0.26 * S,
        packD: 0.125 * S
    });

    const matArmor = makeMat('mat_minion_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.30, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_minion_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.66, metalness: 0.14, microKind: 'leather'
    });
    const matHardware = makeMat('mat_minion_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35
    });
    const matCloth = makeMat('mat_minion_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matSkin = makeMat('mat_minion_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.44, metalness: 0.02
    });
    const matHair = makeMat('mat_minion_hair', 'primary_surface', {
        color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72
    });
    const matVisor = makeMat('mat_minion_visor', 'glass_clear', {
        color: pal.visor, roughness: 0.12, metalness: 0.42, hdrMetalness: 0.78, hdrClearcoat: 0.65,
        emissive: coreHex, emissiveIntensity: nightMode ? 0.45 : 0.08,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.08, nightEmissive: coreHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });
    const matCore = makeMat('mat_minion_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35, nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matSole = makeMat('mat_minion_sole', 'stone_mineral', {
        color: pal.sole, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });

    const matCrestDecal = makeCanvasDecal('mat_minion_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = pal.trim;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.hardware;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.moveTo(cx, h * 0.20);
        ctx.lineTo(w * 0.72, cy);
        ctx.lineTo(cx, h * 0.76);
        ctx.lineTo(w * 0.28, cy);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.18)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('M1', cx, cy, w * 0.44);
    }, { size: 256, clipCircle: true, roughness: 0.35, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_citadel;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_minion_armor) matByName.mat_minion_armor.color.set(p.armor);
        if (matByName.mat_minion_trim) matByName.mat_minion_trim.color.set(p.trim);
        if (matByName.mat_minion_hardware) matByName.mat_minion_hardware.color.set(p.hardware);
        if (matByName.mat_minion_cloth) matByName.mat_minion_cloth.color.set(p.cloth);
        if (matByName.mat_minion_visor) {
            matByName.mat_minion_visor.color.set(p.visor);
            setDayEmissive(matByName.mat_minion_visor, cHex, 0.08);
            setNightEmissive(matByName.mat_minion_visor, cHex, 0.45);
        }
        if (matByName.mat_minion_core) {
            matByName.mat_minion_core.color.set(cHex);
            setDayEmissive(matByName.mat_minion_core, cHex, 0.35);
            setNightEmissive(matByName.mat_minion_core, cHex, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.22 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.35, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matTrim);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const codGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.115 * S, 0.055 * S, 0.018 * S, 2, 2.4, 0.82), 0.12);
    const codPlate = makeMesh('hip_codpiece', codGeo, matArmor);
    codPlate.position.set(0, 0.015 * S, pelvisD * 0.46);
    trunk.hipsPivot.add(codPlate);
    codGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.115 * S, 0.14 * S, 0.020 * S, 2.2 / Math.max(0.05, 0.115 * S), 0.6, { oval: 0.42 }), 0.10);
        const tasset = makeMesh(`hip_tasset_${side}`, tassetGeo, matArmor);
        tasset.position.set(sgn * (pelvisW * 0.48), 0.005 * S, 0.01 * S);
        tasset.rotation.set(0, sgn * Math.PI * 0.5, -sgn * 0.18);
        trunk.hipsPivot.add(tasset);
        tassetGeo.dispose();
    }

    const torsoMesh = markNamedPart(makeMesh('minion_torso', torsoSpec.makeTorsoGeo(), matTrim));
    trunk.torsoPivot.add(torsoMesh);

    const gambesonGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, { clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('minion_gambeson', gambesonGeo, matCloth)));
    gambesonGeo.dispose();

    for (const [idx, ribFrac] of [0.36, 0.48].entries()) {
        const ribY = L.torsoH * ribFrac;
        const ribGeo = makeConformedGarmentShell(torsoSpec, ribY - 0.022 * S, ribY + 0.022 * S, { isTrimBand: true, thickness: 0.012 * S });
        trunk.torsoPivot.add(markNamedPart(makeMesh(`torso_lamellar_rib_${idx + 1}`, ribGeo, matTrim)));
        ribGeo.dispose();
    }

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.95, { isArmorPlate: true, clearance: 0.010 * S, thickness: 0.024 * S });
    const cuirassMesh = markNamedPart(makeMesh('minion_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(makeMesh('minion_belt', beltGeo, matTrim));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.060 * S, 0.026 * S, 0.009 * S, 2, 2.5), 0.14);
    const buckle = makeMesh('minion_belt_buckle', buckleGeo, matHardware, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.028 * S, 0.024 * S, 0.014 * S, 0.005 * S, 2, 2.4);
    const buckleGem = makeMesh('minion_belt_core', buckleGemGeo, matCore, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.011 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    // Hero Asymmetry 1: Diagonal reinforced bandolier strap from right shoulder (-X) to left hip (+X)
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, -Math.PI * 0.34, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, Math.PI * 0.36, 0.006 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.018 * S, strapWidth: 0.042 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('minion_bandolier', strapGeo, matTrim)));
    strapGeo.dispose();

    // Hero Asymmetry 2: Right-hip armored utility pouch (-X side)
    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, -Math.PI * 0.52, 0.014 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.082 * S, 0.076 * S, 0.012 * S, 2, 2.3);
    const hipPouch = markNamedPart(makeMesh('hip_utility_pouch_r', pouchGeo, matTrim));
    hipPouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    trunk.torsoPivot.add(hipPouch);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.018 * S, 0.024 * S, 0.024 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp_r', pouchClaspGeo, matHardware, false);
    pouchClasp.position.set(pouchPos[0] - 0.026 * S, pouchPos[1] + 0.012 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    // Chest crest medallion on unobstructed upper-left pectoral (+X) + circular canvas decal
    const medPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.74, Math.PI * 0.16, 0.012 * S);
    const medGeo = makeLatheProfile([
        [0, -0.012 * S], [0.052 * S, -0.012 * S], [0.056 * S, 0.002 * S], [0.048 * S, 0.012 * S], [0, 0.012 * S]
    ], 16);
    medGeo.rotateX(Math.PI * 0.5);
    const chestMedallion = makeMesh('chest_crest_medallion', medGeo, matHardware);
    chestMedallion.position.set(medPos[0], trunk.toUpperTorsoY(medPos[1]), medPos[2]);
    chestMedallion.rotation.y = 0.24;
    trunk.upperTorsoHost.add(chestMedallion);
    medGeo.dispose();

    mountSurfaceDecal('minion_chest_emblem', chestMedallion, matCrestDecal, [0.088 * S, 0.088 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    // Sculpted neck column + armored gorget collar (lathe around neck, never garment shell)
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const gorgetGeo = makeLatheProfile([
        [0, 0], [0.102 * S, 0], [0.112 * S, 0.022 * S], [0.098 * S, 0.052 * S], [0.072 * S, 0.056 * S], [0, 0.056 * S]
    ], 18);
    const gorgetMesh = markNamedPart(makeMesh('armor_gorget_collar', gorgetGeo, matArmor));
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.025 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    // Dorsal Armored Siege Reactor Pack (Back-3/4 & Top-Down Hero Detail)
    const packZ = -(L.torsoD * 0.5 + L.packD * 0.42);
    const packY = trunk.toUpperTorsoY(L.torsoH * 0.58);
    const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.packW, L.packH, L.packD, 0.026 * S, 2, 2.35, 0.92), 0.12);
    const packMesh = markNamedPart(makeMesh('dorsal_siege_pack', packGeo, matArmor));
    packMesh.position.set(0, packY, packZ);
    trunk.upperTorsoHost.add(packMesh);
    packGeo.dispose();

    const packFrameGeo = makeRoundedBox(L.packW * 0.84, L.packH * 0.78, 0.026 * S, 0.012 * S, 2, 2.3);
    const packFrame = makeMesh('dorsal_pack_frame', packFrameGeo, matTrim);
    packFrame.position.set(0, packY, packZ - L.packD * 0.48);
    trunk.upperTorsoHost.add(packFrame);
    packFrameGeo.dispose();

    // Standard energy core pivot on dorsal pack
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, packY, packZ - L.packD * 0.56], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'z' }
    });
    const coreRingGeo = makeLatheProfile([
        [0, -0.012 * S], [0.056 * S, -0.012 * S], [0.060 * S, 0.008 * S], [0.048 * S, 0.016 * S], [0, 0.016 * S]
    ], 16);
    coreRingGeo.rotateX(-Math.PI * 0.5);
    corePivot.add(makeMesh('dorsal_core_housing', coreRingGeo, matHardware));
    coreRingGeo.dispose();

    const coreCrystalGeo = makeLatheProfile([
        [0, -0.010 * S], [0.036 * S, -0.004 * S], [0.030 * S, 0.016 * S], [0, 0.024 * S]
    ], 12);
    coreCrystalGeo.rotateX(-Math.PI * 0.5);
    corePivot.add(markNamedPart(makeMesh('dorsal_core_crystal', coreCrystalGeo, matCore, false)));
    coreCrystalGeo.dispose();

    for (const sgn of [-1, 1]) {
        const ventX = sgn * (L.packW * 0.34);
        const topStackGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.028 * S, 0.068 * S], [0.036 * S, 0.082 * S], [0.024 * S, 0.088 * S], [0, 0.088 * S]
        ], 12);
        const topStack = makeMesh(`pack_exhaust_${sgn > 0 ? 'l' : 'r'}`, topStackGeo, matTrim);
        topStack.position.set(ventX, packY + L.packH * 0.44, packZ + 0.005 * S);
        topStack.rotation.set(-0.22, 0, -sgn * 0.14);
        trunk.upperTorsoHost.add(topStack);
        topStackGeo.dispose();

        const nozzleGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.034 * S, -0.058 * S], [0.028 * S, -0.062 * S], [0, -0.062 * S]
        ], 12);
        const nozzle = makeMesh(`pack_thruster_${sgn > 0 ? 'l' : 'r'}`, nozzleGeo, matHardware);
        nozzle.position.set(ventX, packY - L.packH * 0.44, packZ - 0.012 * S);
        nozzle.rotation.set(0.24, 0, sgn * 0.12);
        trunk.upperTorsoHost.add(nozzle);
        nozzleGeo.dispose();

        makeStrutBetween(
            `pack_brace_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * (L.packW * 0.42), packY + 0.04 * S, packZ + L.packD * 0.36],
            [sgn * (L.torsoW * 0.32), trunk.toUpperTorsoY(L.torsoH * 0.68), -L.torsoD * 0.38],
            0.014 * S, matHardware, { embed: 0.016 * S, parent: trunk.upperTorsoHost }
        );
    }

    // Head, Eyes, 6-Channel Morphs & Hair under Helmet
    const headMesh = markNamedPart(makeMesh('minion_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: coreHex, highlightStyle: 'single', showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    // Conformed Heavy Combat Helmet + Matched Visor
    const helmCfg = {
        style: 'combat_helm',
        expand: 1.13,
        crownExpand: 1.15,
        sideExpand: 1.14,
        backExpand: 1.14,
        wallThick: 0.022 * S,
        faceOpenHalfWDeg: headgearStyle === 'open_combat' ? 58 : 52,
        faceTopElevDeg: 22,
        faceBotElevDeg: -34,
        chinGuard: headgearStyle !== 'open_combat',
        crownRidge: headgearStyle === 'crest_captain' ? 0.022 * S : 0.012 * S,
        browOverhang: 0.018 * S,
        napeDropDeg: 22,
        napeFlare: 0.012 * S
    };
    const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
    const helmMesh = markNamedPart(makeMesh('minion_helmet', helmGeo, matArmor));
    helmMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(helmMesh);
    helmGeo.dispose();

    if (headgearStyle === 'open_combat') {
        const goggleGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle', visorThick: 0.014 * S });
        const goggleMesh = markNamedPart(makeMesh('minion_goggle_visor', goggleGeo, matVisor));
        goggleMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(goggleMesh);
        goggleGeo.dispose();
    } else {
        const visorPivotLocalY = 0.03 * S;
        const visorPivotLocalZ = 0.02 * S;
        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [0, L.headH * 0.46 + visorPivotLocalY, visorPivotLocalZ], {
            role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 0] }
        });
        const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });
        const visorGeo = bakeConvexEdgeHighlight(makeHelmetVisor(L.headH, {
            ...helmCfg, visorStyle: 'tactical_armored',
            pivotOrigin: [0, visorPivotLocalY, visorPivotLocalZ],
            visorThick: 0.016 * S, keelRidge: 0.016 * S, domeBulge: 0.014 * S
        }), 0.10);
        visorOffset.add(markNamedPart(makeMesh('minion_armored_visor', visorGeo, matVisor)));
        visorGeo.dispose();
    }

    // Ear-pod armor caps on helmet temples + asymmetric left comms antenna
    for (const sgn of [-1, 1]) {
        const earPt = evalVinylHeadPoint(L.headH, sgn * 90, 2, 0.036 * S);
        const podGeo = makeLatheProfile([
            [0, -0.014 * S], [0.044 * S, -0.014 * S], [0.048 * S, 0.008 * S], [0.036 * S, 0.022 * S], [0, 0.022 * S]
        ], 14);
        podGeo.rotateZ(-sgn * Math.PI * 0.5);
        const pod = makeMesh(`helm_earpod_${sgn > 0 ? 'l' : 'r'}`, podGeo, matHardware);
        pod.position.set(earPt[0], L.headH * 0.46 + earPt[1], earPt[2]);
        trunk.headPivot.add(pod);
        podGeo.dispose();
    }

    const antBase = evalVinylHeadPoint(L.headH, 90, 12, 0.046 * S);
    const antGeo = makeTaperedTube([
        [antBase[0], L.headH * 0.46 + antBase[1], antBase[2]],
        [antBase[0] + 0.018 * S, L.headH * 0.46 + antBase[1] + 0.095 * S, antBase[2] - 0.018 * S],
        [antBase[0] + 0.022 * S, L.headH * 0.46 + antBase[1] + 0.165 * S, antBase[2] - 0.035 * S]
    ], [0.010 * S, 0.007 * S, 0.005 * S], 10, 8);
    trunk.headPivot.add(makeMesh('helm_comms_antenna_l', antGeo, matTrim));
    antGeo.dispose();

    const antTip = makeMesh('helm_antenna_beacon_l', new THREE.SphereGeometry(0.011 * S, 10, 8), matCore, false);
    antTip.position.set(antBase[0] + 0.022 * S, L.headH * 0.46 + antBase[1] + 0.165 * S, antBase[2] - 0.035 * S);
    trunk.headPivot.add(antTip);

    if (headgearStyle === 'crest_captain') {
        const crestPts = [
            [-0.14 * S, 0.02 * S], [-0.08 * S, 0.095 * S], [0.04 * S, 0.115 * S],
            [0.11 * S, 0.068 * S], [0.07 * S, 0.015 * S], [-0.11 * S, -0.015 * S]
        ];
        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.022 * S, 0.006 * S, { axis: 'x', bevelSegments: 2 }), 0.14);
        const crestMesh = markNamedPart(makeMesh('helm_captain_crest', crestGeo, matHardware));
        crestMesh.position.set(0, L.headH * 0.46 + L.headH * 0.48, -0.02 * S);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();
    }

    // Arms, Heavy Gauntlets & Tiered Articulated Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCloth, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.062 * S, rJoint: 0.052 * S, rEnd: 0.046 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const rerefGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.18, yEndFrac: 0.84, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.008 * S });
        arm.upperAttachFrame.add(makeMesh(`rerebrace_${side}`, rerefGeo, matArmor));
        rerefGeo.dispose();

        const gauntGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.90, clearance: 0.016 * S, flareTop: 0.014 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`gauntlet_${side}`, gauntGeo, matArmor)));
        gauntGeo.dispose();

        const cuffRimGeo = makeRoundedBox(0.036 * S, 0.095 * S, 0.052 * S, 0.009 * S, 2, 2.3);
        const cuffRim = makeMesh(`gauntlet_guard_${side}`, cuffRimGeo, matHardware);
        cuffRim.position.set(sgn * 0.054 * S, -L.lowerArmLen * 0.45, 0);
        arm.lowerAttachFrame.add(cuffRim);
        cuffRimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matTrim, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.040 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 45] } : { z: [-45, 10] }
            });
            const pW = 0.145 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.155 * S * (0.90 + pauldronsTier * 0.08);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.026 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.72 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const bossGeo = new THREE.SphereGeometry(0.020 * S, 10, 8);
            const boss = makeMesh(`pauldron_boss_${side}`, bossGeo, matHardware, false);
            boss.position.set(sgn * (pW * 0.44), 0.048 * S, 0);
            pPivot.add(boss);
            bossGeo.dispose();

            if (pauldronsTier === 3) {
                const lameGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.92, pH * 0.62, 0.018 * S, 2.6 / Math.max(0.05, pW), 1.1 / Math.max(0.05, pH), { oval: 0.58 }), 0.10);
                const lame = makeMesh(`pauldron_lame_${side}`, lameGeo, matTrim);
                lame.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.66);
                lame.position.set(sgn * (pW * 0.64), -0.028 * S, 0);
                pPivot.add(lame);
                lameGeo.dispose();

                const spikeGeo = makeLatheProfile([
                    [0, 0], [0.022 * S, 0], [0.014 * S, 0.055 * S], [0.004 * S, 0.095 * S], [0, 0.102 * S]
                ], 10);
                const spike = makeMesh(`pauldron_spike_${side}`, spikeGeo, matHardware);
                spike.position.set(sgn * (pW * 0.36), 0.058 * S, 0);
                spike.rotation.z = -sgn * 0.32;
                pPivot.add(spike);
                spikeGeo.dispose();
            }
        } else {
            const capGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.11 * S, 0.11 * S, 0.018 * S, 2.4 / (0.11 * S), 1.2 / (0.11 * S), { oval: 0.72 }), 0.10);
            const cap = makeMesh(`shoulder_cap_${side}`, capGeo, matArmor);
            cap.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.35);
            cap.position.set(sgn * 0.032 * S, 0.02 * S, 0);
            arm.upperAttachFrame.add(cap);
            capGeo.dispose();
        }
    }

    // Heavy Armored Legs, Knee Poleyns, Greaves & Sabatons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matTrim, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.072 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-34, 34], y: [-14, 14], z: side === 'l' ? [-12, 24] : [-24, 12] }
        });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const cuisseGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.14, yEndFrac: 0.82, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.008 * S });
        leg.upperAttachFrame.add(makeMesh(`cuisse_${side}`, cuisseGeo, matArmor));
        cuisseGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.082 * S, 0.044 * S, 0.016 * S, 2, 2.4, 0.88), 0.14);
        const kneePad = markNamedPart(makeMesh(`knee_poleyn_${side}`, kneeGeo, matHardware));
        kneePad.position.set(0, 0.008 * S, 0.062 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        const greaveGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.72, clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.008 * S });
        leg.lowerAttachFrame.add(markNamedPart(makeMesh(`greave_${side}`, greaveGeo, matArmor)));
        greaveGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matArmor, sole: matSole, hardware: matHardware }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    // Mandatory & Role-Specific Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.15 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, packY, packZ - L.packD * 0.55], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.54, 0.02 * S, -0.02 * S], [0.22, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });
    addSocket('thruster_fx', trunk.upperTorsoHost, [0, packY - L.packH * 0.54, packZ - 0.025 * S], [0.24, Math.PI, 0], {
        accepts: ['vfx_thruster']
    });

    addAutoCollider(animGroup, { name: 'col_minion_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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