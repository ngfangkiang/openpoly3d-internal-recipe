// Asset: plague_forged_undead_executioner | Pack: character_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'plague_forged_undead_executioner',
    name: 'Plague-Forged Undead Executioner',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'heavy_armor_boss'],
    sceneTags: ['character', 'undead', 'executioner', 'plague', 'dark_fantasy', 'heavy_armor', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'blight_iron', options: ['blight_iron', 'verdigris_rot', 'ashen_inquisitor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.94, max: 1.28, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'executioner_cowl', options: ['executioner_cowl', 'iron_cage_helm', 'exposed_skull'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Blight Executioner', values: { colorway: 'blight_iron', accentColor: '', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'executioner_cowl', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Skeletal Headsman', values: { colorway: 'ashen_inquisitor', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'exposed_skull', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Plague Juggernaut', values: { colorway: 'verdigris_rot', accentColor: '', buildWidth: 1.28, pauldronsTier: 3, headgearStyle: 'iron_cage_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Blight Furnace Surge', values: { colorway: 'blight_iron', accentColor: '#7CFF3B', buildWidth: 1.12, pauldronsTier: 3, headgearStyle: 'executioner_cowl', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Verdigris Warden', values: { colorway: 'verdigris_rot', accentColor: '#FF9E2C', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'iron_cage_helm', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['plague_cleaver_greataxe', 'blight_censer_backpack', 'iron_executioner_block', 'plague_brazier_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, makeHelmetVisor, makeHoodShell, makeCanvasDecal, mountSurfaceDecal,
        makeTorsoConformedStrap, mountPivotAtLocal, bindAutoSkinByAxis,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['blight_iron', 'verdigris_rot', 'ashen_inquisitor'], 'blight_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.28, 1.12);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['executioner_cowl', 'iron_cage_helm', 'exposed_skull'], 'executioner_cowl');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        blight_iron: {
            armor: '#3D454E', cloth: '#343B34', leather: '#4F382B', trim: '#9E8348',
            skin: '#9BA898', bone: '#D9D2BE', hair: '#262A30', blight: '#7CFF3B'
        },
        verdigris_rot: {
            armor: '#3B5450', cloth: '#3E3342', leather: '#4A3528', trim: '#B88644',
            skin: '#8FA394', bone: '#D6CCB4', hair: '#24292E', blight: '#4BFFB8'
        },
        ashen_inquisitor: {
            armor: '#4B484E', cloth: '#592B32', leather: '#3B2D28', trim: '#C49A4A',
            skin: '#A8A49E', bone: '#DDD7C8', hair: '#2A262C', blight: '#FF9E2C'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.blight_iron;
    const blightHex = resolveHex(accentColor, pal.blight);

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
        chestLocalY: 0.19 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.225 * S,
        lowerArmLen: 0.215 * S,
        hipSpreadX: 0.10 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.048 * S,
        pauldronsTier
    });

    const matSkin = makeMat('mat_exec_skin', 'organic_skin', { color: pal.skin, roughness: 0.46, metalness: 0.02, aoMode: 'cool' });
    const matBone = makeMat('mat_exec_bone', 'secondary_trim', { color: pal.bone, roughness: 0.66, metalness: 0.02, microKind: 'horn_bone' });
    const matCloth = makeMat('mat_exec_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_exec_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matArmor = makeMat('mat_exec_armor', 'primary_surface', { color: pal.armor, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.25, microKind: 'metal', weathering: 'subtle' });
    const matTrim = makeMat('mat_exec_trim', 'metal_hardware', { color: pal.trim, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90, hdrClearcoat: 0.32 });
    const matHair = makeMat('mat_exec_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matBlight = makeMat('mat_exec_blight', 'emissive_core', {
        color: blightHex, roughness: 0.12, metalness: 0.10,
        emissive: blightHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: blightHex, dayEmissiveIntensity: 0.32,
        nightEmissive: blightHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matGlass = makeMat('mat_exec_glass', 'glass_clear', {
        color: '#B8E8C8', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.48, depthWrite: false
    });
    registerMaterialEffect(matBlight, { pulseHz: 0.65, pulseAmpRange: [0.82, 1.18] });

    const crestDecalMat = makeCanvasDecal('decal_exec_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#252B31';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.bone;
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.06, w * 0.18, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(cx - w * 0.11, cy + h * 0.06, w * 0.22, h * 0.14);
        ctx.fillStyle = '#1B2024';
        ctx.beginPath();
        ctx.arc(cx - w * 0.07, cy - h * 0.06, w * 0.045, 0, Math.PI * 2);
        ctx.arc(cx + w * 0.07, cy - h * 0.06, w * 0.045, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = blightHex;
        ctx.beginPath();
        ctx.arc(cx - w * 0.07, cy - h * 0.06, w * 0.022, 0, Math.PI * 2);
        ctx.arc(cx + w * 0.07, cy - h * 0.06, w * 0.022, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.trim;
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('IX', cx, cy + h * 0.34, w * 0.42);
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.28, nightEmissive: blightHex, nightEmissiveIntensity: 0.35, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.blight_iron;
        const b = rHex(applied.accentColor, p.blight);
        if (matByName.mat_exec_armor) matByName.mat_exec_armor.color.set(p.armor);
        if (matByName.mat_exec_cloth) matByName.mat_exec_cloth.color.set(p.cloth);
        if (matByName.mat_exec_leather) matByName.mat_exec_leather.color.set(p.leather);
        if (matByName.mat_exec_trim) matByName.mat_exec_trim.color.set(p.trim);
        if (matByName.mat_exec_skin) matByName.mat_exec_skin.color.set(p.skin);
        if (matByName.mat_exec_bone) matByName.mat_exec_bone.color.set(p.bone);
        if (matByName.mat_exec_blight) {
            matByName.mat_exec_blight.color.set(b);
            setDayEmissive(matByName.mat_exec_blight, b, 0.32);
            setNightEmissive(matByName.mat_exec_blight, b, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5, waistTuck: 0.84 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.15 * S, pelvisD, 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const rearTabardGeo = makeSubdividedSheet(0.24 * S * buildWidth, 0.34 * S, 0.012 * S, {
        segX: 6, segY: 8, topWidthRatio: 0.82, bottomWidthRatio: 1.18,
        curveZ: -0.045 * S, wrapCurvX: 1.15, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    rearTabardGeo.translate(0, 0.045 * S, -(pelvisD * 0.5 + 0.016 * S));
    const rearTabard = bindAutoSkinByAxis('rear_tabard', rearTabardGeo, matCloth, {
        boneCount: 2, bonePrefix: 'tabard', axis: 'y', invert: true, pinRoot: true,
        parent: trunk.hipsPivot, ignoreGroundAlign: true
    });
    rearTabard.mesh.receiveShadow = false;
    rearTabardGeo.dispose();
    for (let i = 0; i < rearTabard.bones.length; i++) {
        registerJoint(rearTabard.bones[i], { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 36], z: [-16, 16] } });
    }

    const frontApronGeo = makeCurvedPatch(0.18 * S * buildWidth, 0.24 * S, 0.014 * S, 1.4 / Math.max(0.08, 0.18 * S), 0.2, { oval: 0.28 });
    const frontApron = markNamedPart(makeMesh('exec_front_apron', frontApronGeo, matLeather));
    frontApron.position.set(0, -0.08 * S, pelvisD * 0.5 + 0.014 * S);
    trunk.hipsPivot.add(frontApron);
    frontApronGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('exec_torso', torsoSpec.makeTorsoGeo(), matCloth));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 28, lapelFlare: 0.014 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('exec_surcoat', tunicGeo, matCloth)));
    tunicGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.93, {
        isArmorPlate: true, clearance: 0.009 * S, thickness: 0.020 * S
    }), 0.12);
    const cuirass = markNamedPart(makeMesh('exec_cuirass', cuirassGeo, matArmor));
    cuirass.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirass);
    cuirassGeo.dispose();

    const coreY = L.torsoH * 0.68;
    const corePos = torsoSpec.evalOuterSurfaceAt(coreY, 0, 0.008 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [corePos[0], trunk.toUpperTorsoY(corePos[1]), corePos[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const rCore = 0.044 * S;
    const coreFrameGeo = makeLatheProfile([
        [0, -0.014 * S], [rCore * 1.18, -0.012 * S], [rCore * 1.24, 0.006 * S],
        [rCore * 1.04, 0.016 * S], [0, 0.016 * S]
    ], 14);
    const coreFrame = makeMesh('chest_furnace_bezel', coreFrameGeo, matTrim);
    coreFrame.rotation.x = Math.PI * 0.5;
    corePivot.add(coreFrame);
    coreFrameGeo.dispose();

    const coreCrystalGeo = makeLatheProfile([
        [0, -0.004 * S], [rCore * 0.84, 0.004 * S], [rCore * 0.68, 0.020 * S], [0, 0.026 * S]
    ], 12);
    const coreCrystal = markNamedPart(makeMesh('chest_blight_core', coreCrystalGeo, matBlight, false));
    coreCrystal.rotation.x = Math.PI * 0.5;
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    for (const ang of [-0.55, 0.55]) {
        const barGeo = makeRoundedBox(0.011 * S, rCore * 1.9, 0.012 * S, 0.003 * S, 1, 2.2);
        const bar = makeMesh(`furnace_grate_${ang > 0 ? 'l' : 'r'}`, barGeo, matArmor);
        bar.position.set(0, 0, 0.019 * S);
        bar.rotation.z = ang;
        corePivot.add(bar);
        barGeo.dispose();
    }

    const chestMedallionPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.83, -0.44, 0.006 * S);
    const medallionGeo = new THREE.CylinderGeometry(0.036 * S, 0.038 * S, 0.014 * S, 14);
    const medallion = makeMesh('chest_guild_seal', medallionGeo, matArmor);
    medallion.rotation.x = Math.PI * 0.5;
    medallion.rotation.z = 0.24;
    medallion.position.set(chestMedallionPos[0], trunk.toUpperTorsoY(chestMedallionPos[1]), chestMedallionPos[2]);
    trunk.upperTorsoHost.add(medallion);
    medallionGeo.dispose();
    mountSurfaceDecal('exec_crest_decal', medallion, crestDecalMat, [0.062 * S, 0.062 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.0045 });

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.06 * S, 0.15 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('exec_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.105 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.068 * S, 0.062 * S, 0.026 * S, 0.010 * S, 2, 2.4);
    const buckle = makeMesh('exec_belt_buckle', buckleGeo, matTrim);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const buckleGem = makeMesh('buckle_blight_gem', makeRoundedBox(0.026 * S, 0.024 * S, 0.014 * S, 0.006 * S, 1, 2.2), matBlight, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.014 * S);
    trunk.torsoPivot.add(buckleGem);

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.62, 0.005 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.12 * S, -0.95, 0.005 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.026 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('exec_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const vialPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 1.32, 0.024 * S);
    const rVial = 0.024 * S;
    const vialCoreGeo = makeLatheProfile([
        [0, -0.052 * S], [rVial * 0.82, -0.044 * S], [rVial * 0.92, 0.015 * S], [rVial * 0.48, 0.042 * S], [0, 0.044 * S]
    ], 12);
    const vialCore = makeMesh('hip_blight_vial_core', vialCoreGeo, matBlight, false);
    vialCore.position.set(vialPos[0], vialPos[1] - 0.02 * S, vialPos[2]);
    vialCore.rotation.z = 0.14;
    trunk.torsoPivot.add(vialCore);
    vialCoreGeo.dispose();

    const vialGlassGeo = makeLatheProfile([
        [0, -0.058 * S], [rVial, -0.048 * S], [rVial * 1.08, 0.020 * S], [rVial * 0.62, 0.052 * S], [0, 0.054 * S]
    ], 12);
    const vialGlass = makeMesh('hip_blight_vial_glass', vialGlassGeo, matGlass, false);
    vialGlass.position.copy(vialCore.position);
    vialGlass.rotation.copy(vialCore.rotation);
    trunk.torsoPivot.add(vialGlass);
    vialGlassGeo.dispose();

    const vialCap = makeMesh('hip_blight_vial_cap', new THREE.CylinderGeometry(rVial * 0.72, rVial * 0.72, 0.022 * S, 10), matTrim);
    vialCap.position.set(vialPos[0] - 0.008 * S, vialPos[1] + 0.036 * S, vialPos[2]);
    vialCap.rotation.z = 0.14;
    trunk.torsoPivot.add(vialCap);

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.058 * S, 0.066 * S, 0.12 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const gorgetGeo = makeLatheProfile([
        [0.064 * S, -0.022 * S], [0.118 * S, -0.018 * S], [0.128 * S, 0.012 * S],
        [0.106 * S, 0.034 * S], [0.072 * S, 0.030 * S], [0.064 * S, -0.022 * S]
    ], 16);
    const gorget = markNamedPart(makeMesh('iron_gorget_collar', gorgetGeo, matArmor));
    gorget.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.008 * S), 0);
    trunk.upperTorsoHost.add(gorget);
    gorgetGeo.dispose();

    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + 0.25;
        const stud = makeMesh(`gorget_rivet_${i}`, new THREE.CylinderGeometry(0.009 * S, 0.012 * S, 0.014 * S, 8), matTrim);
        stud.position.set(Math.sin(a) * 0.116 * S, trunk.toUpperTorsoY(L.torsoH + 0.018 * S), Math.cos(a) * 0.116 * S);
        trunk.upperTorsoHost.add(stud);
    }

    const backPlateZ = -(L.torsoD * 0.5 + 0.024 * S);
    const spinePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S * buildWidth, 0.26 * S, 0.044 * S, 0.012 * S, 2, 2.3), 0.10);
    const spinePlate = markNamedPart(makeMesh('dorsal_spine_plate', spinePlateGeo, matArmor));
    spinePlate.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.64), backPlateZ);
    trunk.upperTorsoHost.add(spinePlate);
    spinePlateGeo.dispose();

    if (pauldronsTier >= 2) {
        const rCenser = 0.068 * S;
        const censerGeo = makeLatheProfile([
            [0, -0.095 * S], [rCenser * 0.78, -0.085 * S], [rCenser * 1.10, -0.02 * S],
            [rCenser * 1.05, 0.055 * S], [rCenser * 0.72, 0.095 * S], [0, 0.105 * S]
        ], 14);
        const censerDrum = markNamedPart(makeMesh('dorsal_plague_censer', censerGeo, matArmor));
        censerDrum.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.66), backPlateZ - 0.055 * S);
        trunk.upperTorsoHost.add(censerDrum);
        censerGeo.dispose();

        const censerGlowGeo = new THREE.CylinderGeometry(rCenser * 0.88, rCenser * 0.88, 0.075 * S, 12);
        const censerGlow = makeMesh('dorsal_censer_core', censerGlowGeo, matBlight, false);
        censerGlow.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.66), backPlateZ - 0.058 * S);
        trunk.upperTorsoHost.add(censerGlow);
        censerGlowGeo.dispose();

        for (const sgn of [-1, 1]) {
            const stackPts = [
                [sgn * 0.055 * S, trunk.toUpperTorsoY(L.torsoH * 0.68), backPlateZ - 0.048 * S],
                [sgn * 0.092 * S, trunk.toUpperTorsoY(L.torsoH * 0.88), backPlateZ - 0.072 * S],
                [sgn * 0.118 * S, trunk.toUpperTorsoY(L.torsoH * 1.12), backPlateZ - 0.084 * S]
            ];
            const stackGeo = makeTaperedTube(stackPts, [0.026 * S, 0.022 * S, 0.028 * S], 10, 10);
            trunk.upperTorsoHost.add(markNamedPart(makeMesh(`dorsal_chimney_${sgn > 0 ? 'l' : 'r'}`, stackGeo, matArmor)));
            stackGeo.dispose();

            const cap = makeMesh(`chimney_cap_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.032 * S, 0.026 * S, 0.024 * S, 10), matTrim);
            cap.position.set(stackPts[2][0], stackPts[2][1] + 0.008 * S, stackPts[2][2]);
            trunk.upperTorsoHost.add(cap);
        }

        if (pauldronsTier >= 3) {
            const archPts = [
                [-0.125 * S, trunk.toUpperTorsoY(L.torsoH * 0.96), backPlateZ - 0.076 * S],
                [-0.075 * S, trunk.toUpperTorsoY(L.torsoH * 1.24), backPlateZ - 0.088 * S],
                [0, trunk.toUpperTorsoY(L.torsoH * 1.32), backPlateZ - 0.090 * S],
                [0.075 * S, trunk.toUpperTorsoY(L.torsoH * 1.24), backPlateZ - 0.088 * S],
                [0.125 * S, trunk.toUpperTorsoY(L.torsoH * 0.96), backPlateZ - 0.076 * S]
            ];
            const archGeo = makeTaperedTube(archPts, 0.018 * S, 14, 8, { profile: 'd_trim' });
            trunk.upperTorsoHost.add(makeMesh('dorsal_iron_halo_rack', archGeo, matTrim));
            archGeo.dispose();
        }
    }

    const headMesh = markNamedPart(makeMesh('exec_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: blightHex, scleraColor: '#1E2422',
            pupilShape: 'slit', highlightStyle: 'single', showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin, lip: matLeather }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    const cheekBoltPt = evalVinylHeadPoint(L.headH, -54, -22, 0.004 * S);
    const cheekBolt = makeMesh('jaw_iron_bolt_r', new THREE.CylinderGeometry(0.012 * S, 0.014 * S, 0.028 * S, 8), matTrim);
    cheekBolt.rotation.z = Math.PI * 0.5;
    cheekBolt.position.set(cheekBoltPt[0], L.headH * 0.46 + cheekBoltPt[1], cheekBoltPt[2]);
    trunk.headPivot.add(cheekBolt);

    if (headgearStyle === 'executioner_cowl') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'assassin_cowl', expand: 1.11, wallThick: 0.018 * S,
            faceOpenHalfWDeg: 52, faceTopElevDeg: 28, faceBotElevDeg: -38,
            browPeak: 0.032 * S, browOverhang: 0.026 * S, tailLength: 0.16 * S, shoulderFlare: 0.030 * S
        });
        const hood = markNamedPart(makeMesh('exec_cowl_hood', hoodGeo, matCloth));
        hood.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hood);
        hoodGeo.dispose();

        const browBandPts = [];
        for (let i = 0; i <= 8; i++) {
            const az = -66 + (i / 8) * 132;
            const pt = evalVinylHeadPoint(L.headH, az, 32, 0.038 * S);
            browBandPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        const browBandGeo = makeTaperedTube(browBandPts, 0.014 * S, 12, 8, { profile: 'strap', aspect: 1.4 });
        trunk.headPivot.add(makeMesh('cowl_iron_browband', browBandGeo, matArmor));
        browBandGeo.dispose();

        const browClaspPt = evalVinylHeadPoint(L.headH, 0, 34, 0.044 * S);
        const browClasp = makeMesh('cowl_brow_clasp', makeRoundedBox(0.042 * S, 0.036 * S, 0.018 * S, 0.006 * S, 1, 2.2), matTrim);
        browClasp.position.set(browClaspPt[0], L.headH * 0.46 + browClaspPt[1], browClaspPt[2]);
        trunk.headPivot.add(browClasp);
    } else if (headgearStyle === 'iron_cage_helm') {
        const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        underHair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(underHair.group);

        const helmCfg = {
            style: 'combat_helm', expand: 1.12, crownExpand: 1.15, wallThick: 0.018 * S,
            faceOpenHalfWDeg: 54, faceTopElevDeg: 32, faceBotElevDeg: -16,
            chinGuard: false, crownRidge: 0.024 * S, browOverhang: 0.018 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.14);
        const helm = markNamedPart(makeMesh('exec_iron_helm', helmGeo, matArmor));
        helm.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helm);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle', visorThick: 0.012 * S });
        const visor = markNamedPart(makeMesh('exec_helm_visor', visorGeo, matTrim));
        visor.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(visor);
        visorGeo.dispose();

        for (const sgn of [-1, 1]) {
            const hBase = evalVinylHeadPoint(L.headH, sgn * 52, 48, 0.022 * S);
            const hPts = [
                [hBase[0], L.headH * 0.46 + hBase[1], hBase[2]],
                [hBase[0] + sgn * 0.048 * S, L.headH * 0.46 + hBase[1] + 0.055 * S, hBase[2] + 0.014 * S],
                [hBase[0] + sgn * 0.032 * S, L.headH * 0.46 + hBase[1] + 0.125 * S, hBase[2] + 0.026 * S]
            ];
            const hornGeo = makeTaperedTube(hPts, [0.022 * S, 0.015 * S, 0.004 * S], 10, 8);
            trunk.headPivot.add(makeMesh(`helm_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matBone));
            hornGeo.dispose();
        }
    } else {
        const mohawk = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matTrim });
        mohawk.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(mohawk.group);

        for (let i = 0; i < 3; i++) {
            const pt = evalVinylHeadPoint(L.headH, -38 + i * 20, 42, 0.006 * S);
            const staple = makeMesh(`skull_staple_${i}`, makeRoundedBox(0.022 * S, 0.009 * S, 0.012 * S, 0.002 * S, 1, 2.0), matTrim);
            staple.position.set(pt[0], L.headH * 0.46 + pt[1], pt[2]);
            trunk.headPivot.add(staple);
        }
    }

    const limScale = Math.min(0.75, roleProfile.limitsScale || 0.72);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCloth, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.062 * S, rJoint: 0.052 * S, rEnd: 0.045 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const vambraceGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.92, clearance: 0.015 * S, flareTop: 0.014 * S, flareBot: 0.008 * S
        }), 0.12);
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`vambrace_${side}`, vambraceGeo, matArmor)));
        vambraceGeo.dispose();

        const cuffBandGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.28, clearance: 0.022 * S, flareTop: 0.006 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`vambrace_trim_${side}`, cuffBandGeo, matTrim));
        cuffBandGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matArmor, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capGeo = makeConformedLimbCuff(arm, {
                segment: 'upper', yStartFrac: 0.05, yEndFrac: 0.42, clearance: 0.016 * S, flareTop: 0.018 * S, flareBot: 0.006 * S
            });
            arm.upperAttachFrame.add(makeMesh(`shoulder_guard_${side}`, capGeo, matArmor));
            capGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.040 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.145 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.155 * S, 0.024 * S, 2.7 / Math.max(0.06, pW), 1.4 / Math.max(0.06, 0.155 * S), { oval: 0.70 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pSpikeH = (side === 'r' ? 0.095 : 0.058) * S * (pauldronsTier >= 3 ? 1.25 : 1.0);
            const pSpikeGeo = makeLatheProfile([[0, 0], [0.020 * S, 0.008 * S], [0.012 * S, pSpikeH * 0.6], [0, pSpikeH]], 8);
            const pSpike = makeMesh(`pauldron_spike_${side}`, pSpikeGeo, matTrim);
            pSpike.position.set(sgn * (pW * 0.42), 0.062 * S, 0);
            pSpike.rotation.z = -sgn * 0.38;
            pPivot.add(pSpike);
            pSpikeGeo.dispose();

            if (pauldronsTier >= 3) {
                const subGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.86, 0.11 * S, 0.018 * S, 2.5 / Math.max(0.06, pW), 1.2 / Math.max(0.06, 0.11 * S), { oval: 0.65 }), 0.12);
                const subMesh = makeMesh(`pauldron_lame_${side}`, subGeo, matTrim);
                subMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.62);
                subMesh.position.set(sgn * (pW * 0.52), -0.028 * S, 0);
                pPivot.add(subMesh);
                subGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.072 * S, rJoint: 0.060 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const upperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [Math.round(-55 * limScale), Math.round(45 * limScale)], z: [-18, 18] } };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.62, clearance: 0.015 * S, flareTop: 0.014 * S, flareBot: 0.008 * S
        }), 0.12);
        leg.lowerAttachFrame.add(markNamedPart(makeMesh(`greave_${side}`, greaveGeo, matArmor)));
        greaveGeo.dispose();

        const kneeGeo = makeRoundedBox(0.072 * S, 0.076 * S, 0.042 * S, 0.016 * S, 2, 2.4);
        const kneePad = makeMesh(`knee_guard_${side}`, kneeGeo, matTrim);
        kneePad.position.set(0, -0.02 * S, 0.062 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matArmor, sole: matHair, hardware: matTrim
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.5 + 0.06 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.hipSpreadX + 0.085 * S, 0.02 * S, -0.02 * S], [0.22, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.hipSpreadX + 0.075 * S, 0.06 * S, 0.075 * S], [0, 0.45, 0], {
        accepts: ['pickup', 'tome']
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