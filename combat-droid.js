// Asset: combat_droid | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Tactical Vinyl-Chibi Combat Droid with conformal helmet/visor, recessed chest core, and articulated dorsal thrusters.

export const meta = {
    id: 'combat_droid',
    name: 'Tactical Combat Droid',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'energy_core', 'facial_morphs'],
    sceneTags: ['character', 'scifi', 'droid', 'trooper', 'cyber', 'combat', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_white', options: ['vanguard_white', 'stealth_onyx', 'desert_striker'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.90, max: 1.22, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'tactical_helm', options: ['tactical_helm', 'recon_visor', 'heavy_dome'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vanguard Unit',
            values: { colorway: 'vanguard_white', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'tactical_helm', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Recon Scout',
            values: { colorway: 'desert_striker', accentColor: '', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'recon_visor', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Juggernaut',
            values: { colorway: 'vanguard_white', accentColor: '#FF9E2C', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'heavy_dome', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Stealth Ops',
            values: { colorway: 'stealth_onyx', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'tactical_helm', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Desert Striker',
            values: { colorway: 'desert_striker', accentColor: '#FF3B6B', buildWidth: 1.14, pauldronsTier: 3, headgearStyle: 'recon_visor', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['plasma_pulse_carbine', 'tactical_energy_shield', 'droid_charging_dock', 'recon_hover_drone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_white', 'stealth_onyx', 'desert_striker'], 'vanguard_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.22, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['tactical_helm', 'recon_visor', 'heavy_dome'], 'tactical_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        vanguard_white: { chassis: '#E4EBF2', under: '#3B424E', metal: '#AEB9C6', accent: '#D4553B', visor: '#1B2838', core: '#00E5FF' },
        stealth_onyx: { chassis: '#343B46', under: '#242932', metal: '#7D8999', accent: '#3B649E', visor: '#15202E', core: '#00E5FF' },
        desert_striker: { chassis: '#C9AE84', under: '#49423A', metal: '#B89862', accent: '#4D6B4A', visor: '#24292B', core: '#FF9E2C' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.vanguard_white;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.046 * S,
        packDepth: pauldronsTier >= 2 ? 0.125 * S : 0.042 * S
    });

    const matChassis = makeMat('mat_droid_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.42, metalness: 0.08,
        microKind: 'panel_lines', hdrClearcoat: 0.35, hdrClearcoatRoughness: 0.24
    });
    const matUnder = makeMat('mat_droid_underframe', 'secondary_trim', {
        color: pal.under, roughness: 0.78, metalness: 0.06, microKind: 'carbon_weave'
    });
    const matRubber = makeMat('mat_droid_rubber', 'stone_mineral', {
        color: '#2B3038', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_droid_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30
    });
    const matAccent = makeMat('mat_droid_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.54, metalness: 0.05, microKind: 'leather'
    });
    const matVisor = makeMat('mat_droid_visor', 'glass_clear', {
        color: pal.visor, roughness: 0.10, metalness: 0.42, hdrMetalness: 0.65, hdrClearcoat: 0.85,
        emissive: coreHex, emissiveIntensity: nightMode ? 0.38 : 0.08,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.08,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.38, nightUseAccent: true
    });
    const matCore = makeMat('mat_droid_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 1.4, pulseAmpRange: [0.84, 1.16] });

    const matUnitDecal = makeCanvasDecal('mat_droid_unit_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.under;
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 14;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(36, 36, w - 72, 42);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 92px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CD-07', w * 0.5, h * 0.58, w - 88);
        ctx.fillStyle = coreHex;
        ctx.fillRect(56, h - 76, w - 112, 20);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.08, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_white;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_droid_chassis) matByName.mat_droid_chassis.color.set(p.chassis);
        if (matByName.mat_droid_underframe) matByName.mat_droid_underframe.color.set(p.under);
        if (matByName.mat_droid_metal) matByName.mat_droid_metal.color.set(p.metal);
        if (matByName.mat_droid_accent) matByName.mat_droid_accent.color.set(p.accent);
        if (matByName.mat_droid_visor) {
            matByName.mat_droid_visor.color.set(p.visor);
            setDayEmissive(matByName.mat_droid_visor, cHex, 0.08);
            setNightEmissive(matByName.mat_droid_visor, cHex, 0.38);
        }
        if (matByName.mat_droid_core) {
            matByName.mat_droid_core.color.set(cHex);
            setDayEmissive(matByName.mat_droid_core, cHex, 0.35);
            setNightEmissive(matByName.mat_droid_core, cHex, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);

    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.036 * S, 2, 2.35, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matUnder));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const codpieceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.12 * S, 0.048 * S, 0.014 * S, 2, 2.4, 1.12), 0.10);
    const codpiece = makeMesh('droid_pelvis_guard', codpieceGeo, matChassis);
    codpiece.position.set(0, 0.025 * S, pelvisD * 0.5 - 0.008 * S);
    trunk.hipsPivot.add(codpiece);
    codpieceGeo.dispose();

    const rearCellGeo = makeRoundedBox(0.15 * S, 0.075 * S, 0.055 * S, 0.014 * S, 2, 2.3);
    const rearCell = makeMesh('droid_rear_battery', rearCellGeo, matMetal);
    rearCell.position.set(0, 0.045 * S, -(pelvisD * 0.5 + 0.012 * S));
    trunk.hipsPivot.add(rearCell);
    rearCellGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('droid_torso_core', torsoSpec.makeTorsoGeo(), matUnder));
    trunk.torsoPivot.add(torsoMesh);

    const abArmorGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.16, L.torsoH * 0.44, {
        isTrimBand: true, clearance: 0.008 * S, thickness: 0.014 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('droid_ab_armor', abArmorGeo, matMetal)));
    abArmorGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.95, {
        isArmorPlate: true, clearance: 0.010 * S, thickness: 0.020 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('droid_chest_cuirass', cuirassGeo, matChassis));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, 0.13 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('droid_tactical_belt', beltGeo, matUnder)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 0, 0.003 * S);
    const buckleGeo = makeRoundedBox(0.068 * S, 0.050 * S, 0.024 * S, 0.008 * S, 2, 2.5);
    const buckle = makeMesh('droid_belt_buckle', buckleGeo, matMetal);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    // Recessed chest core_pivot (Hardware Contract standard energy core)
    const coreAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.004 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(coreAnchor[1]), coreAnchor[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 12, spinAxis: 'z' }
    });
    const rCore = 0.044 * S;
    const coreBezelGeo = makeLatheProfile([
        [0, -0.014 * S], [rCore * 1.24, -0.014 * S], [rCore * 1.18, 0.014 * S],
        [rCore * 0.86, 0.018 * S], [rCore * 0.82, 0.004 * S], [0, 0.004 * S]
    ], 8);
    coreBezelGeo.rotateX(Math.PI * 0.5);
    corePivot.add(markNamedPart(makeMesh('droid_core_bezel', coreBezelGeo, matMetal)));
    coreBezelGeo.dispose();

    const coreGlowGeo = makeLatheProfile([
        [0, 0.002 * S], [rCore * 0.80, 0.002 * S], [rCore * 0.74, 0.016 * S], [0, 0.018 * S]
    ], 12);
    coreGlowGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('droid_core_emissive', coreGlowGeo, matCore, false));
    coreGlowGeo.dispose();

    // Chest tactical ID plate + 512px Canvas Decal (left pectoral)
    const badgePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.76, 0.52, 0.006 * S);
    const badgePlateGeo = makeRoundedBox(0.088 * S, 0.046 * S, 0.016 * S, 0.004 * S, 2, 2.5);
    const badgePlate = makeMesh('droid_chest_badge', badgePlateGeo, matUnder);
    badgePlate.position.set(badgePos[0], trunk.toUpperTorsoY(badgePos[1]), badgePos[2]);
    badgePlate.rotation.y = 0.44;
    trunk.upperTorsoHost.add(badgePlate);
    badgePlateGeo.dispose();
    mountSurfaceDecal('droid_unit_decal', badgePlate, matUnitDecal, [0.078 * S, 0.038 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: false
    });

    // Asymmetric diagonal tactical bandolier + belt pouches (Hero Asymmetry)
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.72, 0.005 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.14, -1.10, 0.005 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        inBackMountSpace: false, clearance: 0.008 * S, strapWidth: 0.038 * S, strapThick: 0.010 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('droid_bandolier_strap', bandolierGeo, matAccent)));
    bandolierGeo.dispose();

    const pouchLPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 1.38, 0.006 * S);
    const pouchLGeo = makeRoundedBox(0.044 * S, 0.078 * S, 0.068 * S, 0.010 * S, 2, 2.4);
    const pouchL = makeMesh('droid_hip_pouch_l', pouchLGeo, matAccent);
    pouchL.position.set(pouchLPos[0], pouchLPos[1], pouchLPos[2]);
    trunk.torsoPivot.add(pouchL);
    pouchLGeo.dispose();

    // Neck column + mechanical collar ring (anti-floating bridge)
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.058 * S, 0.066 * S, 0.115 * S, 12), matUnder);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.098 * S, 0.022 * S], [0.082 * S, 0.036 * S], [0.062 * S, 0.036 * S], [0, 0.020 * S]
    ], 16);
    const collarMesh = makeMesh('droid_neck_collar', collarGeo, matMetal);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // Head, Vocoder Facial Features, Conformal Helmet & Visor
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matUnder));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matUnder, vocoderFrame: matMetal, vocoderGlow: matCore
    }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle, accentColor: coreHex
    });

    const helmCfgMap = {
        tactical_helm: {
            style: 'combat_helm', expand: 1.09, crownExpand: 1.10, sideExpand: 1.09, backExpand: 1.11,
            wallThick: 0.020 * S, faceOpenHalfWDeg: 54, faceTopElevDeg: 32, faceBotElevDeg: -16,
            chinGuard: true, crownRidge: 0.018 * S
        },
        recon_visor: {
            style: 'open_face', expand: 1.08, crownExpand: 1.09, sideExpand: 1.08, backExpand: 1.10,
            wallThick: 0.018 * S, faceOpenHalfWDeg: 58, faceTopElevDeg: 34, faceBotElevDeg: -14,
            browOverhang: 0.016 * S, crownRidge: 0.012 * S
        },
        heavy_dome: {
            style: 'eva_helmet', expand: 1.12, crownExpand: 1.13, sideExpand: 1.12, backExpand: 1.13,
            wallThick: 0.022 * S, faceOpenHalfWDeg: 56, faceTopElevDeg: 34, faceBotElevDeg: -22,
            crownRidge: 0.022 * S
        }
    };
    const visorStyleMap = {
        tactical_helm: 'tactical_armored',
        recon_visor: 'combat_goggle',
        heavy_dome: 'eva_dome'
    };
    const helmCfg = helmCfgMap[headgearStyle] || helmCfgMap.tactical_helm;
    const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.10);
    const helmMesh = markNamedPart(makeMesh('droid_helmet', helmGeo, matChassis));
    helmMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(helmMesh);
    helmGeo.dispose();

    const visorGeo = makeHelmetVisor(L.headH, {
        ...helmCfg,
        visorStyle: visorStyleMap[headgearStyle] || 'tactical_armored',
        keelRidge: headgearStyle === 'tactical_helm' ? 0.012 * S : 0.004 * S
    });
    const visorMesh = markNamedPart(makeMesh('droid_visor', visorGeo, matVisor));
    visorMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(visorMesh);
    visorGeo.dispose();

    // Crown tactical stripe + rear cranial heat-sink louver (top-down & back-3/4 polish)
    const crownPt = evalVinylHeadPoint(L.headH, 180, 62, 0.026 * S);
    const crownCrestGeo = makeRoundedBox(0.044 * S, 0.024 * S, 0.18 * S, 0.008 * S, 2, 2.4);
    const crownCrest = makeMesh('droid_crown_crest', crownCrestGeo, matAccent);
    crownCrest.position.set(0, L.headH * 0.46 + crownPt[1] + 0.012 * S, crownPt[2] * 0.35);
    trunk.headPivot.add(crownCrest);
    crownCrestGeo.dispose();

    const napePt = evalVinylHeadPoint(L.headH, 180, -6, 0.024 * S);
    const napeVentGeo = makeRoundedBox(0.13 * S, 0.072 * S, 0.036 * S, 0.008 * S, 2, 2.4);
    const napeVent = makeMesh('droid_head_vent', napeVentGeo, matMetal);
    napeVent.position.set(0, L.headH * 0.46 + napePt[1], napePt[2]);
    trunk.headPivot.add(napeVent);
    napeVentGeo.dispose();

    // Ear sensor pods + asymmetric left tactical comms antenna
    const rPod = 0.042 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalVinylHeadPoint(L.headH, sgn * 90, 2, 0.022 * S);
        const podGeo = makeLatheProfile([
            [0, -0.016 * S], [rPod, -0.014 * S], [rPod * 0.92, 0.018 * S], [rPod * 0.56, 0.024 * S], [0, 0.024 * S]
        ], 12);
        podGeo.rotateZ(-sgn * Math.PI * 0.5);
        const podMesh = makeMesh(`droid_ear_pod_${side}`, podGeo, matMetal);
        podMesh.position.set(earPt[0], L.headH * 0.46 + earPt[1], earPt[2]);
        trunk.headPivot.add(podMesh);
        podGeo.dispose();

        if (side === 'l') {
            const antPts = [
                [earPt[0] + 0.014 * S, L.headH * 0.46 + earPt[1] + 0.01 * S, earPt[2] - 0.01 * S],
                [earPt[0] + 0.024 * S, L.headH * 0.46 + earPt[1] + 0.14 * S, earPt[2] - 0.028 * S],
                [earPt[0] + 0.026 * S, L.headH * 0.46 + earPt[1] + 0.25 * S, earPt[2] - 0.046 * S]
            ];
            const antGeo = makeTaperedTube(antPts, [0.010 * S, 0.007 * S, 0.004 * S], 10, 8);
            trunk.headPivot.add(markNamedPart(makeMesh('droid_comms_antenna', antGeo, matMetal)));
            antGeo.dispose();

            const tipGeo = makeRoundedBox(0.014 * S, 0.022 * S, 0.014 * S, 0.004 * S, 2, 2.4);
            const tipMesh = makeMesh('droid_antenna_beacon', tipGeo, matCore, false);
            tipMesh.position.set(antPts[2][0], antPts[2][1], antPts[2][2]);
            trunk.headPivot.add(tipMesh);
            tipGeo.dispose();
        }
    }

    // Back-3/4 Focal Anchor: Spinal Column + Dorsal Twin-Thruster Combat Pack (tier >= 2)
    const backAnchorZ = -(L.torsoD * 0.5 + 0.014 * S);
    const spineGeo = makeRoundedBox(0.11 * S, L.torsoH * 0.72, 0.046 * S, 0.012 * S, 2, 2.4);
    const spineMesh = markNamedPart(makeMesh('droid_spine_housing', spineGeo, matMetal));
    spineMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.56), backAnchorZ);
    trunk.upperTorsoHost.add(spineMesh);
    spineGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const ribGeo = makeRoundedBox(0.088 * S, 0.024 * S, 0.028 * S, 0.006 * S, 2, 2.4);
        const ribMesh = makeMesh(`droid_spine_rib_${i}`, ribGeo, matChassis);
        ribMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH * (0.38 + i * 0.16)), backAnchorZ - 0.016 * S);
        trunk.upperTorsoHost.add(ribMesh);
        ribGeo.dispose();
    }

    if (pauldronsTier >= 2) {
        const packW = 0.25 * S * Math.min(1.12, buildWidth);
        const packH = 0.27 * S;
        const packD = 0.11 * S;
        const packY = trunk.toUpperTorsoY(L.torsoH * 0.64);
        const packZ = -(L.torsoD * 0.5 + packD * 0.48);

        const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(packW, packH, packD, 0.024 * S, 2, 2.35, 1.08), 0.10);
        const packMesh = markNamedPart(makeMesh('droid_thruster_pack', packGeo, matChassis));
        packMesh.position.set(0, packY, packZ);
        trunk.upperTorsoHost.add(packMesh);
        packGeo.dispose();

        const packCoreGeo = makeRoundedBox(0.042 * S, packH * 0.56, 0.022 * S, 0.008 * S, 2, 2.4);
        const packCore = makeMesh('droid_pack_core_strip', packCoreGeo, matCore, false);
        packCore.position.set(0, packY, packZ - packD * 0.5 - 0.002 * S);
        trunk.upperTorsoHost.add(packCore);
        packCoreGeo.dispose();

        const packCapGeo = makeRoundedBox(packW * 0.78, 0.036 * S, packD * 0.74, 0.010 * S, 2, 2.4);
        const packCap = makeMesh('droid_pack_top_vent', packCapGeo, matAccent);
        packCap.position.set(0, packY + packH * 0.5 + 0.008 * S, packZ);
        trunk.upperTorsoHost.add(packCap);
        packCapGeo.dispose();

        const rNozzle = 0.038 * S;
        for (const [idx, side] of ['l', 'r'].entries()) {
            const sgn = side === 'l' ? 1 : -1;
            const tPivot = mountPivotAtLocal(`thruster_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * packW * 0.34, packY - packH * 0.44, packZ - 0.012 * S
            ], { role: 'thruster_gimbal', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 35] } });

            const bellGeo = makeLatheProfile([
                [0, 0.018 * S], [rNozzle * 0.62, 0.018 * S], [rNozzle * 0.72, -0.014 * S],
                [rNozzle, -0.056 * S], [rNozzle * 0.80, -0.056 * S], [rNozzle * 0.54, -0.020 * S], [0, -0.020 * S]
            ], 14);
            const bellMesh = markNamedPart(makeMesh(`droid_thruster_bell_${side}`, bellGeo, matMetal));
            bellMesh.rotation.x = 0.22;
            tPivot.add(bellMesh);
            bellGeo.dispose();

            const glowGeo = makeLatheProfile([
                [0, -0.026 * S], [rNozzle * 0.64, -0.026 * S], [rNozzle * 0.60, -0.044 * S], [0, -0.046 * S]
            ], 12);
            const glowMesh = makeMesh(`droid_thruster_glow_${side}`, glowGeo, matCore, false);
            glowMesh.rotation.x = 0.22;
            tPivot.add(glowMesh);
            glowGeo.dispose();

            addSocket(`thruster_fx_${idx + 1}`, tPivot, [0, -0.058 * S, -0.014 * S], [Math.PI * 0.86, 0, 0], {
                accepts: ['vfx_thruster']
            });
        }

        if (pauldronsTier >= 3) {
            const podBase = [-packW * 0.40, packY + packH * 0.38, packZ + 0.01 * S];
            const podTop = [-(L.shoulderHalfW + 0.01 * S), packY + packH * 0.68, packZ + 0.05 * S];
            makeStrutBetween('droid_sensor_strut_r', podBase, podTop, [0.014 * S, 0.011 * S], matMetal, {
                embed: 0.016 * S, parent: trunk.upperTorsoHost
            });
            const sensorGeo = makeRoundedBox(0.082 * S, 0.068 * S, 0.095 * S, 0.014 * S, 2, 2.4);
            const sensorPod = markNamedPart(makeMesh('droid_shoulder_sensor_r', sensorGeo, matMetal));
            sensorPod.position.set(podTop[0], podTop[1], podTop[2]);
            trunk.upperTorsoHost.add(sensorPod);
            sensorGeo.dispose();

            const lensGeo = makeRoundedBox(0.048 * S, 0.026 * S, 0.016 * S, 0.005 * S, 2, 2.4);
            const lensMesh = makeMesh('droid_sensor_lens_r', lensGeo, matCore, false);
            lensMesh.position.set(podTop[0], podTop[1], podTop[2] + 0.046 * S);
            trunk.upperTorsoHost.add(lensMesh);
            lensGeo.dispose();
        }
    }

    // Skinned Arms, Armored Cuffs, Mechanical Mitten Hands & Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matUnder, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const upperCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.16, yEndFrac: 0.80, clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        arm.upperAttachFrame.add(makeMesh(`arm_plate_${side}`, upperCuffGeo, matChassis));
        upperCuffGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.84, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matChassis)));
        bracerGeo.dispose();

        const elbowGeo = makeRoundedBox(0.058 * S, 0.054 * S, 0.044 * S, 0.014 * S, 2, 2.4);
        const elbowCap = makeMesh(`elbow_guard_${side}`, elbowGeo, matMetal);
        elbowCap.position.set(0, -0.01 * S, -0.046 * S);
        arm.lowerAttachFrame.add(elbowCap);
        elbowGeo.dispose();

        if (side === 'l') {
            const wristPadGeo = makeRoundedBox(0.052 * S, 0.068 * S, 0.022 * S, 0.006 * S, 2, 2.4);
            const wristPad = makeMesh('droid_wrist_holopad_l', wristPadGeo, matMetal);
            wristPad.position.set(0.048 * S, -L.lowerArmLen * 0.56, 0.012 * S);
            arm.lowerAttachFrame.add(wristPad);
            wristPadGeo.dispose();

            const wristLedGeo = makeRoundedBox(0.012 * S, 0.036 * S, 0.014 * S, 0.003 * S, 2, 2.4);
            const wristLed = makeMesh('droid_wrist_led_l', wristLedGeo, matCore, false);
            wristLed.position.set(0.056 * S, -L.lowerArmLen * 0.56, 0.012 * S);
            arm.lowerAttachFrame.add(wristLed);
            wristLedGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matMetal, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capGeo = makeRoundedBox(0.084 * S, 0.072 * S, 0.096 * S, 0.020 * S, 2, 2.4);
            const capMesh = makeMesh(`shoulder_cap_${side}`, capGeo, matAccent);
            capMesh.position.set(sgn * 0.022 * S, 0.008 * S, 0);
            arm.upperAttachFrame.add(capMesh);
            capGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-8, 40] } : { z: [-40, 8] }
            });
            const pW = 0.13 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.145 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matChassis));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimGeo = makeRoundedBox(pW * 0.68, 0.020 * S, 0.096 * S, 0.006 * S, 2, 2.4);
            const trimMesh = makeMesh(`pauldron_trim_${side}`, trimGeo, matAccent);
            trimMesh.rotation.z = -sgn * 0.34;
            trimMesh.position.set(sgn * (pW * 0.38), 0.044 * S, 0);
            pPivot.add(trimMesh);
            trimGeo.dispose();

            if (pauldronsTier >= 3) {
                const crestGeo = makeRoundedBox(pW * 0.54, 0.038 * S, 0.115 * S, 0.010 * S, 2, 2.4);
                const crestMesh = makeMesh(`pauldron_heavy_crest_${side}`, crestGeo, matMetal);
                crestMesh.rotation.z = -sgn * 0.24;
                crestMesh.position.set(sgn * (pW * 0.24), 0.068 * S, 0);
                pPivot.add(crestMesh);
                crestGeo.dispose();
            }
        }
    }

    // Skinned Legs, Thigh/Shin Armor Greaves, Knee Guards & Tactical Boots
    const legFlexMax = pauldronsTier >= 3 ? 28 : 36;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matUnder, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-legFlexMax, legFlexMax], y: [-18, 18], z: [-18, 18] }
        });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const thighGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.14, yEndFrac: 0.84, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        leg.upperAttachFrame.add(makeMesh(`thigh_armor_${side}`, thighGeo, matChassis));
        thighGeo.dispose();

        const shinGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.62, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.010 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`shin_armor_${side}`, shinGeo, matChassis));
        shinGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.076 * S, 0.044 * S, 0.014 * S, 2, 2.4), 0.10);
        const kneeMesh = makeMesh(`knee_guard_${side}`, kneeGeo, matMetal);
        kneeMesh.position.set(0, -0.022 * S, 0.064 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matChassis, sole: matRubber, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Standard + Sci-Fi Trooper Role Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.98, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), -(L.torsoD * 0.52 + L.packDepth)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-(L.shoulderHalfW + 0.02 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.095 * S), 0], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    addSocket('hip_holster_r', trunk.hipsPivot, [-(L.torsoW * 0.52), 0.02 * S, 0.02 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['weapon_ranged', 'weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_droid_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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