// Asset: blue_sentinel_golem | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Style: vinyl_chibi

export const meta = {
    id: 'blue_sentinel_golem',
    name: 'Blue Sentinel Golem',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'energy_core'],
    sceneTags: ['character', 'golem', 'sentinel', 'paladin', 'knight', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cobalt_sentinel', options: ['cobalt_sentinel', 'glacial_warden', 'abyssal_obelisk'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.18, min: 1.04, max: 1.32, step: 0.07 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'sentinel_helm', options: ['sentinel_helm', 'rune_crown', 'visor_crest'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cobalt Sentinel', values: { colorway: 'cobalt_sentinel', accentColor: '', buildWidth: 1.18, pauldronsTier: 2, headgearStyle: 'sentinel_helm', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Warden', values: { colorway: 'cobalt_sentinel', accentColor: '', buildWidth: 1.04, pauldronsTier: 1, headgearStyle: 'rune_crown', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Titan Bastion', values: { colorway: 'glacial_warden', accentColor: '', buildWidth: 1.32, pauldronsTier: 3, headgearStyle: 'sentinel_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Overcharged Obelisk', values: { colorway: 'abyssal_obelisk', accentColor: '#00E5FF', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'visor_crest', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Glacial Crowned', values: { colorway: 'glacial_warden', accentColor: '#FF9E2C', buildWidth: 1.11, pauldronsTier: 2, headgearStyle: 'rune_crown', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['runic_sentinel_halberd', 'aegis_ward_shield', 'arcane_obelisk_pylon', 'sapphire_core_relic'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeRecessedPanel, makeLatheProfile,
        makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, makeHelmetVisor, makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cobalt_sentinel', 'glacial_warden', 'abyssal_obelisk'], 'cobalt_sentinel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.04, 1.32, 1.18);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['sentinel_helm', 'rune_crown', 'visor_crest'], 'sentinel_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        cobalt_sentinel: { stone: '#3A629E', armor: '#274B84', trim: '#2E3645', metal: '#D4A24C', cloth: '#1D3E72', core: '#00E5FF', glass: '#8FD3F4' },
        glacial_warden: { stone: '#5A89B8', armor: '#3B6A9C', trim: '#324052', metal: '#C4CCD8', cloth: '#295782', core: '#4DF3FF', glass: '#B5E8FF' },
        abyssal_obelisk: { stone: '#2D3F66', armor: '#1E2A45', trim: '#1B202C', metal: '#B88D48', cloth: '#312659', core: '#00E5FF', glass: '#74C7F0' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.cobalt_sentinel;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.222 * S,
        headRz: 0.206 * S,
        torsoH: 0.45 * S,
        torsoW: 0.36 * S * buildWidth,
        torsoD: 0.27 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.21 * S * buildWidth,
        upperArmLen: 0.23 * S,
        lowerArmLen: 0.22 * S,
        hipSpreadX: 0.105 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.048 * S,
        rNeckTop: 0.060 * S,
        rNeckBot: 0.068 * S,
        rCore: 0.056 * S
    });

    const matStone = makeMat('mat_golem_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
    });
    const matArmor = makeMat('mat_golem_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.12, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_golem_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.08, microKind: 'leather'
    });
    const matMetal = makeMat('mat_golem_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30
    });
    const matCloth = makeMat('mat_golem_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_golem_core', 'emissive_core', {
        color: coreHex, roughness: 0.10, metalness: 0.12,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matGlass = makeMat('mat_golem_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });

    const matRuneSeal = makeCanvasDecal('mat_golem_rune_seal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * w * 0.32;
            const py = cy + Math.sin(a) * h * 0.32;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.10, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.28, metalness: 0.42,
        emissive: coreHex, emissiveIntensity: nightMode ? 0.95 : 0.22,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cobalt_sentinel;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_golem_stone) matByName.mat_golem_stone.color.set(p.stone);
        if (matByName.mat_golem_armor) matByName.mat_golem_armor.color.set(p.armor);
        if (matByName.mat_golem_trim) matByName.mat_golem_trim.color.set(p.trim);
        if (matByName.mat_golem_metal) matByName.mat_golem_metal.color.set(p.metal);
        if (matByName.mat_golem_cloth) matByName.mat_golem_cloth.color.set(p.cloth);
        if (matByName.mat_golem_glass) matByName.mat_golem_glass.color.set(p.glass);
        if (matByName.mat_golem_core) {
            matByName.mat_golem_core.color.set(c);
            setDayEmissive(matByName.mat_golem_core, c, 0.35);
            setNightEmissive(matByName.mat_golem_core, c, 1.45);
        }
        if (matByName.mat_golem_rune_seal) {
            setDayEmissive(matByName.mat_golem_rune_seal, c, 0.22);
            setNightEmissive(matByName.mat_golem_rune_seal, c, 0.95);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.074 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.22 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.35, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matTrim));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('golem_torso', torsoSpec.makeTorsoGeo(), matTrim));
    trunk.torsoPivot.add(torsoMesh);

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.38, L.torsoH * 0.96, {
        isArmorPlate: true, clearance: 0.010 * S, thickness: 0.022 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('golem_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const ribGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.20, L.torsoH * 0.34, {
        isTrimBand: true, clearance: 0.008 * S, thickness: 0.014 * S
    });
    const ribMesh = markNamedPart(makeMesh('golem_abdomen_band', ribGeo, matStone));
    trunk.torsoPivot.add(ribMesh);
    ribGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, 0.13 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('golem_waist_belt', beltGeo, matStone)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.085 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.072 * S, 0.062 * S, 0.026 * S, 0.010 * S, 2, 2.4);
    const buckleMesh = makeMesh('golem_belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    // Hero Asymmetry 1: Diagonal arcane bandolier + left hip rune pouch
    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [-L.torsoW * 0.36, L.torsoH * 0.92, 0.02 * S],
        [L.torsoW * 0.40, 0.10 * S, 0.04 * S],
        { mode: 'cross_chest', inBackMountSpace: false, clearance: 0.014 * S, strapWidth: 0.042 * S, strapThick: 0.012 * S }
    );
    const strapMesh = makeMesh('golem_bandolier_strap', strapGeo, matMetal);
    trunk.torsoPivot.add(strapMesh);
    strapGeo.dispose();

    const hipPouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.46, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.088 * S, 0.076 * S, 0.016 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('golem_hip_pouch_l', pouchGeo, matStone));
    pouchMesh.position.set(hipPouchPos[0], hipPouchPos[1], hipPouchPos[2]);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.026 * S, 0.024 * S, 0.022 * S, 0.005 * S, 2, 2.4);
    const pouchClasp = makeMesh('golem_pouch_clasp_l', pouchClaspGeo, matMetal);
    pouchClasp.position.set(hipPouchPos[0] + 0.028 * S, hipPouchPos[1] + 0.012 * S, hipPouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    // Front & Rear Sentinel Tabards
    const backTabardGeo = makeSubdividedSheet(0.16 * S * buildWidth, 0.28 * S, 0.014 * S, {
        centered: false, topWidthRatio: 0.85, bottomWidthRatio: 1.15, wrapCurvX: 0.85, curveZ: -0.04 * S, pleatAmp: 0.005 * S, pleatCount: 2
    });
    const backTabard = makeMesh('golem_back_tabard', backTabardGeo, matCloth);
    backTabard.position.set(0, 0.045 * S, -(pelvisD * 0.5 + 0.014 * S));
    trunk.hipsPivot.add(backTabard);
    backTabardGeo.dispose();

    const frontTabardGeo = makeSubdividedSheet(0.11 * S * buildWidth, 0.22 * S, 0.012 * S, {
        centered: false, topWidthRatio: 0.92, bottomWidthRatio: 1.08, wrapCurvX: -0.5, curveZ: 0.025 * S
    });
    const frontTabard = makeMesh('golem_front_tabard', frontTabardGeo, matCloth);
    frontTabard.position.set(0, 0.045 * S, pelvisD * 0.5 + 0.014 * S);
    trunk.hipsPivot.add(frontTabard);
    frontTabardGeo.dispose();

    // Recessed Chest Arcane Core + Rotating core_pivot
    const corePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.70, 0, 0.008 * S);
    const coreY = trunk.toUpperTorsoY(corePos[1]);
    const bezelGeo = makeLatheProfile([
        [0, 0],
        [L.rCore * 1.48, 0],
        [L.rCore * 1.38, 0.026 * S],
        [L.rCore * 1.02, 0.032 * S],
        [L.rCore * 0.96, 0.016 * S],
        [0, 0.016 * S]
    ], 8);
    bezelGeo.rotateX(Math.PI * 0.5);
    const bezelMesh = markNamedPart(makeMesh('golem_core_bezel', bezelGeo, matMetal));
    bezelMesh.position.set(0, coreY, corePos[2] - 0.004 * S);
    trunk.upperTorsoHost.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, coreY, corePos[2] + 0.012 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z' }
    });
    const coreCrystalRaw = new THREE.OctahedronGeometry(L.rCore * 0.88, 0);
    coreCrystalRaw.scale(0.95, 1.08, 0.65);
    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(coreCrystalRaw), 0.14);
    const coreCrystal = markNamedPart(makeMesh('golem_core_crystal', coreCrystalGeo, matCore));
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    const coreGlassGeo = makeLatheProfile([
        [0, 0],
        [L.rCore * 1.02, 0],
        [L.rCore * 0.96, 0.018 * S],
        [L.rCore * 0.62, 0.034 * S],
        [0, 0.038 * S]
    ], 14);
    coreGlassGeo.rotateX(Math.PI * 0.5);
    const coreGlass = makeMesh('golem_core_glass', coreGlassGeo, matGlass, false);
    coreGlass.position.set(0, coreY, corePos[2] + 0.010 * S);
    trunk.upperTorsoHost.add(coreGlass);
    coreGlassGeo.dispose();

    mountSurfaceDecal('golem_chest_seal_decal', bezelMesh, matRuneSeal, [L.rCore * 1.72, L.rCore * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    // Back-View Focal Anchor: Dorsal Rune-Stone Power Monolith + Asymmetric Beacon Spire
    const backZ = -(L.torsoD * 0.5 + 0.048 * S);
    const backY = trunk.toUpperTorsoY(L.torsoH * 0.62);
    const monolithGeo = makeRoundedBox(0.22 * S * buildWidth, 0.25 * S, 0.11 * S, 0.024 * S, 2, 2.35, 0.92);
    const monolithMesh = markNamedPart(makeMesh('golem_back_monolith', monolithGeo, matStone));
    monolithMesh.position.set(0, backY, backZ);
    trunk.upperTorsoHost.add(monolithMesh);
    monolithGeo.dispose();

    const backRecessGeo = makeRecessedPanel(0.13 * S * buildWidth, 0.16 * S, 0.030 * S, 0.020 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' });
    const backRecess = makeMesh('golem_back_recess', backRecessGeo, matMetal);
    backRecess.position.set(0, backY, backZ - 0.055 * S);
    trunk.upperTorsoHost.add(backRecess);
    backRecessGeo.dispose();

    const backCoreBarGeo = makeRoundedBox(0.038 * S, 0.11 * S, 0.018 * S, 0.006 * S, 2, 2.4);
    const backCoreBar = makeMesh('golem_back_core_conduit', backCoreBarGeo, matCore);
    backCoreBar.position.set(0, backY, backZ - 0.062 * S);
    trunk.upperTorsoHost.add(backCoreBar);
    backCoreBarGeo.dispose();

    for (const sgn of [-1, 1]) {
        const ventGeo = makeLatheProfile([
            [0, 0],
            [0.024 * S, 0],
            [0.028 * S, 0.048 * S],
            [0.020 * S, 0.056 * S],
            [0, 0.056 * S]
        ], 10);
        const ventMesh = makeMesh(`golem_back_vent_${sgn > 0 ? 'l' : 'r'}`, ventGeo, matMetal);
        ventMesh.position.set(sgn * 0.072 * S * buildWidth, backY + 0.11 * S, backZ - 0.008 * S);
        ventMesh.rotation.x = -0.22;
        trunk.upperTorsoHost.add(ventMesh);
        ventGeo.dispose();
    }

    // Hero Asymmetry 2: Right-dorsal sentinel rune beacon spire
    const spireGeo = makeLatheProfile([
        [0, 0],
        [0.022 * S, 0],
        [0.016 * S, 0.14 * S],
        [0.008 * S, 0.21 * S],
        [0, 0.22 * S]
    ], 8);
    const spireMesh = markNamedPart(makeMesh('golem_beacon_spire_r', spireGeo, matMetal));
    spireMesh.position.set(-0.088 * S * buildWidth, backY + 0.11 * S, backZ - 0.012 * S);
    spireMesh.rotation.set(-0.14, 0, 0.12);
    trunk.upperTorsoHost.add(spireMesh);
    spireGeo.dispose();

    const spireTipRaw = new THREE.OctahedronGeometry(0.024 * S, 0);
    const spireTipGeo = bakeConvexEdgeHighlight(makeFaceted(spireTipRaw), 0.12);
    const spireTip = makeMesh('golem_beacon_gem_r', spireTipGeo, matCore);
    spireTip.position.set(-0.112 * S * buildWidth, backY + 0.32 * S, backZ - 0.042 * S);
    trunk.upperTorsoHost.add(spireTip);
    spireTipGeo.dispose();

    // Neck Bridge & Sculpted Gorget Collar
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(L.rNeckTop, L.rNeckBot, 0.115 * S, 12), matTrim);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const gorgetGeo = makeLatheProfile([
        [0, 0],
        [L.rNeckBot * 1.75, 0],
        [L.rNeckBot * 1.62, 0.042 * S],
        [L.rNeckTop * 1.18, 0.046 * S],
        [0, 0.046 * S]
    ], 14);
    const gorgetMesh = makeMesh('golem_neck_gorget', gorgetGeo, matMetal);
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    // Head, Eyes, Facial Morphs & Headgear Variants
    const headMesh = markNamedPart(makeMesh('golem_head', makeVinylHead(L.headH, 20), matStone));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: coreHex, highlightStyle: 'star',
            showLash: false, showEyelid: true, eyelidColor: pal.stone, skinMat: matStone
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
    }

    buildHumanoidFacialFeatures(
        headMesh,
        trunk.headPivot,
        { skin: matStone, vocoderFrame: matMetal, vocoderGlow: matCore },
        { headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'visor_vocoder', accentColor: coreHex }
    );

    if (headgearStyle === 'sentinel_helm' || headgearStyle === 'visor_crest') {
        const helmCfg = {
            style: 'combat_helm',
            expand: 0.024 * S,
            crownExpand: 0.030 * S,
            wallThick: 0.016 * S,
            faceOpenHalfWDeg: 52,
            faceTopElevDeg: 22,
            faceBotElevDeg: -32,
            browPeak: 0.022 * S,
            crownRidge: headgearStyle === 'visor_crest' ? 0.032 * S : 0.020 * S,
            cheekDropDeg: 26
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('golem_helmet_shell', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        if (headgearStyle === 'visor_crest') {
            const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle' });
            const visorMesh = markNamedPart(makeMesh('golem_visor_band', visorGeo, matCore));
            visorMesh.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(visorMesh);
            visorGeo.dispose();
        }

        const crestPt = evalVinylHeadPoint(L.headH, 0, 56, 0.032 * S);
        const crestGeo = makeRoundedBox(0.034 * S, 0.088 * S, 0.16 * S, 0.010 * S, 2, 2.3, 0.72);
        const crestMesh = makeMesh('golem_helm_crest', crestGeo, matMetal);
        crestMesh.position.set(0, L.headH * 0.46 + crestPt[1] + 0.018 * S, crestPt[2] - 0.055 * S);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();

        for (const sgn of [-1, 1]) {
            const earPt = evalVinylHeadPoint(L.headH, sgn * 90, 2, 0.026 * S);
            const earGeo = makeLatheProfile([
                [0, 0],
                [0.046 * S, 0],
                [0.040 * S, 0.026 * S],
                [0, 0.026 * S]
            ], 8);
            earGeo.rotateZ(-sgn * Math.PI * 0.5);
            const earMesh = makeMesh(`golem_helm_ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, matMetal);
            earMesh.position.set(earPt[0], L.headH * 0.46 + earPt[1], earPt[2]);
            trunk.headPivot.add(earMesh);
            earGeo.dispose();
        }
    } else {
        // rune_crown: sculpted brow diadem + 3 faceted arcane crystal spires
        const diademGeo = makeLatheProfile([
            [0, 0],
            [L.headRx * 1.06, 0],
            [L.headRx * 1.12, 0.044 * S],
            [L.headRx * 0.96, 0.052 * S],
            [0, 0.052 * S]
        ], 16);
        const diademMesh = markNamedPart(makeMesh('golem_rune_diadem', diademGeo, matMetal));
        diademMesh.position.set(0, L.headH * 0.76, 0);
        trunk.headPivot.add(diademMesh);
        diademGeo.dispose();

        const crownAngles = [
            { az: 0, el: 64, h: 0.115 * S, r: 0.026 * S },
            { az: 36, el: 62, h: 0.088 * S, r: 0.020 * S },
            { az: -36, el: 62, h: 0.088 * S, r: 0.020 * S }
        ];
        crownAngles.forEach((cfg, idx) => {
            const pt = evalVinylHeadPoint(L.headH, cfg.az, cfg.el, 0.016 * S);
            const shardRaw = new THREE.CylinderGeometry(0.002 * S, cfg.r, cfg.h, 6);
            const shardGeo = bakeConvexEdgeHighlight(makeFaceted(shardRaw), 0.14);
            const shardMesh = makeMesh(`golem_crown_shard_${idx + 1}`, shardGeo, matCore);
            shardMesh.position.set(pt[0], L.headH * 0.46 + pt[1] + cfg.h * 0.25, pt[2]);
            shardMesh.rotation.set(0.18, 0, -(cfg.az * Math.PI / 180) * 0.35);
            trunk.headPivot.add(shardMesh);
            shardGeo.dispose();
        });
    }

    // Articulated Skinned Arms, Gauntlets, Mitten Hands & Tiered Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTrim, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.068 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bicepCuff = makeMesh(`bicep_band_${side}`, makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.22, yEndFrac: 0.76, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        }), matStone);
        arm.upperAttachFrame.add(bicepCuff);

        const gauntlet = markNamedPart(makeMesh(`gauntlet_${side}`, makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.06, yEndFrac: 0.90, clearance: 0.016 * S, flareTop: 0.016 * S, flareBot: 0.010 * S
        }), matArmor));
        arm.lowerAttachFrame.add(gauntlet);

        const wristTrim = makeMesh(`wrist_trim_${side}`, makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.72, yEndFrac: 0.94, clearance: 0.024 * S, flareTop: 0.008 * S, flareBot: 0.008 * S
        }), matMetal);
        arm.lowerAttachFrame.add(wristTrim);

        const studGeo = makeRoundedBox(0.018 * S, 0.044 * S, 0.022 * S, 0.005 * S, 2, 2.3);
        const studMesh = makeMesh(`gauntlet_rune_${side}`, studGeo, matCore);
        studMesh.position.set(sgn * 0.072 * S, -L.lowerArmLen * 0.46, 0);
        arm.lowerAttachFrame.add(studMesh);
        studGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matStone, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.11 * S, 0.11 * S, 0.020 * S, 2.8 / (0.11 * S), 1.4 / (0.11 * S), { oval: 0.75 }), 0.10);
            const capMesh = makeMesh(`shoulder_cap_${side}`, capGeo, matArmor);
            capMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.35);
            capMesh.position.set(sgn * 0.032 * S, 0.016 * S, 0);
            arm.upperAttachFrame.add(capMesh);
            capGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.016 * S),
                trunk.toUpperTorsoY(L.shoulderLocalY + 0.040 * S),
                0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.14 * S * (0.90 + pauldronsTier * 0.12);
            const pH = 0.15 * S * (0.90 + pauldronsTier * 0.08);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.026 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRimGeo = makeRoundedBox(pW * 0.86, 0.020 * S, pH * 0.88, 0.007 * S, 2, 2.3);
            const pRim = makeMesh(`pauldron_rim_${side}`, pRimGeo, matMetal);
            pRim.rotation.z = -sgn * 0.38;
            pRim.position.set(sgn * (pW * 0.36), 0.038 * S, 0);
            pPivot.add(pRim);
            pRimGeo.dispose();

            if (pauldronsTier >= 3) {
                const topPlateGeo = makeRoundedBox(pW * 0.62, 0.034 * S, pH * 0.64, 0.010 * S, 2, 2.3);
                const topPlate = makeMesh(`pauldron_crest_${side}`, topPlateGeo, matStone);
                topPlate.rotation.z = -sgn * 0.30;
                topPlate.position.set(sgn * (pW * 0.30), 0.068 * S, 0);
                pPivot.add(topPlate);
                topPlateGeo.dispose();

                const spikeRaw = new THREE.CylinderGeometry(0.003 * S, 0.022 * S, 0.075 * S, 6);
                const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(spikeRaw), 0.14);
                const spikeMesh = makeMesh(`pauldron_crystal_${side}`, spikeGeo, matCore);
                spikeMesh.rotation.z = -sgn * 0.28;
                spikeMesh.position.set(sgn * (pW * 0.34), 0.112 * S, 0);
                pPivot.add(spikeMesh);
                spikeGeo.dispose();
            }
        }
    }

    // Articulated Skinned Legs, Knee Guards, Greaves & Heavy Sentinel Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matTrim, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.078 * S, rJoint: 0.066 * S, rEnd: 0.056 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-24, 24], y: [-18, 18], z: side === 'l' ? [-8, 22] : [-22, 8] }
        });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = makeRoundedBox(0.088 * S, 0.092 * S, 0.044 * S, 0.018 * S, 2, 2.35);
        const kneeMesh = markNamedPart(makeMesh(`knee_guard_${side}`, kneeGeo, matMetal));
        kneeMesh.position.set(0, -0.016 * S, 0.062 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const greaveMesh = markNamedPart(makeMesh(`greave_${side}`, makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.10, yEndFrac: 0.72, clearance: 0.016 * S, flareTop: 0.014 * S, flareBot: 0.008 * S
        }), matStone));
        leg.lowerAttachFrame.add(greaveMesh);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matArmor, sole: matTrim, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Mandatory Baseline + Role-Specific Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, backY, backZ - 0.065 * S], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.52, 0.04 * S, -0.02 * S], [0.25, 0, 0], {
        accepts: ['weapon_melee']
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.85, trunk.toUpperTorsoY(L.torsoH * 0.96), -0.03 * S], [0, 0, 0], {
        accepts: ['weapon_ranged']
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