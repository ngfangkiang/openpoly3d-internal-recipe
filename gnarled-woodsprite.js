// Asset: gnarled_woodsprite | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi bipedal forest spirit with gnarled bark limbs, heartwood core,
// asymmetric vine bandolier & burl pack, 3 selectable woodland headgear silhouettes, and hybrid skinning.

export const meta = {
    id: 'gnarled_woodsprite',
    name: 'Gnarled Woodsprite',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'woodsprite', 'forest', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ancient_oak', options: ['ancient_oak', 'autumn_birch', 'moonlit_bog'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.88, max: 1.20, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'antler_twigs', options: ['antler_twigs', 'mushroom_cap', 'leaf_crown'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ancient Oak', values: { colorway: 'ancient_oak', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'antler_twigs', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sapling Sprite', values: { colorway: 'ancient_oak', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'leaf_crown', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Bough', values: { colorway: 'autumn_birch', accentColor: '', buildWidth: 1.20, pauldronsTier: 3, headgearStyle: 'antler_twigs', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Moonlit Bog', values: { colorway: 'moonlit_bog', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'mushroom_cap', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Spore Cap', values: { colorway: 'autumn_birch', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 2, headgearStyle: 'mushroom_cap', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gnarled_oak_staff', 'forest_spore_lantern', 'mossy_spirit_shrine', 'ancient_treant_mount'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, bindAutoSkinByAxis, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ancient_oak', 'autumn_birch', 'moonlit_bog'], 'ancient_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.20, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['antler_twigs', 'mushroom_cap', 'leaf_crown'], 'antler_twigs');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        ancient_oak: { bark: '#7A5233', darkBark: '#4E331D', heartwood: '#C89E72', moss: '#4A8C43', amber: '#D4A24C', cap: '#D6B083', glow: '#4CE88A', blush: '#E88B72' },
        autumn_birch: { bark: '#A8947C', darkBark: '#5B4938', heartwood: '#DFC7A7', moss: '#C46832', amber: '#E09B3C', cap: '#C95A3A', glow: '#FF9E2C', blush: '#F08A6C' },
        moonlit_bog: { bark: '#4A4946', darkBark: '#2B2B30', heartwood: '#8D968A', moss: '#2E6E5E', amber: '#8FA8B8', cap: '#627E9E', glow: '#00E5FF', blush: '#7FB2B8' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.ancient_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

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
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        pauldronsTier
    });

    const matBark = makeMat('mat_sprite_bark', 'wood_natural', { color: pal.bark, roughness: 0.78, metalness: 0.02, microKind: 'bark', weathering: 'subtle' });
    const matDarkBark = makeMat('mat_sprite_dark_bark', 'secondary_trim', { color: pal.darkBark, roughness: 0.72, metalness: 0.03, microKind: 'bark' });
    const matHeartwood = makeMat('mat_sprite_heartwood', 'organic_skin', { color: pal.heartwood, roughness: 0.46, metalness: 0.02 });
    const matMoss = makeMat('mat_sprite_moss', 'cloth_accent', { color: pal.moss, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matAmber = makeMat('mat_sprite_amber', 'metal_hardware', { color: pal.amber, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, hdrClearcoat: 0.40 });
    const matCap = makeMat('mat_sprite_cap', 'primary_surface', { color: pal.cap, roughness: 0.44, metalness: 0.04, aoBottom: 0.74 });
    const matBlush = makeMat('mat_sprite_blush', 'organic_skin', { color: pal.blush, roughness: 0.50, metalness: 0.01 });
    const matGlow = makeMat('mat_sprite_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_sprite_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#3B2818';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.82, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.055;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.55);
        ctx.lineTo(cx, cy + rOuter * 0.55);
        ctx.moveTo(cx, cy - rOuter * 0.10);
        ctx.lineTo(cx - rOuter * 0.36, cy - rOuter * 0.38);
        ctx.moveTo(cx, cy - rOuter * 0.10);
        ctx.lineTo(cx + rOuter * 0.36, cy - rOuter * 0.38);
        ctx.moveTo(cx, cy + rOuter * 0.22);
        ctx.lineTo(cx - rOuter * 0.28, cy + rOuter * 0.02);
        ctx.moveTo(cx, cy + rOuter * 0.22);
        ctx.lineTo(cx + rOuter * 0.28, cy + rOuter * 0.02);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.30, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ancient_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sprite_bark) matByName.mat_sprite_bark.color.set(p.bark);
        if (matByName.mat_sprite_dark_bark) matByName.mat_sprite_dark_bark.color.set(p.darkBark);
        if (matByName.mat_sprite_heartwood) matByName.mat_sprite_heartwood.color.set(p.heartwood);
        if (matByName.mat_sprite_moss) matByName.mat_sprite_moss.color.set(p.moss);
        if (matByName.mat_sprite_amber) matByName.mat_sprite_amber.color.set(p.amber);
        if (matByName.mat_sprite_cap) matByName.mat_sprite_cap.color.set(p.cap);
        if (matByName.mat_sprite_blush) matByName.mat_sprite_blush.color.set(p.blush);
        if (matByName.mat_sprite_glow) {
            matByName.mat_sprite_glow.color.set(g);
            setDayEmissive(matByName.mat_sprite_glow, g, 0.26);
            setNightEmissive(matByName.mat_sprite_glow, g, 1.35);
        }
        if (matByName.mat_sprite_rune_decal) {
            setDayEmissive(matByName.mat_sprite_rune_decal, g, 0.18);
            setNightEmissive(matByName.mat_sprite_rune_decal, g, 0.95);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matDarkBark);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matBark));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, { clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.026 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_moss_tunic', tunicGeo, matMoss)));
    tunicGeo.dispose();

    const barkPlateGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.48, L.torsoH * 0.90, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S });
    const barkPlate = markNamedPart(makeMesh('char_bark_cuirass', barkPlateGeo, matBark));
    barkPlate.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(barkPlate);
    barkPlateGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.06 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(makeMesh('char_vine_belt', beltGeo, matDarkBark));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.056 * S, 0.048 * S, 0.022 * S, 0.009 * S, 2, 2.5);
    const buckleMesh = makeMesh('char_belt_buckle', buckleGeo, matAmber);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    // Chest Heartwood Energy Core (core_pivot) + Circular Rune Decal
    const coreSurf = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.70, 0, 0.006 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [coreSurf[0], trunk.toUpperTorsoY(coreSurf[1]), coreSurf[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const rCore = 0.044 * S;
    const coreBezelGeo = makeLatheProfile([
        [0, -0.016 * S], [rCore * 1.15, -0.016 * S], [rCore * 1.22, 0.0],
        [rCore * 1.05, 0.016 * S], [rCore * 0.88, 0.018 * S], [0, 0.018 * S]
    ], 16);
    const coreBezel = markNamedPart(makeMesh('core_bezel', coreBezelGeo, matAmber));
    coreBezel.rotation.x = Math.PI * 0.5;
    corePivot.add(coreBezel);
    coreBezelGeo.dispose();

    const coreGemGeo = makeLatheProfile([
        [0, 0.0], [rCore * 0.76, 0.0], [rCore * 0.74, 0.019 * S], [rCore * 0.52, 0.024 * S], [0, 0.025 * S]
    ], 14);
    const coreGem = makeMesh('core_sap_gem', coreGemGeo, matGlow, false);
    coreGem.rotation.x = Math.PI * 0.5;
    corePivot.add(coreGem);
    coreGemGeo.dispose();
    mountSurfaceDecal('core_rune_decal', coreBezel, matRuneDecal, [rCore * 1.48, rCore * 1.48], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: coreBezel
    });

    // Hero Asymmetry #1: Diagonal Vine Bandolier + Left Hip Seed Pouch
    const bandStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.86, 0.95, 0.006 * S);
    const bandEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.15, 0.006 * S);
    const bandGeo = makeTorsoConformedStrap(torsoSpec, bandStart, bandEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.030 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(makeMesh('vine_bandolier', bandGeo, matDarkBark));
    bandGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 1.38, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.088 * S, 0.056 * S, 0.018 * S, 2, 2.4, 0.92);
    const hipPouch = markNamedPart(makeMesh('hip_seed_pouch', pouchGeo, matBark));
    hipPouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    hipPouch.rotation.set(0.08, 0.25, -0.14);
    trunk.torsoPivot.add(hipPouch);
    pouchGeo.dispose();

    const pouchGemGeo = makeSmoothBlob(0.018 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleY: 1.2, seed: 17 });
    const pouchGem = makeMesh('hip_seed_clasp', pouchGemGeo, matGlow, false);
    pouchGem.position.set(0.024 * S, 0.012 * S, 0.018 * S);
    hipPouch.add(pouchGem);
    pouchGemGeo.dispose();

    // Back-View Focal Anchor: Gnarled Hollow Burl Pack + Sprout Branch + Bracket Fungi
    const backAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, Math.PI, 0.012 * S);
    const backHostY = trunk.toUpperTorsoY(backAnchor[1]);
    const burlGeo = makeSmoothBlob(0.105 * S, { wSeg: 14, hSeg: 12, amp: 0.14, freq: 2.2, scaleX: 1.18, scaleY: 1.15, scaleZ: 0.72, seed: 31 });
    const backBurl = markNamedPart(makeMesh('back_burl_pack', burlGeo, matBark));
    backBurl.position.set(0, backHostY, backAnchor[2] - 0.042 * S);
    trunk.upperTorsoHost.add(backBurl);
    burlGeo.dispose();

    const sproutGeo = makeTaperedTube([
        [0.03 * S, 0.04 * S, -0.01 * S],
        [0.08 * S, 0.11 * S, -0.05 * S],
        [0.12 * S, 0.19 * S, -0.06 * S],
        [0.09 * S, 0.25 * S, -0.03 * S]
    ], [0.024 * S, 0.017 * S, 0.011 * S, 0.006 * S], 12, 8);
    backBurl.add(makeMesh('back_sprout_branch', sproutGeo, matDarkBark));
    sproutGeo.dispose();

    const sproutBudGeo = makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.4, scaleY: 0.65, scaleZ: 0.9, seed: 42 });
    const sproutBud = makeMesh('back_sprout_leaf', sproutBudGeo, matMoss);
    sproutBud.position.set(0.09 * S, 0.25 * S, -0.03 * S);
    sproutBud.rotation.set(0.25, 0.4, -0.35);
    backBurl.add(sproutBud);
    sproutBudGeo.dispose();

    const fungiOffsets = [
        [-0.075 * S, 0.045 * S, -0.035 * S, 0.052 * S, 0.18],
        [-0.052 * S, -0.015 * S, -0.058 * S, 0.040 * S, -0.12],
        [0.062 * S, -0.035 * S, -0.045 * S, 0.044 * S, 0.22]
    ];
    for (let i = 0; i < fungiOffsets.length; i++) {
        const [fx, fy, fz, fw, frot] = fungiOffsets[i];
        const fGeo = makeCurvedPatch(fw, fw * 0.72, 0.014 * S, 1.4 / Math.max(0.03, fw), 0.9 / Math.max(0.03, fw), { oval: 0.85 });
        const fMesh = makeMesh(`back_fungus_${i + 1}`, fGeo, matCap);
        fMesh.position.set(fx, fy, fz);
        fMesh.rotation.set(-Math.PI * 0.46, frot, (rand() - 0.5) * 0.14);
        backBurl.add(fMesh);
        fGeo.dispose();
    }

    const backSporeGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.08, seed: 55 });
    const backSpore = makeMesh('back_glow_spore', backSporeGeo, matGlow, false);
    backSpore.position.set(-0.02 * S, 0.01 * S, -0.072 * S);
    backBurl.add(backSpore);
    backSporeGeo.dispose();

    // Soft-skinned rear moss coattail
    const tailPivot = makeBonePivot('moss_tail_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.014 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 42], z: [-18, 18] }
    });
    const coattailGeo = makeSubdividedSheet(0.24 * S * buildWidth, 0.28 * S, 0.012 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.85, bottomWidthRatio: 1.25,
        curveZ: -0.05 * S, wrapCurvX: 1.15, pleatAmp: 0.010 * S, pleatCount: 3, centered: false
    });
    const coattailRig = bindAutoSkinByAxis('moss_coattail', coattailGeo, matMoss, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: tailPivot, ignoreGroundAlign: true
    });
    for (let i = 0; i < coattailRig.bones.length; i++) {
        registerJoint(coattailRig.bones[i], { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 40], z: [-16, 16] } });
    }
    coattailGeo.dispose();

    // Neck Bridge & Moss Collar
    const neckGeo = makeLatheProfile([
        [0, -0.055 * S], [0.064 * S, -0.055 * S], [0.058 * S, 0.0], [0.054 * S, 0.055 * S], [0, 0.055 * S]
    ], 14);
    const neckMesh = makeMesh('neck_column', neckGeo, matBark);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, -0.022 * S], [0.088 * S, -0.022 * S], [0.098 * S, 0.0], [0.076 * S, 0.022 * S], [0, 0.022 * S]
    ], 16);
    const collarMesh = makeMesh('neck_moss_collar', collarGeo, matMoss);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.015 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // Head, Eyes, Blush, Facial Features & Pointed Leaf-Ears
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matHeartwood));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: glowHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.heartwood, skinMat: matHeartwood
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.4, scaleY: 0.72, scaleZ: 0.45, seed: sgn > 0 ? 7 : 9 });
        const blushMesh = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.004 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matHeartwood, nose: matBark, lip: matDarkBark
    }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle === 'none' ? 'vinyl_button' : roleProfile.noseStyle, mouthStyle: 'sculpted_cavity'
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 88, -4, -0.012 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [earAnchor[0], earAnchor[1] + L.headH * 0.46, earAnchor[2]], {
            role: 'ear_emote', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-18, 18], z: [-22, 22] }
        });
        const earGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.055 * S, 0.018 * S, -0.012 * S],
            [sgn * 0.118 * S, 0.052 * S, -0.028 * S]
        ], [0.026 * S, 0.020 * S, 0.005 * S], 10, 8, { profile: 'blade_lock', aspect: 0.55, widthHint: [0, 1, 0] });
        earPivot.add(makeMesh(`ear_blade_${side}`, earGeo, matHeartwood));
        earGeo.dispose();

        if (side === 'l') {
            const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 14);
            const earRing = makeMesh('ear_ring_l', ringGeo, matAmber);
            earRing.position.set(0.068 * S, 0.020 * S, -0.016 * S);
            earRing.rotation.set(0.3, 0.4, 0.15);
            earPivot.add(earRing);
            ringGeo.dispose();
        }
    }

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matMoss, { hasAhoge: headgearStyle !== 'mushroom_cap', crownExpand: 1.06 });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    // Selectable Woodland Headgear (3 distinct silhouettes)
    const headCenterY = L.headH * 0.46;
    if (headgearStyle === 'antler_twigs') {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const asymH = side === 'l' ? 1.12 : 0.96;
            const basePt = evalVinylHeadPoint(L.headH, sgn * 48, 56, -0.018 * S);
            const bx = basePt[0];
            const by = basePt[1] + headCenterY;
            const bz = basePt[2];

            const mainBranchGeo = makeTaperedTube([
                [bx, by, bz],
                [bx + sgn * 0.065 * S, by + 0.085 * S * asymH, bz - 0.015 * S],
                [bx + sgn * 0.125 * S, by + 0.185 * S * asymH, bz + 0.010 * S],
                [bx + sgn * 0.105 * S, by + 0.275 * S * asymH, bz + 0.032 * S]
            ], [0.025 * S, 0.018 * S, 0.013 * S, 0.006 * S], 12, 8);
            trunk.headPivot.add(markNamedPart(makeMesh(`antler_main_${side}`, mainBranchGeo, matDarkBark)));
            mainBranchGeo.dispose();

            const tineGeo = makeTaperedTube([
                [bx + sgn * 0.085 * S, by + 0.125 * S * asymH, bz - 0.005 * S],
                [bx + sgn * 0.165 * S, by + 0.165 * S * asymH, bz - 0.035 * S],
                [bx + sgn * 0.195 * S, by + 0.225 * S * asymH, bz - 0.025 * S]
            ], [0.015 * S, 0.010 * S, 0.005 * S], 10, 6);
            trunk.headPivot.add(makeMesh(`antler_tine_${side}`, tineGeo, matBark));
            tineGeo.dispose();

            const leafBudGeo = makeSmoothBlob(0.028 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.45, scaleY: 0.55, scaleZ: 0.85, seed: sgn > 0 ? 61 : 67 });
            const leafBud = makeMesh(`antler_leaf_${side}`, leafBudGeo, matMoss);
            leafBud.position.set(bx + sgn * 0.195 * S, by + 0.225 * S * asymH, bz - 0.025 * S);
            leafBud.rotation.set(0.2, sgn * 0.5, -sgn * 0.4);
            trunk.headPivot.add(leafBud);
            leafBudGeo.dispose();

            const dewGeo = makeSmoothBlob(0.016 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleY: 1.35, seed: sgn > 0 ? 71 : 73 });
            const dewMesh = makeMesh(`antler_dew_${side}`, dewGeo, matGlow, false);
            dewMesh.position.set(bx + sgn * 0.105 * S, by + 0.275 * S * asymH, bz + 0.032 * S);
            trunk.headPivot.add(dewMesh);
            dewGeo.dispose();
        }
    } else if (headgearStyle === 'mushroom_cap') {
        const capBaseY = headCenterY + L.headH * 0.34;
        const rCap = L.headRx * 1.62;
        const capGeo = makeLatheProfile([
            [0, 0.02 * S], [rCap * 0.48, -0.01 * S], [rCap * 0.94, 0.0],
            [rCap, 0.025 * S], [rCap * 0.90, 0.09 * S], [rCap * 0.62, 0.17 * S],
            [rCap * 0.28, 0.22 * S], [0, 0.235 * S]
        ], 20);
        const capMesh = markNamedPart(makeMesh('mushroom_hat_cap', capGeo, matCap));
        capMesh.position.set(0.012 * S, capBaseY, -0.015 * S);
        capMesh.rotation.set(-0.08, 0, -0.09);
        trunk.headPivot.add(capMesh);
        capGeo.dispose();

        const gillGeo = makeLatheProfile([
            [0, -0.015 * S], [rCap * 0.88, -0.015 * S], [rCap * 0.90, 0.008 * S], [0, 0.008 * S]
        ], 18);
        const gillMesh = makeMesh('mushroom_hat_gills', gillGeo, matGlow, false);
        gillMesh.position.set(0, 0.002 * S, 0);
        capMesh.add(gillMesh);
        gillGeo.dispose();

        const spotSpecs = [
            [0.14 * S, 0.15 * S, 0.11 * S, 0.032 * S],
            [-0.16 * S, 0.13 * S, 0.09 * S, 0.028 * S],
            [0.03 * S, 0.19 * S, -0.13 * S, 0.036 * S],
            [-0.11 * S, 0.16 * S, -0.14 * S, 0.025 * S],
            [0.18 * S, 0.11 * S, -0.08 * S, 0.026 * S]
        ];
        for (let i = 0; i < spotSpecs.length; i++) {
            const [sx, sy, sz, sr] = spotSpecs[i];
            const spGeo = makeSmoothBlob(sr, { wSeg: 10, hSeg: 8, amp: 0.08, scaleY: 0.55, seed: 80 + i });
            const spMesh = makeMesh(`mushroom_spot_${i + 1}`, spGeo, matHeartwood);
            spMesh.position.set(sx, sy, sz);
            capMesh.add(spMesh);
            spGeo.dispose();
        }
    } else {
        const crownY = headCenterY + L.headH * 0.35;
        const rCrown = L.headRx * 1.06;
        const ringPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ringPts.push([Math.cos(a) * rCrown, crownY + Math.sin(a * 2) * 0.012 * S, Math.sin(a) * rCrown * 0.95]);
        }
        const circletGeo = makeTaperedTube(ringPts, 0.016 * S, 24, 8, { closed: true });
        trunk.headPivot.add(markNamedPart(makeMesh('leaf_crown_circlet', circletGeo, matDarkBark)));
        circletGeo.dispose();

        for (let i = 0; i < 6; i++) {
            const a = ((i / 6) * Math.PI * 2) + 0.25;
            const lx = Math.cos(a) * (rCrown + 0.008 * S);
            const lz = Math.sin(a) * (rCrown * 0.95 + 0.008 * S);
            const lfGeo = makeCurvedPatch(0.064 * S, 0.095 * S, 0.010 * S, 2.2 / Math.max(0.04, 0.064 * S), 1.6 / Math.max(0.04, 0.095 * S), { oval: 0.80 });
            const lfMesh = makeMesh(`crown_leaf_${i + 1}`, lfGeo, matMoss);
            lfMesh.position.set(lx, crownY + 0.042 * S, lz);
            lfMesh.rotation.set(-0.22, Math.atan2(lx, lz), (rand() - 0.5) * 0.16);
            trunk.headPivot.add(lfMesh);
            lfGeo.dispose();
        }

        const browGemGeo = makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleY: 1.35, scaleZ: 0.72, seed: 91 });
        const browGem = makeMesh('crown_front_gem', browGemGeo, matGlow, false);
        browGem.position.set(0, crownY + 0.024 * S, rCrown * 0.98);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();
    }

    // Arms, Bark Bracers, Mitten Hands & Tiered Bark-Burl Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matBark, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(makeMesh(`bark_bracer_${side}`, bracerGeo, matDarkBark));
        bracerGeo.dispose();

        const budGeo = makeSmoothBlob(0.019 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.35, scaleY: 0.65, seed: sgn > 0 ? 101 : 103 });
        const budMesh = makeMesh(`forearm_leaf_${side}`, budGeo, matMoss);
        budMesh.position.set(sgn * 0.048 * S, -L.lowerArmLen * 0.36, 0.012 * S);
        budMesh.rotation.set(0.2, 0, -sgn * 0.55);
        arm.lowerAttachFrame.add(budMesh);
        budGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matHeartwood, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.024 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.76 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_burl_${side}`, pGeo, matDarkBark));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pMossGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.55, scaleZ: 1.1, seed: sgn > 0 ? 111 : 113 });
            const pMoss = makeMesh(`pauldron_moss_${side}`, pMossGeo, matMoss);
            pMoss.position.set(sgn * (pW * 0.38), 0.044 * S, -0.008 * S);
            pPivot.add(pMoss);
            pMossGeo.dispose();

            if (pauldronsTier >= 3) {
                const capTierGeo = makeSmoothBlob(0.030 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.2, scaleY: 0.65, scaleZ: 1.2, seed: sgn > 0 ? 121 : 123 });
                const capTier = makeMesh(`pauldron_fungus_${side}`, capTierGeo, matCap);
                capTier.position.set(sgn * (pW * 0.52), 0.068 * S, 0.012 * S);
                pPivot.add(capTier);
                capTierGeo.dispose();

                const sporeGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.06, seed: sgn > 0 ? 127 : 129 });
                const sporeMesh = makeMesh(`pauldron_spore_${side}`, sporeGeo, matGlow, false);
                sporeMesh.position.set(sgn * (pW * 0.24), 0.062 * S, 0.028 * S);
                pPivot.add(sporeMesh);
                sporeGeo.dispose();
            }
        }
    }

    // Legs, Moss Shin Wraps & Root-Carved Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matBark, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const shinWrapGeo = makeConformedLimbCuff(leg, { yStartFrac: 0.12, yEndFrac: 0.56, clearance: 0.013 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        leg.lowerAttachFrame.add(makeMesh(`shin_moss_wrap_${side}`, shinWrapGeo, matMoss));
        shinWrapGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matDarkBark, sole: matBark, hardware: matAmber }, { leg, soleH: L.soleH, scale: S });
    }

    // Mossy Leaf Scarf (mounted after outer tunic/collar shells)
    buildHumanoidScarf(torsoSpec, trunk, matMoss, { scale: S, side: 'l', tasselMat: matAmber });

    // Mandatory & Role-Specific Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.52, 0.08 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [L.shoulderHalfW * 0.78, trunk.toUpperTorsoY(L.shoulderLocalY + 0.095 * S), -0.02 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    // Analytical Colliders
    addAutoCollider(animGroup, { name: 'col_woodsprite_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addAutoCollider(trunk.headPivot, { name: 'col_woodsprite_head', type: 'sphere', parentNode: trunk.headPivot, layer: 'character' });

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