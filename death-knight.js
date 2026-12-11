// Asset: death_knight | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Death Knight (paladin_knight heavy plate, 3 headgear modes, tiered pauldrons, skinned cape, runic core)

export const meta = {
    id: 'death_knight',
    name: 'Death Knight',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.54, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'heavy_armor_rig'],
    sceneTags: ['character', 'knight', 'paladin', 'undead', 'dark_fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'frost_runeblade', options: ['frost_runeblade', 'blood_oath', 'unholy_blight'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.96, max: 1.28, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 3, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'horned_helm', options: ['horned_helm', 'dread_crown', 'visor_helm'] },
        hasCape: { type: 'boolean', group: 'structure', default: true },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Frost Runeblade', values: { colorway: 'frost_runeblade', accentColor: '', buildWidth: 1.12, pauldronsTier: 3, headgearStyle: 'horned_helm', hasCape: true, scale: 1.0 } },
        compact_min: { label: 'Acolyte Initiate', values: { colorway: 'frost_runeblade', accentColor: '', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'dread_crown', hasCape: false, scale: 0.85 } },
        grand_max: { label: 'Dread Overlord', values: { colorway: 'blood_oath', accentColor: '', buildWidth: 1.28, pauldronsTier: 3, headgearStyle: 'horned_helm', hasCape: true, scale: 1.2 } },
        night_or_state: { label: 'Unholy Blight', values: { colorway: 'unholy_blight', accentColor: '#4CFF50', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'visor_helm', hasCape: true, scale: 1.0 } },
        alt_silhouette: { label: 'Blood Sovereign', values: { colorway: 'blood_oath', accentColor: '#FF3B6B', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'dread_crown', hasCape: false, scale: 1.05 } }
    },
    relatedAssets: ['frost_runeblade_greatsword', 'undead_warhorse_mount', 'dread_citadel_gate', 'necrotic_rune_circle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor,
        mountPivotAtLocal, registerJoint, registerStyleUpdater,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, buildHumanoidCape,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['frost_runeblade', 'blood_oath', 'unholy_blight'], 'frost_runeblade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.96, 1.28, 1.12);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 3);
    const headgearStyle = pick(options.headgearStyle, ['horned_helm', 'dread_crown', 'visor_helm'], 'horned_helm');
    const hasCape = options.hasCape !== undefined ? Boolean(options.hasCape) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, hasCape, scale: S });

    const PALETTES = {
        frost_runeblade: { armor: '#2B3340', trim: '#8E9CAE', cloth: '#1D3554', leather: '#24262E', skin: '#B8C6D4', hair: '#DCE6F0', bone: '#DDD7C8', rune: '#00E5FF' },
        blood_oath: { armor: '#34252B', trim: '#B88B4A', cloth: '#6E1E2A', leather: '#332222', skin: '#C9B9B8', hair: '#3B363C', bone: '#E0D5C3', rune: '#FF3B6B' },
        unholy_blight: { armor: '#27322A', trim: '#82947E', cloth: '#234A31', leather: '#232A22', skin: '#B7C4B3', hair: '#313A34', bone: '#D6D4BE', rune: '#4CFF50' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.frost_runeblade;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.45 * S, torsoW: 0.35 * S * buildWidth, torsoD: 0.25 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.19 * S, neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S, shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.046 * S
    });

    const matSkin = makeMat('mat_dk_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matArmor = makeMat('mat_dk_armor', 'primary_surface', { color: pal.armor, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.35 });
    const matTrim = makeMat('mat_dk_trim', 'metal_hardware', { color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.40 });
    const matCloth = makeMat('mat_dk_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_dk_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBone = makeMat('mat_dk_bone', 'stone_mineral', { color: pal.bone, roughness: 0.88, metalness: 0.02, microKind: 'horn_bone' });
    const matHair = makeMat('mat_dk_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matRune = makeMat('mat_dk_rune', 'emissive_core', {
        color: runeHex, roughness: 0.12, metalness: 0.10,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.50 : 0.42,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.42, nightEmissive: runeHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matBackSigil = makeCanvasDecal('mat_dk_back_sigil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.08);
        ctx.lineTo(w * 0.84, h * 0.5);
        ctx.lineTo(w * 0.5, h * 0.92);
        ctx.lineTo(w * 0.16, h * 0.5);
        ctx.closePath();
        ctx.stroke();
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.18);
        ctx.lineTo(w * 0.5, h * 0.82);
        ctx.moveTo(w * 0.28, h * 0.36);
        ctx.lineTo(w * 0.72, h * 0.64);
        ctx.moveTo(w * 0.72, h * 0.36);
        ctx.lineTo(w * 0.28, h * 0.64);
        ctx.stroke();
        ctx.fillStyle = runeHex;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.08, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, roughness: 0.26, metalness: 0.35,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.15 : 0.25,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.25, nightEmissive: runeHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.frost_runeblade;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_dk_armor) matByName.mat_dk_armor.color.set(p.armor);
        if (matByName.mat_dk_trim) matByName.mat_dk_trim.color.set(p.trim);
        if (matByName.mat_dk_cloth) matByName.mat_dk_cloth.color.set(p.cloth);
        if (matByName.mat_dk_leather) matByName.mat_dk_leather.color.set(p.leather);
        if (matByName.mat_dk_skin) matByName.mat_dk_skin.color.set(p.skin);
        if (matByName.mat_dk_hair) matByName.mat_dk_hair.color.set(p.hair);
        if (matByName.mat_dk_bone) matByName.mat_dk_bone.color.set(p.bone);
        if (matByName.mat_dk_rune) {
            matByName.mat_dk_rune.color.set(r);
            setDayEmissive(matByName.mat_dk_rune, r, 0.42);
            setNightEmissive(matByName.mat_dk_rune, r, 1.50);
        }
        if (matByName.mat_dk_back_sigil) {
            setDayEmissive(matByName.mat_dk_back_sigil, r, 0.25);
            setNightEmissive(matByName.mat_dk_back_sigil, r, 1.15);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    trunk.torsoPivot.add(markNamedPart(makeMesh('dk_torso', torsoSpec.makeTorsoGeo(), matLeather)));

    const surcoatGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, { clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.020 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('dk_surcoat', surcoatGeo, matCloth)));
    surcoatGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.42, L.torsoH * 0.94, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.022 * S });
    const cuirass = markNamedPart(makeMesh('dk_cuirass', cuirassGeo, matArmor));
    cuirass.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirass);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('dk_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const coreSurface = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.004 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [coreSurface[0], trunk.toUpperTorsoY(coreSurface[1]), coreSurface[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const coreBezelGeo = makeBeveledExtrude([[0, 0.044 * S], [0.036 * S, 0.018 * S], [0.036 * S, -0.018 * S], [0, -0.044 * S], [-0.036 * S, -0.018 * S], [-0.036 * S, 0.018 * S]], 0.018 * S, 0.005 * S, { axis: 'z' });
    corePivot.add(markNamedPart(makeMesh('dk_core_bezel', coreBezelGeo, matTrim)));
    coreBezelGeo.dispose();
    const coreCrystalGeo = makeFaceted(makeRoundedBox(0.038 * S, 0.056 * S, 0.026 * S, 0.010 * S, 1, 2.0));
    const coreCrystal = makeMesh('dk_core_crystal', coreCrystalGeo, matRune, false);
    coreCrystal.position.set(0, 0, 0.008 * S);
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    for (const sgn of [-1, 1]) {
        const ribPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, sgn * 0.42, 0.003 * S);
        const ribMesh = makeMesh(`cuirass_rib_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.072 * S, 0.018 * S, 0.016 * S, 0.005 * S, 2, 2.4), matTrim);
        ribMesh.position.set(ribPos[0], trunk.toUpperTorsoY(ribPos[1]), ribPos[2]);
        ribMesh.rotation.set(0, sgn * 0.36, -sgn * 0.24);
        trunk.upperTorsoHost.add(ribMesh);
    }

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.006 * S);
    const skullFrame = makeMesh('dk_skull_buckle_frame', makeRoundedBox(0.068 * S, 0.060 * S, 0.022 * S, 0.010 * S, 2, 2.5), matTrim);
    skullFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(skullFrame);
    const skullFace = makeMesh('dk_skull_buckle_bone', makeRoundedBox(0.044 * S, 0.044 * S, 0.024 * S, 0.012 * S, 2, 2.4), matBone);
    skullFace.position.set(bucklePos[0], bucklePos[1] + 0.002 * S, bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(skullFace);
    for (const sgn of [-1, 1]) {
        const bEye = makeMesh(`buckle_eye_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.010 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.0), matRune, false);
        bEye.position.set(bucklePos[0] + sgn * 0.011 * S, bucklePos[1] + 0.006 * S, bucklePos[2] + 0.021 * S);
        trunk.torsoPivot.add(bEye);
    }

    const tabardGeo = makeSubdividedSheet(0.16 * S, 0.28 * S, 0.014 * S, { centered: false, topWidthRatio: 0.92, bottomWidthRatio: 1.18, wrapCurvX: 1.1, curveZ: 0.03 * S, segX: 6, segY: 6 });
    const tabard = markNamedPart(makeMesh('dk_front_tabard', tabardGeo, matCloth));
    tabard.position.set(0, 0.05 * S, hipSlice.rz + 0.028 * S);
    trunk.hipsPivot.add(tabard);
    tabardGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.12 * S, 0.17 * S, 0.018 * S, 1.8 / (0.12 * S), 0.7 / (0.17 * S), { oval: 0.45 }), 0.12);
        const tasset = makeMesh(`hip_tasset_${side}`, tassetGeo, matArmor);
        tasset.position.set(sgn * (pelvisW * 0.5 + 0.014 * S), -0.02 * S, 0.01 * S);
        tasset.rotation.set(0, sgn * Math.PI * 0.5, -sgn * 0.18);
        trunk.hipsPivot.add(tasset);
        tassetGeo.dispose();
    }

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.92, 0.04 * S],
        [-L.torsoW * 0.48, 0.10 * S, 0.04 * S],
        { mode: 'cross_chest', clearance: 0.028 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('dk_bandolier_strap', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const trophyPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.78, 0.62, 0.014 * S);
    const trophyMedallion = makeMesh('dk_trophy_medallion', makeRoundedBox(0.044 * S, 0.048 * S, 0.022 * S, 0.010 * S, 2, 2.4), matBone);
    trophyMedallion.position.set(trophyPos[0], trunk.toUpperTorsoY(trophyPos[1]), trophyPos[2]);
    trophyMedallion.rotation.set(0, 0.58, -0.15);
    trunk.upperTorsoHost.add(trophyMedallion);

    const phylacteryPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, -1.25, 0.018 * S);
    const phylacteryFrame = makeMesh('dk_soul_phylactery', makeRoundedBox(0.048 * S, 0.072 * S, 0.048 * S, 0.010 * S, 2, 2.4), matTrim);
    phylacteryFrame.position.set(phylacteryPos[0], phylacteryPos[1] - 0.02 * S, phylacteryPos[2]);
    trunk.torsoPivot.add(phylacteryFrame);
    const phylacteryCore = makeMesh('dk_phylactery_glow', makeRoundedBox(0.028 * S, 0.044 * S, 0.028 * S, 0.008 * S, 1, 2.0), matRune, false);
    phylacteryCore.position.set(phylacteryPos[0], phylacteryPos[1] - 0.02 * S, phylacteryPos[2]);
    trunk.torsoPivot.add(phylacteryCore);

    const backPlateZ = -(L.torsoD * 0.5 + 0.028 * S);
    const backSpinePlate = markNamedPart(makeMesh('dk_back_spine_plate', makeRoundedBox(0.18 * S * buildWidth, 0.24 * S, 0.036 * S, 0.012 * S, 2, 2.4), matArmor));
    backSpinePlate.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.66), backPlateZ);
    trunk.upperTorsoHost.add(backSpinePlate);
    mountSurfaceDecal('dk_back_sigil_decal', backSpinePlate, matBackSigil, [0.12 * S, 0.16 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    for (let i = 0; i < 3; i++) {
        const fin = makeMesh(`dorsal_fin_${i + 1}`, makeRoundedBox(0.032 * S, 0.042 * S - i * 0.006 * S, 0.042 * S - i * 0.005 * S, 0.008 * S, 2, 2.3), matTrim);
        fin.position.set(0, trunk.toUpperTorsoY(L.torsoH * (0.86 - i * 0.12)), backPlateZ - 0.020 * S);
        fin.rotation.set(0.28, 0, 0);
        trunk.upperTorsoHost.add(fin);
    }

    const gorgetGeo = makeLatheProfile([
        [0, 0], [0.098 * S, 0], [0.108 * S, 0.024 * S], [0.094 * S, 0.056 * S], [0.072 * S, 0.058 * S], [0, 0.054 * S]
    ], 16);
    const gorget = markNamedPart(makeMesh('dk_gorget_collar', gorgetGeo, matArmor));
    gorget.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.032 * S), 0);
    trunk.upperTorsoHost.add(gorget);
    gorgetGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('dk_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: runeHex, scleraColor: '#1C222D',
            pupilShape: 'slit', highlightStyle: 'single', showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        underHelmet: headgearStyle !== 'dread_crown', hasAhoge: false
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'horned_helm' || headgearStyle === 'visor_helm') {
        const helmCfg = {
            style: 'combat_helm', expand: 1.12, crownExpand: 1.15, wallThick: 0.018 * S,
            faceOpenHalfWDeg: headgearStyle === 'visor_helm' ? 56 : 52,
            faceTopElevDeg: 22, faceBotElevDeg: -34, browPeak: 0.018 * S, crownRidge: 0.022 * S
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('dk_helm_shell', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 32, 0.026 * S);
        const browGem = makeMesh('dk_helm_brow_rune', makeFaceted(makeRoundedBox(0.026 * S, 0.042 * S, 0.020 * S, 0.006 * S, 1, 2.0)), matRune, false);
        browGem.position.set(browPt[0], L.headH * 0.46 + browPt[1], browPt[2]);
        trunk.headPivot.add(browGem);

        if (headgearStyle === 'horned_helm') {
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const hBase = evalVinylHeadPoint(L.headH, sgn * 72, 26, 0.012 * S);
                const hPts = [
                    [hBase[0], hBase[1], hBase[2]],
                    [hBase[0] + sgn * 0.075 * S, hBase[1] + 0.042 * S, hBase[2] + 0.018 * S],
                    [hBase[0] + sgn * 0.135 * S, hBase[1] + 0.115 * S, hBase[2] + 0.068 * S],
                    [hBase[0] + sgn * 0.120 * S, hBase[1] + 0.195 * S, hBase[2] + 0.105 * S]
                ];
                const hornGeo = makeTaperedTube(hPts, [0.032 * S, 0.025 * S, 0.016 * S, 0.005 * S], 12, 8);
                const hornMesh = markNamedPart(makeMesh(`dk_horn_${side}`, hornGeo, matBone));
                hornMesh.position.set(0, L.headH * 0.46, 0);
                trunk.headPivot.add(hornMesh);
                hornGeo.dispose();

                const ringGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.038 * S, 0.022 * S], [0, 0.022 * S]], 10);
                const ring = makeMesh(`dk_horn_collar_${side}`, ringGeo, matTrim);
                ring.position.set(hBase[0] + sgn * 0.012 * S, L.headH * 0.46 + hBase[1] + 0.006 * S, hBase[2]);
                ring.rotation.set(0, 0, -sgn * 1.05);
                trunk.headPivot.add(ring);
                ringGeo.dispose();
            }
        } else {
            const visorPivotOrigin = [0, 0.04 * S, 0.02 * S];
            const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [0, L.headH * 0.46 + visorPivotOrigin[1], visorPivotOrigin[2]], {
                role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 0] }
            });
            const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'tactical_armored', pivotOrigin: visorPivotOrigin });
            visorPivot.add(markNamedPart(makeMesh('dk_visor_plate', visorGeo, matTrim)));
            visorGeo.dispose();

            for (const sgn of [-1, 1]) {
                const slitPt = evalVinylHeadPoint(L.headH, sgn * 22, -2, 0.036 * S);
                const slit = makeMesh(`visor_slit_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.040 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.0), matRune, false);
                slit.position.set(slitPt[0], slitPt[1] - visorPivotOrigin[1], slitPt[2] - visorPivotOrigin[2]);
                slit.rotation.set(0, sgn * 0.34, -sgn * 0.14);
                visorPivot.add(slit);
            }
        }
    } else {
        const crownBandGeo = makeLatheProfile([
            [0, 0], [L.headRx * 1.08, 0], [L.headRx * 1.12, 0.042 * S], [L.headRx * 1.02, 0.044 * S], [0, 0.036 * S]
        ], 18);
        const crownBand = markNamedPart(makeMesh('dk_dread_crown_band', crownBandGeo, matArmor));
        crownBand.position.set(0, L.headH * 0.46 + L.headH * 0.24, 0);
        trunk.headPivot.add(crownBand);
        crownBandGeo.dispose();

        const spireAngles = [-0.95, -0.48, 0, 0.48, 0.95];
        for (const [idx, ang] of spireAngles.entries()) {
            const isCenter = idx === 2;
            const spireH = (isCenter ? 0.135 : (Math.abs(ang) < 0.6 ? 0.095 : 0.072)) * S;
            const spireGeo = makeBeveledExtrude([[0, spireH], [0.022 * S, 0], [-0.022 * S, 0]], 0.016 * S, 0.004 * S, { axis: 'z' });
            const spire = makeMesh(`crown_spire_${idx + 1}`, spireGeo, isCenter ? matTrim : matArmor);
            const rCrown = L.headRx * 1.08;
            spire.position.set(Math.sin(ang) * rCrown, L.headH * 0.46 + L.headH * 0.27, Math.cos(ang) * rCrown * 0.94);
            spire.rotation.set(-0.18, ang, 0);
            trunk.headPivot.add(spire);
            spireGeo.dispose();
        }
        const crownGem = makeMesh('crown_center_rune', makeFaceted(makeRoundedBox(0.026 * S, 0.044 * S, 0.020 * S, 0.006 * S, 1, 2.0)), matRune, false);
        crownGem.position.set(0, L.headH * 0.46 + L.headH * 0.31, L.headRz * 1.14);
        trunk.headPivot.add(crownGem);
    }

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

        arm.upperAttachFrame.add(makeMesh(`rerebrace_${side}`, makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.24, yEndFrac: 0.80, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        }), matArmor));

        arm.lowerAttachFrame.add(makeMesh(`vambrace_${side}`, makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.86, clearance: 0.015 * S, flareTop: 0.014 * S, flareBot: 0.008 * S
        }), matArmor));

        const elbowFin = makeMesh(`elbow_fin_${side}`, makeRoundedBox(0.026 * S, 0.054 * S, 0.036 * S, 0.007 * S, 2, 2.4), matTrim);
        elbowFin.position.set(sgn * 0.048 * S, -0.018 * S, -0.022 * S);
        elbowFin.rotation.set(0.25, 0, -sgn * 0.30);
        arm.lowerAttachFrame.add(elbowFin);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matArmor, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.135 * S * (0.86 + pauldronsTier * 0.13);
            const pH = 0.145 * S * (0.90 + pauldronsTier * 0.08);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.6 / Math.max(0.05, pW), 1.5 / Math.max(0.05, pH), { oval: 0.68 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.026 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const rimGeo = makeRoundedBox(pW * 0.92, 0.020 * S, pH * 0.88, 0.008 * S, 2, 2.4);
            const rim = makeMesh(`pauldron_rim_${side}`, rimGeo, matTrim);
            rim.position.set(sgn * (pW * 0.36), 0.044 * S, 0);
            rim.rotation.set(0, 0, -sgn * 0.38);
            pPivot.add(rim);
            rimGeo.dispose();

            if (pauldronsTier === 3) {
                for (const zOff of [-0.032 * S, 0.032 * S]) {
                    const spGeo = makeTaperedTube([
                        [sgn * (pW * 0.32), 0.048 * S, zOff],
                        [sgn * (pW * 0.54), 0.105 * S, zOff * 1.15],
                        [sgn * (pW * 0.64), 0.155 * S, zOff * 1.25]
                    ], [0.020 * S, 0.012 * S, 0.004 * S], 8, 6);
                    pPivot.add(makeMesh(`pauldron_spike_${side}_${zOff > 0 ? 'f' : 'b'}`, spGeo, matTrim));
                    spGeo.dispose();
                }
                const pRune = makeMesh(`pauldron_rune_${side}`, makeFaceted(makeRoundedBox(0.022 * S, 0.034 * S, 0.034 * S, 0.006 * S, 1, 2.0)), matRune, false);
                pRune.position.set(sgn * (pW * 0.66), 0.006 * S, 0);
                pPivot.add(pRune);
            }
        } else {
            const capGeo = makeCurvedPatch(0.11 * S, 0.11 * S, 0.016 * S, 2.5 / (0.11 * S), 1.4 / (0.11 * S), { oval: 0.78 });
            const cap = makeMesh(`shoulder_cop_${side}`, capGeo, matArmor);
            cap.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.32);
            cap.position.set(sgn * 0.026 * S, 0.016 * S, 0);
            arm.upperAttachFrame.add(cap);
            capGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: { x: [-24, 24], y: [-15, 15], z: [-18, 18] } });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        leg.upperAttachFrame.add(makeMesh(`cuisse_${side}`, makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.18, yEndFrac: 0.78, clearance: 0.015 * S, flareTop: 0.010 * S, flareBot: 0.008 * S
        }), matArmor));

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.088 * S, 0.092 * S, 0.020 * S, 2.4 / (0.088 * S), 1.6 / (0.092 * S), { oval: 0.65 }), 0.12);
        const knee = makeMesh(`knee_poleyn_${side}`, kneeGeo, matTrim);
        knee.position.set(0, -0.006 * S, 0.068 * S);
        leg.lowerAttachFrame.add(knee);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matArmor, sole: matLeather, hardware: matTrim }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    if (hasCape) {
        buildHumanoidCape(torsoSpec, trunk, matCloth, {
            scale: S, style: 'full_cape', length: 0.72 * S, topWidth: L.torsoW * 0.96, bottomWidthRatio: 1.46,
            flareZ: -0.11 * S, pleatAmp: 0.016 * S, pleatCount: 5, claspMat: matTrim, shoulderStrap: true
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.95, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -(L.torsoD * 0.5 + 0.048 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.hipSpreadX + 0.115 * S, 0.04 * S, -0.02 * S], [0.35, 0, 0.15], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_dk_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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