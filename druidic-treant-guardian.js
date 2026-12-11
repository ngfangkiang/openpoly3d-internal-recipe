// Asset: druidic_treant_guardian | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Druidic Treant-Kin Guardian with multi-tier living bark pauldrons, heartwood core, and 3 headgear silhouettes.

export const meta = {
    id: 'druidic_treant_guardian',
    name: 'Druidic Treant-Kin Guardian with Bark Pauldrons',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'articulated_pauldrons'],
    sceneTags: ['character', 'druid', 'treant', 'guardian', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ancient_oak', options: ['ancient_oak', 'autumn_birch', 'elder_willow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.94, max: 1.26, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'antler_crown', options: ['antler_crown', 'moss_hood', 'bark_crest'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ancient Oak Guardian',
            values: { colorway: 'ancient_oak', accentColor: '', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'antler_crown', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Sapling Warden',
            values: { colorway: 'elder_willow', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'bark_crest', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Elder Grove Colossus',
            values: { colorway: 'ancient_oak', accentColor: '#FF9E2C', buildWidth: 1.26, pauldronsTier: 3, headgearStyle: 'antler_crown', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Bioluminescent Sentinel',
            values: { colorway: 'elder_willow', accentColor: '#00E5FF', buildWidth: 1.12, pauldronsTier: 3, headgearStyle: 'moss_hood', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Autumn Birch Druid',
            values: { colorway: 'autumn_birch', accentColor: '#FF9E2C', buildWidth: 1.02, pauldronsTier: 2, headgearStyle: 'moss_hood', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['druidic_root_staff', 'living_bark_kite_shield', 'forest_waystone_shrine', 'mossy_treant_sapling_pet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, makeHoodShell, makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildStylizedEye,
        buildHumanoidFacialFeatures, makeSkinnedLimb, makeConformedLimbCuff,
        buildVinylMittenHand, buildStylizedBoot, buildHumanoidScarf, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ancient_oak', 'autumn_birch', 'elder_willow'], 'ancient_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.26, 1.12);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['antler_crown', 'moss_hood', 'bark_crest'], 'antler_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        ancient_oak: {
            bark: '#6E4B2F', barkDark: '#462E1D', heartwood: '#D9B48F', moss: '#3B7D49',
            leafLight: '#66A84E', stone: '#76808A', bronze: '#C89B4B', glow: '#4EF2A1'
        },
        autumn_birch: {
            bark: '#B8A692', barkDark: '#5A4435', heartwood: '#E8CFAF', moss: '#B85A34',
            leafLight: '#D98936', stone: '#7C7A76', bronze: '#D4A24C', glow: '#FF9E2C'
        },
        elder_willow: {
            bark: '#4D554B', barkDark: '#2E3631', heartwood: '#C2CBB8', moss: '#2E6F5E',
            leafLight: '#4CA382', stone: '#616E78', bronze: '#A8B29A', glow: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.ancient_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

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
        upperArmLen: 0.23 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.10 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.046 * S
    });

    const matBark = makeMat('mat_treant_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.78, metalness: 0.02, microKind: 'bark', aoBottom: 0.68
    });
    const matBarkDark = makeMat('mat_treant_bark_dark', 'secondary_trim', {
        color: pal.barkDark, roughness: 0.72, metalness: 0.03, microKind: 'leather', aoBottom: 0.65
    });
    const matHeartwood = makeMat('mat_treant_heartwood', 'organic_skin', {
        color: pal.heartwood, roughness: 0.46, metalness: 0.02, aoMode: 'warm'
    });
    const matMoss = makeMat('mat_treant_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matLeaf = makeMat('mat_treant_leaf', 'primary_surface', {
        color: pal.leafLight, roughness: 0.82, metalness: 0.01
    });
    const matStone = makeMat('mat_treant_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matBronze = makeMat('mat_treant_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.32
    });
    const matGlow = makeMat('mat_treant_sap_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_treant_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = Math.max(4, w * 0.035);
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = Math.max(3, w * 0.028);
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3 - Math.PI * 0.5;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.quadraticCurveTo(
                cx + Math.cos(ang + 0.65) * rOuter * 0.55,
                cy + Math.sin(ang + 0.65) * rOuter * 0.55,
                cx + Math.cos(ang) * rOuter * 0.82,
                cy + Math.sin(ang) * rOuter * 0.82
            );
            ctx.stroke();
        }
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.08, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ancient_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_treant_bark) matByName.mat_treant_bark.color.set(p.bark);
        if (matByName.mat_treant_bark_dark) matByName.mat_treant_bark_dark.color.set(p.barkDark);
        if (matByName.mat_treant_heartwood) matByName.mat_treant_heartwood.color.set(p.heartwood);
        if (matByName.mat_treant_moss) matByName.mat_treant_moss.color.set(p.moss);
        if (matByName.mat_treant_leaf) matByName.mat_treant_leaf.color.set(p.leafLight);
        if (matByName.mat_treant_stone) matByName.mat_treant_stone.color.set(p.stone);
        if (matByName.mat_treant_bronze) matByName.mat_treant_bronze.color.set(p.bronze);
        if (matByName.mat_treant_sap_glow) {
            matByName.mat_treant_sap_glow.color.set(g);
            setDayEmissive(matByName.mat_treant_sap_glow, g, 0.28);
            setNightEmissive(matByName.mat_treant_sap_glow, g, 1.45);
        }
        if (matByName.mat_treant_rune_decal) {
            setDayEmissive(matByName.mat_treant_rune_decal, g, 0.22);
            setNightEmissive(matByName.mat_treant_rune_decal, g, 1.25);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_root_wrap', pelvisGeo, matBarkDark);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const frontFauldGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.16 * S * buildWidth, 0.17 * S, 0.022 * S, 2.6, 0.9, { oval: 0.45 }), 0.10);
    const frontFauld = makeMesh('fauld_bark_front', frontFauldGeo, matBark);
    frontFauld.position.set(0, -0.025 * S, pelvisD * 0.5 + 0.012 * S);
    frontFauld.rotation.x = -0.14;
    trunk.hipsPivot.add(frontFauld);
    frontFauldGeo.dispose();

    const backFauldGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.18 * S * buildWidth, 0.18 * S, 0.020 * S, 2.4, 0.8, { oval: 0.5 }), 0.09);
    const backFauld = makeMesh('fauld_bark_back', backFauldGeo, matMoss);
    backFauld.position.set(0, -0.03 * S, -(pelvisD * 0.5 + 0.012 * S));
    backFauld.rotation.set(0.16, Math.PI, 0);
    trunk.hipsPivot.add(backFauld);
    backFauldGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('treant_torso_core', torsoSpec.makeTorsoGeo(), matHeartwood));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('druid_moss_tunic', tunicGeo, matMoss)));
    tunicGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.93, {
        isArmorPlate: true, clearance: 0.009 * S, thickness: 0.020 * S
    }), 0.10);
    const cuirassMesh = markNamedPart(makeMesh('bark_chest_cuirass', cuirassGeo, matBark));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('root_waist_belt', beltGeo, matBarkDark)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.003 * S);
    const buckleGeo = makeRoundedBox(0.068 * S, 0.056 * S, 0.024 * S, 0.012 * S, 2, 2.5);
    const buckleMesh = makeMesh('belt_bronze_buckle', buckleGeo, matBronze);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
    const buckleGem = makeMesh('belt_sap_gem', buckleGemGeo, matGlow, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.011 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, Math.PI * 0.44, 0.014 * S);
    const pouchGeo = makeRoundedBox(0.064 * S, 0.088 * S, 0.048 * S, 0.016 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('herb_pouch_l', pouchGeo, matBarkDark));
    pouchMesh.position.set(pouchPos[0], pouchPos[1] - 0.02 * S, pouchPos[2]);
    pouchMesh.rotation.set(0, Math.PI * 0.44, 0.12);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClasp = makeMesh('herb_pouch_clasp', makeRoundedBox(0.022 * S, 0.018 * S, 0.014 * S, 0.005 * S, 2, 2.4), matBronze, false);
    pouchClasp.position.set(pouchPos[0] + 0.026 * S, pouchPos[1] - 0.005 * S, pouchPos[2] + 0.005 * S);
    trunk.torsoPivot.add(pouchClasp);

    const totemPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, -Math.PI * 0.44, 0.012 * S);
    const acornGeo = makeLatheProfile([
        [0, -0.042 * S], [0.014 * S, -0.028 * S], [0.024 * S, -0.004 * S],
        [0.026 * S, 0.012 * S], [0.029 * S, 0.018 * S], [0.016 * S, 0.032 * S], [0, 0.036 * S]
    ], 12);
    const acornMesh = makeMesh('hip_acorn_totem_r', acornGeo, matBronze);
    acornMesh.position.set(totemPos[0], totemPos[1] - 0.032 * S, totemPos[2]);
    acornMesh.rotation.z = -0.14;
    trunk.torsoPivot.add(acornMesh);
    acornGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.42, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.82, 0.008 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.014 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('vine_bandolier_strap', bandolierGeo, matBarkDark)));
    bandolierGeo.dispose();

    const chestCorePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.006 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [
        chestCorePos[0], trunk.toUpperTorsoY(chestCorePos[1]), chestCorePos[2]
    ], { role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] } });

    const ringGeo = makeLatheProfile([
        [0, -0.012 * S], [0.048 * S, -0.012 * S], [0.056 * S, 0], [0.048 * S, 0.014 * S], [0, 0.014 * S]
    ], 16);
    const ringMesh = markNamedPart(makeMesh('chest_waystone_ring', ringGeo, matStone));
    ringMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(ringMesh);
    ringGeo.dispose();

    mountSurfaceDecal('chest_rune_sigil', ringMesh, matRuneDecal, [0.082 * S, 0.082 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const sapCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)), 0.16);
    const sapCoreMesh = makeMesh('chest_sap_crystal', sapCoreGeo, matGlow, false);
    sapCoreMesh.scale.set(0.85, 1.25, 0.65);
    sapCoreMesh.position.set(0, 0, 0.018 * S);
    corePivot.add(sapCoreMesh);
    sapCoreGeo.dispose();

    const backSpineTop = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.86, Math.PI, 0.008 * S);
    const backSpineMid = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.56, Math.PI, 0.018 * S);
    const backSpineBot = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.24, Math.PI, 0.006 * S);
    const spineGeo = makeTaperedTube([
        [backSpineBot[0], trunk.toUpperTorsoY(backSpineBot[1]), backSpineBot[2]],
        [backSpineMid[0], trunk.toUpperTorsoY(backSpineMid[1]), backSpineMid[2] - 0.022 * S],
        [backSpineTop[0], trunk.toUpperTorsoY(backSpineTop[1]), backSpineTop[2] - 0.008 * S]
    ], [0.022 * S, 0.036 * S, 0.024 * S], 12, 8);
    trunk.upperTorsoHost.add(markNamedPart(makeMesh('dorsal_root_ridge', spineGeo, matBark)));
    spineGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const yF = L.torsoH * (0.38 + i * 0.18);
        const bp = torsoSpec.evalOuterSurfaceAt(yF, Math.PI, 0.024 * S);
        const nodeGeo = makeFaceted(new THREE.OctahedronGeometry((0.015 - i * 0.0015) * S, 0));
        const nodeMesh = makeMesh(`dorsal_sap_node_${i}`, nodeGeo, matGlow, false);
        nodeMesh.position.set(bp[0], trunk.toUpperTorsoY(bp[1]), bp[2] - 0.014 * S);
        trunk.upperTorsoHost.add(nodeMesh);
        nodeGeo.dispose();
    }

    const neckGeo = new THREE.CylinderGeometry(0.058 * S, 0.068 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matHeartwood);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, -0.022 * S], [0.078 * S, -0.022 * S], [0.096 * S, 0.004 * S],
        [0.088 * S, 0.026 * S], [0.066 * S, 0.026 * S], [0, 0.018 * S]
    ], 16);
    const collarMesh = makeMesh('vine_neck_collar', collarGeo, matBarkDark);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.008 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('treant_head', makeVinylHead(L.headH, 20), matHeartwood));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: glowHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.heartwood, skinMat: matHeartwood
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const browPt = evalVinylHeadPoint(L.headH, sgn * 21, 12, 0.006 * S);
        const browGeo = makeRoundedBox(0.072 * S, 0.022 * S, 0.022 * S, 0.008 * S, 2, 2.3);
        const browMesh = makeMesh(`bark_brow_${sgn > 0 ? 'l' : 'r'}`, browGeo, matBark);
        browMesh.position.set(browPt[0], L.headH * 0.46 + browPt[1], browPt[2]);
        browMesh.rotation.set(0.08, sgn * 0.34, -sgn * 0.14);
        trunk.headPivot.add(browMesh);
        browGeo.dispose();

        const earBase = evalVinylHeadPoint(L.headH, sgn * 88, -4, -0.012 * S);
        const earGeo = makeTaperedTube([
            [0, 0, 0], [sgn * 0.055 * S, 0.020 * S, -0.022 * S], [sgn * 0.105 * S, 0.048 * S, -0.045 * S]
        ], [0.022 * S, 0.014 * S, 0.004 * S], 8, 6, { profile: 'blade_lock', widthHint: [0, 1, 0] });
        const earMesh = makeMesh(`wood_ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, matBark);
        earMesh.position.set(earBase[0], L.headH * 0.46 + earBase[1], earBase[2]);
        trunk.headPivot.add(earMesh);
        earGeo.dispose();
    }

    const chinPt = evalVinylHeadPoint(L.headH, 0, -48, 0.006 * S);
    const beardGeo = makeSmoothBlob(0.072 * S, { scaleX: 1.28, scaleY: 1.05, scaleZ: 0.72, amp: 0.14, freq: 3.8, seed: 17 });
    const beardMesh = markNamedPart(makeMesh('moss_chin_beard', beardGeo, matMoss));
    beardMesh.position.set(chinPt[0], L.headH * 0.46 + chinPt[1] - 0.028 * S, chinPt[2] + 0.008 * S);
    trunk.headPivot.add(beardMesh);
    beardGeo.dispose();

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matHeartwood }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle === 'none' ? 'broad_veteran' : roleProfile.noseStyle,
        mouthStyle: 'stoic_line',
        extraFeatureMeshes: [{ mesh: beardMesh, partRole: 'beard' }]
    });

    if (headgearStyle === 'antler_crown') {
        const crownRingGeo = makeLatheProfile([
            [0, -0.018 * S], [L.headRx * 0.98, -0.018 * S], [L.headRx * 1.05, 0],
            [L.headRx * 0.99, 0.022 * S], [0, 0.022 * S]
        ], 20);
        const crownRing = markNamedPart(makeMesh('bark_antler_circlet', crownRingGeo, matBark));
        crownRing.position.set(0, L.headH * 0.74, -0.004 * S);
        trunk.headPivot.add(crownRing);
        crownRingGeo.dispose();

        const browSeedPt = evalVinylHeadPoint(L.headH, 0, 36, 0.018 * S);
        const browSeedGeo = makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0));
        const browSeed = makeMesh('crown_sap_gem', browSeedGeo, matGlow, false);
        browSeed.position.set(browSeedPt[0], L.headH * 0.46 + browSeedPt[1], browSeedPt[2]);
        trunk.headPivot.add(browSeed);
        browSeedGeo.dispose();

        for (const sgn of [-1, 1]) {
            const asymScale = sgn > 0 ? 1.12 : 0.94;
            const rootPt = evalVinylHeadPoint(L.headH, sgn * 44, 56, -0.010 * S);
            const mainBough = makeTaperedTube([
                [0, 0, 0],
                [sgn * 0.08 * S * asymScale, 0.11 * S * asymScale, -0.02 * S],
                [sgn * 0.17 * S * asymScale, 0.22 * S * asymScale, -0.04 * S],
                [sgn * 0.21 * S * asymScale, 0.30 * S * asymScale, -0.01 * S]
            ], [0.024 * S, 0.018 * S, 0.012 * S, 0.005 * S], 12, 7);
            const boughMesh = markNamedPart(makeMesh(`antler_main_${sgn > 0 ? 'l' : 'r'}`, mainBough, matBark));
            boughMesh.position.set(rootPt[0], L.headH * 0.46 + rootPt[1], rootPt[2]);
            trunk.headPivot.add(boughMesh);
            mainBough.dispose();

            const tineGeo = makeTaperedTube([
                [sgn * 0.08 * S * asymScale, 0.11 * S * asymScale, -0.02 * S],
                [sgn * 0.06 * S * asymScale, 0.20 * S * asymScale, 0.03 * S],
                [sgn * 0.08 * S * asymScale, 0.26 * S * asymScale, 0.06 * S]
            ], [0.014 * S, 0.009 * S, 0.004 * S], 8, 6);
            const tineMesh = makeMesh(`antler_tine_${sgn > 0 ? 'l' : 'r'}`, tineGeo, matBark);
            tineMesh.position.copy(boughMesh.position);
            trunk.headPivot.add(tineMesh);
            tineGeo.dispose();

            const leafClumpGeo = makeSmoothBlob(0.036 * S * asymScale, { scaleX: 1.3, scaleY: 0.85, scaleZ: 1.0, amp: 0.18, seed: sgn > 0 ? 31 : 47 });
            const leafClump = makeMesh(`antler_foliage_${sgn > 0 ? 'l' : 'r'}`, leafClumpGeo, matLeaf);
            leafClump.position.set(
                rootPt[0] + sgn * 0.15 * S * asymScale,
                L.headH * 0.46 + rootPt[1] + 0.20 * S * asymScale,
                rootPt[2] - 0.03 * S
            );
            trunk.headPivot.add(leafClump);
            leafClumpGeo.dispose();
        }
    } else if (headgearStyle === 'moss_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', expand: 1.12, browOverhang: 0.04, tailLength: 0.34, foldAmp: 0.012
        });
        const hoodMesh = markNamedPart(makeMesh('druid_moss_hood', hoodGeo, matMoss));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const sprigPt = evalVinylHeadPoint(L.headH, 52, 54, 0.022 * S);
        const sprigGeo = makeTaperedTube([
            [0, 0, 0], [0.05 * S, 0.06 * S, 0.01 * S], [0.08 * S, 0.11 * S, 0.02 * S]
        ], [0.012 * S, 0.008 * S, 0.004 * S], 8, 6);
        const sprigMesh = makeMesh('hood_sprout_twig', sprigGeo, matBark);
        sprigMesh.position.set(sprigPt[0], L.headH * 0.46 + sprigPt[1], sprigPt[2]);
        trunk.headPivot.add(sprigMesh);
        sprigGeo.dispose();

        const budGeo = makeSmoothBlob(0.028 * S, { scaleX: 1.25, scaleY: 0.9, scaleZ: 0.9, amp: 0.15, seed: 53 });
        const budMesh = makeMesh('hood_sprout_leaf', budGeo, matLeaf);
        budMesh.position.set(sprigPt[0] + 0.075 * S, L.headH * 0.46 + sprigPt[1] + 0.105 * S, sprigPt[2] + 0.02 * S);
        trunk.headPivot.add(budMesh);
        budGeo.dispose();
    } else {
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, {
            style: 'open_face', expand: 1.09, faceOpenHalfWDeg: 56, crownRidge: 0.036, browPeak: 0.028, napeFlare: 0.03
        }), 0.10);
        const helmMesh = markNamedPart(makeMesh('bark_crest_helm', helmGeo, matBark));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const crestPt = evalVinylHeadPoint(L.headH, 180, 68, 0.024 * S);
        const crestTop = evalVinylHeadPoint(L.headH, 0, 82, 0.024 * S);
        const crestGeo = makeTaperedTube([
            [crestTop[0], L.headH * 0.46 + crestTop[1], crestTop[2]],
            [0, L.headH * 0.98, -0.02 * S],
            [crestPt[0], L.headH * 0.46 + crestPt[1], crestPt[2] - 0.03 * S]
        ], [0.024 * S, 0.032 * S, 0.018 * S], 10, 6, { profile: 'blade_lock', widthHint: [1, 0, 0] });
        trunk.headPivot.add(makeMesh('bark_helm_crest_fin', crestGeo, matLeaf));
        crestGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matBark, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.062 * S, rJoint: 0.052 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, {
            clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
        }), 0.10);
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bark_bracer_${side}`, bracerGeo, matBarkDark)));
        bracerGeo.dispose();

        const bracerBandGeo = new THREE.TorusGeometry(0.056 * S, 0.008 * S, 6, 14);
        const bracerBand = makeMesh(`bracer_bronze_band_${side}`, bracerBandGeo, matBronze);
        bracerBand.rotation.x = Math.PI * 0.5;
        bracerBand.position.set(0, -L.lowerArmLen * 0.48, 0);
        arm.lowerAttachFrame.add(bracerBand);
        bracerBandGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matHeartwood, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        const pauldronAnchorY = trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S);
        const pauldronHost = pauldronsTier >= 2
            ? mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.018 * S), pauldronAnchorY, 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            })
            : trunk.upperTorsoHost;

        const baseOffX = pauldronsTier >= 2 ? 0 : sgn * (L.shoulderHalfW - 0.018 * S);
        const baseOffY = pauldronsTier >= 2 ? 0 : pauldronAnchorY;
        const pScale = 0.86 + pauldronsTier * 0.16;
        const pW = 0.145 * S * pScale;
        const pH = 0.16 * S * pScale;

        const mainPlateGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.026 * S, 2.6 / Math.max(0.06, pW), 1.6 / Math.max(0.06, pH), { oval: 0.72 }), 0.14);
        const mainPlate = markNamedPart(makeMesh(`bark_pauldron_main_${side}`, mainPlateGeo, matBark));
        mainPlate.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
        mainPlate.position.set(baseOffX + sgn * (pW * 0.34), baseOffY + 0.024 * S, 0);
        pauldronHost.add(mainPlate);
        mainPlateGeo.dispose();

        const rimMossGeo = makeSmoothBlob(0.042 * S * pScale, { scaleX: 1.35, scaleY: 0.65, scaleZ: 1.15, amp: 0.16, seed: side === 'l' ? 11 : 23 });
        const rimMoss = makeMesh(`pauldron_moss_cap_${side}`, rimMossGeo, matMoss);
        rimMoss.position.set(baseOffX + sgn * (pW * 0.24), baseOffY + 0.052 * S * pScale, -0.008 * S);
        rimMoss.rotation.z = -sgn * 0.32;
        pauldronHost.add(rimMoss);
        rimMossGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
        const rivetMesh = makeMesh(`pauldron_rivet_${side}`, rivetGeo, matBronze, false);
        rivetMesh.position.set(baseOffX + sgn * (pW * 0.14), baseOffY + 0.046 * S * pScale, 0.056 * S * pScale);
        pauldronHost.add(rivetMesh);
        rivetGeo.dispose();

        if (pauldronsTier >= 2) {
            const lowerPlateGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.86, pH * 0.76, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.5 / Math.max(0.05, pH), { oval: 0.68 }), 0.12);
            const lowerPlate = makeMesh(`bark_pauldron_lower_${side}`, lowerPlateGeo, matBarkDark);
            lowerPlate.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.72);
            lowerPlate.position.set(sgn * (pW * 0.56), -0.024 * S, 0);
            pauldronHost.add(lowerPlate);
            lowerPlateGeo.dispose();

            if (side === 'l') {
                const twigGeo = makeTaperedTube([
                    [0.04 * S, 0.04 * S, -0.01 * S],
                    [0.10 * S, 0.12 * S, -0.02 * S],
                    [0.14 * S, 0.18 * S, 0.01 * S]
                ], [0.016 * S, 0.011 * S, 0.005 * S], 8, 6);
                pauldronHost.add(makeMesh('pauldron_l_sprout_bough', twigGeo, matBark));
                twigGeo.dispose();

                const leafTuftGeo = makeSmoothBlob(0.042 * S, { scaleX: 1.25, scaleY: 0.85, scaleZ: 1.0, amp: 0.18, seed: 71 });
                const leafTuft = makeMesh('pauldron_l_sprout_leaves', leafTuftGeo, matLeaf);
                leafTuft.position.set(0.135 * S, 0.175 * S, 0.008 * S);
                pauldronHost.add(leafTuft);
                leafTuftGeo.dispose();
            }
        }

        if (pauldronsTier >= 3) {
            const crestHornGeo = makeTaperedTube([
                [sgn * 0.02 * S, 0.045 * S, 0],
                [sgn * 0.09 * S, 0.135 * S, -0.015 * S],
                [sgn * 0.06 * S, 0.215 * S, 0.015 * S]
            ], [0.024 * S, 0.016 * S, 0.006 * S], 10, 7);
            pauldronHost.add(markNamedPart(makeMesh(`pauldron_horn_bough_${side}`, crestHornGeo, matBark)));
            crestHornGeo.dispose();

            const runeNodeGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
            const runeNode = makeMesh(`pauldron_sap_rune_${side}`, runeNodeGeo, matGlow, false);
            runeNode.position.set(sgn * (pW * 0.42), 0.022 * S, 0.058 * S * pScale);
            pauldronHost.add(runeNode);
            runeNodeGeo.dispose();
        }
    }

    const legPitchLimit = pauldronsTier >= 2 ? 28 : 38;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matBarkDark, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.072 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: { x: [-legPitchLimit, legPitchLimit], z: [-18, 18] } });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.10, yEndFrac: 0.72, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
        }), 0.10);
        leg.lowerAttachFrame.add(markNamedPart(makeMesh(`bark_greave_${side}`, greaveGeo, matBark)));
        greaveGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.088 * S, 0.092 * S, 0.020 * S, 3.2, 2.4, { oval: 0.75 }), 0.12);
        const kneeGuard = makeMesh(`bark_knee_guard_${side}`, kneeGeo, matBark);
        kneeGuard.position.set(0, -0.018 * S, 0.068 * S);
        kneeGuard.rotation.z = (rand() - 0.5) * 0.06;
        leg.lowerAttachFrame.add(kneeGuard);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matBarkDark, sole: matStone, hardware: matBronze
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    buildHumanoidScarf(torsoSpec, trunk, matMoss, {
        scale: S, side: 'r', tasselMat: matBronze, cowlRadius: 0.026 * S, tailLen: 0.34 * S
    });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -(L.torsoD * 0.54 + 0.022 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0] + 0.02 * S, 0.05 * S, pouchPos[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [
        L.shoulderHalfW + 0.06 * S, trunk.toUpperTorsoY(L.shoulderLocalY + 0.14 * S), 0
    ], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_treant_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addAutoCollider(headMesh, { name: 'col_treant_head', type: 'sphere', parentNode: trunk.headPivot, layer: 'character' });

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