// Asset: runic_stone_golem | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Runic Stone Golem (1.75m, biped_humanoid, core_pivot, tiered stone pauldrons, 3 headgear silhouettes).

export const meta = {
    id: 'runic_stone_golem',
    name: 'Runic Stone Golem',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'emissive_runes'],
    sceneTags: ['character', 'golem', 'monster', 'fantasy', 'stone', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_moss', options: ['granite_moss', 'obsidian_magma', 'sandstone_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.22, min: 1.04, max: 1.34, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'rune_crown', options: ['rune_crown', 'moss_crest', 'crystal_horns'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Granite Guardian',
            values: { colorway: 'granite_moss', accentColor: '', buildWidth: 1.22, pauldronsTier: 2, headgearStyle: 'rune_crown', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Mossy Sentinel',
            values: { colorway: 'granite_moss', accentColor: '', buildWidth: 1.04, pauldronsTier: 1, headgearStyle: 'moss_crest', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Colossus Titan',
            values: { colorway: 'sandstone_gold', accentColor: '', buildWidth: 1.34, pauldronsTier: 3, headgearStyle: 'crystal_horns', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Magma Awakened',
            values: { colorway: 'obsidian_magma', accentColor: '#FF9E2C', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'rune_crown', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Desert Relic',
            values: { colorway: 'sandstone_gold', accentColor: '#00E5FF', buildWidth: 1.16, pauldronsTier: 2, headgearStyle: 'crystal_horns', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['rune_hammer_heavy', 'ancient_dungeon_obelisk', 'golem_core_crystal', 'mossy_ruin_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeRecessedPanel,
        makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeVinylHead, makeHairCap, evalVinylHeadPoint, mountPivotAtLocal,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_moss', 'obsidian_magma', 'sandstone_gold'], 'granite_moss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.04, 1.34, 1.22);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['rune_crown', 'moss_crest', 'crystal_horns'], 'rune_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        granite_moss: { stone: '#7A828E', darkStone: '#525964', moss: '#3B8C5A', metal: '#B58942', crystal: '#7BE8FF', core: '#00E5FF' },
        obsidian_magma: { stone: '#3E434D', darkStone: '#282C34', moss: '#5C3A2E', metal: '#8E6A46', crystal: '#FFB85C', core: '#FF9E2C' },
        sandstone_gold: { stone: '#C9AD82', darkStone: '#8F734D', moss: '#5A7D4A', metal: '#D4A24C', crystal: '#8FD3F4', core: '#00E5FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.granite_moss;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        headH: 0.41 * S,
        headRx: 0.215 * S,
        headRz: 0.20 * S,
        torsoH: 0.46 * S,
        torsoW: 0.36 * S * buildWidth,
        torsoD: 0.27 * S,
        hipY: 0.66 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.47 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.215 * S * buildWidth,
        upperArmLen: 0.23 * S,
        lowerArmLen: 0.22 * S,
        hipSpreadX: 0.105 * S * buildWidth,
        upperLegLen: 0.31 * S,
        lowerLegLen: 0.30 * S,
        soleH: 0.052 * S,
        rEye: 0.062 * 0.41 * S,
        rCore: 0.044 * S
    });

    const matStone = makeMat('mat_golem_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matDarkStone = makeMat('mat_golem_dark_stone', 'secondary_trim', {
        color: pal.darkStone, roughness: 0.82, metalness: 0.05, microKind: 'stone', weathering: 'subtle'
    });
    const matMoss = makeMat('mat_golem_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_golem_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matCrystal = makeMat('mat_golem_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.18, transparent: true, opacity: 0.88, depthWrite: false
    });
    const matCore = makeMat('mat_golem_core', 'emissive_core', {
        color: coreHex, roughness: 0.10, metalness: 0.12,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_golem_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = pal.darkStone;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.036;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.62);
        ctx.lineTo(cx + r * 0.44, cy);
        ctx.lineTo(cx, cy + r * 0.62);
        ctx.lineTo(cx - r * 0.44, cy);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.38);
        ctx.lineTo(cx, cy + r * 0.38);
        ctx.moveTo(cx - r * 0.24, cy - r * 0.14);
        ctx.lineTo(cx + r * 0.24, cy + r * 0.14);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.42, metalness: 0.22,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_moss;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_golem_stone) matByName.mat_golem_stone.color.set(p.stone);
        if (matByName.mat_golem_dark_stone) matByName.mat_golem_dark_stone.color.set(p.darkStone);
        if (matByName.mat_golem_moss) matByName.mat_golem_moss.color.set(p.moss);
        if (matByName.mat_golem_metal) matByName.mat_golem_metal.color.set(p.metal);
        if (matByName.mat_golem_crystal) matByName.mat_golem_crystal.color.set(p.crystal);
        if (matByName.mat_golem_core) {
            matByName.mat_golem_core.color.set(g);
            setDayEmissive(matByName.mat_golem_core, g, 0.35);
            setNightEmissive(matByName.mat_golem_core, g, 1.45);
        }
        if (matByName.mat_golem_rune_decal) {
            setDayEmissive(matByName.mat_golem_rune_decal, g, 0.22);
            setNightEmissive(matByName.mat_golem_rune_decal, g, 0.95);
        }
    });

    // ---- 1. Tiered Trunk & Pelvis ----
    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5, waistTuck: 0.84, hipFlare: 1.04
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.078 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.22 * S);
    const pelvisWrap = makeMesh('pelvis_wrap', makeRoundedBox(pelvisW, 0.15 * S, pelvisD, 0.036 * S, 2, 2.3, 1.0), matDarkStone);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);

    // Sculpted stone tassets around pelvis (stepped cleanly for zero Z-fighting)
    const frontTasset = makeMesh('tasset_front', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.16 * S, 0.032 * S, 0.008 * S, 2, 2.2, 0.82), 0.12), matStone);
    frontTasset.position.set(0, -0.02 * S, pelvisD * 0.5 + 0.004 * S);
    frontTasset.rotation.x = -0.10;
    trunk.hipsPivot.add(frontTasset);

    const frontTassetMoss = makeMesh('tasset_front_moss', makeRoundedBox(0.08 * S, 0.09 * S, 0.018 * S, 0.006 * S, 2, 2.4), matMoss);
    frontTassetMoss.position.set(0.018 * S, 0.02 * S, pelvisD * 0.5 + 0.018 * S);
    frontTassetMoss.rotation.set(-0.10, 0, 0.08);
    trunk.hipsPivot.add(frontTassetMoss);

    const backTasset = makeMesh('tasset_back', bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.15 * S, 0.030 * S, 0.008 * S, 2, 2.2, 0.86), 0.10), matStone);
    backTasset.position.set(0, -0.015 * S, -(pelvisD * 0.5 + 0.004 * S));
    backTasset.rotation.x = 0.10;
    trunk.hipsPivot.add(backTasset);

    for (const sgn of [-1, 1]) {
        const sideTasset = makeMesh(`tasset_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, 0.13 * S, 0.12 * S, 0.008 * S, 2, 2.2, 0.88), matDarkStone);
        sideTasset.position.set(sgn * (pelvisW * 0.5 + 0.002 * S), -0.005 * S, 0);
        sideTasset.rotation.z = sgn * 0.14;
        trunk.hipsPivot.add(sideTasset);
    }

    // ---- 2. Torso, Stone Cuirass, Belt & Asymmetric Strap ----
    const torsoMesh = markNamedPart(makeMesh('golem_torso', torsoSpec.makeTorsoGeo(), matStone));
    trunk.torsoPivot.add(torsoMesh);

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.40, L.torsoH * 0.94, {
        isArmorPlate: true, clearance: 0.010 * S, thickness: 0.024 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('golem_cuirass', cuirassGeo, matDarkStone));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.14 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('golem_girdle', beltGeo, matMetal)));

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const beltBuckle = makeMesh('golem_belt_buckle', bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.062 * S, 0.026 * S, 0.008 * S, 2, 2.3), 0.14), matMetal);
    beltBuckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(beltBuckle);

    const buckleGem = makeMesh('golem_belt_rune', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), 0.16), matCore, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(buckleGem);

    // Asymmetric right-hip carved rune tablet (-X)
    const hipTabPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, -Math.PI * 0.56, 0.008 * S);
    const hipTablet = markNamedPart(makeMesh('hip_rune_tablet', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.11 * S, 0.088 * S, 0.008 * S, 2, 2.2), 0.12), matStone));
    hipTablet.position.set(hipTabPos[0] - 0.012 * S, hipTabPos[1] - 0.02 * S, hipTabPos[2]);
    hipTablet.rotation.set(0.06, 0.14, -0.14);
    trunk.torsoPivot.add(hipTablet);

    const hipTabBand = makeMesh('hip_tablet_band', makeRoundedBox(0.044 * S, 0.022 * S, 0.096 * S, 0.005 * S, 2, 2.2), matMetal);
    hipTabBand.position.set(hipTabPos[0] - 0.012 * S, hipTabPos[1] + 0.005 * S, hipTabPos[2]);
    hipTabBand.rotation.set(0.06, 0.14, -0.14);
    trunk.torsoPivot.add(hipTabBand);

    // Asymmetric diagonal bronze binding strap (+X shoulder to -X waist)
    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.90, 0.02 * S],
        [-L.torsoW * 0.36, 0.12 * S, 0.02 * S],
        { mode: 'cross_chest', clearance: 0.026 * S, strapWidth: 0.042 * S, strapThick: 0.015 * S, inBackMountSpace: false }
    );
    const chestStrap = markNamedPart(makeMesh('golem_binding_strap', strapGeo, matMetal));
    chestStrap.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestStrap);

    // ---- 3. Chest Runic Core (core_pivot) ----
    const coreY = L.torsoH * 0.65;
    const frontChestPos = torsoSpec.evalOuterSurfaceAt(coreY, 0, 0);
    const coreBezelPts = [
        [0, -0.014 * S], [0.066 * S, -0.014 * S], [0.072 * S, 0.006 * S],
        [0.056 * S, 0.018 * S], [0.042 * S, 0.018 * S], [0.036 * S, 0.002 * S], [0, 0.002 * S]
    ];
    const coreBezel = markNamedPart(makeMesh('chest_core_bezel', makeLatheProfile(coreBezelPts, 8), matMetal));
    coreBezel.rotation.x = Math.PI * 0.5;
    coreBezel.position.set(0, trunk.toUpperTorsoY(coreY), frontChestPos[2] - 0.002 * S);
    trunk.upperTorsoHost.add(coreBezel);

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(coreY), frontChestPos[2] + 0.016 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    });
    const coreCrystal = markNamedPart(makeMesh('chest_core_crystal', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.18), matCore, false));
    coreCrystal.scale.set(0.88, 1.18, 0.72);
    corePivot.add(coreCrystal);

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const claw = makeMesh(`core_claw_${i + 1}`, makeRoundedBox(0.016 * S, 0.028 * S, 0.026 * S, 0.004 * S, 2, 2.2), matMetal);
        claw.position.set(Math.cos(ang) * 0.052 * S, trunk.toUpperTorsoY(coreY) + Math.sin(ang) * 0.052 * S, frontChestPos[2] + 0.012 * S);
        claw.rotation.z = ang - Math.PI * 0.5;
        trunk.upperTorsoHost.add(claw);
    }

    // Asymmetric left-chest moss & quartz cluster (+X)
    const chestMossPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.78, 0.62, 0.002 * S);
    const chestMoss = makeMesh('chest_moss_patch', makeSmoothBlob(0.055 * S, { scaleX: 1.35, scaleY: 0.72, scaleZ: 0.65, amp: 0.14, seed: 11 }), matMoss);
    chestMoss.position.set(chestMossPos[0], trunk.toUpperTorsoY(chestMossPos[1]), chestMossPos[2]);
    chestMoss.rotation.y = 0.45;
    trunk.upperTorsoHost.add(chestMoss);

    // ---- 4. Back Focal Power Obelisk (-Z) ----
    const backY = L.torsoH * 0.60;
    const backSurface = torsoSpec.evalOuterSurfaceAt(backY, Math.PI, 0);
    const obeliskD = 0.068 * S;
    const obeliskZ = backSurface[2] - 0.018 * S;
    const backObelisk = markNamedPart(makeMesh(
        'back_power_obelisk',
        makeRecessedPanel(0.16 * S, 0.24 * S, obeliskD, 0.024 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' }),
        matDarkStone
    ));
    backObelisk.position.set(0, trunk.toUpperTorsoY(backY), obeliskZ);
    trunk.upperTorsoHost.add(backObelisk);

    const backCoreCrystal = makeMesh('back_rune_conduit', bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.13 * S, 0.026 * S, 0.008 * S, 2, 2.2), 0.16), matCore, false);
    backCoreCrystal.position.set(0, trunk.toUpperTorsoY(backY), obeliskZ - obeliskD * 0.5 + 0.018 * S);
    trunk.upperTorsoHost.add(backCoreCrystal);

    for (const yOff of [-0.085 * S, 0.085 * S]) {
        const bracket = makeMesh(`back_bracket_${yOff > 0 ? 'top' : 'bot'}`, makeRoundedBox(0.175 * S, 0.024 * S, 0.054 * S, 0.006 * S, 2, 2.2), matMetal);
        bracket.position.set(0, trunk.toUpperTorsoY(backY) + yOff, obeliskZ + 0.006 * S);
        trunk.upperTorsoHost.add(bracket);
    }

    mountSurfaceDecal('back_rune_seal', backObelisk, matRuneDecal, [0.095 * S, 0.095 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    // ---- 5. Neck, Head, Face & 3 Headgear Silhouettes ----
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.064 * S, 0.072 * S, 0.11 * S, 10), matDarkStone);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const neckCollarPts = [
        [0, 0], [0.118 * S, 0], [0.124 * S, 0.022 * S], [0.106 * S, 0.042 * S], [0.074 * S, 0.042 * S], [0, 0.028 * S]
    ];
    const neckCollar = makeMesh('neck_stone_collar', makeLatheProfile(neckCollarPts, 10), matMetal);
    neckCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.014 * S), 0);
    trunk.upperTorsoHost.add(neckCollar);

    const headMesh = markNamedPart(makeMesh('golem_head', makeVinylHead(L.headH, 20), matStone));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: coreHex, scleraColor: '#1E242E',
            pupilShape: 'slit', highlightStyle: 'single', showLash: false, showEyelid: true,
            eyelidColor: pal.darkStone, skinMat: matDarkStone
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -3, normalOffset: -L.rEye * 0.22
        });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matStone, nose: matDarkStone, lip: matDarkStone
    }, {
        headH: L.headH, noseStyle: 'broad_veteran', mouthStyle: 'stoic_line'
    });

    // Sculpted stone brow ridge, cheek plates & chin keystone (in head-center space)
    const headDecor = makeGroup('head_stone_decor');
    headDecor.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headDecor);

    const browPt = evalVinylHeadPoint(L.headH, 0, 20, 0.008 * S);
    const browRidge = makeMesh('head_brow_ridge', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.046 * S, 0.056 * S, 0.012 * S, 2, 2.2), 0.14), matDarkStone);
    browRidge.position.set(browPt[0], browPt[1], browPt[2] - 0.016 * S);
    browRidge.rotation.set(0.14, 0, -0.04);
    headDecor.add(browRidge);

    const chinPt = evalVinylHeadPoint(L.headH, 0, -60, 0.004 * S);
    const chinKeystone = makeMesh('head_chin_keystone', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.054 * S, 0.052 * S, 0.010 * S, 2, 2.2, 0.86), 0.12), matDarkStone);
    chinKeystone.position.set(chinPt[0], chinPt[1], chinPt[2] - 0.012 * S);
    headDecor.add(chinKeystone);

    for (const sgn of [-1, 1]) {
        const cheekPt = evalVinylHeadPoint(L.headH, sgn * 64, -18, 0.004 * S);
        const cheekPlate = makeMesh(`head_cheek_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.042 * S, 0.095 * S, 0.075 * S, 0.010 * S, 2, 2.2), matDarkStone);
        cheekPlate.position.set(cheekPt[0] - sgn * 0.012 * S, cheekPt[1], cheekPt[2]);
        cheekPlate.rotation.y = sgn * 0.35;
        headDecor.add(cheekPlate);
    }

    // Headgear structure knob: 3 distinct silhouettes (all elevationDeg >= 48° at front)
    if (headgearStyle === 'rune_crown') {
        const crownSpecs = [
            { az: 0, el: 54, w: 0.072 * S, h: 0.105 * S, d: 0.048 * S, tiltX: -0.18, tiltZ: 0.04 },
            { az: 54, el: 56, w: 0.062 * S, h: 0.092 * S, d: 0.044 * S, tiltX: -0.10, tiltZ: -0.22 },
            { az: -54, el: 56, w: 0.062 * S, h: 0.086 * S, d: 0.044 * S, tiltX: -0.10, tiltZ: 0.24 },
            { az: 130, el: 58, w: 0.068 * S, h: 0.096 * S, d: 0.046 * S, tiltX: 0.20, tiltZ: -0.16 },
            { az: -130, el: 58, w: 0.068 * S, h: 0.096 * S, d: 0.046 * S, tiltX: 0.20, tiltZ: 0.16 }
        ];
        crownSpecs.forEach((sp, idx) => {
            const pt = evalVinylHeadPoint(L.headH, sp.az, sp.el, -0.010 * S);
            const stone = makeMesh(`crown_monolith_${idx + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(sp.w, sp.h, sp.d, 0.010 * S, 2, 2.1, 0.78), 0.14), matDarkStone);
            stone.position.set(pt[0], pt[1] + sp.h * 0.22, pt[2]);
            stone.rotation.set(sp.tiltX, (sp.az * Math.PI) / 180, sp.tiltZ);
            headDecor.add(stone);
        });
        const crownGemPt = evalVinylHeadPoint(L.headH, 0, 50, 0.016 * S);
        const crownGem = makeMesh('crown_forehead_rune', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)), 0.18), matCore, false);
        crownGem.position.set(crownGemPt[0], crownGemPt[1], crownGemPt[2]);
        crownGem.scale.set(0.85, 1.3, 0.7);
        headDecor.add(crownGem);
    } else if (headgearStyle === 'moss_crest') {
        const mossCap = makeMesh('head_moss_cap', makeHairCap(L.headH, {
            crownExpand: 1.08, sideExpand: 1.05, backExpand: 1.07, frontCutRatio: 0.44, backCutRatio: -0.30
        }), matMoss);
        headDecor.add(mossCap);
        const tuftCoords = [
            [0, 78, 0.072 * S], [42, 66, 0.060 * S], [-48, 64, 0.056 * S], [140, 62, 0.066 * S], [-140, 60, 0.062 * S]
        ];
        tuftCoords.forEach(([az, el, rad], idx) => {
            const pt = evalVinylHeadPoint(L.headH, az, el, 0.008 * S);
            const tuft = makeMesh(`moss_tuft_${idx + 1}`, makeSmoothBlob(rad, { scaleX: 1.25, scaleY: 0.75, scaleZ: 1.15, amp: 0.16, seed: 30 + idx }), matMoss);
            tuft.position.set(pt[0], pt[1], pt[2]);
            headDecor.add(tuft);
        });
        const sproutPt = evalVinylHeadPoint(L.headH, 28, 72, 0.018 * S);
        const sprout = makeMesh('moss_crystal_sprout', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)), 0.16), matCrystal, false);
        sprout.position.set(sproutPt[0], sproutPt[1] + 0.025 * S, sproutPt[2]);
        sprout.scale.set(0.65, 1.65, 0.65);
        sprout.rotation.set(-0.18, 0.25, -0.26);
        headDecor.add(sprout);
    } else {
        for (const sgn of [-1, 1]) {
            const hornPt = evalVinylHeadPoint(L.headH, sgn * 50, 48, -0.008 * S);
            const hornH = (sgn > 0 ? 0.17 : 0.145) * S;
            const hornBase = makeMesh(`horn_collar_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.032 * S, 0.038 * S, 0.032 * S, 8), matMetal);
            hornBase.position.set(hornPt[0], hornPt[1], hornPt[2]);
            hornBase.rotation.set(-0.25, 0, -sgn * 0.55);
            headDecor.add(hornBase);

            const hornGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.034 * S, hornH, 6)), 0.18);
            const hornMesh = makeMesh(`crystal_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matCrystal, false);
            hornMesh.position.set(hornPt[0] + sgn * 0.038 * S, hornPt[1] + hornH * 0.42, hornPt[2] - 0.018 * S);
            hornMesh.rotation.set(-0.25, 0, -sgn * 0.55);
            headDecor.add(hornMesh);
        }
        [56, 72, 84].forEach((el, idx) => {
            const pt = evalVinylHeadPoint(L.headH, 180, el, -0.006 * S);
            const spine = makeMesh(`crown_crystal_spine_${idx + 1}`, bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.024 * S, (0.09 - idx * 0.01) * S, 5)), 0.16), matCore, false);
            spine.position.set(pt[0], pt[1] + 0.025 * S, pt[2] - 0.012 * S);
            spine.rotation.x = -0.65 + idx * 0.22;
            headDecor.add(spine);
        });
    }

    // ---- 6. Arms, Vambraces, Mitten Hands & Tiered Pauldrons ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matStone, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.072 * S, rJoint: 0.062 * S, rEnd: 0.058 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const vambrace = makeMesh(`vambrace_${side}`, makeConformedLimbCuff(arm, {
            clearance: 0.015 * S, flareTop: 0.014 * S, flareBot: 0.018 * S
        }), matDarkStone);
        arm.lowerAttachFrame.add(vambrace);

        const wristRing = makeMesh(`wrist_band_${side}`, new THREE.CylinderGeometry(0.078 * S, 0.078 * S, 0.026 * S, 10), matMetal);
        wristRing.position.set(0, -L.lowerArmLen * 0.78, 0);
        arm.lowerAttachFrame.add(wristRing);

        const knucklePlate = makeMesh(`knuckle_guard_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.095 * S, 0.088 * S, 0.010 * S, 2, 2.2), 0.14), matStone);
        knucklePlate.position.set(sgn * 0.064 * S, -L.lowerArmLen * 0.52, 0.012 * S);
        arm.lowerAttachFrame.add(knucklePlate);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matStone, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S * 1.12
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const stud = makeMesh(`shoulder_stud_${side}`, makeRoundedBox(0.068 * S, 0.036 * S, 0.086 * S, 0.008 * S, 2, 2.2), matMetal);
            stud.position.set(sgn * (L.shoulderHalfW - 0.018 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.052 * S), 0);
            stud.rotation.z = -sgn * 0.25;
            trunk.upperTorsoHost.add(stud);
        } else {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
                }
            );
            const pW = 0.145 * S * (0.90 + pauldronsTier * 0.10);
            const pH = 0.155 * S * (0.92 + pauldronsTier * 0.08);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.036 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.68 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matStone));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.026 * S, 0);
            pPivot.add(pMesh);

            const pTrim = makeMesh(`pauldron_band_${side}`, makeRoundedBox(pW * 0.82, 0.022 * S, 0.038 * S, 0.006 * S, 2, 2.2), matMetal);
            pTrim.position.set(sgn * (pW * 0.38), 0.052 * S, 0);
            pTrim.rotation.z = -sgn * 0.44;
            pPivot.add(pTrim);

            if (pauldronsTier >= 3) {
                const upperSlab = makeMesh(`pauldron_slab_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.058 * S, 0.115 * S, 0.012 * S, 2, 2.1, 0.85), 0.14), matDarkStone);
                upperSlab.position.set(sgn * (pW * 0.24), 0.072 * S, -0.004 * S);
                upperSlab.rotation.set((rand() - 0.5) * 0.06, 0, -sgn * 0.32);
                pPivot.add(upperSlab);

                const pRune = makeMesh(`pauldron_rune_${side}`, bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), 0.18), matCore, false);
                pRune.position.set(sgn * (pW * 0.48), 0.054 * S, 0.036 * S);
                pPivot.add(pRune);

                // Asymmetric quartz crystal cluster on left pauldron (+X)
                if (side === 'l') {
                    for (let c = 0; c < 2; c++) {
                        const cH = (0.105 - c * 0.028) * S;
                        const shard = makeMesh(`pauldron_crystal_${c + 1}`, bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.024 * S, cH, 5)), 0.16), matCrystal, false);
                        shard.position.set(0.048 * S + c * 0.032 * S, 0.098 * S - c * 0.012 * S, -0.024 * S + c * 0.028 * S);
                        shard.rotation.set(-0.22 + c * 0.18, 0.3 * c, -0.35 - c * 0.22);
                        pPivot.add(shard);
                    }
                }
            }
        }
    }

    // ---- 7. Heavy Stone Legs, Knee Guards & Boots ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matStone, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.078 * S, rJoint: 0.066 * S, rEnd: 0.060 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        // Tighten heavy stone leg gait limits by ~30%
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: { x: [-26, 26], z: [-18, 18] } });
        registerJoint(leg.lowerBone, { ...leg.jointSpecs.lower, limitsDeg: { x: [0, 95] } });

        const kneeGuard = makeMesh(`knee_guard_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.088 * S, 0.048 * S, 0.012 * S, 2, 2.2, 0.86), 0.14), matDarkStone);
        kneeGuard.position.set(0, 0.015 * S, 0.062 * S);
        leg.lowerAttachFrame.add(kneeGuard);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matDarkStone, sole: matMetal, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // ---- 8. Mandatory & Role Sockets + Collider ----
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(backY), obeliskZ - obeliskD * 0.5 - 0.004 * S], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.52, 0.04 * S, 0.04 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-(L.shoulderHalfW + 0.02 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.10 * S), 0], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_golem_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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