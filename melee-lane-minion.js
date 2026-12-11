// Asset: melee_lane_minion | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl chibi armored MOBA melee lane minion with faction colorways, swappable headgear, and blind-plug combat sockets.

export const meta = {
    id: 'melee_lane_minion',
    name: 'Melee Lane Minion',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'minion', 'moba', 'knight', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'azure_order', options: ['azure_order', 'crimson_chaos', 'emerald_vanguard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.94, max: 1.24, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'pointed_hood', options: ['pointed_hood', 'combat_helm', 'dome_crest'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Azure Footman', values: { colorway: 'azure_order', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'pointed_hood', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recruit Minion', values: { colorway: 'azure_order', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'pointed_hood', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Super Vanguard', values: { colorway: 'crimson_chaos', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'combat_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Lane Surge', values: { colorway: 'azure_order', accentColor: '#00E5FF', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'combat_helm', nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Emerald Guard', values: { colorway: 'emerald_vanguard', accentColor: '#FF9E2C', buildWidth: 1.02, pauldronsTier: 3, headgearStyle: 'dome_crest', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['caster_lane_minion', 'siege_cannon_minion', 'minion_shortsword', 'lane_defense_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeSubdividedSheet, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor, makeHoodShell,
        mountPivotAtLocal, makeBonePivot, inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures,
        buildStylizedHairstyle, makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['azure_order', 'crimson_chaos', 'emerald_vanguard'], 'azure_order');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.24, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['pointed_hood', 'combat_helm', 'dome_crest'], 'pointed_hood');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        azure_order: { tunic: '#2F6FD6', armor: '#B8C4D0', trim: '#5A3A22', brass: '#D4A24C', skin: '#F4C6A8', hair: '#262A34', gem: '#00E5FF', visor: '#1E2D45' },
        crimson_chaos: { tunic: '#C93B4B', armor: '#525964', trim: '#4A3020', brass: '#D9A54C', skin: '#EBC0A3', hair: '#2A2226', gem: '#FF9E2C', visor: '#3A1E24' },
        emerald_vanguard: { tunic: '#3B8C5A', armor: '#A7B4BE', trim: '#563B24', brass: '#C99642', skin: '#F2C5A5', hair: '#3B2820', gem: '#3FB950', visor: '#1D362B' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.azure_order;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
        pelvisW: 0.34 * S * buildWidth,
        pelvisD: 0.22 * S,
        hipY: 0.67 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.315 * S,
        lowerLegLen: 0.315 * S,
        soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_minion_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_minion_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matTunic = makeMat('mat_minion_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_minion_leather', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matArmor = makeMat('mat_minion_armor', 'primary_surface', { color: pal.armor, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, hdrClearcoat: 0.25 });
    const matBrass = makeMat('mat_minion_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_minion_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matSole = makeMat('mat_minion_sole', 'stone_mineral', { color: '#2E333B', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matVisor = makeMat('mat_minion_visor', 'glass_clear', {
        color: pal.visor, roughness: 0.12, metalness: 0.38,
        emissive: gemHex, emissiveIntensity: nightMode ? 0.55 : 0.10,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.10, nightEmissive: gemHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matGem = makeMat('mat_minion_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30, nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.azure_order;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_minion_tunic) matByName.mat_minion_tunic.color.set(p.tunic);
        if (matByName.mat_minion_armor) matByName.mat_minion_armor.color.set(p.armor);
        if (matByName.mat_minion_leather) matByName.mat_minion_leather.color.set(p.trim);
        if (matByName.mat_minion_brass) matByName.mat_minion_brass.color.set(p.brass);
        if (matByName.mat_minion_visor) {
            matByName.mat_minion_visor.color.set(p.visor);
            setDayEmissive(matByName.mat_minion_visor, g, 0.10);
            setNightEmissive(matByName.mat_minion_visor, g, 0.55);
        }
        if (matByName.mat_minion_gem) {
            matByName.mat_minion_gem.color.set(g);
            setDayEmissive(matByName.mat_minion_gem, g, 0.30);
            setNightEmissive(matByName.mat_minion_gem, g, 1.45);
        }
    });

    const crestDecalMat = makeCanvasDecal('mat_minion_crest_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.tunic;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = w * 0.06;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - h * 0.27);
        ctx2d.lineTo(cx + w * 0.16, cy - h * 0.06);
        ctx2d.lineTo(cx + w * 0.07, cy + h * 0.24);
        ctx2d.lineTo(cx, cy + h * 0.30);
        ctx2d.lineTo(cx - w * 0.07, cy + h * 0.24);
        ctx2d.lineTo(cx - w * 0.16, cy - h * 0.06);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = gemHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy - h * 0.02, w * 0.075, 0, Math.PI * 2);
        ctx2d.fill();
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.15 });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisWidth = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisDepth = Math.max(hipSlice.rz * 2, L.pelvisD);
    const pelvisGeo = makeRoundedBox(pelvisWidth, 0.145 * S, pelvisDepth, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('minion_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, { clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.022 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('minion_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.92, { isArmorPlate: true, clearance: 0.009 * S, thickness: 0.019 * S });
    const cuirassMesh = markNamedPart(makeMesh('minion_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.017 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('minion_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.024 * S, 0.009 * S, 2, 2.5), 0.10);
    const buckleMesh = makeMesh('belt_buckle', buckleGeo, matBrass);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.018 * S, 0.008 * S, 2, 2.4);
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.011 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const rMedallion = 0.044 * S;
    const medPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.006 * S);
    const medGeo = makeLatheProfile([
        [0, -0.010 * S], [rMedallion * 0.96, -0.010 * S],
        [rMedallion, 0.0], [rMedallion * 0.92, 0.010 * S], [0, 0.010 * S]
    ], 16);
    const medMesh = makeMesh('chest_medallion', medGeo, matBrass);
    medMesh.rotation.x = Math.PI * 0.5;
    medMesh.position.set(medPos[0], trunk.toUpperTorsoY(medPos[1]), medPos[2]);
    trunk.upperTorsoHost.add(medMesh);
    medGeo.dispose();
    mountSurfaceDecal('chest_crest_decal', medMesh, crestDecalMat, [rMedallion * 1.72, rMedallion * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false
    });

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.85, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.25, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.010 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('bandolier_strap', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const rRivet = 0.011 * S;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    for (const [idx, yFrac, ang] of [[1, 0.78, 0.52], [2, 0.34, -0.58]]) {
        const rp = torsoSpec.evalOuterSurfaceAt(L.torsoH * yFrac, ang, 0.012 * S);
        const rv = makeMesh(`bandolier_rivet_${idx}`, rivetGeo, matBrass, false);
        rv.position.set(rp[0], rp[1], rp[2]);
        trunk.torsoPivot.add(rv);
    }

    const pouchPos = [pelvisWidth * 0.51, 0.045 * S, 0.035 * S];
    const pouchGeo = makeRoundedBox(0.068 * S, 0.095 * S, 0.078 * S, 0.016 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('hip_pouch_l', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.z = -0.14;
    trunk.hipsPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.074 * S, 0.038 * S, 0.084 * S, 0.010 * S, 2, 2.3);
    const pouchFlap = makeMesh('hip_pouch_flap_l', pouchFlapGeo, matTunic);
    pouchFlap.position.set(pouchPos[0] + 0.006 * S, pouchPos[1] + 0.034 * S, pouchPos[2]);
    pouchFlap.rotation.z = -0.14;
    trunk.hipsPivot.add(pouchFlap);
    pouchFlapGeo.dispose();

    const pouchClasp = makeMesh('hip_pouch_clasp_l', rivetGeo, matBrass, false);
    pouchClasp.position.set(pouchPos[0] + 0.038 * S, pouchPos[1] + 0.018 * S, pouchPos[2]);
    trunk.hipsPivot.add(pouchClasp);

    const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.115 * S, 0.13 * S, 0.018 * S, 1.8 / Math.max(0.05, 0.115 * S), 0.7 / Math.max(0.05, 0.13 * S), { oval: 0.45 }), 0.10);
    const tassetR = markNamedPart(makeMesh('hip_tasset_r', tassetGeo, matArmor));
    tassetR.position.set(-pelvisWidth * 0.50, 0.015 * S, 0.01 * S);
    tassetR.rotation.set(0, -Math.PI * 0.5, 0.22);
    trunk.hipsPivot.add(tassetR);
    tassetGeo.dispose();

    const tassetTrimGeo = makeRoundedBox(0.022 * S, 0.095 * S, 0.028 * S, 0.006 * S, 2, 2.3);
    const tassetTrim = makeMesh('hip_tasset_trim_r', tassetTrimGeo, matBrass);
    tassetTrim.position.set(-pelvisWidth * 0.54, 0.022 * S, 0.01 * S);
    tassetTrim.rotation.z = 0.22;
    trunk.hipsPivot.add(tassetTrim);
    tassetTrimGeo.dispose();

    const backZ = -torsoSpec.evalOuterAtY(L.torsoH * 0.66, 0.005 * S).rz;
    const spinePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.17 * S, 0.22 * S, 0.055 * S, 0.018 * S, 2, 2.4, 0.92), 0.10);
    const spinePlate = markNamedPart(makeMesh('back_spine_plate', spinePlateGeo, matArmor));
    spinePlate.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.66), backZ - 0.012 * S);
    trunk.upperTorsoHost.add(spinePlate);
    spinePlateGeo.dispose();

    const coreHousingGeo = makeLatheProfile([
        [0, -0.015 * S], [0.052 * S, -0.015 * S], [0.056 * S, 0.0], [0.044 * S, 0.024 * S], [0, 0.024 * S]
    ], 14);
    const coreHousing = makeMesh('back_core_housing', coreHousingGeo, matBrass);
    coreHousing.rotation.x = -Math.PI * 0.5;
    coreHousing.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.68), backZ - 0.036 * S);
    trunk.upperTorsoHost.add(coreHousing);
    coreHousingGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.68), backZ - 0.056 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 14, spinAxis: 'z' }
    });
    const rCore = 0.032 * S;
    const coreCrystalGeo = makeLatheProfile([
        [0, -rCore * 1.15], [rCore * 0.92, -rCore * 0.15], [rCore, 0.0], [rCore * 0.85, rCore * 0.25], [0, rCore * 1.15]
    ], 8);
    const coreCrystal = markNamedPart(makeMesh('back_mana_core', coreCrystalGeo, matGem, false));
    coreCrystal.rotation.x = Math.PI * 0.5;
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    const bedrollGeo = makeLatheProfile([
        [0, -0.115 * S], [0.044 * S, -0.115 * S], [0.048 * S, -0.095 * S],
        [0.046 * S, 0.0], [0.048 * S, 0.095 * S], [0.044 * S, 0.115 * S], [0, 0.115 * S]
    ], 14);
    const bedrollMesh = makeMesh('back_bedroll', bedrollGeo, matTunic);
    bedrollMesh.rotation.z = Math.PI * 0.5;
    bedrollMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.34), backZ - 0.034 * S);
    trunk.upperTorsoHost.add(bedrollMesh);
    bedrollGeo.dispose();

    const rollStrapGeo = makeLatheProfile([
        [0, -0.011 * S], [0.054 * S, -0.011 * S], [0.056 * S, 0.0], [0.054 * S, 0.011 * S], [0, 0.011 * S]
    ], 14);
    for (const sx of [-0.068 * S, 0.068 * S]) {
        const rs = makeMesh(`back_bedroll_strap_${sx > 0 ? 'l' : 'r'}`, rollStrapGeo, matLeather);
        rs.rotation.z = Math.PI * 0.5;
        rs.position.set(sx, trunk.toUpperTorsoY(L.torsoH * 0.34), backZ - 0.034 * S);
        trunk.upperTorsoHost.add(rs);
    }
    rollStrapGeo.dispose();

    if (pauldronsTier >= 2) {
        const tabardPivot = makeBonePivot('tabard_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisDepth * 0.5 + 0.016 * S)], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-12, 42], y: [-18, 18], z: [-18, 18] }
        });
        const rearTabardGeo = makeSubdividedSheet(0.20 * S, 0.32 * S, 0.012 * S, {
            segX: 6, segY: 8, topWidthRatio: 0.78, bottomWidthRatio: 1.15,
            curveZ: -0.055 * S, wrapCurvX: 1.0, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
        });
        const tabardRig = bindAutoSkinByAxis('tabard_rear', rearTabardGeo, matTunic, {
            boneCount: 2, bonePrefix: 'tabard', axis: 'y', invert: true, parent: tabardPivot
        });
        tabardRig.mesh.receiveShadow = false;
        markNamedPart(tabardRig.mesh);
        rearTabardGeo.dispose();

        const frontTabardGeo = makeRoundedBox(0.13 * S, 0.20 * S, 0.018 * S, 0.007 * S, 2, 2.3, 0.86);
        const frontTabard = makeMesh('tabard_front_flap', frontTabardGeo, matTunic);
        frontTabard.position.set(0, -0.055 * S, pelvisDepth * 0.5 + 0.012 * S);
        frontTabard.rotation.x = -0.10;
        trunk.hipsPivot.add(frontTabard);
        frontTabardGeo.dispose();

        const frontTrimGeo = makeRoundedBox(0.138 * S, 0.024 * S, 0.024 * S, 0.006 * S, 2, 2.3);
        const frontTrim = makeMesh('tabard_front_trim', frontTrimGeo, matBrass);
        frontTrim.position.set(0, -0.142 * S, pelvisDepth * 0.5 + 0.022 * S);
        frontTrim.rotation.x = -0.10;
        trunk.hipsPivot.add(frontTrim);
        frontTrimGeo.dispose();
    }

    const rNeck = 0.058 * S;
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(rNeck * 0.94, rNeck * 1.08, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const gorgetGeo = makeLatheProfile([
        [0, 0], [0.118 * S, 0], [0.124 * S, 0.016 * S], [0.098 * S, 0.036 * S], [0.072 * S, 0.042 * S], [0, 0.042 * S]
    ], 16);
    const gorgetMesh = makeMesh('neck_gorget', gorgetGeo, matBrass);
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.026 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const headMesh = markNamedPart(makeMesh('minion_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeSmoothBlob(0.022 * S, { scaleX: 1.35, scaleY: 0.65, scaleZ: 0.45 });
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.004 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    if (headgearStyle === 'pointed_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'ranger_pointed', expand: 1.09, faceOpenHalfWDeg: 56,
            tailLength: 0.22 * S, neckDrapeDrop: 0.06 * S, foldAmp: 0.008 * S
        });
        const hoodMesh = markNamedPart(makeMesh('minion_hood', hoodGeo, matTunic));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 48, 0.032 * S);
        const browClaspGeo = makeRoundedBox(0.064 * S, 0.038 * S, 0.026 * S, 0.008 * S, 2, 2.4);
        const browClasp = makeMesh('hood_brow_clasp', browClaspGeo, matBrass);
        browClasp.position.set(browPt[0], L.headH * 0.46 + browPt[1], browPt[2]);
        browClasp.rotation.x = -0.55;
        trunk.headPivot.add(browClasp);
        browClaspGeo.dispose();

        const browGem = makeMesh('hood_brow_gem', rivetGeo, matGem, false);
        browGem.position.set(browPt[0], L.headH * 0.46 + browPt[1] - 0.002 * S, browPt[2] + 0.012 * S);
        trunk.headPivot.add(browGem);

        for (const sgn of [-1, 1]) {
            const earPt = evalVinylHeadPoint(L.headH, sgn * 64, 10, 0.026 * S);
            const earStud = makeMesh(`hood_stud_${sgn > 0 ? 'l' : 'r'}`, rivetGeo, matBrass, false);
            earStud.position.set(earPt[0], L.headH * 0.46 + earPt[1], earPt[2]);
            trunk.headPivot.add(earStud);
        }
    } else if (headgearStyle === 'combat_helm') {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const helmCfg = { style: 'combat_helm', expand: 1.07, faceOpenHalfWDeg: 54, browPeak: 0.024 * S, cheekDropDeg: 20 };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('minion_combat_helm', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle' });
        const visorMesh = markNamedPart(makeMesh('minion_helm_visor', visorGeo, matVisor));
        visorMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();

        const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.078 * S, 0.24 * S, 0.010 * S, 2, 2.3), 0.12);
        const crestMesh = makeMesh('helm_crest_fin', crestGeo, matBrass);
        crestMesh.position.set(0, L.headH * 0.46 + L.headH * 0.53, -0.01 * S);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();

        for (const sgn of [-1, 1]) {
            const studPt = evalVinylHeadPoint(L.headH, sgn * 72, 6, 0.024 * S);
            const stud = makeMesh(`helm_rivet_${sgn > 0 ? 'l' : 'r'}`, rivetGeo, matBrass, false);
            stud.position.set(studPt[0], L.headH * 0.46 + studPt[1], studPt[2]);
            trunk.headPivot.add(stud);
        }
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const domeCfg = { style: 'dome_helm', expand: 1.07, faceOpenHalfWDeg: 58, crownRidge: 0.018 * S };
        const domeGeo = makeHelmetShell(L.headH, domeCfg);
        const domeMesh = markNamedPart(makeMesh('minion_dome_helm', domeGeo, matArmor));
        domeMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(domeMesh);
        domeGeo.dispose();

        const finialGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.046 * S, 0.016 * S], [0.024 * S, 0.028 * S],
            [0.016 * S, 0.068 * S], [0.004 * S, 0.115 * S], [0, 0.118 * S]
        ], 12);
        const finialMesh = makeMesh('helm_top_finial', finialGeo, matBrass);
        finialMesh.position.set(0, L.headH * 0.46 + L.headH * 0.48, 0);
        trunk.headPivot.add(finialMesh);
        finialGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 38, 0.026 * S);
        const browPlateGeo = makeRoundedBox(0.088 * S, 0.032 * S, 0.022 * S, 0.007 * S, 2, 2.3);
        const browPlate = makeMesh('dome_brow_plate', browPlateGeo, matBrass);
        browPlate.position.set(browPt[0], L.headH * 0.46 + browPt[1], browPt[2]);
        browPlate.rotation.x = -0.45;
        trunk.headPivot.add(browPlate);
        browPlateGeo.dispose();

        for (const sgn of [-1, 1]) {
            const studPt = evalVinylHeadPoint(L.headH, sgn * 76, 8, 0.022 * S);
            const stud = makeMesh(`dome_rivet_${sgn > 0 ? 'l' : 'r'}`, rivetGeo, matBrass, false);
            stud.position.set(studPt[0], L.headH * 0.46 + studPt[1], studPt[2]);
            trunk.headPivot.add(stud);
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, bracerGeo, matArmor));
        bracerGeo.dispose();

        const trimGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.28, clearance: 0.019 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_trim_${side}`, trimGeo, matBrass));
        trimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.105 * S, 0.105 * S, 0.016 * S, 2.6 / Math.max(0.05, 0.105 * S), 1.4 / Math.max(0.05, 0.105 * S), { oval: 0.78 }), 0.10);
            const capMesh = makeMesh(`shoulder_cap_${side}`, capGeo, matLeather);
            capMesh.position.set(sgn * (L.shoulderHalfW + 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S), 0);
            capMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.45);
            trunk.upperTorsoHost.add(capMesh);
            capGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.135 * S * (pauldronsTier === 3 ? 1.18 : 1.0);
            const pH = 0.145 * S * (pauldronsTier === 3 ? 1.15 : 1.0);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.022 * S, 2.6 / Math.max(0.05, pW), 1.5 / Math.max(0.05, pH), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRimGeo = makeRoundedBox(pW * 0.78, 0.022 * S, pH * 0.88, 0.008 * S, 2, 2.3);
            const pRim = makeMesh(`pauldron_rim_${side}`, pRimGeo, matBrass);
            pRim.position.set(sgn * (pW * 0.42), 0.006 * S, 0);
            pRim.rotation.z = -sgn * 0.44;
            pPivot.add(pRim);
            pRimGeo.dispose();

            const pStud = makeMesh(`pauldron_stud_${side}`, rivetGeo, matBrass, false);
            pStud.position.set(sgn * (pW * 0.48), 0.045 * S, 0.032 * S);
            pPivot.add(pStud);

            if (pauldronsTier === 3) {
                const subGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.84, pH * 0.76, 0.018 * S, 2.4 / Math.max(0.05, pW * 0.84), 1.4 / Math.max(0.05, pH * 0.76), { oval: 0.68 }), 0.10);
                const subMesh = makeMesh(`pauldron_lower_${side}`, subGeo, matArmor);
                subMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.58);
                subMesh.position.set(sgn * (pW * 0.56), -0.028 * S, 0);
                pPivot.add(subMesh);
                subGeo.dispose();

                const spikeGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.012 * S, 0.042 * S], [0, 0.068 * S]], 8);
                const spikeMesh = makeMesh(`pauldron_spike_${side}`, spikeGeo, matBrass);
                spikeMesh.position.set(sgn * (pW * 0.34), 0.054 * S, 0);
                spikeMesh.rotation.z = -sgn * 0.38;
                pPivot.add(spikeMesh);
                spikeGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.078 * S, 0.058 * S, 0.022 * S, 2, 2.4), 0.10);
        const kneeGuard = makeMesh(`knee_guard_${side}`, kneeGeo, matArmor);
        kneeGuard.position.set(0, -0.012 * S, 0.042 * S);
        leg.lowerAttachFrame.add(kneeGuard);
        kneeGeo.dispose();

        const kneeStud = makeMesh(`knee_stud_${side}`, rivetGeo, matBrass, false);
        kneeStud.position.set(0, -0.012 * S, 0.072 * S);
        leg.lowerAttachFrame.add(kneeStud);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matArmor, sole: matSole, hardware: matBrass }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    rivetGeo.dispose();

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), backZ - 0.068 * S], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisWidth * 0.54, 0.02 * S, -0.04 * S], [0.28, 0, -0.18], {
        accepts: ['weapon_melee']
    });
    addAutoCollider(animGroup, { name: 'col_minion_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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