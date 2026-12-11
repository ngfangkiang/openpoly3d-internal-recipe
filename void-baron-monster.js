// Asset: void_baron_monster | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Void Baron boss monster with horned obsidian armor, chest void core,
// articulated demon tail, terraced pauldrons, and interchangeable crown/helm/bare-horns headgear.

export const meta = {
    id: 'void_baron_monster',
    name: 'Void Baron Monster',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'boss_monster', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'monster', 'demon', 'void', 'baron', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_void', options: ['abyssal_void', 'crimson_tyrant', 'astral_eclipse'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.22, min: 1.04, max: 1.36, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'void_crown', options: ['void_crown', 'abyssal_helm', 'bare_horns'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Abyssal Baron', values: { colorway: 'abyssal_void', accentColor: '', buildWidth: 1.22, pauldronsTier: 2, headgearStyle: 'void_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Feral Thrall', values: { colorway: 'abyssal_void', accentColor: '', buildWidth: 1.04, pauldronsTier: 1, headgearStyle: 'bare_horns', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Crimson Overlord', values: { colorway: 'crimson_tyrant', accentColor: '', buildWidth: 1.36, pauldronsTier: 3, headgearStyle: 'abyssal_helm', nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Void Awakened', values: { colorway: 'abyssal_void', accentColor: '#FF3B6B', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'void_crown', nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Eclipse Warden', values: { colorway: 'astral_eclipse', accentColor: '#00E5FF', buildWidth: 1.16, pauldronsTier: 2, headgearStyle: 'abyssal_helm', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['void_cleaver_greatsword', 'abyssal_bat_wings', 'void_rift_portal', 'obsidian_throne_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, makeHelmetVisor, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeBonePivot, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, bindAutoSkinByAxis,
        makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_void', 'crimson_tyrant', 'astral_eclipse'], 'abyssal_void');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.04, 1.36, 1.22);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['void_crown', 'abyssal_helm', 'bare_horns'], 'void_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        abyssal_void: { skin: '#5A4A6E', armor: '#2A2438', cloth: '#5B2347', leather: '#3A2C3E', metal: '#D4A24C', bone: '#CFC3B4', hair: '#231E2E', gem: '#FF3B6B' },
        crimson_tyrant: { skin: '#6E3F46', armor: '#2E1F25', cloth: '#882434', leather: '#42272B', metal: '#E2AF54', bone: '#D8C7B2', hair: '#281C20', gem: '#FF9E2C' },
        astral_eclipse: { skin: '#435570', armor: '#1E2738', cloth: '#294972', leather: '#283140', metal: '#B8C4D0', bone: '#D4DCE6', hair: '#1E2330', gem: '#00E5FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.abyssal_void;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.45 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.25 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.19 * S, neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.23 * S, lowerArmLen: 0.22 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.048 * S,
        tailLen: 0.62 * S
    });

    const matSkin = makeMat('mat_baron_skin', 'organic_skin', { color: pal.skin, roughness: 0.46, metalness: 0.04, microKind: 'hide_wrinkle', aoBottom: 0.72 });
    const matArmor = makeMat('mat_baron_armor', 'primary_surface', { color: pal.armor, roughness: 0.36, metalness: 0.38, hdrMetalness: 0.72, hdrClearcoat: 0.28, microKind: 'metal' });
    const matCloth = makeMat('mat_baron_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_baron_leather', 'secondary_trim', { color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_baron_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matBone = makeMat('mat_baron_bone', 'stone_mineral', { color: pal.bone, roughness: 0.88, metalness: 0.02, microKind: 'horn_bone' });
    const matHair = makeMat('mat_baron_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matGem = makeMat('mat_baron_core', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.35, nightEmissive: gemHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matVisor = makeMat('mat_baron_visor', 'glass_clear', {
        color: gemHex, roughness: 0.12, metalness: 0.28, transparent: true, opacity: 0.78, depthWrite: false,
        emissive: gemHex, emissiveIntensity: nightMode ? 0.85 : 0.20,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.20, nightEmissive: gemHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const sigilDecalMat = makeCanvasDecal('decal_void_sigil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = pal.armor;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const r = i % 2 === 0 ? rOuter * 0.72 : rOuter * 0.34;
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.18, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.35, dayEmissive: gemHex, dayEmissiveIntensity: 0.25, nightEmissive: gemHex, nightEmissiveIntensity: 1.15, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_void;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_baron_skin) matByName.mat_baron_skin.color.set(p.skin);
        if (matByName.mat_baron_armor) matByName.mat_baron_armor.color.set(p.armor);
        if (matByName.mat_baron_cloth) matByName.mat_baron_cloth.color.set(p.cloth);
        if (matByName.mat_baron_leather) matByName.mat_baron_leather.color.set(p.leather);
        if (matByName.mat_baron_metal) matByName.mat_baron_metal.color.set(p.metal);
        if (matByName.mat_baron_bone) matByName.mat_baron_bone.color.set(p.bone);
        if (matByName.mat_baron_hair) matByName.mat_baron_hair.color.set(p.hair);
        if (matByName.mat_baron_core) {
            matByName.mat_baron_core.color.set(g);
            setDayEmissive(matByName.mat_baron_core, g, 0.35);
            setNightEmissive(matByName.mat_baron_core, g, 1.50);
        }
        if (matByName.mat_baron_visor) {
            matByName.mat_baron_visor.color.set(g);
            setDayEmissive(matByName.mat_baron_visor, g, 0.20);
            setNightEmissive(matByName.mat_baron_visor, g, 0.85);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // Pelvis & Torso Spec
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.044 * S, 2, 2.3, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matArmor);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('baron_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    // 3-Layer Conformed Garments (Surcoat -> Cuirass -> Belt)
    const surcoatGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 26, lapelFlare: 0.012 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('baron_surcoat', surcoatGeo, matCloth)));
    surcoatGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.94, {
        isArmorPlate: true, clearance: 0.009 * S, thickness: 0.020 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('baron_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('baron_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    // Chest Void Core (core_pivot)
    const coreSurf = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.006 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [coreSurf[0], trunk.toUpperTorsoY(coreSurf[1]), coreSurf[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 14, spinAxis: 'z' }
    });
    const rCore = 0.048 * S;
    const bezelGeo = makeLatheProfile([
        [0, -0.016 * S], [rCore * 1.15, -0.014 * S], [rCore * 1.24, 0.006 * S],
        [rCore * 0.96, 0.018 * S], [rCore * 0.72, 0.008 * S], [0, 0.004 * S]
    ], 8);
    bezelGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('chest_core_bezel', bezelGeo, matMetal));
    bezelGeo.dispose();

    const coreCrystalRaw = new THREE.OctahedronGeometry(rCore * 0.84, 0);
    coreCrystalRaw.scale(0.85, 1.12, 0.62);
    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(coreCrystalRaw, true), 0.16);
    const coreCrystal = markNamedPart(makeMesh('chest_void_crystal', coreCrystalGeo, matGem));
    coreCrystal.position.set(0, 0, 0.012 * S);
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    // Belt Buckle, Side Tassets & Hero Asymmetry (Diagonal Bandolier + Hip Talisman Pouch)
    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.072 * S, 0.064 * S, 0.026 * S, 0.010 * S, 2, 2.4);
    const buckleMesh = makeMesh('baron_belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0), true), 0.14);
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.014 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tasPos = torsoSpec.evalOuterSurfaceAt(0.07 * S, sgn * Math.PI * 0.5, 0.008 * S);
        const tasGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.11 * S, 0.15 * S, 0.018 * S, 2.6 / (0.11 * S), 0.9 / (0.15 * S), { oval: 0.45 }), 0.10);
        const tasMesh = makeMesh(`hip_tasset_${side}`, tasGeo, matArmor);
        tasMesh.position.set(tasPos[0], tasPos[1] - 0.055 * S, tasPos[2]);
        tasMesh.rotation.set(0, sgn * Math.PI * 0.5, sgn * 0.18);
        trunk.hipsPivot.add(tasMesh);
        tasGeo.dispose();
    }

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.92, -0.58, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, 1.38, 0.008 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.010 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(makeMesh('asymmetric_bandolier', bandolierGeo, matLeather));
    bandolierGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 1.48, 0.016 * S);
    const pouchGeo = makeRoundedBox(0.058 * S, 0.076 * S, 0.044 * S, 0.012 * S, 2, 2.3);
    const pouchMesh = makeMesh('hip_talisman_pouch', pouchGeo, matLeather);
    pouchMesh.position.set(pouchPos[0], pouchPos[1] - 0.01 * S, pouchPos[2]);
    pouchMesh.rotation.y = Math.PI * 0.48;
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const broochPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.80, -0.42, 0.010 * S);
    const broochGeo = makeLatheProfile([[0, -0.008 * S], [0.024 * S, -0.006 * S], [0.022 * S, 0.008 * S], [0, 0.010 * S]], 8);
    broochGeo.rotateX(Math.PI * 0.5);
    const broochMesh = makeMesh('chest_asymmetric_brooch', broochGeo, matMetal);
    broochMesh.position.set(broochPos[0], trunk.toUpperTorsoY(broochPos[1]), broochPos[2]);
    broochMesh.rotation.y = -0.35;
    trunk.upperTorsoHost.add(broochMesh);
    broochGeo.dispose();

    // Sculpted Neck Gorget & Neck Column Bridge
    const gorgetGeo = makeLatheProfile([
        [0, -0.020 * S], [0.096 * S, -0.018 * S], [0.104 * S, 0.014 * S],
        [0.088 * S, 0.036 * S], [0.068 * S, 0.028 * S], [0.064 * S, -0.014 * S], [0, -0.016 * S]
    ], 14, [1.08, 1.0, 0.96]);
    const gorgetMesh = makeMesh('baron_neck_gorget', gorgetGeo, matArmor);
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.005 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.058 * S, 0.064 * S, 0.12 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    // Back-View Focal Anchor: Dorsal Void Spine Housing + 3 Crystal Spikes + Rune Sigil Medallion
    const backSurfY = L.torsoH * 0.64;
    const backSurf = torsoSpec.evalOuterSurfaceAt(backSurfY, Math.PI, 0.006 * S);
    const spinePlateGeo = makeRoundedBox(0.15 * S, 0.25 * S, 0.042 * S, 0.014 * S, 2, 2.3, 0.88);
    const spinePlate = markNamedPart(makeMesh('dorsal_spine_housing', spinePlateGeo, matArmor));
    spinePlate.position.set(0, trunk.toUpperTorsoY(backSurfY), backSurf[2] - 0.012 * S);
    trunk.upperTorsoHost.add(spinePlate);
    spinePlateGeo.dispose();

    mountSurfaceDecal('dorsal_void_sigil', spinePlate, sigilDecalMat, [0.11 * S, 0.11 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    for (let i = 0; i < 3; i++) {
        const sy = L.torsoH * (0.48 + i * 0.17);
        const sz = backSurf[2] - 0.026 * S;
        const spikeH = (0.068 + i * 0.018) * S;
        const rSpike = (0.018 + i * 0.003) * S;
        const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.014 * S], [rSpike * 1.1, 0], [rSpike * 0.72, spikeH * 0.65], [0, spikeH]
        ], 6), true), 0.14);
        const spikeMesh = makeMesh(`dorsal_void_spike_${i}`, spikeGeo, i === 1 ? matGem : matMetal);
        spikeMesh.position.set(0, trunk.toUpperTorsoY(sy), sz);
        spikeMesh.rotation.x = -(1.12 - i * 0.12);
        trunk.upperTorsoHost.add(spikeMesh);
        spikeGeo.dispose();
    }

    // Skinned Waist Coattail & Articulated Skinned Demon Tail (Pure Bone->Bone under hipsPivot)
    const coattailPivot = makeBonePivot('coattail_pivot', trunk.hipsPivot, [0, 0.05 * S, -(L.torsoD * 0.5 + 0.022 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-12, 42] }
    });
    const coattailGeo = makeSubdividedSheet(0.24 * S * buildWidth, 0.36 * S, 0.014 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.82, bottomWidthRatio: 1.24, curveZ: -0.045 * S, wrapCurvX: 1.35, pleatAmp: 0.010 * S, pleatCount: 3, centered: false
    });
    const coattailRig = bindAutoSkinByAxis('baron_coattail', coattailGeo, matCloth, {
        boneCount: 2, bonePrefix: 'coattail', axis: 'y', invert: true, parent: coattailPivot
    });
    coattailGeo.dispose();
    if (coattailRig.mesh) markNamedPart(coattailRig.mesh);

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.025 * S, -(L.torsoD * 0.44)], {
        role: 'tail_base', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 32], y: [-48, 48] }
    });
    const tailPts = [
        [0, 0, 0.02 * S],
        [0, -0.05 * S, -0.18 * S],
        [0.05 * S, -0.08 * S, -0.38 * S],
        [0.10 * S, 0.02 * S, -0.56 * S]
    ];
    const tailRadii = [0.036 * S, 0.028 * S, 0.020 * S, 0.013 * S];
    const tailRig = makeSkinnedTube('baron_demon_tail', tailPts, tailRadii, matSkin, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 14, radialSeg: 8
    });
    markNamedPart(tailRig.mesh);

    const tailBladeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.016 * S], [0.042 * S, 0.016 * S], [0.032 * S, 0.056 * S], [0, 0.115 * S]
    ], 4, [1.25, 1.0, 0.48]), true), 0.15);
    const tailBlade = makeMesh('tail_spade_blade', tailBladeGeo, matMetal);
    tailBlade.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2]);
    tailBlade.rotation.x = -Math.PI * 0.42;
    tailRig.tipBone.add(tailBlade);
    tailBladeGeo.dispose();

    // Head, Monster Eyes, Brows, Tusked Jaw, Ears, Horns & Headgear
    const headMesh = markNamedPart(makeMesh('baron_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, scleraColor: '#1E1826', pupilShape: 'slit',
            highlightStyle: 'single', showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const b0 = evalVinylHeadPoint(L.headH, sgn * 8, 12, 0.008 * S);
        const b1 = evalVinylHeadPoint(L.headH, sgn * 24, 15, 0.011 * S);
        const b2 = evalVinylHeadPoint(L.headH, sgn * 40, 11, 0.006 * S);
        const browGeo = makeTaperedTube([b0, b1, b2], [0.012 * S, 0.017 * S, 0.009 * S], 8, 6);
        const browMesh = makeMesh(`brow_ridge_${sgn > 0 ? 'l' : 'r'}`, browGeo, matSkin);
        browMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(browMesh);
        browGeo.dispose();
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin, teeth: matBone }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle || 'feral_snout', mouthStyle: roleProfile.mouthStyle || 'tusked_jaw'
    });

    // Articulated Pointed Demon Ears (+ Asymmetric Left Ear Ring)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalVinylHeadPoint(L.headH, sgn * 86, -2, -0.010 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [earBase[0], earBase[1] + L.headH * 0.46, earBase[2]], {
            role: 'ear_twitch', order: 'XYZ', axes: ['z', 'y'], limitsDeg: { z: [-18, 18], y: [-15, 15] }
        });
        const earGeo = makeTaperedTube([
            [0, 0, 0], [sgn * 0.055 * S, 0.022 * S, -0.025 * S], [sgn * 0.115 * S, 0.058 * S, -0.068 * S]
        ], [0.024 * S, 0.018 * S, 0.005 * S], 8, 6, { profile: 'blade_lock', widthHint: [0, 1, 0] });
        earPivot.add(makeMesh(`demon_ear_${side}`, earGeo, matSkin));
        earGeo.dispose();

        if (side === 'l') {
            const cuffGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 14);
            const earCuff = makeMesh('ear_ring_l', cuffGeo, matMetal, false);
            earCuff.position.set(sgn * 0.068 * S, 0.026 * S, -0.032 * S);
            earCuff.rotation.set(0.3, 0.4, 0.2);
            earPivot.add(earCuff);
            cuffGeo.dispose();
        }
    }

    // Swept Curved Baron Horns (Asymmetric Brass War-Band on Right Horn)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const h0 = evalVinylHeadPoint(L.headH, sgn * 48, 42, -0.014 * S);
        const hornPts = [
            [h0[0], h0[1], h0[2]],
            [h0[0] + sgn * 0.075 * S, h0[1] + 0.062 * S, h0[2] - 0.028 * S],
            [h0[0] + sgn * 0.125 * S, h0[1] + 0.145 * S, h0[2] - 0.082 * S],
            [h0[0] + sgn * 0.088 * S, h0[1] + (side === 'l' ? 0.225 : 0.205) * S, h0[2] - 0.045 * S]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.034 * S, 0.026 * S, 0.017 * S, 0.005 * S], 12, 8, { capEnds: true });
        const hornMesh = markNamedPart(makeMesh(`baron_horn_${side}`, hornGeo, matBone));
        hornMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hornMesh);
        hornGeo.dispose();

        const hornBandGeo = new THREE.TorusGeometry(0.031 * S, 0.008 * S, 8, 12);
        const hornBand = makeMesh(`horn_collar_${side}`, hornBandGeo, matMetal);
        hornBand.position.set(h0[0] + sgn * 0.015 * S, h0[1] + L.headH * 0.46 + 0.012 * S, h0[2] - 0.006 * S);
        hornBand.rotation.set(0.7, sgn * 0.5, sgn * 0.6);
        trunk.headPivot.add(hornBand);
        hornBandGeo.dispose();
    }

    // Headgear Variants (void_crown / abyssal_helm / bare_horns)
    if (headgearStyle === 'void_crown') {
        const hair = buildStylizedHairstyle(L.headH, 'topknot', matHair, { claspMat: matMetal });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const crownBandGeo = makeLatheProfile([
            [0, -0.016 * S], [0.168 * S, -0.014 * S], [0.178 * S, 0.026 * S],
            [0.160 * S, 0.028 * S], [0.152 * S, -0.012 * S], [0, -0.014 * S]
        ], 14, [1.0, 1.0, 0.94]);
        const crownBand = markNamedPart(makeMesh('void_crown_band', crownBandGeo, matArmor));
        crownBand.position.set(0, L.headH * 0.85, 0);
        trunk.headPivot.add(crownBand);
        crownBandGeo.dispose();

        const spireAngles = [-72, -36, 0, 36, 72];
        for (const [idx, azDeg] of spireAngles.entries()) {
            const isCenter = azDeg === 0;
            const pt = evalVinylHeadPoint(L.headH, azDeg, 48, 0.012 * S);
            const spH = (isCenter ? 0.115 : (Math.abs(azDeg) < 50 ? 0.082 : 0.064)) * S;
            const spGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, -0.012 * S], [0.020 * S, 0], [0.012 * S, spH * 0.65], [0, spH]
            ], 5), true), 0.14);
            const spMesh = makeMesh(`crown_spire_${idx}`, spGeo, isCenter ? matMetal : matArmor);
            spMesh.position.set(pt[0], pt[1] + L.headH * 0.46, pt[2]);
            spMesh.rotation.set(0.18, (azDeg * Math.PI) / 180, 0);
            trunk.headPivot.add(spMesh);
            spGeo.dispose();
        }
        const crownGemPt = evalVinylHeadPoint(L.headH, 0, 52, 0.028 * S);
        const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0), true), 0.16);
        const crownGem = makeMesh('crown_center_gem', crownGemGeo, matGem, false);
        crownGem.position.set(crownGemPt[0], crownGemPt[1] + L.headH * 0.46, crownGemPt[2]);
        trunk.headPivot.add(crownGem);
        crownGemGeo.dispose();
    } else if (headgearStyle === 'abyssal_helm') {
        const hairUnder = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hairUnder.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairUnder.group);

        const helmCfg = {
            style: 'combat_helm', expand: 1.07, wallThick: 0.022 * S,
            faceOpenHalfWDeg: 52, browPeak: 0.022 * S, crownRidge: 0.020 * S, cheekDropDeg: 18
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.10);
        const helmMesh = markNamedPart(makeMesh('abyssal_helm_shell', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorPivotOrigin = [0, 0.04 * L.headH, 0.04 * L.headH];
        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [
            visorPivotOrigin[0], L.headH * 0.46 + visorPivotOrigin[1], visorPivotOrigin[2]
        ], { role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 0] } });
        const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', [0, 0, 0]);
        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle', pivotOrigin: visorPivotOrigin });
        visorOffset.add(markNamedPart(makeMesh('abyssal_helm_visor', visorGeo, matVisor, false)));
        visorGeo.dispose();

        const crestPt = evalVinylHeadPoint(L.headH, 180, 74, 0.032 * S);
        const crestGeo = makeRoundedBox(0.024 * S, 0.088 * S, 0.18 * S, 0.008 * S, 2, 2.3, 0.72);
        const crestMesh = makeMesh('helm_dorsal_crest', crestGeo, matMetal);
        crestMesh.position.set(0, crestPt[1] + L.headH * 0.46 + 0.02 * S, crestPt[2] * 0.25);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();
    } else {
        const hairMohawk = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matMetal });
        hairMohawk.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairMohawk.group);

        mountSurfaceDecal('forehead_void_mark', headMesh, sigilDecalMat, [0.068 * S, 0.068 * S], {
            face: '+z', shape: 'circle', offsetUV: [0, 0.085 * S], surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.headPivot
        });
    }

    // Skinned Arms, Bracers, Clawed Mitten Hands & Tiered Horned Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.064 * S, rJoint: 0.054 * S, rEnd: 0.048 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bicepBandGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.56, yEndFrac: 0.80, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.006 * S });
        arm.upperAttachFrame.add(makeMesh(`bicep_band_${side}`, bicepBandGeo, matMetal));
        bicepBandGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.88, clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`baron_bracer_${side}`, bracerGeo, matArmor)));
        bracerGeo.dispose();

        const finGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.010 * S], [0.016 * S, 0], [0.010 * S, 0.042 * S], [0, 0.072 * S]
        ], 4), true), 0.14);
        const finMesh = makeMesh(`bracer_spike_${side}`, finGeo, matMetal);
        finMesh.position.set(sgn * 0.058 * S, -L.lowerArmLen * 0.42, -0.015 * S);
        finMesh.rotation.set(0, 0, -sgn * 1.15);
        arm.lowerAttachFrame.add(finMesh);
        finGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matArmor, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.11 * S, 0.11 * S, 0.018 * S, 2.8 / (0.11 * S), 1.4 / (0.11 * S), { oval: 0.72 }), 0.10);
            const capMesh = makeMesh(`shoulder_cap_${side}`, capGeo, matLeather);
            capMesh.position.set(sgn * (L.shoulderHalfW + 0.018 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.045 * S), 0);
            capMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            trunk.upperTorsoHost.add(capMesh);
            capGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 45] } : { z: [-45, 10] }
            });
            const pW = (0.145 + (pauldronsTier - 2) * 0.025) * S;
            const pH = (0.155 + (pauldronsTier - 2) * 0.022) * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.8 / pW, 1.4 / pH, { oval: 0.68 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`baron_pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.36), 0.026 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, -0.014 * S], [0.022 * S, 0], [0.013 * S, 0.056 * S], [0, 0.095 * S]
            ], 5), true), 0.14);
            const pSpike = makeMesh(`pauldron_horn_${side}`, pSpikeGeo, matBone);
            pSpike.position.set(sgn * (pW * 0.56), 0.062 * S, 0);
            pSpike.rotation.set(0, 0, -sgn * 0.58);
            pPivot.add(pSpike);
            pSpikeGeo.dispose();

            if (pauldronsTier >= 3) {
                const tierGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.82, pH * 0.78, 0.018 * S, 2.4 / pW, 1.2 / pH, { oval: 0.64 }), 0.12);
                const tierMesh = makeMesh(`pauldron_upper_tier_${side}`, tierGeo, matMetal);
                tierMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.32);
                tierMesh.position.set(sgn * (pW * 0.24), 0.062 * S, 0);
                pPivot.add(tierMesh);
                tierGeo.dispose();

                const pGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0), true), 0.16);
                const pGem = makeMesh(`pauldron_gem_${side}`, pGemGeo, matGem, false);
                pGem.position.set(sgn * (pW * 0.44), 0.045 * S, 0.052 * S);
                pPivot.add(pGem);
                pGemGeo.dispose();
            }
        }
    }

    // Skinned Legs, Knee Poleyns & Heavy Sabaton Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.072 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg', lowerBendXDeg: 0,
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: { x: [-48, 32], z: side === 'l' ? [-12, 34] : [-34, 12] } });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.088 * S, 0.095 * S, 0.020 * S, 3.2 / (0.088 * S), 1.6 / (0.095 * S), { oval: 0.65 }), 0.12);
        const kneeMesh = makeMesh(`knee_poleyn_${side}`, kneeGeo, matArmor);
        kneeMesh.position.set(0, -0.012 * S, 0.064 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matArmor, sole: matLeather, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Mandatory & Autonomous Role Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.56)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('mouth_fx', faceRes?.jawPivot ?? trunk.headPivot, [0, faceRes?.jawPivot ? 0 : L.headH * 0.28, L.headRz * 0.92], [0, 0, 0], {
        accepts: ['vfx_breath']
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.hipSpreadX + 0.11 * S, 0.04 * S, -0.04 * S], [0.22, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0] + 0.02 * S, 0.08 * S, pouchPos[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });

    // Analytical Colliders
    addAutoCollider(animGroup, { name: 'col_baron_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addAutoCollider(headMesh, { name: 'col_baron_head', type: 'sphere', parentNode: trunk.headPivot, layer: 'character' });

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
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}