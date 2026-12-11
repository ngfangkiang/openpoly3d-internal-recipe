// Asset: frost_lich_king | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Pivot: bottom-center
// Silhouette: Vinyl Chibi Frost Lich King with saronite plate, Crown of Domination, soul-chain bandolier, and skinned royal cape

export const meta = {
    id: 'frost_lich_king',
    name: 'Frost Lich King',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'boss_npc', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'lich', 'king', 'undead', 'paladin', 'knight', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'frozen_citadel', options: ['frozen_citadel', 'ashen_necropolis', 'blood_reign'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.94, max: 1.24, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 3, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'horned_crown', options: ['horned_crown', 'royal_circlet', 'wraith_hood'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Frozen Citadel', values: { colorway: 'frozen_citadel', accentColor: '', buildWidth: 1.12, pauldronsTier: 3, headgearStyle: 'horned_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Fallen Prince', values: { colorway: 'ashen_necropolis', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'royal_circlet', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Citadel Overlord', values: { colorway: 'frozen_citadel', accentColor: '#00E5FF', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'horned_crown', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Runefrost Awakening', values: { colorway: 'frozen_citadel', accentColor: '#00E5FF', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'horned_crown', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Blood Wraith', values: { colorway: 'blood_reign', accentColor: '#FF3B6B', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'wraith_hood', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['frost_runeblade', 'lich_crown_helm', 'frozen_throne_diorama', 'undead_warhorse_mount'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeCurvedPatch, makeSubdividedSheet,
        makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, makeHoodShell, makeCanvasDecal, mountSurfaceDecal,
        makeBonePivot, mountPivotAtLocal, bindAutoSkinByAxis,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['frozen_citadel', 'ashen_necropolis', 'blood_reign'], 'frozen_citadel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.24, 1.12);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 3);
    const headgearStyle = pick(options.headgearStyle, ['horned_crown', 'royal_circlet', 'wraith_hood'], 'horned_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        frozen_citadel: {
            armor: '#323A48', cloth: '#222B3A', leather: '#2B303A', trim: '#9AA8BA',
            skin: '#B8C7D4', hair: '#DCE6F0', rune: '#00E5FF', dark: '#1E242E'
        },
        ashen_necropolis: {
            armor: '#2D3138', cloth: '#262A34', leather: '#3B3732', trim: '#B8AFA0',
            skin: '#C0BEB8', hair: '#C8CDD6', rune: '#32F5A0', dark: '#1C1E24'
        },
        blood_reign: {
            armor: '#3B242B', cloth: '#5E1D2A', leather: '#332226', trim: '#C99746',
            skin: '#C9B8B4', hair: '#DDD6D0', rune: '#FF3B6B', dark: '#23161A'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.frozen_citadel;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.35 * S * buildWidth, torsoD: 0.25 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.046 * S
    });

    const matSkin = makeMat('mat_lich_skin', 'organic_skin', { color: pal.skin, roughness: 0.46, metalness: 0.02, aoMode: 'cool' });
    const matHair = makeMat('mat_lich_hair', 'primary_surface', { color: pal.hair, roughness: 0.44, metalness: 0.04, aoBottom: 0.72, aoMode: 'cool' });
    const matArmor = makeMat('mat_lich_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, hdrClearcoat: 0.28,
        microKind: 'panel_lines', aoMode: 'cool'
    });
    const matMetalTrim = makeMat('mat_lich_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.40
    });
    const matCloth = makeMat('mat_lich_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'cool'
    });
    const matLeather = makeMat('mat_lich_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matDarkIron = makeMat('mat_lich_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matRuneGlow = makeMat('mat_lich_rune', 'emissive_core', {
        color: runeHex, roughness: 0.12, metalness: 0.12,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.35,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matChestSigil = makeCanvasDecal('mat_lich_sigil_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#18202C';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.045;
        ctx.stroke();
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = w * 0.036;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.72);
        ctx.lineTo(cx, cy + rOuter * 0.72);
        ctx.moveTo(cx - rOuter * 0.48, cy - rOuter * 0.24);
        ctx.lineTo(cx, cy - rOuter * 0.54);
        ctx.lineTo(cx + rOuter * 0.48, cy - rOuter * 0.24);
        ctx.moveTo(cx - rOuter * 0.44, cy + rOuter * 0.24);
        ctx.lineTo(cx, cy + rOuter * 0.54);
        ctx.lineTo(cx + rOuter * 0.44, cy + rOuter * 0.24);
        ctx.stroke();
        ctx.fillStyle = runeHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.22);
        ctx.lineTo(cx + rOuter * 0.18, cy);
        ctx.lineTo(cx, cy + rOuter * 0.22);
        ctx.lineTo(cx - rOuter * 0.18, cy);
        ctx.closePath();
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.24, metalness: 0.20,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.15 : 0.28,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.28,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.frozen_citadel;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_lich_armor) matByName.mat_lich_armor.color.set(p.armor);
        if (matByName.mat_lich_cloth) matByName.mat_lich_cloth.color.set(p.cloth);
        if (matByName.mat_lich_leather) matByName.mat_lich_leather.color.set(p.leather);
        if (matByName.mat_lich_trim) matByName.mat_lich_trim.color.set(p.trim);
        if (matByName.mat_lich_skin) matByName.mat_lich_skin.color.set(p.skin);
        if (matByName.mat_lich_hair) matByName.mat_lich_hair.color.set(p.hair);
        if (matByName.mat_lich_dark) matByName.mat_lich_dark.color.set(p.dark);
        if (matByName.mat_lich_rune) {
            matByName.mat_lich_rune.color.set(r);
            setDayEmissive(matByName.mat_lich_rune, r, 0.35);
            setNightEmissive(matByName.mat_lich_rune, r, 1.45);
        }
        if (matByName.mat_lich_sigil_decal) {
            setDayEmissive(matByName.mat_lich_sigil_decal, r, 0.28);
            setNightEmissive(matByName.mat_lich_sigil_decal, r, 1.15);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    // Pelvis & Layered Torso Armor (<= 3 stacked shells)
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matArmor);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoBaseMesh = markNamedPart(makeMesh('lich_torso_under', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoBaseMesh);

    const surcoatGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.015 * S, hemFlare: 0.020 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('lich_surcoat', surcoatGeo, matCloth)));
    surcoatGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.95, {
        isArmorPlate: true, clearance: 0.010 * S, thickness: 0.020 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('lich_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('lich_runebelt', beltGeo, matLeather)));
    beltGeo.dispose();

    // Chest Medallion + Rune Decal
    const chestPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.008 * S);
    const medGeo = makeLatheProfile([
        [0, -0.012 * S], [0.052 * S, -0.012 * S], [0.056 * S, 0.006 * S], [0.044 * S, 0.014 * S], [0, 0.014 * S]
    ], 8);
    const chestMedallion = makeMesh('chest_rune_medallion', medGeo, matMetalTrim);
    chestMedallion.rotation.x = Math.PI * 0.5;
    chestMedallion.position.set(chestPos[0], trunk.toUpperTorsoY(chestPos[1]), chestPos[2]);
    trunk.upperTorsoHost.add(chestMedallion);
    medGeo.dispose();

    mountSurfaceDecal('chest_rune_sigil', chestMedallion, matChestSigil, [0.078 * S, 0.078 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Skull-Crest Belt Buckle + Twin Glowing Eye Slits
    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.006 * S);
    const skullGeo = makeRoundedBox(0.068 * S, 0.064 * S, 0.028 * S, 0.014 * S, 2, 2.3, 0.88);
    const beltBuckle = markNamedPart(makeMesh('belt_skull_buckle', skullGeo, matMetalTrim));
    beltBuckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(beltBuckle);
    skullGeo.dispose();

    for (const sgn of [-1, 1]) {
        const bEyeGeo = makeRoundedBox(0.012 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.2);
        const bEye = makeMesh(`buckle_eye_${sgn > 0 ? 'l' : 'r'}`, bEyeGeo, matRuneGlow, false);
        bEye.position.set(sgn * 0.015 * S, 0.006 * S, 0.014 * S);
        beltBuckle.add(bEye);
        bEyeGeo.dispose();
    }

    // Hero Asymmetry 1: Diagonal Soul-Chain Bandolier (Left Shoulder -> Right Hip)
    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.36, L.torsoH * 0.92, 0.02 * S],
        [-L.torsoW * 0.42, 0.11 * S, 0.04 * S],
        { mode: 'cross_chest', clearance: 0.018 * S, strapWidth: 0.032 * S, strapThick: 0.012 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('soul_chain_bandolier', bandolierGeo, matDarkIron)));
    bandolierGeo.dispose();

    // Hero Asymmetry 2: Right-Hip Phylactery Vial & Relic Pouch
    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, -1.28, 0.014 * S);
    const pouchGeo = makeRoundedBox(0.046 * S, 0.072 * S, 0.062 * S, 0.012 * S, 2, 2.3);
    const phylacteryPouch = makeMesh('phylactery_pouch_r', pouchGeo, matLeather);
    phylacteryPouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    trunk.torsoPivot.add(phylacteryPouch);
    pouchGeo.dispose();

    const vialGeo = makeLatheProfile([
        [0, 0], [0.013 * S, 0.005 * S], [0.016 * S, 0.028 * S], [0.009 * S, 0.046 * S], [0, 0.050 * S]
    ], 10);
    const vialMesh = makeMesh('phylactery_vial_r', vialGeo, matRuneGlow, false);
    vialMesh.position.set(-0.016 * S, 0.012 * S, 0.018 * S);
    phylacteryPouch.add(vialMesh);
    vialGeo.dispose();

    // Skinned Front Armored Tabard (tabard_pivot -> tabard_1..2_bone)
    const tabardPivot = makeBonePivot('tabard_pivot', trunk.hipsPivot, [0, 0.035 * S, Math.max(hipSlice.rz, 0.105 * S) + 0.022 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-28, 18], z: [-15, 15] }
    });
    const tabardGeo = makeSubdividedSheet(0.16 * S * buildWidth, 0.34 * S, 0.012 * S, {
        segX: 4, segY: 8, topWidthRatio: 0.78, bottomWidthRatio: 1.08,
        curveZ: 0.018 * S, wrapCurvX: 0.85, centered: false
    });
    const tabardRig = bindAutoSkinByAxis('lich_front_tabard', tabardGeo, matCloth, {
        boneCount: 2, bonePrefix: 'tabard', axis: 'y', invert: true, pinRoot: true, parent: tabardPivot
    });
    tabardGeo.dispose();
    if (tabardRig.mesh) tabardRig.mesh.receiveShadow = false;
    tabardRig.bones.forEach((b) => registerJoint(b, {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-22, 16], z: [-14, 14] }
    }));

    // Dorsal Soul-Core Anchor Plate + core_pivot (Back-View & Top-Down Focal Detail)
    const backAnchorZ = -(L.torsoD * 0.5 + 0.024 * S);
    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.18 * S, 0.034 * S, 0.010 * S, 2, 2.2, 0.82), 0.12);
    const backPlate = markNamedPart(makeMesh('dorsal_spine_plate', backPlateGeo, matArmor));
    backPlate.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.68), backAnchorZ);
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.68), backAnchorZ - 0.020 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y' }
    });
    const rCore = 0.030 * S;
    const coreGeo = makeFaceted(makeLatheProfile([
        [0, -0.056 * S], [rCore, -0.010 * S], [rCore * 0.85, 0.024 * S], [0, 0.058 * S]
    ], 6));
    corePivot.add(markNamedPart(makeMesh('dorsal_soul_crystal', coreGeo, matRuneGlow, false)));
    coreGeo.dispose();

    for (const sgn of [-1, 1]) {
        const finGeo = makeFaceted(makeRoundedBox(0.024 * S, 0.12 * S, 0.042 * S, 0.006 * S, 1, 2.0, 0.65));
        const fin = makeMesh(`dorsal_rib_fin_${sgn > 0 ? 'l' : 'r'}`, finGeo, matMetalTrim);
        fin.position.set(sgn * 0.068 * S, trunk.toUpperTorsoY(L.torsoH * 0.72), backAnchorZ - 0.014 * S);
        fin.rotation.set(-0.22, -sgn * 0.25, -sgn * 0.28);
        trunk.upperTorsoHost.add(fin);
        finGeo.dispose();
    }

    // Neck Bridge & High Frost Gorget Collar
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.014 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const rCollar = 0.076 * S;
    const gorgetGeo = makeLatheProfile([
        [0, 0], [rCollar * 1.18, 0], [rCollar * 1.24, 0.022 * S],
        [rCollar * 1.08, 0.058 * S], [rCollar * 0.92, 0.058 * S], [0, 0.036 * S]
    ], 14);
    const gorgetMesh = markNamedPart(makeMesh('frost_gorget_collar', gorgetGeo, matArmor));
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.026 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    // Head, Glowing Eyes & 6-Channel Facial Morphs
    const headMesh = markNamedPart(makeMesh('lich_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: runeHex, scleraColor: '#141B26',
            pupilShape: 'slit', highlightStyle: 'single', showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    // Headgear Variants (horned_crown | royal_circlet | wraith_hood)
    const headCenterY = L.headH * 0.46;
    if (headgearStyle === 'horned_crown') {
        const hairUnder = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, { underHelmet: true });
        hairUnder.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hairUnder.group);

        const helmCfg = {
            style: 'combat_helm', expand: 1.09, crownExpand: 1.12, sideExpand: 1.08, backExpand: 1.10,
            wallThick: 0.022 * S, faceOpenHalfWDeg: 52, faceTopElevDeg: 18, faceBotElevDeg: -34,
            browPeak: 0.028 * S, browOverhang: 0.024 * S, chinGuard: false
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('lich_domination_helm', helmGeo, matArmor));
        helmMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        // 5-Spire Crown of Domination (elevation >= 46 deg to stay clear of face)
        const spires = [
            { name: 'crown_spire_center', az: 0, el: 50, h: 0.165 * S, r: 0.024 * S, tiltX: -0.18, tiltZ: 0 },
            { name: 'crown_spire_mid_l', az: 36, el: 48, h: 0.135 * S, r: 0.020 * S, tiltX: -0.14, tiltZ: -0.22 },
            { name: 'crown_spire_mid_r', az: -36, el: 48, h: 0.135 * S, r: 0.020 * S, tiltX: -0.14, tiltZ: 0.22 },
            { name: 'crown_spire_wing_l', az: 80, el: 46, h: 0.115 * S, r: 0.018 * S, tiltX: -0.08, tiltZ: -0.34 },
            { name: 'crown_spire_wing_r', az: -80, el: 46, h: 0.115 * S, r: 0.018 * S, tiltX: -0.08, tiltZ: 0.34 }
        ];
        for (const sp of spires) {
            const pt = evalVinylHeadPoint(L.headH, sp.az, sp.el, 0.014 * S);
            const spGeo = makeFaceted(makeLatheProfile([
                [0, -0.018 * S], [sp.r, 0], [sp.r * 0.56, sp.h * 0.58], [0, sp.h]
            ], 5));
            const spMesh = makeMesh(sp.name, spGeo, matMetalTrim);
            spMesh.position.set(pt[0], headCenterY + pt[1], pt[2]);
            spMesh.rotation.set(sp.tiltX, 0, sp.tiltZ);
            trunk.headPivot.add(spMesh);
            spGeo.dispose();
        }

        // Forehead Rune Gem embedded into helmet brow peak
        const gemPt = evalVinylHeadPoint(L.headH, 0, 34, 0.026 * S);
        const browGemGeo = makeFaceted(makeLatheProfile([
            [0, -0.018 * S], [0.015 * S, 0], [0, 0.024 * S]
        ], 4));
        const browGem = makeMesh('crown_brow_gem', browGemGeo, matRuneGlow, false);
        browGem.position.set(gemPt[0], headCenterY + gemPt[1], gemPt[2]);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();

        // Rear Helm Spine Fin (back_34 detail)
        const rearPt = evalVinylHeadPoint(L.headH, 180, 32, 0.016 * S);
        const crestGeo = makeFaceted(makeRoundedBox(0.022 * S, 0.11 * S, 0.048 * S, 0.005 * S, 1, 2.0, 0.6));
        const rearCrest = makeMesh('helm_rear_crest', crestGeo, matMetalTrim);
        rearCrest.position.set(rearPt[0], headCenterY + rearPt[1], rearPt[2]);
        rearCrest.rotation.x = 0.25;
        trunk.headPivot.add(rearCrest);
        crestGeo.dispose();
    } else if (headgearStyle === 'royal_circlet') {
        const hairFull = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: false });
        hairFull.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hairFull.group);

        const circletGeo = makeLatheProfile([
            [0.215 * S, 0], [0.236 * S, 0], [0.238 * S, 0.036 * S], [0.215 * S, 0.036 * S], [0.215 * S, 0]
        ], 20);
        const circletMesh = markNamedPart(makeMesh('lich_iron_circlet', circletGeo, matMetalTrim));
        circletMesh.position.set(0, headCenterY + L.headH * 0.24, 0);
        trunk.headPivot.add(circletMesh);
        circletGeo.dispose();

        for (const [idx, az] of [-30, 0, 30].entries()) {
            const pt = evalVinylHeadPoint(L.headH, az, 46, 0.016 * S);
            const hTine = (idx === 1 ? 0.095 : 0.070) * S;
            const tGeo = makeFaceted(makeLatheProfile([[0, -0.012 * S], [0.015 * S, 0], [0, hTine]], 4));
            const tine = makeMesh(`circlet_tine_${idx}`, tGeo, matMetalTrim);
            tine.position.set(pt[0], headCenterY + pt[1], pt[2]);
            tine.rotation.x = -0.22;
            trunk.headPivot.add(tine);
            tGeo.dispose();
        }
    } else {
        const hairUnder = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hairUnder.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hairUnder.group);

        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', expand: 1.13, crownExpand: 1.16, sideExpand: 1.12, backExpand: 1.16,
            faceOpenHalfWDeg: 54, browPeak: 0.030 * S, tailLength: 0.14 * S
        });
        const hoodMesh = markNamedPart(makeMesh('lich_wraith_hood', hoodGeo, matCloth));
        hoodMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const claspPt = evalVinylHeadPoint(L.headH, 0, 42, 0.038 * S);
        const claspGeo = makeFaceted(makeLatheProfile([[0, -0.014 * S], [0.016 * S, 0], [0, 0.022 * S]], 4));
        const hoodClasp = makeMesh('hood_rune_clasp', claspGeo, matRuneGlow, false);
        hoodClasp.position.set(claspPt[0], headCenterY + claspPt[1], claspPt[2]);
        trunk.headPivot.add(hoodClasp);
        claspGeo.dispose();
    }

    // Skinned Arms, Vambraces, Armored Mitten Gauntlets & Articulated Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matLeather, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const vambraceGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.94,
            clearance: 0.014 * S, flareTop: 0.014 * S, flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`vambrace_${side}`, vambraceGeo, matArmor));
        vambraceGeo.dispose();

        const elbowGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.066 * S, 0.066 * S, 0.014 * S, 2.4 / (0.066 * S), 1.8 / (0.066 * S), { oval: 0.78 }), 0.12);
        const elbowRondel = makeMesh(`elbow_couter_${side}`, elbowGeo, matMetalTrim);
        elbowRondel.position.set(sgn * 0.036 * S, -0.012 * S, -0.022 * S);
        elbowRondel.rotation.set(0.2, sgn * 0.9, 0);
        arm.lowerAttachFrame.add(elbowRondel);
        elbowGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matArmor, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.135 * S * (0.86 + pauldronsTier * 0.11);
            const pH = 0.145 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.8 / Math.max(0.05, pW), 1.5 / Math.max(0.05, pH), { oval: 0.72 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const rimGeo = makeRoundedBox(pW * 0.88, 0.018 * S, pH * 0.92, 0.006 * S, 2, 2.2);
            const pRim = makeMesh(`pauldron_rim_${side}`, rimGeo, matMetalTrim);
            pRim.position.set(sgn * (pW * 0.36), 0.004 * S, 0);
            pRim.rotation.z = -sgn * 0.38;
            pPivot.add(pRim);
            rimGeo.dispose();

            if (pauldronsTier >= 3) {
                const spikeOffsets = [
                    { x: sgn * 0.048 * S, y: 0.058 * S, z: 0, h: 0.105 * S, r: 0.017 * S, rz: -sgn * 0.28 },
                    { x: sgn * 0.088 * S, y: 0.038 * S, z: 0.036 * S, h: 0.076 * S, r: 0.013 * S, rz: -sgn * 0.55 },
                    { x: sgn * 0.088 * S, y: 0.038 * S, z: -0.036 * S, h: 0.076 * S, r: 0.013 * S, rz: -sgn * 0.55 }
                ];
                for (const [idx, sk] of spikeOffsets.entries()) {
                    const sGeo = makeFaceted(makeLatheProfile([[0, -0.016 * S], [sk.r, 0], [0, sk.h]], 5));
                    const sMesh = makeMesh(`pauldron_spike_${side}_${idx}`, sGeo, matMetalTrim);
                    sMesh.position.set(sk.x, sk.y, sk.z);
                    sMesh.rotation.z = sk.rz;
                    pPivot.add(sMesh);
                    sGeo.dispose();
                }
                const studGeo = makeFaceted(makeLatheProfile([[0, -0.008 * S], [0.014 * S, 0], [0, 0.016 * S]], 4));
                const pStud = makeMesh(`pauldron_rune_${side}`, studGeo, matRuneGlow, false);
                pStud.position.set(sgn * (pW * 0.44), 0.034 * S, 0.052 * S);
                pStud.rotation.x = Math.PI * 0.42;
                pPivot.add(pStud);
                studGeo.dispose();
            }
        }
    }

    // Skinned Legs, Thigh Cuisses, Knee Poleyns & Armored Sabatons
    const heavyArmorLimits = pauldronsTier >= 2 ? { x: [-24, 24], y: [-12, 12], z: [-14, 14] } : undefined;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.072 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, heavyArmorLimits ? { ...leg.jointSpecs.upper, limitsDeg: heavyArmorLimits } : leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const cuisseGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.16, yEndFrac: 0.84,
            clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        leg.upperAttachFrame.add(makeMesh(`thigh_cuisse_${side}`, cuisseGeo, matArmor));
        cuisseGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.082 * S, 0.084 * S, 0.018 * S, 2.2 / (0.082 * S), 1.6 / (0.084 * S), { oval: 0.74 }), 0.14);
        const kneePoleyn = makeMesh(`knee_poleyn_${side}`, kneeGeo, matMetalTrim);
        kneePoleyn.position.set(0, -0.010 * S, 0.054 * S);
        leg.lowerAttachFrame.add(kneePoleyn);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matArmor, sole: matDarkIron, hardware: matMetalTrim
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Royal Frost-Lich Skinned Cape (called AFTER all torso/belt/collar shells)
    if (pauldronsTier >= 2 || headgearStyle !== 'royal_circlet') {
        buildHumanoidCape(torsoSpec, trunk, matCloth, {
            scale: S, style: 'full_cape', length: 0.72 * S,
            flareZ: -0.11 * S, pleatAmp: 0.014 * S, pleatCount: 4, claspMat: matMetalTrim
        });
    }

    // Standard Sockets + Paladin/Knight Hip Sheath Extension
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.52 + 0.022 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.torsoW * 0.48, 0.04 * S, -0.02 * S], [0.35, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });

    // Analytical Colliders
    addAutoCollider(animGroup, { name: 'col_lich_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addAutoCollider(trunk.headPivot, { name: 'col_lich_head', type: 'sphere', parentNode: trunk.headPivot, layer: 'character' });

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