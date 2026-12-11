// Asset: ice_elemental | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Crystalline Frost Guardian with Articulated Core, Dorsal Ice Spires & Swappable Headgear
// Archetype: humanoid_character | Rig: biped_humanoid (lite_11 / standard_15)

export const meta = {
    id: 'ice_elemental',
    name: 'Ice Elemental',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'elemental', 'ice', 'frost', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacier_core', options: ['glacier_core', 'abyssal_frost', 'aurora_prism'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.10, min: 0.94, max: 1.26, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'frost_crown', options: ['frost_crown', 'glacier_horns', 'crystal_halo'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Glacier Sentinel', values: { colorway: 'glacier_core', accentColor: '', buildWidth: 1.10, pauldronsTier: 2, headgearStyle: 'frost_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Frost Sprite', values: { colorway: 'glacier_core', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'crystal_halo', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Permafrost Titan', values: { colorway: 'abyssal_frost', accentColor: '', buildWidth: 1.26, pauldronsTier: 3, headgearStyle: 'glacier_horns', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Aurora Wraith', values: { colorway: 'aurora_prism', accentColor: '#00E5FF', buildWidth: 1.10, pauldronsTier: 3, headgearStyle: 'crystal_halo', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Glacier Ram', values: { colorway: 'abyssal_frost', accentColor: '#FF3B6B', buildWidth: 1.02, pauldronsTier: 2, headgearStyle: 'glacier_horns', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['frost_crystal_staff', 'glacial_rune_shield', 'frozen_shard_projectile', 'arctic_ice_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        registerMaterialEffect, markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier_core', 'abyssal_frost', 'aurora_prism'], 'glacier_core');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.26, 1.10);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['frost_crown', 'glacier_horns', 'crystal_halo'], 'frost_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        glacier_core: {
            iceBody: '#C6ECFA', crystal: '#86D5F5', stone: '#3B5875', slate: '#26384B',
            silver: '#B8D4E8', snow: '#EEF5FB', glass: '#8FD3F4', core: '#00E5FF', blush: '#7CCBF2'
        },
        abyssal_frost: {
            iceBody: '#9BC4E2', crystal: '#5AA9E6', stone: '#283A52', slate: '#1A2636',
            silver: '#9AB2C8', snow: '#DCEEFB', glass: '#64B5F6', core: '#38BDF8', blush: '#5E9ED6'
        },
        aurora_prism: {
            iceBody: '#D4E4FA', crystal: '#9BB8F8', stone: '#3D3461', slate: '#251F42',
            silver: '#C4C8E8', snow: '#F0F6FF', glass: '#A8D8FF', core: '#00E5FF', blush: '#A88BF5'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.glacier_core;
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
        soleH: 0.044 * S,
        pauldronsTier,
        buildWidth
    });

    const matIceBody = makeMat('mat_ice_body', 'organic_skin', {
        color: pal.iceBody, roughness: 0.40, metalness: 0.04, aoMode: 'cool', aoBottom: 0.76
    });
    const matCrystal = makeMat('mat_ice_crystal', 'primary_surface', {
        color: pal.crystal, roughness: 0.16, metalness: 0.14, hdrClearcoat: 0.55, aoMode: 'cool', aoBottom: 0.72
    });
    const matStone = makeMat('mat_frost_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03, microKind: 'stone', aoMode: 'cool', aoBottom: 0.68
    });
    const matSlate = makeMat('mat_frost_slate', 'secondary_trim', {
        color: pal.slate, roughness: 0.74, metalness: 0.06, microKind: 'stone', aoMode: 'cool'
    });
    const matSilver = makeMat('mat_frost_silver', 'metal_hardware', {
        color: pal.silver, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matSnow = makeMat('mat_frost_snow', 'cloth_accent', {
        color: pal.snow, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'cool'
    });
    const matGlass = makeMat('mat_ice_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matBlush = makeMat('mat_ice_blush', 'organic_skin', {
        color: pal.blush, roughness: 0.36, metalness: 0.04
    });
    const matCore = makeMat('mat_frost_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.85, pulseAmpRange: [0.82, 1.24] });

    const matCoreRune = makeCanvasDecal('mat_core_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.032;
        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI) / 3;
            const x1 = cx + Math.cos(ang) * w * 0.12;
            const y1 = cy + Math.sin(ang) * h * 0.12;
            const x2 = cx + Math.cos(ang) * w * 0.36;
            const y2 = cy + Math.sin(ang) * h * 0.36;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
            const bx = cx + Math.cos(ang) * w * 0.25;
            const by = cy + Math.sin(ang) * h * 0.25;
            for (const s of [-1, 1]) {
                const a2 = ang + s * 0.65;
                ctx.beginPath();
                ctx.moveTo(bx, by);
                ctx.lineTo(bx + Math.cos(a2) * w * 0.09, by + Math.sin(a2) * h * 0.09);
                ctx.stroke();
            }
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.08, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, tint: coreHex, clipCircle: true, roughness: 0.14, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.35 : 0.30,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.30,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier_core;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_ice_body) matByName.mat_ice_body.color.set(p.iceBody);
        if (matByName.mat_ice_crystal) matByName.mat_ice_crystal.color.set(p.crystal);
        if (matByName.mat_frost_stone) matByName.mat_frost_stone.color.set(p.stone);
        if (matByName.mat_frost_slate) matByName.mat_frost_slate.color.set(p.slate);
        if (matByName.mat_frost_silver) matByName.mat_frost_silver.color.set(p.silver);
        if (matByName.mat_frost_snow) matByName.mat_frost_snow.color.set(p.snow);
        if (matByName.mat_ice_glass) matByName.mat_ice_glass.color.set(p.glass);
        if (matByName.mat_ice_blush) matByName.mat_ice_blush.color.set(p.blush);
        if (matByName.mat_frost_core) {
            matByName.mat_frost_core.color.set(cHex);
            setDayEmissive(matByName.mat_frost_core, cHex, 0.35);
            setNightEmissive(matByName.mat_frost_core, cHex, 1.45);
        }
        if (matByName.mat_core_rune_decal) {
            matByName.mat_core_rune_decal.color.set(cHex);
            setDayEmissive(matByName.mat_core_rune_decal, cHex, 0.30);
            setNightEmissive(matByName.mat_core_rune_decal, cHex, 1.35);
        }
    });

    const makeShardGeo = (rBase, h, sides = 6) => {
        const raw = makeLatheProfile([
            [0, 0],
            [rBase * 0.82, 0.002 * S],
            [rBase, h * 0.26],
            [rBase * 0.64, h * 0.72],
            [0, h]
        ], sides);
        const faceted = makeFaceted(raw, true);
        return bakeConvexEdgeHighlight(faceted, 0.14);
    };

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.35);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matSlate);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matIceBody));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.92, {
        clearance: 0.013 * S, thickness: 0.016 * S, hemFlare: 0.020 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('frost_stone_tunic', tunicGeo, matStone)));
    tunicGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.48, L.torsoH * 0.94, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    });
    const cuirass = markNamedPart(makeMesh('glacier_cuirass', cuirassGeo, matCrystal));
    cuirass.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirass);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.06 * S, 0.14 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(makeMesh('frost_belt', beltGeo, matSlate));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleFrameGeo = makeRoundedBox(0.068 * S, 0.056 * S, 0.024 * S, 0.008 * S, 2, 2.4);
    const buckleFrame = makeMesh('frost_belt_buckle_frame', buckleFrameGeo, matSilver);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeShardGeo(0.018 * S, 0.036 * S, 6);
    const buckleGem = makeMesh('frost_belt_buckle_gem', buckleGemGeo, matCore, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1] - 0.016 * S, bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    // Hero Asymmetry #1: Diagonal permafrost-silver bandolier + left hip frost rune pouch
    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.36, L.torsoH * 0.89, 0.02 * S],
        [-L.torsoW * 0.40, 0.11 * S, 0.02 * S],
        { mode: 'cross_chest', clearance: 0.020 * S, strapWidth: 0.042 * S, strapThick: 0.014 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('frost_bandolier_strap', strapGeo, matSlate)));
    strapGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.48, 0.024 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.084 * S, 0.068 * S, 0.014 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('hip_rune_pouch_l', pouchGeo, matStone));
    pouchMesh.position.set(pouchPos[0], pouchPos[1] - 0.02 * S, pouchPos[2]);
    pouchMesh.rotation.set(0, 0.12, -0.14);
    trunk.hipsPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.024 * S, 0.026 * S, 0.018 * S, 0.005 * S, 2, 2.5);
    const pouchClasp = makeMesh('hip_pouch_clasp_l', pouchClaspGeo, matSilver);
    pouchClasp.position.set(pouchPos[0] + 0.028 * S, pouchPos[1] - 0.012 * S, pouchPos[2] + 0.004 * S);
    trunk.hipsPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    // Sculpted waist permafrost tasset plates
    const tassetConfigs = [
        { name: 'tasset_front', pos: [0, -0.02 * S, pelvisD * 0.50 + 0.006 * S], rot: [0.16, 0, 0], size: [0.11 * S, 0.14 * S, 0.024 * S], mat: matSnow },
        { name: 'tasset_l', pos: [pelvisW * 0.49, -0.015 * S, 0.01 * S], rot: [0, 0, -0.22], size: [0.028 * S, 0.13 * S, 0.12 * S], mat: matStone },
        { name: 'tasset_r', pos: [-pelvisW * 0.49, -0.015 * S, 0.01 * S], rot: [0, 0, 0.22], size: [0.028 * S, 0.13 * S, 0.12 * S], mat: matStone }
    ];
    for (const tc of tassetConfigs) {
        const tGeo = bakeConvexEdgeHighlight(makeRoundedBox(tc.size[0], tc.size[1], tc.size[2], 0.008 * S, 2, 2.4, 0.84), 0.10);
        const tMesh = makeMesh(tc.name, tGeo, tc.mat);
        tMesh.position.set(tc.pos[0], tc.pos[1], tc.pos[2]);
        tMesh.rotation.set(tc.rot[0], tc.rot[1], tc.rot[2]);
        trunk.hipsPivot.add(tMesh);
        tGeo.dispose();
    }

    // Chest Energy Core (`core_pivot` standard contract)
    const corePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.012 * S);
    const coreBezelGeo = makeLatheProfile([
        [0, -0.016 * S],
        [0.068 * S, -0.016 * S],
        [0.072 * S, 0.004 * S],
        [0.056 * S, 0.016 * S],
        [0, 0.016 * S]
    ], 12);
    const coreBezel = markNamedPart(makeMesh('chest_core_bezel', coreBezelGeo, matSilver));
    coreBezel.position.set(corePos[0], trunk.toUpperTorsoY(corePos[1]), corePos[2] - 0.006 * S);
    coreBezel.rotation.x = Math.PI * 0.5;
    trunk.upperTorsoHost.add(coreBezel);
    coreBezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [corePos[0], trunk.toUpperTorsoY(corePos[1]), corePos[2] + 0.012 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0.004 * S, bobHz: 1.2 }
    });
    const rCore = 0.044 * S;
    const coreGemRaw = makeLatheProfile([
        [0, -rCore * 0.95],
        [rCore, 0],
        [0, rCore * 0.95]
    ], 8);
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(coreGemRaw, true), 0.16);
    const coreGem = markNamedPart(makeMesh('chest_core_crystal', coreGemGeo, matCore, false));
    coreGem.scale.set(1.0, 1.15, 0.52);
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    const runePlateGeo = new THREE.CylinderGeometry(rCore * 0.96, rCore * 0.96, 0.008 * S, 16);
    const runePlate = makeMesh('chest_rune_backing', runePlateGeo, matSlate, false);
    runePlate.rotation.x = Math.PI * 0.5;
    runePlate.position.set(0, 0, -0.006 * S);
    corePivot.add(runePlate);
    runePlateGeo.dispose();

    mountSurfaceDecal('chest_core_rune', runePlate, matCoreRune, [rCore * 1.72, rCore * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: corePivot
    });

    // Dedicated Back-View Focal Anchor: Permafrost Dorsal Spine + 3 Glacier Crystal Spires
    const backAnchorZ = -(L.torsoD * 0.5 + 0.016 * S);
    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.24 * S, 0.052 * S, 0.014 * S, 2, 2.3, 0.85), 0.10);
    const backPlate = markNamedPart(makeMesh('dorsal_frost_spine', backPlateGeo, matStone));
    backPlate.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.62), backAnchorZ);
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();

    const backVentGeo = makeRoundedBox(0.036 * S, 0.11 * S, 0.022 * S, 0.006 * S, 2, 2.4);
    const backVent = makeMesh('dorsal_core_vent', backVentGeo, matCore, false);
    backVent.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.58), backAnchorZ - 0.022 * S);
    trunk.upperTorsoHost.add(backVent);
    backVentGeo.dispose();

    const backSpireSpecs = [
        { name: 'dorsal_spire_center', pos: [0, L.torsoH * 0.72, backAnchorZ - 0.012 * S], rot: [-0.52, 0, 0.04], r: 0.036 * S, h: 0.24 * S, mat: matCrystal },
        { name: 'dorsal_spire_l', pos: [0.056 * S, L.torsoH * 0.68, backAnchorZ - 0.006 * S], rot: [-0.46, 0, -0.44], r: 0.032 * S, h: 0.22 * S, mat: matGlass },
        { name: 'dorsal_spire_r', pos: [-0.052 * S, L.torsoH * 0.66, backAnchorZ - 0.006 * S], rot: [-0.48, 0, 0.36], r: 0.026 * S, h: 0.17 * S, mat: matCrystal }
    ];
    for (const sp of backSpireSpecs) {
        const sGeo = makeShardGeo(sp.r, sp.h, 6);
        const sMesh = markNamedPart(makeMesh(sp.name, sGeo, sp.mat));
        sMesh.position.set(sp.pos[0], trunk.toUpperTorsoY(sp.pos[1]), sp.pos[2]);
        sMesh.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
        trunk.upperTorsoHost.add(sMesh);
        sGeo.dispose();
    }

    for (const [idx, sx] of [-0.042 * S, 0.042 * S].entries()) {
        const rivGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.018 * S, 8);
        const riv = makeMesh(`dorsal_rivet_${idx}`, rivGeo, matSilver);
        riv.rotation.x = Math.PI * 0.5;
        riv.position.set(sx, trunk.toUpperTorsoY(L.torsoH * 0.52), backAnchorZ - 0.022 * S);
        trunk.upperTorsoHost.add(riv);
        rivGeo.dispose();
    }

    // Neck Bridge & Frost-Rime Collar (sculpted around neck_column, not makeConformedGarmentShell)
    const neckGeo = new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.11 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matIceBody);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const collarPts = [];
    for (let i = 0; i <= 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        collarPts.push([Math.cos(a) * 0.078 * S, Math.sin(a * 2) * 0.008 * S, Math.sin(a) * 0.072 * S]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.022 * S, 16, 8, { closed: true });
    const collarMesh = makeMesh('frost_rime_collar', collarGeo, matSnow);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.006 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // Head, Eyes, Facial Morphs, Spiky Crystal Hair & Headgear
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matIceBody));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: coreHex, pupilShape: 'round', highlightStyle: 'star',
            showLash: true, showEyelid: true, eyelidColor: pal.iceBody, skinMat: matIceBody
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
        const blushGeo = makeRoundedBox(0.042 * L.headH, 0.020 * L.headH, 0.012 * L.headH, 0.006 * L.headH, 2, 2.4);
        const blushMesh = makeMesh(`cheek_frost_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matIceBody }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matCrystal, { hasAhoge: true });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    // Headgear Structure Knob (`frost_crown` | `glacier_horns` | `crystal_halo`)
    if (headgearStyle === 'frost_crown') {
        const crownBandPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + (i / 16) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 46, 0.016 * S);
            crownBandPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const crownBandGeo = makeTaperedTube(crownBandPts, 0.016 * S, 20, 8, { closed: true });
        trunk.headPivot.add(markNamedPart(makeMesh('frost_crown_band', crownBandGeo, matSilver)));
        crownBandGeo.dispose();

        const crownSpireSpecs = [
            { az: 0, el: 50, r: 0.024 * S, h: 0.14 * S, tiltX: 0.18, tiltZ: 0.04, mat: matCore },
            { az: 36, el: 48, r: 0.020 * S, h: 0.11 * S, tiltX: 0.12, tiltZ: -0.26, mat: matCrystal },
            { az: -36, el: 48, r: 0.022 * S, h: 0.125 * S, tiltX: 0.14, tiltZ: 0.30, mat: matGlass },
            { az: 78, el: 46, r: 0.017 * S, h: 0.085 * S, tiltX: 0.04, tiltZ: -0.42, mat: matCrystal },
            { az: -78, el: 46, r: 0.017 * S, h: 0.085 * S, tiltX: 0.04, tiltZ: 0.42, mat: matCrystal }
        ];
        for (const [idx, sp] of crownSpireSpecs.entries()) {
            const pt = evalVinylHeadPoint(L.headH, sp.az, sp.el, 0.010 * S);
            const sGeo = makeShardGeo(sp.r, sp.h, 6);
            const sMesh = makeMesh(`frost_crown_spire_${idx}`, sGeo, sp.mat);
            sMesh.position.set(pt[0], pt[1] + L.headH * 0.46, pt[2]);
            sMesh.rotation.set(sp.tiltX, 0, sp.tiltZ);
            trunk.headPivot.add(sMesh);
            sGeo.dispose();
        }
    } else if (headgearStyle === 'glacier_horns') {
        const browPt = evalVinylHeadPoint(L.headH, 0, 44, 0.014 * S);
        const browGemGeo = makeShardGeo(0.020 * S, 0.052 * S, 6);
        const browGem = makeMesh('glacier_brow_gem', browGemGeo, matCore, false);
        browGem.position.set(browPt[0], browPt[1] + L.headH * 0.46 - 0.012 * S, browPt[2]);
        browGem.rotation.x = 0.25;
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const basePt = evalVinylHeadPoint(L.headH, sgn * 62, 34, -0.008 * S);
            const y0 = basePt[1] + L.headH * 0.46;
            const hornScale = side === 'l' ? 1.0 : 0.86;
            const hPts = [
                [basePt[0], y0, basePt[2]],
                [basePt[0] + sgn * 0.075 * S * hornScale, y0 + 0.065 * S * hornScale, basePt[2] - 0.015 * S],
                [basePt[0] + sgn * 0.125 * S * hornScale, y0 + 0.145 * S * hornScale, basePt[2] - 0.055 * S],
                [basePt[0] + sgn * 0.092 * S * hornScale, y0 + 0.215 * S * hornScale, basePt[2] - 0.088 * S]
            ];
            const hornGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube(hPts, [0.036 * S, 0.028 * S, 0.018 * S, 0.005 * S], 12, 6, { profile: 'round' }), true), 0.14);
            trunk.headPivot.add(markNamedPart(makeMesh(`glacier_horn_${side}`, hornGeo, matCrystal)));
            hornGeo.dispose();

            const ringGeo = new THREE.TorusGeometry(0.038 * S, 0.009 * S, 8, 14);
            const ringMesh = makeMesh(`glacier_horn_ferrule_${side}`, ringGeo, matSilver);
            ringMesh.position.set(basePt[0] + sgn * 0.012 * S, y0 + 0.012 * S, basePt[2]);
            ringMesh.rotation.set(0.2, sgn * 0.45, -sgn * 0.72);
            trunk.headPivot.add(ringMesh);
            ringGeo.dispose();
        }
    } else {
        const browPt = evalVinylHeadPoint(L.headH, 0, 44, 0.012 * S);
        const browGemGeo = makeShardGeo(0.018 * S, 0.044 * S, 6);
        const browGem = makeMesh('halo_brow_gem', browGemGeo, matCore, false);
        browGem.position.set(browPt[0], browPt[1] + L.headH * 0.46 - 0.010 * S, browPt[2]);
        browGem.rotation.x = 0.24;
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();

        const haloPivot = mountPivotAtLocal('halo_pivot', trunk.headPivot, [0, L.headH * 1.04, -0.02 * S], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.9 }
        });
        const haloRingGeo = new THREE.TorusGeometry(0.165 * S, 0.011 * S, 8, 24);
        const haloRing = markNamedPart(makeMesh('crystal_halo_ring', haloRingGeo, matSilver, false));
        haloRing.rotation.x = Math.PI * 0.5 - 0.14;
        haloRing.userData.allowFloat = true;
        haloPivot.add(haloRing);
        haloRingGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const pGeo = makeShardGeo(0.020 * S, 0.062 * S, 6);
            const pMesh = makeMesh(`crystal_halo_prism_${i}`, pGeo, i % 2 === 0 ? matCore : matGlass, false);
            pMesh.position.set(Math.cos(ang) * 0.165 * S, -0.024 * S + Math.sin(ang) * 0.022 * S, Math.sin(ang) * 0.165 * S);
            pMesh.userData.allowFloat = true;
            haloPivot.add(pMesh);
            pGeo.dispose();
        }
    }

    // Skinned Arms, Cuffs, Mitten Hands, Hand Sockets & Articulated Crystal Pauldrons
    const armLimitScale = pauldronsTier >= 3 ? 0.78 : roleProfile.limitsScale;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matIceBody, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const upperBandGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.22, yEndFrac: 0.62,
            clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.005 * S
        });
        arm.upperAttachFrame.add(makeMesh(`arm_band_${side}`, upperBandGeo, matStone));
        upperBandGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.88,
            clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`frost_bracer_${side}`, bracerGeo, matSlate)));
        bracerGeo.dispose();

        for (let k = 0; k < 2; k++) {
            const wSpikeGeo = makeShardGeo(0.015 * S, (0.052 + k * 0.016) * S, 6);
            const wSpike = makeMesh(`wrist_ice_spike_${side}_${k}`, wSpikeGeo, k === 0 ? matCrystal : matSilver);
            wSpike.position.set(sgn * 0.048 * S, -(0.065 + k * 0.048) * S, -0.012 * S);
            wSpike.rotation.set(-0.22, 0, -sgn * (1.18 + k * 0.12));
            arm.lowerAttachFrame.add(wSpike);
            wSpikeGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matIceBody, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.058 * S, 0.105 * S, 0.022 * S, 2, 2.3), 0.10);
            const capMesh = makeMesh(`shoulder_frost_cap_${side}`, capGeo, matCrystal);
            capMesh.position.set(sgn * 0.014 * S, 0.014 * S, 0);
            arm.upperAttachFrame.add(capMesh);
            capGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, Math.round(42 * armLimitScale)] } : { z: [-Math.round(42 * armLimitScale), 10] }
                }
            );
            const pW = 0.135 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, 0.145 * S, 0.024 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.145 * S), { oval: 0.72 }),
                0.12
            );
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matStone));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimGeo = makeRoundedBox(pW * 0.84, 0.020 * S, 0.032 * S, 0.006 * S, 2, 2.4);
            const trimMesh = makeMesh(`pauldron_trim_${side}`, trimGeo, matSilver);
            trimMesh.position.set(sgn * (pW * 0.42), 0.044 * S, 0);
            trimMesh.rotation.z = -sgn * 0.32;
            pPivot.add(trimMesh);
            trimGeo.dispose();

            // Hero Asymmetry #2: Left pauldron carries 1 extra oversized glacier crystal spire
            const shardCount = pauldronsTier + (side === 'l' ? 1 : 0);
            for (let j = 0; j < shardCount; j++) {
                const frac = shardCount > 1 ? j / (shardCount - 1) - 0.5 : 0;
                const hShard = (0.095 + (j === 0 && side === 'l' ? 0.045 : 0) + (pauldronsTier - 2) * 0.022) * S;
                const sGeo = makeShardGeo(0.024 * S, hShard, 6);
                const sMesh = makeMesh(`pauldron_crystal_${side}_${j}`, sGeo, j % 2 === 0 ? matCrystal : matGlass);
                sMesh.position.set(sgn * (pW * (0.28 + j * 0.14)), 0.036 * S, frac * 0.075 * S);
                sMesh.rotation.set(frac * 0.35 + (rand() - 0.5) * 0.06, 0, -sgn * (0.48 + j * 0.18));
                pPivot.add(sMesh);
                sGeo.dispose();
            }
        }
    }

    // Skinned Legs, Knee Crystal Guards & Stylized Permafrost Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSlate, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.084 * S, 0.048 * S, 0.016 * S, 2, 2.3), 0.12);
        const kneeMesh = makeMesh(`knee_guard_${side}`, kneeGeo, matCrystal);
        kneeMesh.position.set(0, -0.015 * S, 0.046 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const kneeStudGeo = makeShardGeo(0.014 * S, 0.032 * S, 6);
        const kneeStud = makeMesh(`knee_stud_${side}`, kneeStudGeo, matSilver);
        kneeStud.position.set(0, -0.012 * S, 0.064 * S);
        kneeStud.rotation.x = Math.PI * 0.5;
        leg.lowerAttachFrame.add(kneeStud);
        kneeStudGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matStone, sole: matSlate, hardware: matSilver
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Mandatory Sockets + 2 Role-Specific Autonomous Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.5 + 0.042 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.52, 0.04 * S, 0.04 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-(L.shoulderHalfW + 0.04 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.14 * S), 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_ice_elemental_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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