// Asset: earth_elemental | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi stone golem elemental with glowing rune core, moss-draped boulder armor, root-vine bandolier, and optional crystal crown/horns.
// Rig: biped_humanoid (lite_11 / standard_15 ready) + core_pivot + articulated boulder pauldron_l/r_pivot.

export const meta = {
    id: 'earth_elemental',
    name: 'Earth Elemental',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'energy_core'],
    sceneTags: ['character', 'elemental', 'golem', 'fantasy', 'stone', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moss_granite', options: ['moss_granite', 'obsidian_amber', 'sandstone_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.22, min: 1.04, max: 1.34, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        crystalCrest: { type: 'select', group: 'structure', default: 'crown_shards', options: ['none', 'crown_shards', 'moss_horns'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Moss Granite', values: { colorway: 'moss_granite', accentColor: '', buildWidth: 1.22, pauldronsTier: 2, crystalCrest: 'crown_shards', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pebble Sentinel', values: { colorway: 'moss_granite', accentColor: '', buildWidth: 1.04, pauldronsTier: 1, crystalCrest: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Obsidian Titan', values: { colorway: 'obsidian_amber', accentColor: '', buildWidth: 1.34, pauldronsTier: 3, crystalCrest: 'crown_shards', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Awakened Core', values: { colorway: 'obsidian_amber', accentColor: '#FF9E2C', buildWidth: 1.22, pauldronsTier: 2, crystalCrest: 'moss_horns', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sandstone Warden', values: { colorway: 'sandstone_jade', accentColor: '#3FB950', buildWidth: 1.16, pauldronsTier: 3, crystalCrest: 'moss_horns', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['runic_stone_maul', 'crystal_bastion_shield', 'mossy_rune_totem', 'ancient_golem_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCurvedPatch, makeTaperedTube, makeVinylHead, evalVinylHeadPoint, makeHairCap,
        mountPivotAtLocal, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moss_granite', 'obsidian_amber', 'sandstone_jade'], 'moss_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.04, 1.34, 1.22);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const crystalCrest = pick(options.crystalCrest, ['none', 'crown_shards', 'moss_horns'], 'crown_shards');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, crystalCrest, nightMode, scale: S });

    const PALETTES = {
        moss_granite: { stone: '#7A828E', darkRock: '#4B525C', moss: '#4E9448', bark: '#6E4726', bronze: '#C89848', core: '#00E5FF' },
        obsidian_amber: { stone: '#3E434D', darkRock: '#262A32', moss: '#6B5A3E', bark: '#4A3422', bronze: '#D4A24C', core: '#FF9E2C' },
        sandstone_jade: { stone: '#C8A97E', darkRock: '#8A6F4E', moss: '#3B8C5A', bark: '#5A3A22', bronze: '#B88940', core: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.moss_granite;
    const coreHex = resolveHex(accentColor, pal.core);
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.45 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.26 * S,
        hipY: 0.67 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.23 * S,
        lowerArmLen: 0.22 * S,
        hipSpreadX: 0.105 * S * buildWidth,
        upperLegLen: 0.31 * S,
        lowerLegLen: 0.31 * S,
        soleH: 0.052 * S
    });

    const matStone = makeMat('mat_elem_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03, microKind: 'stone', aoBottom: 0.66
    });
    const matDarkRock = makeMat('mat_elem_dark_rock', 'secondary_trim', {
        color: pal.darkRock, roughness: 0.84, metalness: 0.05, microKind: 'stone', aoBottom: 0.62
    });
    const matMoss = makeMat('mat_elem_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.90, metalness: 0.01, microKind: 'cloth', aoBottom: 0.70
    });
    const matBark = makeMat('mat_elem_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.74, metalness: 0.02, microKind: 'bark'
    });
    const matBronze = makeMat('mat_elem_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.30
    });
    const matCore = makeMat('mat_elem_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.14,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.15] });

    const matRuneDecal = makeCanvasDecal('mat_elem_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.42;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.036;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.76);
        ctx.lineTo(cx + r * 0.62, cy);
        ctx.lineTo(cx, cy + r * 0.76);
        ctx.lineTo(cx - r * 0.62, cy);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.76);
        ctx.lineTo(cx, cy + r * 0.76);
        ctx.moveTo(cx - r * 0.42, cy - r * 0.18);
        ctx.lineTo(cx + r * 0.42, cy - r * 0.18);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.24, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.25 : 0.30,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.30,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moss_granite;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_elem_stone) matByName.mat_elem_stone.color.set(p.stone);
        if (matByName.mat_elem_dark_rock) matByName.mat_elem_dark_rock.color.set(p.darkRock);
        if (matByName.mat_elem_moss) matByName.mat_elem_moss.color.set(p.moss);
        if (matByName.mat_elem_bark) matByName.mat_elem_bark.color.set(p.bark);
        if (matByName.mat_elem_bronze) matByName.mat_elem_bronze.color.set(p.bronze);
        if (matByName.mat_elem_core) {
            matByName.mat_elem_core.color.set(cHex);
            setDayEmissive(matByName.mat_elem_core, cHex, 0.35);
            setNightEmissive(matByName.mat_elem_core, cHex, 1.45);
        }
        if (matByName.mat_elem_rune_decal) {
            setDayEmissive(matByName.mat_elem_rune_decal, cHex, 0.30);
            setNightEmissive(matByName.mat_elem_rune_decal, cHex, 1.25);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5, waistTuck: 0.14
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.078 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.15 * S, Math.max(hipSlice.rz * 2, 0.22 * S), 0.044 * S, 2, 2.3, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matDarkRock));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    // Stone waist tasset plates around pelvis
    const tassetFrontGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.14 * S, 0.14 * S, 0.038 * S, 0.012 * S, 2, 2.2, 0.85)), 0.10);
    const tassetFront = makeMesh('stone_tasset_front', tassetFrontGeo, matStone);
    tassetFront.position.set(0, -0.02 * S, hipSlice.rz + 0.016 * S);
    tassetFront.rotation.x = -0.10;
    trunk.hipsPivot.add(tassetFront);
    tassetFrontGeo.dispose();

    const tassetRearGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.16 * S, 0.13 * S, 0.036 * S, 0.012 * S, 2, 2.2, 0.88)), 0.10);
    const tassetRear = makeMesh('stone_tasset_rear', tassetRearGeo, matStone);
    tassetRear.position.set(0, -0.015 * S, -(hipSlice.rz + 0.014 * S));
    tassetRear.rotation.x = 0.12;
    trunk.hipsPivot.add(tassetRear);
    tassetRearGeo.dispose();

    // Asymmetric hip rune-stone charm (left hip)
    const hipCharmGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 0.85, scaleY: 1.25, scaleZ: 0.72, seed: 17 })), 0.12);
    const hipCharm = makeMesh('hip_rune_charm_l', hipCharmGeo, matCore);
    hipCharm.position.set(hipSlice.rx + 0.022 * S, 0.015 * S, 0.035 * S);
    hipCharm.rotation.set(0.12, 0.22, -0.25);
    trunk.hipsPivot.add(hipCharm);
    hipCharmGeo.dispose();

    // Main sculpted stone torso
    const torsoMesh = markNamedPart(makeMesh('elem_torso_core', torsoSpec.makeTorsoGeo(), matDarkRock));
    trunk.torsoPivot.add(torsoMesh);

    // Layered armor cuirass (Shell 1)
    const chestArmorGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.36, L.torsoH * 0.95, {
        isArmorPlate: true, clearance: 0.012 * S, thickness: 0.026 * S, hemFlare: 0.012 * S
    });
    const chestArmor = markNamedPart(makeMesh('elem_stone_cuirass', chestArmorGeo, matStone));
    chestArmor.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestArmor);
    chestArmorGeo.dispose();

    // Moss shoulder mantle draping upper chest & back (Shell 2)
    const mossMantleGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.72, L.torsoH * 0.97, {
        clearance: 0.014 * S, thickness: 0.014 * S, hemFlare: 0.016 * S
    });
    const mossMantle = markNamedPart(makeMesh('elem_moss_mantle', mossMantleGeo, matMoss));
    mossMantle.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(mossMantle);
    mossMantleGeo.dispose();

    // Root-vine waist belt (Shell 3, overOuterGarment)
    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, 0.13 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('elem_root_belt', beltGeo, matBark)));
    beltGeo.dispose();

    // Bronze rune belt buckle
    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.085 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.072 * S, 0.062 * S, 0.026 * S, 0.010 * S, 2, 2.5);
    const buckle = makeMesh('elem_belt_buckle', buckleGeo, matBronze);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    // Asymmetric twisted root-vine bandolier across chest & back
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.92, 0.78, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.05, 0.008 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.010 * S, strapWidth: 0.046 * S, strapThick: 0.016 * S, inBackMountSpace: false
    });
    const bandolier = markNamedPart(makeMesh('elem_root_bandolier', strapGeo, matBark));
    trunk.torsoPivot.add(bandolier);
    strapGeo.dispose();

    // Standard energy core_pivot mounted at chest center
    const chestFrontPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.67, 0, 0.008 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [
        chestFrontPos[0], trunk.toUpperTorsoY(chestFrontPos[1]), chestFrontPos[2]
    ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 10, spinAxis: 'z' }
    });
    const rCore = 0.056 * S;
    const coreBezelGeo = new THREE.TorusGeometry(rCore * 1.14, 0.014 * S, 8, 16);
    const coreBezel = makeMesh('chest_core_bezel', coreBezelGeo, matBronze);
    coreBezel.position.set(0, 0, -0.004 * S);
    corePivot.add(coreBezel);
    coreBezelGeo.dispose();

    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCore, 0)), 0.15);
    const coreCrystal = markNamedPart(makeMesh('chest_core_crystal', coreCrystalGeo, matCore));
    coreCrystal.scale.set(0.92, 1.18, 0.62);
    coreCrystal.position.set(0, 0, 0.010 * S);
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    // Circular rune medallion plate + canvas decal below core
    const medalPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.44, 0, 0.006 * S);
    const medalGeo = new THREE.CylinderGeometry(0.048 * S, 0.052 * S, 0.022 * S, 16);
    medalGeo.rotateX(Math.PI * 0.5);
    const medalMesh = makeMesh('chest_rune_medallion', medalGeo, matDarkRock);
    medalMesh.position.set(medalPos[0], trunk.toUpperTorsoY(medalPos[1]), medalPos[2]);
    trunk.upperTorsoHost.add(medalMesh);
    medalGeo.dispose();
    mountSurfaceDecal('chest_rune_sigil', medalMesh, matRuneDecal, [0.082 * S, 0.082 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    // Dedicated Back-View Focal Anchor: Dorsal monolith rock plates + mossy hump + crystal shards
    const backRidgePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, Math.PI, -0.008 * S);
    const dorsalRockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.115 * S, {
        wSeg: 9, hSeg: 7, amp: 0.18, scaleX: 1.35, scaleY: 1.12, scaleZ: 0.78, seed: 31
    })), 0.12);
    const dorsalRock = markNamedPart(makeMesh('back_monolith_ridge', dorsalRockGeo, matStone));
    dorsalRock.position.set(0.025 * S, trunk.toUpperTorsoY(backRidgePos[1]), backRidgePos[2] - 0.032 * S);
    dorsalRock.rotation.set(0.18, -0.14, 0.08);
    trunk.upperTorsoHost.add(dorsalRock);
    dorsalRockGeo.dispose();

    const backMossGeo = makeSmoothBlob(0.072 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.85, seed: 44 });
    const backMoss = makeMesh('back_moss_cap', backMossGeo, matMoss);
    backMoss.position.set(0.035 * S, trunk.toUpperTorsoY(backRidgePos[1] + 0.085 * S), backRidgePos[2] - 0.028 * S);
    trunk.upperTorsoHost.add(backMoss);
    backMossGeo.dispose();

    const backCrystalOffsets = [
        { pos: [-0.075 * S, backRidgePos[1] + 0.09 * S, backRidgePos[2] - 0.035 * S], rot: [-0.45, 0.12, 0.36], h: 0.13 * S, r: 0.028 * S },
        { pos: [0.068 * S, backRidgePos[1] + 0.05 * S, backRidgePos[2] - 0.055 * S], rot: [-0.58, -0.18, -0.28], h: 0.10 * S, r: 0.024 * S }
    ];
    for (const [idx, cfg] of backCrystalOffsets.entries()) {
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(cfg.r, cfg.h, 6)), 0.14);
        const shard = makeMesh(`back_crystal_shard_${idx + 1}`, shardGeo, matCore);
        shard.position.set(cfg.pos[0], trunk.toUpperTorsoY(cfg.pos[1]), cfg.pos[2]);
        shard.rotation.set(cfg.rot[0], cfg.rot[1], cfg.rot[2]);
        trunk.upperTorsoHost.add(shard);
        shardGeo.dispose();
    }

    // Neck bridge spanning torsoH - 0.03*S into headPivot + 0.06*S
    const neckGeo = new THREE.CylinderGeometry(0.060 * S, 0.072 * S, 0.115 * S, 10);
    const neckMesh = makeMesh('neck_column', neckGeo, matDarkRock);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.014 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    // Sculpted vinyl-chibi stone head (4.2 head-to-body ratio locked for #5 blind-plug)
    const headMesh = markNamedPart(makeMesh('elem_head', makeVinylHead(L.headH, 20), matStone));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: coreHex, scleraColor: pal.darkRock,
            pupilShape: 'slit', highlightStyle: 'single', showLash: false, showEyelid: true,
            eyelidColor: pal.darkRock, skinMat: matDarkRock
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        // Heavy chiseled stone brow ridge
        const browPt = evalVinylHeadPoint(L.headH, sgn * 22, 16, 0.004 * S);
        const browGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.095 * S, 0.032 * S, 0.036 * S, 0.008 * S, 2, 2.2)), 0.10);
        const brow = makeMesh(`stone_brow_${sgn > 0 ? 'l' : 'r'}`, browGeo, matDarkRock);
        brow.position.set(browPt[0], L.headH * 0.46 + browPt[1], browPt[2]);
        brow.rotation.set(0.14, sgn * 0.24, -sgn * 0.16);
        trunk.headPivot.add(brow);
        browGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matStone, nose: matDarkRock, lip: matDarkRock
    }, {
        headH: L.headH, noseStyle: 'broad_veteran', mouthStyle: 'stoic_line'
    });

    // Mossy stone scalp cap
    const scalpGeo = makeHairCap(L.headH, {
        crownExpand: 1.04, sideExpand: 1.02, backExpand: 1.05, frontCutRatio: 0.34, backCutRatio: -0.22
    });
    const scalpMesh = markNamedPart(makeMesh('head_moss_cap', scalpGeo, matMoss));
    scalpMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(scalpMesh);
    scalpGeo.dispose();

    // Structural headgear/crest knob ('none' | 'crown_shards' | 'moss_horns')
    if (crystalCrest === 'crown_shards') {
        const shardSpecs = [
            { az: 0, el: 74, h: 0.145 * S, r: 0.032 * S, tiltX: -0.18, tiltZ: 0.06 },
            { az: 36, el: 62, h: 0.115 * S, r: 0.026 * S, tiltX: -0.14, tiltZ: -0.34 },
            { az: -34, el: 64, h: 0.125 * S, r: 0.028 * S, tiltX: -0.16, tiltZ: 0.32 },
            { az: 165, el: 58, h: 0.105 * S, r: 0.025 * S, tiltX: -0.52, tiltZ: -0.10 }
        ];
        for (const [idx, sp] of shardSpecs.entries()) {
            const pt = evalVinylHeadPoint(L.headH, sp.az, sp.el, -0.012 * S);
            const sGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(sp.r, sp.h, 6)), 0.15);
            const sMesh = makeMesh(`crown_crystal_${idx + 1}`, sGeo, matCore);
            sMesh.position.set(pt[0], L.headH * 0.46 + pt[1] + sp.h * 0.28, pt[2]);
            sMesh.rotation.set(sp.tiltX, 0, sp.tiltZ);
            trunk.headPivot.add(sMesh);
            sGeo.dispose();
        }
    } else if (crystalCrest === 'moss_horns') {
        for (const sgn of [-1, 1]) {
            const basePt = evalVinylHeadPoint(L.headH, sgn * 56, 36, -0.010 * S);
            const hornPts = [
                [basePt[0], L.headH * 0.46 + basePt[1], basePt[2]],
                [basePt[0] + sgn * 0.075 * S, L.headH * 0.46 + basePt[1] + 0.055 * S, basePt[2] + 0.012 * S],
                [basePt[0] + sgn * 0.125 * S, L.headH * 0.46 + basePt[1] + 0.135 * S, basePt[2] - 0.018 * S],
                [basePt[0] + sgn * 0.095 * S, L.headH * 0.46 + basePt[1] + 0.195 * S, basePt[2] - 0.048 * S]
            ];
            const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(hornPts, [0.036 * S, 0.028 * S, 0.019 * S, 0.007 * S], 10, 7), 0.10);
            trunk.headPivot.add(markNamedPart(makeMesh(`stone_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matDarkRock)));
            hornGeo.dispose();
        }
        const browGemPt = evalVinylHeadPoint(L.headH, 0, 48, 0.006 * S);
        const browGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)), 0.14);
        const browGem = makeMesh('crown_rune_gem', browGemGeo, matCore);
        browGem.position.set(browGemPt[0], L.headH * 0.46 + browGemPt[1], browGemPt[2]);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();
    } else {
        // Minimal weathered crag ridge for 'none'
        const cragPt = evalVinylHeadPoint(L.headH, 180, 62, -0.008 * S);
        const cragGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.055 * S, {
            wSeg: 7, hSeg: 5, amp: 0.16, scaleX: 1.5, scaleY: 0.7, scaleZ: 0.9, seed: 55
        })), 0.10);
        const crag = makeMesh('head_crag_ridge', cragGeo, matDarkRock);
        crag.position.set(cragPt[0], L.headH * 0.46 + cragPt[1], cragPt[2]);
        trunk.headPivot.add(crag);
        cragGeo.dispose();
    }

    // Limbs: Arms, Stone Gauntlets, Mitten Fists & Tiered Boulder Pauldrons
    const armLimitsScale = roleProfile.limitsScale || 0.82;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matDarkRock, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.072 * S, rJoint: 0.060 * S, rEnd: 0.054 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        // Heavy stone forearm gauntlet cuff
        const cuffGeo = makeConformedLimbCuff(arm, {
            clearance: 0.016 * S, flareTop: 0.016 * S, flareBot: 0.010 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`stone_gauntlet_${side}`, cuffGeo, matStone)));
        cuffGeo.dispose();

        // Bronze wrist binding ring
        const wristRingGeo = new THREE.TorusGeometry(0.066 * S, 0.010 * S, 6, 14);
        wristRingGeo.rotateX(Math.PI * 0.5);
        const wristRing = makeMesh(`wrist_ring_${side}`, wristRingGeo, matBronze);
        wristRing.position.set(0, -L.lowerArmLen * 0.72, 0);
        arm.lowerAttachFrame.add(wristRing);
        wristRingGeo.dispose();

        // Right gauntlet asymmetric glowing knuckle crystal
        if (side === 'r') {
            const knuckGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)), 0.14);
            const knuck = makeMesh('gauntlet_crystal_r', knuckGeo, matCore);
            knuck.position.set(-0.064 * S, -L.lowerArmLen * 0.48, 0.024 * S);
            knuck.rotation.set(0.25, 0.35, -0.45);
            arm.lowerAttachFrame.add(knuck);
            knuckGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matStone, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S * 1.12
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 38] } : { z: [-38, 10] }
            });
            const pScale = 0.92 + pauldronsTier * 0.14;
            const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.088 * S * pScale, {
                wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.24, scaleY: 0.88, scaleZ: 1.12, seed: side === 'l' ? 71 : 83
            })), 0.12);
            const pMesh = markNamedPart(makeMesh(`boulder_pauldron_${side}`, boulderGeo, matStone));
            pMesh.position.set(sgn * (0.048 * S * pScale), 0.024 * S, 0);
            pMesh.rotation.set(0.06 * (rand() - 0.5), 0, -sgn * 0.28);
            pPivot.add(pMesh);
            boulderGeo.dispose();

            // Asymmetric moss cap on left boulder pauldron
            if (side === 'l') {
                const pMossGeo = makeSmoothBlob(0.058 * S * pScale, { wSeg: 7, hSeg: 5, amp: 0.14, scaleX: 1.18, scaleY: 0.56, scaleZ: 1.05, seed: 91 });
                const pMoss = makeMesh('pauldron_moss_l', pMossGeo, matMoss);
                pMoss.position.set(0.045 * S * pScale, 0.072 * S * pScale, 0.008 * S);
                pPivot.add(pMoss);
                pMossGeo.dispose();
            }

            if (pauldronsTier >= 3) {
                const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.026 * S, 0.115 * S, 6)), 0.14);
                const spike = makeMesh(`pauldron_crystal_${side}`, spikeGeo, matCore);
                spike.position.set(sgn * (0.068 * S * pScale), 0.095 * S * pScale, -0.015 * S);
                spike.rotation.set(-0.18, 0, -sgn * 0.42);
                pPivot.add(spike);
                spikeGeo.dispose();

                const rivetGeo = makeRoundedBox(0.042 * S, 0.026 * S, 0.026 * S, 0.007 * S, 2, 2.4);
                const rivet = makeMesh(`pauldron_clasp_${side}`, rivetGeo, matBronze);
                rivet.position.set(sgn * (0.024 * S), 0.052 * S, 0.068 * S);
                pPivot.add(rivet);
                rivetGeo.dispose();
            }
        } else {
            const capGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.068 * S, {
                wSeg: 7, hSeg: 5, amp: 0.15, scaleX: 1.12, scaleY: 0.78, scaleZ: 1.05, seed: side === 'l' ? 11 : 19
            })), 0.10);
            const cap = makeMesh(`shoulder_cap_${side}`, capGeo, matStone);
            cap.position.set(sgn * 0.012 * S, 0.015 * S, 0);
            arm.upperAttachFrame.add(cap);
            capGeo.dispose();
        }
    }

    // Legs & Heavy Stone Boots/Greaves (upright lowerBendXDeg: 0 so soles plant flat on y = 0)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matDarkRock, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.078 * S, rJoint: 0.064 * S, rEnd: 0.056 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            lowerBendXDeg: 0,
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const upperSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [Math.round(-36 * armLimitsScale), Math.round(32 * armLimitsScale)], z: side === 'l' ? [-10, 28] : [-28, 10] }
        };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        // Chiseled stone knee guard
        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.088 * S, 0.095 * S, 0.022 * S, 2.2 / Math.max(0.05, 0.088 * S), 1.2 / Math.max(0.05, 0.095 * S), { oval: 0.75 }), 0.10);
        const kneePad = makeMesh(`stone_kneepad_${side}`, kneeGeo, matStone);
        kneePad.position.set(0, -0.022 * S, 0.062 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matStone, sole: matDarkRock, hardware: matBronze
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Standard + Role-Driven Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), -L.torsoD * 0.56], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [hipSlice.rx + 0.025 * S, 0.02 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-(L.shoulderHalfW + 0.02 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.10 * S), 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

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
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}