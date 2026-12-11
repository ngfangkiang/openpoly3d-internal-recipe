// Asset: air_elemental | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Vinyl Chibi Tempest Spirit
export const meta = {
    id: 'air_elemental',
    name: 'Air Elemental',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'elemental_core'],
    sceneTags: ['character', 'elemental', 'air', 'wind', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'zephyr_azure', options: ['zephyr_azure', 'storm_cobalt', 'aurora_gale'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'gale_crest', options: ['gale_crest', 'storm_diadem', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Zephyr Sentinel', values: { colorway: 'zephyr_azure', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'gale_crest', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Breeze Sprite', values: { colorway: 'zephyr_azure', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Cyclone Sovereign', values: { colorway: 'storm_cobalt', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'storm_diadem', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Tempest Surge', values: { colorway: 'aurora_gale', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'storm_diadem', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Gale Nomad', values: { colorway: 'aurora_gale', accentColor: '#7BF1A8', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'gale_crest', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['zephyr_wind_staff', 'tempest_wing_mantle', 'cyclone_vortex_rune', 'sky_temple_obelisk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube,
        makeFaceted, makeSmoothBlob, makeShockwaveRingGeo, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, mountPivotAtLocal, makeStrutBetween,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, snapToSurface, makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerMaterialEffect, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['zephyr_azure', 'storm_cobalt', 'aurora_gale'], 'zephyr_azure');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['gale_crest', 'storm_diadem', 'none'], 'gale_crest');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        zephyr_azure: { skin: '#D8F3FC', robe: '#2A72B8', trim: '#253752', gold: '#DFB15B', hair: '#7ED8F2', cloud: '#EEF8FC', core: '#00E5FF', ramp: ['#FFFFFF', '#99F6FF', '#28B5F4', '#16477A'] },
        storm_cobalt: { skin: '#C4D9EC', robe: '#283F7A', trim: '#1E2538', gold: '#C8A55C', hair: '#5E8AC7', cloud: '#D6E2F0', core: '#6BE8FF', ramp: ['#FFFFFF', '#B2E4FF', '#4478E0', '#161F4D'] },
        aurora_gale: { skin: '#D5F7EE', robe: '#1E7A74', trim: '#1F3A42', gold: '#E5BE67', hair: '#7CE8C8', cloud: '#EBFBF6', core: '#4DFFC3', ramp: ['#FFFFFF', '#B8FFE7', '#26D9A3', '#0E4C4A'] }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.zephyr_azure;
    const coreHex = resolveHex(accentColor, pal.core);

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
        rHalo: (0.28 + pauldronsTier * 0.025) * S,
        haloBackZ: -(0.12 * S + 0.082 * S)
    });

    const matSkin = makeMat('mat_air_skin', 'organic_skin', { color: pal.skin, roughness: 0.42, metalness: 0.04 });
    const matRobe = makeMat('mat_air_robe', 'cloth_accent', { color: pal.robe, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_air_trim', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matGold = makeMat('mat_air_gold', 'metal_hardware', { color: pal.gold, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_air_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.74 });
    const matCloud = makeMat('mat_air_cloud', 'stone_mineral', { color: pal.cloud, roughness: 0.88, metalness: 0.02 });
    const matCore = makeMat('mat_air_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const windTex = makeVfxAlphaGradient('arcane_glyph_band', { size: 256, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const matWindVfx = makeMat('mat_air_vortex', 'emissive_core', {
        color: '#FFFFFF', map: windTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.04,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.15 : 0.28,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    registerMaterialEffect(matWindVfx, { scrollUV: [0.55, -1.0], pulseHz: 1.25, pulseAmpRange: [0.8, 1.25] });

    const matRuneDecal = makeCanvasDecal('mat_air_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = pal.trim;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.045;
        ctx.lineCap = 'round';
        for (let i = 0; i < 3; i++) {
            const a0 = (i * Math.PI * 2) / 3 - Math.PI * 0.5;
            ctx.beginPath();
            ctx.arc(cx, cy, r * 0.52, a0, a0 + 1.45);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.2, nightEmissive: coreHex, nightEmissiveIntensity: 0.7, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.zephyr_azure;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_air_skin) matByName.mat_air_skin.color.set(p.skin);
        if (matByName.mat_air_robe) matByName.mat_air_robe.color.set(p.robe);
        if (matByName.mat_air_trim) matByName.mat_air_trim.color.set(p.trim);
        if (matByName.mat_air_gold) matByName.mat_air_gold.color.set(p.gold);
        if (matByName.mat_air_hair) matByName.mat_air_hair.color.set(p.hair);
        if (matByName.mat_air_cloud) matByName.mat_air_cloud.color.set(p.cloud);
        if (matByName.mat_air_core) {
            matByName.mat_air_core.color.set(g);
            setDayEmissive(matByName.mat_air_core, g, 0.35);
            setNightEmissive(matByName.mat_air_core, g, 1.45);
        }
        if (matByName.mat_air_vortex) {
            setDayEmissive(matByName.mat_air_vortex, g, 0.28);
            setNightEmissive(matByName.mat_air_vortex, g, 1.15);
        }
        if (matByName.mat_air_rune_decal) {
            setNightEmissive(matByName.mat_air_rune_decal, g, 0.7);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matTrim);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('elemental_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.93, {
        clearance: 0.013 * S, thickness: 0.015 * S, openFrontDeg: 28, lapelFlare: 0.014 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('elemental_tunic', tunicGeo, matRobe)));
    tunicGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.52, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('elemental_chest_harness', cuirassGeo, matGold));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(makeMesh('elemental_waist_sash', beltGeo, matTrim));
    beltGeo.dispose();

    const sashStrapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [-L.shoulderHalfW * 0.62, L.torsoH * 0.94, 0.02 * S],
        [L.torsoW * 0.42, 0.12 * S, 0.02 * S],
        { mode: 'cross_chest', clearance: 0.024 * S, strapWidth: 0.042 * S, strapThick: 0.011 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(makeMesh('elemental_wind_bandolier', sashStrapGeo, matGold));
    sashStrapGeo.dispose();

    const beltFront = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.072 * S, 0.072 * S, 0.024 * S, 0.014 * S, 2, 2.5);
    const buckleMesh = markNamedPart(makeMesh('waist_medallion', buckleGeo, matGold));
    buckleMesh.position.set(beltFront[0], beltFront[1], beltFront[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();
    mountSurfaceDecal('waist_rune_decal', buckleMesh, matRuneDecal, [0.056 * S, 0.056 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });

    const chestFront = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.70, 0, 0.006 * S);
    const bezelGeo = new THREE.TorusGeometry(0.044 * S, 0.010 * S, 8, lodSeg(18, 12));
    const chestBezel = makeMesh('chest_core_bezel', bezelGeo, matGold);
    chestBezel.position.set(chestFront[0], trunk.toUpperTorsoY(chestFront[1]), chestFront[2]);
    trunk.upperTorsoHost.add(chestBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [chestFront[0], trunk.toUpperTorsoY(chestFront[1]), chestFront[2] + 0.004 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'z' }
    }));
    const rCore = 0.032 * S;
    const coreCrystal = makeMesh('tempest_chest_crystal', makeFaceted(new THREE.OctahedronGeometry(rCore, 0)), matCore, false);
    coreCrystal.scale.set(0.85, 1.15, 0.65);
    corePivot.add(coreCrystal);
    for (const sgn of [-1, 1]) {
        const vaneGeo = makeRoundedBox(0.036 * S, 0.012 * S, 0.010 * S, 0.004 * S, 2, 2.3);
        const vane = makeMesh(`core_vane_${sgn > 0 ? 'l' : 'r'}`, vaneGeo, matGold);
        vane.position.set(sgn * 0.046 * S, 0, -0.002 * S);
        vane.rotation.z = sgn * 0.25;
        corePivot.add(vane);
        vaneGeo.dispose();
    }

    for (let i = 0; i < 2; i++) {
        const startDeg = i * 180 + 20;
        const swGeo = makeShockwaveRingGeo(L.torsoW * 0.62, L.torsoW * 0.84, 0.075 * S, {
            radialSeg: lodSeg(16, 10), ringSeg: 2, waveCount: 3, waveAmp: 0.016 * S, arcDeg: 135, startDeg
        });
        const swMesh = makeMesh(`waist_gale_arc_${i + 1}`, swGeo, matWindVfx, false);
        swMesh.position.set(0, 0.05 * S + i * 0.04 * S, 0);
        swMesh.rotation.z = (i === 0 ? 0.14 : -0.14);
        swMesh.userData.allowFloat = true;
        trunk.hipsPivot.add(swMesh);
        swGeo.dispose();
    }

    const rNeck = 0.058 * S;
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(rNeck * 0.94, rNeck * 1.06, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = new THREE.TorusGeometry(0.088 * S, 0.022 * S, 8, lodSeg(18, 12));
    const collarMesh = makeMesh('cloud_neck_collar', collarGeo, matCloud);
    collarMesh.rotation.x = Math.PI * 0.5;
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.005 * S), 0.004 * S);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('elemental_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: coreHex, pupilShape: 'round', highlightStyle: 'star',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle, accentColor: coreHex
    });

    const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: true, crownExpand: 1.12 });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle !== 'none') {
        const browPt = evalVinylHeadPoint(L.headH, 0, 34, 0.018 * S);
        const circletPts = [];
        for (let i = -3; i <= 3; i++) {
            const az = i * 24;
            const pt = evalVinylHeadPoint(L.headH, az, 34 - Math.abs(i) * 3, 0.016 * S);
            circletPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const circletGeo = makeTaperedTube(circletPts, [0.008 * S, 0.011 * S, 0.014 * S, 0.017 * S, 0.014 * S, 0.011 * S, 0.008 * S], 14, 8, { profile: 'd_trim' });
        trunk.headPivot.add(markNamedPart(makeMesh('headgear_circlet', circletGeo, matGold)));
        circletGeo.dispose();

        const crownGem = makeMesh('headgear_gem', makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)), matCore, false);
        crownGem.position.set(browPt[0], browPt[1] + L.headH * 0.46 + 0.014 * S, browPt[2] + 0.008 * S);
        crownGem.scale.set(0.75, 1.35, 0.65);
        trunk.headPivot.add(crownGem);

        for (const sgn of [-1, 1]) {
            const earPt = evalVinylHeadPoint(L.headH, sgn * 84, 16, 0.014 * S);
            const wingPts = headgearStyle === 'storm_diadem'
                ? [[0, 0, 0], [sgn * 0.055 * S, 0.055 * S, -0.04 * S], [sgn * 0.095 * S, 0.145 * S, -0.10 * S]]
                : [[0, 0, 0], [sgn * 0.045 * S, 0.035 * S, -0.03 * S], [sgn * 0.072 * S, 0.095 * S, -0.07 * S]];
            const finGeo = makeTaperedTube(wingPts, [0.016 * S, 0.020 * S, 0.005 * S], 10, 6, { profile: 'blade_lock', widthHint: [0, 1, 0] });
            const finMesh = makeMesh(`head_wind_fin_${sgn > 0 ? 'l' : 'r'}`, finGeo, headgearStyle === 'storm_diadem' ? matGold : matCloud);
            finMesh.position.set(earPt[0], earPt[1] + L.headH * 0.46, earPt[2]);
            trunk.headPivot.add(finMesh);
            finGeo.dispose();
        }
        if (headgearStyle === 'storm_diadem') {
            const spirePt = evalVinylHeadPoint(L.headH, 12, 58, 0.018 * S);
            const spireGeo = makeTaperedTube([[0, 0, 0], [0.018 * S, 0.075 * S, -0.02 * S], [0.032 * S, 0.14 * S, -0.05 * S]], [0.016 * S, 0.012 * S, 0.004 * S], 8, 6);
            const spire = makeMesh('diadem_asym_spire', spireGeo, matGold);
            spire.position.set(spirePt[0], spirePt[1] + L.headH * 0.46, spirePt[2]);
            trunk.headPivot.add(spire);
            spireGeo.dispose();
        }
    }

    const haloY = trunk.toUpperTorsoY(L.torsoH * 0.76);
    const backAnchorZ = -(L.torsoD * 0.46);
    makeStrutBetween('halo_mount_strut', [0, haloY, backAnchorZ + 0.025 * S], [0, haloY, L.haloBackZ], [0.018 * S, 0.014 * S], matGold, { embed: 0.018 * S, parent: trunk.upperTorsoHost });

    const haloPivot = markNamedPart(mountPivotAtLocal('halo_pivot', trunk.upperTorsoHost, [0, haloY, L.haloBackZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z' }
    }));
    const haloHub = makeMesh('halo_hub', makeRoundedBox(0.076 * S, 0.076 * S, 0.032 * S, 0.018 * S, 2, 2.5), matGold);
    haloPivot.add(haloHub);

    const haloRingGeo = new THREE.TorusGeometry(L.rHalo, 0.016 * S, 8, lodSeg(26, 16));
    const haloRing = markNamedPart(makeMesh('tempest_halo_ring', haloRingGeo, matGold));
    haloPivot.add(haloRing);
    haloRingGeo.dispose();

    const spokeCount = pauldronsTier >= 3 ? 6 : 4;
    for (let i = 0; i < spokeCount; i++) {
        const ang = (i * Math.PI * 2) / spokeCount + Math.PI * 0.25;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        makeStrutBetween(`halo_spoke_${i + 1}`, [c * 0.024 * S, s * 0.024 * S, 0], [c * L.rHalo, s * L.rHalo, 0], [0.010 * S, 0.008 * S], matGold, { embed: 0.012 * S, parent: haloPivot });

        const rCrystal = 0.028 * S;
        const shard = makeMesh(`halo_crystal_${i + 1}`, makeFaceted(new THREE.OctahedronGeometry(rCrystal, 0)), matCore, false);
        shard.position.set(c * (L.rHalo + 0.045 * S), s * (L.rHalo + 0.045 * S), 0);
        shard.rotation.z = ang - Math.PI * 0.5;
        shard.scale.set(0.65, 1.45, 0.65);
        haloPivot.add(shard);
    }

    for (const sgn of [-1, 1]) {
        const puffGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.8, scaleX: 1.25, scaleY: 0.78, scaleZ: 0.85, seed: sgn > 0 ? 11 : 23 });
        const puff = makeMesh(`halo_cloud_scroll_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matCloud);
        puff.position.set(sgn * (L.rHalo * 0.88), -L.rHalo * 0.48, 0.006 * S);
        haloPivot.add(puff);
        puffGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 21, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.08, yEndFrac: 0.72, clearance: 0.013 * S, flareTop: 0.010 * S, flareBot: 0.012 * S });
        arm.upperAttachFrame.add(makeMesh(`sleeve_${side}`, sleeveGeo, matRobe));
        sleeveGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.25, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`wind_bracer_${side}`, bracerGeo, matGold)));
        bracerGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.88 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matGold));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const cloudPadGeo = makeSmoothBlob(0.044 * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: 1.2, scaleY: 0.72, scaleZ: 1.1, seed: sgn > 0 ? 31 : 47 });
            const cloudPad = makeMesh(`pauldron_cloud_${side}`, cloudPadGeo, matCloud);
            cloudPad.position.set(sgn * (pW * 0.42), 0.042 * S, 0);
            pPivot.add(cloudPad);
            cloudPadGeo.dispose();

            if (pauldronsTier >= 3) {
                const pGem = makeMesh(`pauldron_gem_${side}`, makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), matCore, false);
                pGem.position.set(sgn * (pW * 0.48), 0.068 * S, 0.012 * S);
                pPivot.add(pGem);
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matTrim, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg', lowerBendXDeg: 0,
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.62, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        leg.lowerAttachFrame.add(makeMesh(`gale_greave_${side}`, greaveGeo, matGold));
        greaveGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matRobe, sole: matTrim, hardware: matGold }, { leg, soleH: L.soleH, scale: S });
    }

    buildHumanoidScarf(torsoSpec, trunk, matRobe, { scale: S, side: 'l', tasselMat: matGold });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.52, 0.08 * S, 0.03 * S], [0, 0.35, 0], {
        accepts: ['pickup', 'tome']
    });
    addAutoCollider(animGroup, { name: 'col_air_elemental_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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