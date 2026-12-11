// Asset: water_elemental | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Water Elemental hero character with aqua-glaze body, weathered tide-stone armor,
// rotating chest mana core, sea-brass wave crests, tide-ribbon stream, and 5 distinct presets.

export const meta = {
    id: 'water_elemental',
    name: 'Water Elemental',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'energy_core'],
    sceneTags: ['character', 'elemental', 'water', 'fantasy', 'mage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'azure_tide', options: ['azure_tide', 'abyssal_teal', 'glacier_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.90, max: 1.22, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'wave_crown', options: ['wave_crown', 'abyssal_helm', 'bare_crest'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Azure Tide', values: { colorway: 'azure_tide', accentColor: '', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'wave_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Brook Sprite', values: { colorway: 'azure_tide', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'bare_crest', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Abyssal Titan', values: { colorway: 'abyssal_teal', accentColor: '', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'abyssal_helm', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Bioluminescent Surge', values: { colorway: 'abyssal_teal', accentColor: '#00E5FF', buildWidth: 1.06, pauldronsTier: 3, headgearStyle: 'wave_crown', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Glacier Sentinel', values: { colorway: 'glacier_frost', accentColor: '#7CE8FF', buildWidth: 0.98, pauldronsTier: 1, headgearStyle: 'abyssal_helm', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tidecaller_trident', 'abyssal_coral_shield', 'aqua_mana_vial', 'sunken_tide_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, makeHelmetVisor, mountPivotAtLocal, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['azure_tide', 'abyssal_teal', 'glacier_frost'], 'azure_tide');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.22, 1.06);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['wave_crown', 'abyssal_helm', 'bare_crest'], 'wave_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        azure_tide: {
            water: '#2F8FE6', deepWater: '#1B5A9E', foam: '#DDF6FF',
            stone: '#485666', brass: '#D4A24C', glass: '#8FD3F4', core: '#00E5FF', blush: '#7CE8FF'
        },
        abyssal_teal: {
            water: '#148F8C', deepWater: '#0E4E56', foam: '#C7FAF4',
            stone: '#333D48', brass: '#C79B52', glass: '#5EE6D8', core: '#00FFD1', blush: '#55F0DC'
        },
        glacier_frost: {
            water: '#5EB4F5', deepWater: '#2C6AA8', foam: '#EEF7FF',
            stone: '#647284', brass: '#B8C6D6', glass: '#B8E8FF', core: '#7CE8FF', blush: '#A8E2FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.azure_tide;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.35 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        rCore: 0.048 * S, rBackDisc: 0.056 * S
    });

    const matWater = makeMat('mat_elem_water', 'organic_skin', {
        color: pal.water, roughness: 0.18, metalness: 0.10,
        clearcoat: 0.55, clearcoatRoughness: 0.14, hdrClearcoat: 0.85,
        aoMode: 'cool', aoBottom: 0.68, surfaceFinish: 'glossy'
    });
    const matDeepWater = makeMat('mat_elem_deep_water', 'primary_surface', {
        color: pal.deepWater, roughness: 0.34, metalness: 0.08,
        clearcoat: 0.35, clearcoatRoughness: 0.22, aoMode: 'cool', aoBottom: 0.66
    });
    const matFoam = makeMat('mat_elem_foam', 'cloth_accent', {
        color: pal.foam, roughness: 0.46, metalness: 0.04,
        microKind: 'cloth_fold', aoMode: 'cool', aoBottom: 0.78
    });
    const matStone = makeMat('mat_elem_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.04,
        microKind: 'stone', weathering: 'subtle', aoMode: 'cool'
    });
    const matBrass = makeMat('mat_elem_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56,
        hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matGlass = makeMat('mat_elem_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.09, metalness: 0.12,
        transparent: true, opacity: 0.56, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_elem_core', 'emissive_core', {
        color: coreHex, roughness: 0.10, metalness: 0.15,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matBlush = makeMat('mat_elem_blush', 'secondary_trim', {
        color: pal.blush, roughness: 0.38, metalness: 0.04
    });

    const matRuneDecal = makeCanvasDecal('mat_elem_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#15344D';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.036;
        for (let i = 0; i < 3; i++) {
            const yOff = cy + (i - 1) * r * 0.32;
            ctx.beginPath();
            ctx.moveTo(cx - r * 0.52, yOff);
            ctx.quadraticCurveTo(cx - r * 0.22, yOff - r * 0.22, cx, yOff);
            ctx.quadraticCurveTo(cx + r * 0.22, yOff + r * 0.22, cx + r * 0.52, yOff);
            ctx.stroke();
        }
        ctx.fillStyle = '#E8FDFF';
        ctx.beginPath();
        ctx.arc(cx, cy - r * 0.52, r * 0.09, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.24, metalness: 0.18,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.25 : 0.30,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.30,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.azure_tide;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_elem_water) matByName.mat_elem_water.color.set(p.water);
        if (matByName.mat_elem_deep_water) matByName.mat_elem_deep_water.color.set(p.deepWater);
        if (matByName.mat_elem_foam) matByName.mat_elem_foam.color.set(p.foam);
        if (matByName.mat_elem_stone) matByName.mat_elem_stone.color.set(p.stone);
        if (matByName.mat_elem_brass) matByName.mat_elem_brass.color.set(p.brass);
        if (matByName.mat_elem_glass) matByName.mat_elem_glass.color.set(p.glass);
        if (matByName.mat_elem_blush) matByName.mat_elem_blush.color.set(p.blush);
        if (matByName.mat_elem_core) {
            matByName.mat_elem_core.color.set(c);
            setDayEmissive(matByName.mat_elem_core, c, 0.35);
            setNightEmissive(matByName.mat_elem_core, c, 1.45);
        }
        if (matByName.mat_elem_rune_decal) {
            setDayEmissive(matByName.mat_elem_rune_decal, c, 0.30);
            setNightEmissive(matByName.mat_elem_rune_decal, c, 1.25);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matDeepWater);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('elem_torso', torsoSpec.makeTorsoGeo(), matWater));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.92, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 42, lapelFlare: 0.012 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('elem_tide_tunic', tunicGeo, matDeepWater)));
    tunicGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.50, L.torsoH * 0.92, {
        isArmorPlate: true, clearance: 0.009 * S, thickness: 0.018 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('elem_chest_cuirass', cuirassGeo, matStone));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, {
        overOuterGarment: true, thickness: 0.017 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('elem_waist_belt', beltGeo, matStone)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.024 * S, 0.010 * S, 2, 2.5), 0.10);
    const buckleMesh = makeMesh('elem_belt_buckle', buckleGeo, matBrass, false);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleGemGeo = makeSmoothBlob(0.016 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleZ: 0.7 });
    const buckleGem = makeMesh('elem_belt_gem', buckleGemGeo, matCore, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    // Rotating chest mana core (Hardware Contract: core_pivot)
    const coreSurf = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.006 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [
        coreSurf[0], trunk.toUpperTorsoY(coreSurf[1]), coreSurf[2]
    ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z' }
    });
    const bezelGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rCore * 1.18, -0.016 * S], [L.rCore * 1.24, 0.004 * S],
        [L.rCore * 0.96, 0.012 * S], [0, 0.004 * S]
    ], 16);
    const coreBezel = markNamedPart(makeMesh('elem_core_bezel', bezelGeo, matBrass));
    coreBezel.rotation.x = Math.PI * 0.5;
    corePivot.add(coreBezel);
    bezelGeo.dispose();

    const coreOrbGeo = makeSmoothBlob(L.rCore * 0.78, { wSeg: 14, hSeg: 10, amp: 0.08, freq: 3.0, scaleZ: 0.82, seed: 17 });
    const coreOrb = markNamedPart(makeMesh('elem_core_orb', coreOrbGeo, matCore, false));
    coreOrb.position.set(0, 0, 0.010 * S);
    corePivot.add(coreOrb);
    coreOrbGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(L.rCore * 1.05, 0.006 * S, 8, 20);
    const coreRing = makeMesh('elem_core_ring', coreRingGeo, matFoam, false);
    coreRing.position.set(0, 0, 0.012 * S);
    corePivot.add(coreRing);
    coreRingGeo.dispose();

    // Hero Asymmetry #1: diagonal tide-brass & seafoam bandolier + chest brooch
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, -0.62, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, 0.85, 0.006 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.010 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('elem_bandolier_strap', strapGeo, matFoam)));
    strapGeo.dispose();

    const broochPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.76, -0.45, 0.012 * S);
    const broochGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleZ: 0.55 });
    const brooch = makeMesh('elem_bandolier_brooch', broochGeo, matBrass, false);
    brooch.position.set(broochPos[0], broochPos[1], broochPos[2]);
    trunk.torsoPivot.add(brooch);
    broochGeo.dispose();

    // Hero Asymmetry #2: left-hip enchanted water flask on hipsPivot
    const rFlask = 0.046 * S;
    const flaskGeo = makeLatheProfile([
        [0, -0.056 * S], [rFlask * 0.85, -0.048 * S], [rFlask, -0.010 * S],
        [rFlask * 0.72, 0.032 * S], [rFlask * 0.36, 0.054 * S], [rFlask * 0.44, 0.068 * S], [0, 0.068 * S]
    ], 14);
    const flaskMesh = markNamedPart(makeMesh('elem_hip_flask_l', flaskGeo, matGlass));
    flaskMesh.position.set(pelvisW * 0.5 + rFlask * 0.48, 0.04 * S, 0.02 * S);
    flaskMesh.rotation.z = -0.18;
    trunk.hipsPivot.add(flaskMesh);
    flaskGeo.dispose();

    const flaskCoreGeo = makeSmoothBlob(rFlask * 0.62, { wSeg: 10, hSeg: 8, amp: 0.08 });
    const flaskCore = makeMesh('elem_hip_flask_liquid', flaskCoreGeo, matCore, false);
    flaskCore.position.set(pelvisW * 0.5 + rFlask * 0.48, 0.03 * S, 0.02 * S);
    trunk.hipsPivot.add(flaskCore);
    flaskCoreGeo.dispose();

    const flaskCapGeo = makeLatheProfile([
        [0, 0], [rFlask * 0.48, 0], [rFlask * 0.48, 0.020 * S], [0, 0.024 * S]
    ], 10);
    const flaskCap = makeMesh('elem_hip_flask_cap', flaskCapGeo, matBrass, false);
    flaskCap.position.set(pelvisW * 0.5 + rFlask * 0.38, 0.102 * S, 0.02 * S);
    flaskCap.rotation.z = -0.18;
    trunk.hipsPivot.add(flaskCap);
    flaskCapGeo.dispose();

    // Back-View Focal Anchor: Dorsal Tide Medallion + Arcane Rune Decal + 3 Sculpted Wave Fins
    const backSurf = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, Math.PI, 0.008 * S);
    const backDiscGeo = makeLatheProfile([
        [0, -0.018 * S], [L.rBackDisc * 1.12, -0.018 * S], [L.rBackDisc * 1.05, 0.012 * S],
        [L.rBackDisc * 0.96, 0.016 * S], [0, 0.016 * S]
    ], 18);
    const backDisc = markNamedPart(makeMesh('elem_back_medallion', backDiscGeo, matStone));
    backDisc.rotation.x = -Math.PI * 0.5;
    backDisc.position.set(0, trunk.toUpperTorsoY(backSurf[1]), backSurf[2] - 0.006 * S);
    trunk.upperTorsoHost.add(backDisc);
    backDiscGeo.dispose();

    mountSurfaceDecal('elem_back_rune_decal', backDisc, matRuneDecal, [L.rBackDisc * 1.65, L.rBackDisc * 1.65], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    const backHaloGeo = new THREE.TorusGeometry(0.145 * S, 0.012 * S, 10, 24);
    const backHalo = markNamedPart(makeMesh('elem_back_tide_ring', backHaloGeo, matBrass));
    backHalo.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.72), backSurf[2] - 0.032 * S);
    trunk.upperTorsoHost.add(backHalo);
    backHaloGeo.dispose();

    const finYFracs = [0.84, 0.58, 0.34];
    const finLens = [0.105 * S, 0.125 * S, 0.095 * S];
    for (let i = 0; i < finYFracs.length; i++) {
        const bPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * finYFracs[i], Math.PI, -0.008 * S);
        const finPts = [
            [0, trunk.toUpperTorsoY(bPt[1]), bPt[2] + 0.016 * S],
            [0, trunk.toUpperTorsoY(bPt[1] + 0.022 * S), bPt[2] - finLens[i] * 0.52],
            [0, trunk.toUpperTorsoY(bPt[1] + 0.056 * S), bPt[2] - finLens[i]]
        ];
        const finGeo = makeTaperedTube(finPts, [0.022 * S, 0.018 * S, 0.004 * S], 10, 8, {
            profile: 'blade_lock', aspect: 1.5, widthHint: [1, 0, 0]
        });
        trunk.upperTorsoHost.add(makeMesh(`elem_dorsal_fin_${i + 1}`, finGeo, i === 1 ? matFoam : matWater));
        finGeo.dispose();
    }

    // Neck bridge + sculpted seafoam collar
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12), matWater);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.098 * S, 0], [0.116 * S, 0.018 * S], [0.092 * S, 0.044 * S], [0.064 * S, 0.036 * S], [0, 0.032 * S]
    ], 16);
    const collarMesh = markNamedPart(makeMesh('elem_wave_collar', collarGeo, matFoam));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // Head, Glowing Eyes, Cheek Ripples, Facial Morphs & Aquatic Ear Fins
    const headMesh = markNamedPart(makeMesh('elem_head', makeVinylHead(L.headH, 20), matWater));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${side}`, {
            radius: rEye, irisColor: coreHex, pupilShape: 'round', highlightStyle: 'star',
            showLash: true, showEyelid: true, eyelidColor: pal.deepWater, skinMat: matWater
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.4, scaleY: 0.65, scaleZ: 0.45 });
        const blushMesh = makeMesh(`elem_cheek_ripple_${side}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.004 * S
        });
        blushGeo.dispose();

        // Sculpted aquatic ear fin
        const earBase = evalVinylHeadPoint(L.headH, sgn * 90, -2, -0.010 * S);
        const earPts = [
            [earBase[0], earBase[1] + L.headH * 0.46, earBase[2]],
            [earBase[0] + sgn * 0.055 * S, earBase[1] + L.headH * 0.46 + 0.022 * S, earBase[2] - 0.028 * S],
            [earBase[0] + sgn * 0.092 * S, earBase[1] + L.headH * 0.46 + 0.052 * S, earBase[2] - 0.064 * S]
        ];
        const earGeo = makeTaperedTube(earPts, [0.026 * S, 0.020 * S, 0.005 * S], 10, 8, {
            profile: 'blade_lock', aspect: 1.65, widthHint: [0, 1, 0]
        });
        trunk.headPivot.add(makeMesh(`elem_ear_fin_${side}`, earGeo, matFoam));
        earGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matWater, lip: matDeepWater }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    // Hair + Headgear variants (wave_crown | abyssal_helm | bare_crest)
    const isHelm = headgearStyle === 'abyssal_helm';
    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matDeepWater, {
        hasAhoge: headgearStyle === 'bare_crest',
        underHelmet: isHelm,
        claspMat: matBrass
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (isHelm) {
        const helmCfg = {
            style: 'combat_helm',
            expand: 1.07,
            crownExpand: 1.11,
            sideExpand: 1.07,
            backExpand: 1.08,
            wallThick: 0.018 * S,
            faceOpenHalfWDeg: 54,
            faceTopElevDeg: 22,
            faceBotElevDeg: -26,
            browPeak: 0.018 * S,
            browOverhang: 0.020 * S,
            napeFlare: 0.016 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('elem_abyssal_helm', helmGeo, matStone));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle', visorThick: 0.010 * S });
        const visorMesh = markNamedPart(makeMesh('elem_abyssal_visor', visorGeo, matGlass));
        visorMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();

        const hTop = evalVinylHeadPoint(L.headH, 0, 74, 0.018 * S);
        const hBack = evalVinylHeadPoint(L.headH, 180, 48, 0.024 * S);
        const hCrestPts = [
            [0, hTop[1] + L.headH * 0.46, hTop[2]],
            [0, L.headH * 1.06, -0.02 * S],
            [0, hBack[1] + L.headH * 0.46 + 0.04 * S, hBack[2] - 0.05 * S]
        ];
        const hCrestGeo = makeTaperedTube(hCrestPts, [0.024 * S, 0.028 * S, 0.006 * S], 12, 8, {
            profile: 'blade_lock', aspect: 1.6, widthHint: [1, 0, 0]
        });
        trunk.headPivot.add(makeMesh('elem_helm_crest', hCrestGeo, matBrass));
        hCrestGeo.dispose();
    } else if (headgearStyle === 'wave_crown') {
        const crownBandPts = [];
        for (let i = 0; i <= 10; i++) {
            const az = -125 + (250 * i) / 10;
            const pt = evalVinylHeadPoint(L.headH, az, 46, 0.016 * S);
            crownBandPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const crownBandGeo = makeTaperedTube(crownBandPts, 0.014 * S, 18, 8, { profile: 'd_trim', aspect: 1.2 });
        trunk.headPivot.add(markNamedPart(makeMesh('elem_wave_crown_band', crownBandGeo, matBrass)));
        crownBandGeo.dispose();

        // Asymmetric wave-crest spires (left taller than right for vinyl hero charm)
        const spireSpecs = [
            { az: 0, el: 50, h: 0.115 * S, tiltX: 0.018 * S, mat: matBrass },
            { az: 36, el: 48, h: 0.132 * S, tiltX: 0.042 * S, mat: matFoam },
            { az: -34, el: 48, h: 0.088 * S, tiltX: -0.028 * S, mat: matFoam }
        ];
        for (let i = 0; i < spireSpecs.length; i++) {
            const sp = spireSpecs[i];
            const bp = evalVinylHeadPoint(L.headH, sp.az, sp.el, 0.012 * S);
            const sPts = [
                [bp[0], bp[1] + L.headH * 0.46 - 0.010 * S, bp[2]],
                [bp[0] + sp.tiltX * 0.5, bp[1] + L.headH * 0.46 + sp.h * 0.55, bp[2] + 0.010 * S],
                [bp[0] + sp.tiltX, bp[1] + L.headH * 0.46 + sp.h, bp[2] - 0.018 * S]
            ];
            const sGeo = makeTaperedTube(sPts, [0.022 * S, 0.015 * S, 0.004 * S], 10, 8, {
                profile: 'blade_lock', aspect: 1.4, widthHint: [1, 0, 0]
            });
            trunk.headPivot.add(makeMesh(`elem_crown_spire_${i + 1}`, sGeo, sp.mat));
            sGeo.dispose();
        }

        const cPearlPt = evalVinylHeadPoint(L.headH, 0, 48, 0.024 * S);
        const cPearlGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.06 });
        const cPearl = makeMesh('elem_crown_pearl', cPearlGeo, matCore, false);
        cPearl.position.set(cPearlPt[0], cPearlPt[1] + L.headH * 0.46, cPearlPt[2]);
        trunk.headPivot.add(cPearl);
        cPearlGeo.dispose();

        // Orbiting translucent water-droplet halo around crown
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3 + 0.4;
            const rDrop = 0.022 * S;
            const dGeo = makeSmoothBlob(rDrop, { wSeg: 10, hSeg: 8, amp: 0.12, scaleY: 1.35, seed: 31 + i });
            const dMesh = makeMesh(`elem_crown_droplet_${i + 1}`, dGeo, matGlass, false);
            dMesh.position.set(Math.cos(ang) * 0.255 * S, L.headH * 0.96 + (i % 2) * 0.025 * S, Math.sin(ang) * 0.24 * S);
            dMesh.userData.allowFloat = true;
            trunk.headPivot.add(dMesh);
            dGeo.dispose();
        }
    } else {
        // bare_crest: curling sculpted aqua wave crest on crown + 2 floating mana droplets
        const cBase = evalVinylHeadPoint(L.headH, 16, 62, -0.008 * S);
        const cPts = [
            [cBase[0], cBase[1] + L.headH * 0.46, cBase[2]],
            [cBase[0] + 0.025 * S, L.headH * 1.04, cBase[2] - 0.03 * S],
            [cBase[0] + 0.048 * S, L.headH * 1.12, cBase[2] - 0.08 * S],
            [cBase[0] + 0.028 * S, L.headH * 1.05, cBase[2] - 0.13 * S]
        ];
        const cGeo = makeTaperedTube(cPts, [0.034 * S, 0.028 * S, 0.018 * S, 0.005 * S], 12, 8, {
            profile: 'blade_lock', aspect: 1.5, widthHint: [1, 0, 0]
        });
        trunk.headPivot.add(markNamedPart(makeMesh('elem_bare_wave_crest', cGeo, matFoam)));
        cGeo.dispose();

        for (const sgn of [-1, 1]) {
            const dGeo = makeSmoothBlob(0.020 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleY: 1.3 });
            const dMesh = makeMesh(`elem_bare_droplet_${sgn > 0 ? 'l' : 'r'}`, dGeo, matCore, false);
            dMesh.position.set(sgn * 0.24 * S, L.headH * 0.84 + (sgn > 0 ? 0.02 * S : -0.01 * S), -0.02 * S);
            dMesh.userData.allowFloat = true;
            trunk.headPivot.add(dMesh);
            dGeo.dispose();
        }
    }

    // Arms, Tide-Stone Bracers, Mitten Hands & Articulated Wave-Crest Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matWater, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, {
            clearance: 0.014 * S, flareTop: 0.014 * S, flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matStone)));
        bracerGeo.dispose();

        const bandGeo = makeConformedLimbCuff(arm, {
            yStartFrac: 0.14, yEndFrac: 0.34, clearance: 0.020 * S, flareTop: 0.006 * S, flareBot: 0.004 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`bracer_band_${side}`, bandGeo, matBrass));
        bandGeo.dispose();

        const bGemGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.06 });
        const bGem = makeMesh(`bracer_gem_${side}`, bGemGeo, matCore, false);
        bGem.position.set(sgn * 0.066 * S, -L.lowerArmLen * 0.44, 0.014 * S);
        arm.lowerAttachFrame.add(bGem);
        bGemGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matWater, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.135 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.022 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matStone));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRimGeo = makeCurvedPatch(pW * 0.84, pH * 0.78, 0.014 * S, 2.6 / Math.max(0.05, pW * 0.84), 1.4 / Math.max(0.05, pH * 0.78), { oval: 0.70 });
            const pRim = makeMesh(`pauldron_trim_${side}`, pRimGeo, matBrass);
            pRim.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pRim.position.set(sgn * (pW * 0.36), 0.034 * S, 0);
            pPivot.add(pRim);
            pRimGeo.dispose();

            if (pauldronsTier >= 3) {
                const wPts = [
                    [sgn * 0.025 * S, 0.028 * S, 0],
                    [sgn * 0.088 * S, 0.095 * S, -0.018 * S],
                    [sgn * 0.125 * S, 0.145 * S, -0.055 * S]
                ];
                const wGeo = makeTaperedTube(wPts, [0.026 * S, 0.020 * S, 0.005 * S], 10, 8, {
                    profile: 'blade_lock', aspect: 1.5, widthHint: [0, 0, 1]
                });
                pPivot.add(makeMesh(`pauldron_crest_${side}`, wGeo, matFoam));
                wGeo.dispose();

                const sGemGeo = makeSmoothBlob(0.018 * S, { wSeg: 10, hSeg: 8, amp: 0.06 });
                const sGem = makeMesh(`pauldron_orb_${side}`, sGemGeo, matCore, false);
                sGem.position.set(sgn * (pW * 0.38), 0.044 * S, 0.022 * S);
                pPivot.add(sGem);
                sGemGeo.dispose();
            }
        }
    }

    // Legs, Tide-Stone Greaves & Stylized Wave Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matDeepWater, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = makeConformedLimbCuff(leg, {
            yStartFrac: 0.08, yEndFrac: 0.52, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`greave_${side}`, greaveGeo, matFoam));
        greaveGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matStone, sole: matDeepWater, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Flowing Skinned Water-Ribbon Sash (scarf_pivot -> scarf_1..3_bone)
    buildHumanoidScarf(torsoSpec, trunk, matFoam, {
        scale: S, side: 'l', tasselMat: matCore,
        hasFrontDrape: true, hasTail: true, tailLen: 0.50 * S, tailFlareZ: -0.09 * S
    });

    // Mandatory + Role-Specific Blind-Plug Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.03 * S, 0.04 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.85, trunk.toUpperTorsoY(L.shoulderLocalY + 0.14 * S), -0.02 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_elem_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    // Micro-organic variation seed touch (kept deterministic)
    const _seedCheck = rand();
    if (_seedCheck < -1) coreOrb.visible = false;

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