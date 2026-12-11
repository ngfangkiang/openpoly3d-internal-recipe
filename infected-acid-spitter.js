// Asset: infected_acid_spitter | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Infected Acid Spitter: Vinyl-chibi bipedal bio-mutant with swollen throat/dorsal acid sacs, feral tusked jaw, tattered hazmat vest, and modular headgear.
export const meta = {
    id: 'infected_acid_spitter',
    name: 'Infected Acid Spitter',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['enemy_character', 'equippable_sockets', 'facial_morphs', 'ranged_acid_spit'],
    sceneTags: ['character', 'infected', 'monster', 'acid_spitter', 'horror', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'toxic_bile', options: ['toxic_bile', 'blight_violet', 'charred_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        sacTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'exposed_pustules', options: ['exposed_pustules', 'tattered_hood', 'cracked_respirator'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Toxic Spitter', values: { colorway: 'toxic_bile', accentColor: '', buildWidth: 1.0, sacTier: 2, headgearStyle: 'exposed_pustules', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stalker Runner', values: { colorway: 'charred_ash', accentColor: '', buildWidth: 0.88, sacTier: 1, headgearStyle: 'exposed_pustules', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Alpha Bloat-Spitter', values: { colorway: 'toxic_bile', accentColor: '', buildWidth: 1.18, sacTier: 3, headgearStyle: 'cracked_respirator', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Nocturnal Blight', values: { colorway: 'blight_violet', accentColor: '#76FF03', buildWidth: 1.0, sacTier: 3, headgearStyle: 'exposed_pustules', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hooded Carrier', values: { colorway: 'charred_ash', accentColor: '#FF9E2C', buildWidth: 0.94, sacTier: 2, headgearStyle: 'tattered_hood', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['acid_spit_globule', 'biohazard_containment_barrel', 'quarantine_barricade_2m', 'hazmat_field_medic'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeSmoothBlob, makeTaperedTube, makeLatheProfile,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor, makeHoodShell,
        mountPivotAtLocal, inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures,
        buildStylizedHairstyle, makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        registerMaterialEffect, markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['toxic_bile', 'blight_violet', 'charred_ash'], 'toxic_bile');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const sacTier = clampInt(options.sacTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['exposed_pustules', 'tattered_hood', 'cracked_respirator'], 'exposed_pustules');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, sacTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        toxic_bile: { skin: '#8FA382', cloth: '#3E464D', trim: '#5A4636', metal: '#6A737D', bone: '#D6CCB8', hair: '#2A302C', acid: '#A6FF2E', visor: '#6FB89E' },
        blight_violet: { skin: '#8C869E', cloth: '#312C42', trim: '#4D3D4A', metal: '#7C8494', bone: '#D9D0DC', hair: '#231F2E', acid: '#C84BFF', visor: '#8B7AE0' },
        charred_ash: { skin: '#7E7B76', cloth: '#463E38', trim: '#5C3B28', metal: '#8A7D6B', bone: '#CFC4B2', hair: '#2A2522', acid: '#FF8C1A', visor: '#C49A6C' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, roleHint: 'orc_monster' });
    const pal = PALETTES[colorway] || PALETTES.toxic_bile;
    const acidHex = resolveHex(accentColor, pal.acid);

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
        neckLocalY: 0.455 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.225 * S,
        lowerArmLen: 0.215 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        sacScale: (0.82 + sacTier * 0.18) * S
    });

    const matSkin = makeMat('mat_spitter_skin', 'organic_skin', { color: pal.skin, roughness: 0.46, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matCloth = makeMat('mat_spitter_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_spitter_leather', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_spitter_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.25 });
    const matBone = makeMat('mat_spitter_bone', 'primary_surface', { color: pal.bone, roughness: 0.54, metalness: 0.02, microKind: 'horn_bone' });
    const matHair = makeMat('mat_spitter_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matVisor = makeMat('mat_spitter_visor', 'glass_clear', { color: pal.visor, roughness: 0.14, metalness: 0.35, transparent: true, opacity: 0.72, depthWrite: false });
    const matAcid = makeMat('mat_spitter_acid', 'emissive_core', {
        color: acidHex, roughness: 0.14, metalness: 0.08,
        emissive: acidHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: acidHex, dayEmissiveIntensity: 0.32,
        nightEmissive: acidHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    registerMaterialEffect(matAcid, { pulseHz: 1.35, pulseAmpRange: [0.82, 1.24] });

    const bioDecalMat = makeCanvasDecal('decal_biohazard_tag', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#23272E';
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        ctx.fillStyle = '#23272E';
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3 - Math.PI * 0.5;
            const cx = w * 0.5 + Math.cos(ang) * w * 0.17;
            const cy = h * 0.5 + Math.sin(ang) * h * 0.17;
            ctx.beginPath();
            ctx.arc(cx, cy, w * 0.16, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#D4A24C';
            ctx.beginPath();
            ctx.arc(cx + Math.cos(ang) * w * 0.055, cy + Math.sin(ang) * h * 0.055, w * 0.105, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#23272E';
        }
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.065, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.45, metalness: 0.1 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.toxic_bile;
        const aHex = rHex(applied.accentColor, p.acid);
        if (matByName.mat_spitter_skin) matByName.mat_spitter_skin.color.set(p.skin);
        if (matByName.mat_spitter_cloth) matByName.mat_spitter_cloth.color.set(p.cloth);
        if (matByName.mat_spitter_leather) matByName.mat_spitter_leather.color.set(p.trim);
        if (matByName.mat_spitter_metal) matByName.mat_spitter_metal.color.set(p.metal);
        if (matByName.mat_spitter_bone) matByName.mat_spitter_bone.color.set(p.bone);
        if (matByName.mat_spitter_hair) matByName.mat_spitter_hair.color.set(p.hair);
        if (matByName.mat_spitter_visor) matByName.mat_spitter_visor.color.set(p.visor);
        if (matByName.mat_spitter_acid) {
            matByName.mat_spitter_acid.color.set(aHex);
            setDayEmissive(matByName.mat_spitter_acid, aHex, 0.32);
            setNightEmissive(matByName.mat_spitter_acid, aHex, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matCloth);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('spitter_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, L.torsoH * 0.92, {
        clearance: 0.014 * S, thickness: 0.015 * S, openFrontDeg: 62, lapelFlare: 0.014 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('tattered_hazmat_vest', vestGeo, matCloth)));
    vestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.065 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.015 * S });
    trunk.torsoPivot.add(makeMesh('spitter_belt', beltGeo, matLeather));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.002 * S);
    const buckle = makeMesh('belt_buckle', makeRoundedBox(0.052 * S, 0.046 * S, 0.022 * S, 0.008 * S, 2, 2.5), matMetal, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.55, 0.004 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.15, 0.004 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.038 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('containment_bandolier', strapGeo, matLeather)));
    strapGeo.dispose();

    const tagPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0.34, 0.018 * S);
    const tagGeo = makeRoundedBox(0.056 * S, 0.056 * S, 0.014 * S, 0.006 * S, 2, 2.4);
    const chestTag = makeMesh('biohazard_chest_tag', tagGeo, matMetal);
    chestTag.position.set(tagPos[0], trunk.toUpperTorsoY(tagPos[1]), tagPos[2]);
    chestTag.rotation.set(-0.08, 0.34, 0);
    trunk.upperTorsoHost.add(chestTag);
    tagGeo.dispose();
    mountSurfaceDecal('biohazard_chest_decal', chestTag, bioDecalMat, [0.044 * S, 0.044 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    const pouchAnchor = torsoSpec.evalOuterSurfaceAt(0.095 * S, 1.38, 0.012 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.088 * S, 0.052 * S, 0.014 * S, 2, 2.3);
    const hipPouch = markNamedPart(makeMesh('hip_sample_pouch_l', pouchGeo, matLeather));
    hipPouch.position.set(pouchAnchor[0], pouchAnchor[1] - 0.012 * S, pouchAnchor[2]);
    hipPouch.rotation.set(0, Math.PI * 0.44, 0.08);
    trunk.torsoPivot.add(hipPouch);
    pouchGeo.dispose();
    const pouchLid = makeMesh('hip_pouch_clasp_l', makeRoundedBox(0.032 * S, 0.022 * S, 0.016 * S, 0.004 * S, 2, 2.4), matMetal, false);
    pouchLid.position.set(0, 0.022 * S, 0.026 * S);
    hipPouch.add(pouchLid);

    const chestSacPos1 = torsoSpec.evalSurfaceAt(L.torsoH * 0.66, -0.06, -0.004 * S);
    const chestSac1 = markNamedPart(makeMesh('chest_acid_blister_main', makeSmoothBlob(0.042 * L.sacScale, { amp: 0.14, freq: 3.1, scaleX: 1.15, scaleY: 0.95, scaleZ: 0.85, seed: 11 }), matAcid));
    chestSac1.position.set(chestSacPos1[0], trunk.toUpperTorsoY(chestSacPos1[1]), chestSacPos1[2]);
    trunk.upperTorsoHost.add(chestSac1);

    const chestSacPos2 = torsoSpec.evalSurfaceAt(L.torsoH * 0.50, 0.14, -0.006 * S);
    const chestSac2 = makeMesh('chest_acid_blister_sub', makeSmoothBlob(0.028 * L.sacScale, { amp: 0.12, freq: 3.6, scaleX: 1.0, scaleY: 1.05, scaleZ: 0.82, seed: 19 }), matAcid);
    chestSac2.position.set(chestSacPos2[0], trunk.toUpperTorsoY(chestSacPos2[1]), chestSacPos2[2]);
    trunk.upperTorsoHost.add(chestSac2);

    const backPlateY = L.torsoH * 0.62;
    const backSlice = torsoSpec.evalOuterAtY(backPlateY, 0.006 * S);
    const backPlateGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.18 * S * buildWidth, 0.19 * S, 0.018 * S, 2.4 / Math.max(0.1, 0.18 * S), 1.0 / Math.max(0.1, 0.19 * S), { oval: 0.62 }), 0.10);
    const backPlate = markNamedPart(makeMesh('ruptured_back_harness', backPlateGeo, matMetal));
    backPlate.position.set(0, trunk.toUpperTorsoY(backPlateY), -(backSlice.rz + 0.008 * S));
    backPlate.rotation.set(0, Math.PI, 0);
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();

    const rDorsalMain = (0.068 + sacTier * 0.016) * S;
    const dorsalSacMain = markNamedPart(makeMesh('dorsal_acid_sac_main', makeSmoothBlob(rDorsalMain, { amp: 0.16, freq: 2.8, scaleX: 1.08, scaleY: 1.18, scaleZ: 0.92, seed: 31 }), matAcid));
    dorsalSacMain.position.set(0.018 * S, trunk.toUpperTorsoY(L.torsoH * 0.68), -(backSlice.rz + rDorsalMain * 0.52));
    trunk.upperTorsoHost.add(dorsalSacMain);

    if (sacTier >= 2) {
        const sacL = makeMesh('dorsal_acid_sac_l', makeSmoothBlob(rDorsalMain * 0.64, { amp: 0.14, freq: 3.3, scaleX: 0.95, scaleY: 1.08, scaleZ: 0.88, seed: 47 }), matAcid);
        sacL.position.set(0.088 * S * buildWidth, trunk.toUpperTorsoY(L.torsoH * 0.74), -(backSlice.rz + rDorsalMain * 0.34));
        trunk.upperTorsoHost.add(sacL);

        const sacR = makeMesh('dorsal_acid_sac_r', makeSmoothBlob(rDorsalMain * 0.58, { amp: 0.15, freq: 3.5, scaleX: 0.92, scaleY: 1.02, scaleZ: 0.86, seed: 53 }), matAcid);
        sacR.position.set(-0.072 * S * buildWidth, trunk.toUpperTorsoY(L.torsoH * 0.56), -(backSlice.rz + rDorsalMain * 0.36));
        trunk.upperTorsoHost.add(sacR);
    }
    if (sacTier >= 3) {
        const sacLow = makeMesh('dorsal_acid_sac_low', makeSmoothBlob(rDorsalMain * 0.56, { amp: 0.14, freq: 3.1, scaleX: 1.15, scaleY: 0.88, scaleZ: 0.84, seed: 67 }), matAcid);
        sacLow.position.set(0.012 * S, trunk.toUpperTorsoY(L.torsoH * 0.42), -(backSlice.rz + rDorsalMain * 0.32));
        trunk.upperTorsoHost.add(sacLow);
    }

    for (let i = 0; i < 3; i++) {
        const sy = L.torsoH * (0.36 + i * 0.22);
        const sPos = torsoSpec.evalOuterSurfaceAt(sy, Math.PI, -0.008 * S);
        const tilt = (rand() - 0.5) * 0.14;
        const spineLen = (0.072 + i * 0.014) * S;
        const spineGeo = makeTaperedTube(
            [[0, 0, 0], [tilt * 0.03 * S, 0.018 * S, -spineLen * 0.55], [tilt * 0.05 * S, 0.042 * S, -spineLen]],
            [0.018 * S, 0.011 * S, 0.003 * S], 8, 6
        );
        const spineMesh = makeMesh(`dorsal_bone_spine_${i + 1}`, spineGeo, matBone);
        spineMesh.position.set(sPos[0] - 0.016 * S, trunk.toUpperTorsoY(sPos[1]), sPos[2]);
        trunk.upperTorsoHost.add(spineMesh);
        spineGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const rThroatSac = (0.044 + sacTier * 0.008) * S;
    const throatSac = markNamedPart(makeMesh('throat_acid_gland', makeSmoothBlob(rThroatSac, { amp: 0.13, freq: 3.0, scaleX: 1.24, scaleY: 0.88, scaleZ: 0.96, seed: 73 }), matAcid));
    throatSac.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.006 * S), 0.058 * S);
    trunk.upperTorsoHost.add(throatSac);

    for (const sgn of [-1, 1]) {
        const tendGeo = makeTaperedTube(
            [[sgn * 0.042 * S, trunk.toUpperTorsoY(L.torsoH - 0.035 * S), 0.032 * S],
             [sgn * 0.052 * S, trunk.toUpperTorsoY(L.torsoH + 0.012 * S), 0.028 * S],
             [sgn * 0.044 * S, trunk.toUpperTorsoY(L.torsoH + 0.058 * S), 0.016 * S]],
            [0.013 * S, 0.010 * S, 0.009 * S], 8, 6
        );
        trunk.upperTorsoHost.add(makeMesh(`neck_tendon_${sgn > 0 ? 'l' : 'r'}`, tendGeo, matBone));
        tendGeo.dispose();
    }

    const headMesh = markNamedPart(makeMesh('spitter_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: acidHex, scleraColor: '#2B3028',
            pupilShape: 'slit', highlightStyle: 'single', showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
    }

    const faceRes = buildHumanoidFacialFeatures(
        headMesh, trunk.headPivot,
        { skin: matSkin, teeth: matBone, tongue: matAcid },
        { headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw', accentColor: acidHex }
    );

    const jawHost = (faceRes && faceRes.jawPivot) ? faceRes.jawPivot : trunk.headPivot;
    const droolY = (faceRes && faceRes.jawPivot) ? -0.018 * S : L.headH * 0.22;
    const droolZ = (faceRes && faceRes.jawPivot) ? 0.068 * S : L.headRz * 0.88;
    const droolGeo = makeTaperedTube(
        [[0.016 * S, droolY, droolZ], [0.020 * S, droolY - 0.036 * S, droolZ + 0.014 * S], [0.014 * S, droolY - 0.072 * S, droolZ + 0.010 * S]],
        [0.011 * S, 0.008 * S, 0.004 * S], 8, 6
    );
    jawHost.add(makeMesh('jaw_acid_drool', droolGeo, matAcid, false));
    droolGeo.dispose();

    addSocket('mouth_fx', jawHost, [0, droolY + 0.012 * S, droolZ + 0.025 * S], [0, 0, 0], {
        accepts: ['vfx_breath']
    });

    if (headgearStyle === 'exposed_pustules') {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { hasAhoge: false });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const p1 = evalVinylHeadPoint(L.headH, 32, 54, -0.008 * S);
        const p2 = evalVinylHeadPoint(L.headH, -48, 48, -0.008 * S);
        const p3 = evalVinylHeadPoint(L.headH, 145, 52, -0.008 * S);
        const headPustuleSpecs = [
            { name: 'head_acid_pustule_1', pt: p1, r: 0.038 * L.sacScale, seed: 83 },
            { name: 'head_acid_pustule_2', pt: p2, r: 0.030 * L.sacScale, seed: 89 },
            { name: 'head_acid_pustule_3', pt: p3, r: 0.034 * L.sacScale, seed: 97 }
        ];
        for (const hp of headPustuleSpecs) {
            const m = makeMesh(hp.name, makeSmoothBlob(hp.r, { amp: 0.15, freq: 3.2, seed: hp.seed }), matAcid);
            m.position.set(hp.pt[0], L.headH * 0.46 + hp.pt[1], hp.pt[2]);
            trunk.headPivot.add(m);
        }

        const spurPt = evalVinylHeadPoint(L.headH, -18, 62, -0.012 * S);
        const spurGeo = makeTaperedTube([[0, 0, 0], [-0.018 * S, 0.042 * S, -0.015 * S], [-0.028 * S, 0.082 * S, -0.038 * S]], [0.016 * S, 0.010 * S, 0.003 * S], 8, 6);
        const spurMesh = markNamedPart(makeMesh('cranial_bone_spur', spurGeo, matBone));
        spurMesh.position.set(spurPt[0], L.headH * 0.46 + spurPt[1], spurPt[2]);
        trunk.headPivot.add(spurMesh);
        spurGeo.dispose();
    } else if (headgearStyle === 'tattered_hood') {
        const hoodGeo = makeHoodShell(L.headH, { style: 'nomad_drape', faceOpenHalfWDeg: 58, browOverhang: 0.028 * S, tailLength: 0.14 * S });
        const hoodMesh = markNamedPart(makeMesh('tattered_carrier_hood', hoodGeo, matCloth));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const cheekPt = evalVinylHeadPoint(L.headH, 42, -14, -0.006 * S);
        const cheekSac = makeMesh('cheek_acid_boil', makeSmoothBlob(0.026 * L.sacScale, { amp: 0.14, freq: 3.4, seed: 101 }), matAcid);
        cheekSac.position.set(cheekPt[0], L.headH * 0.46 + cheekPt[1], cheekPt[2]);
        trunk.headPivot.add(cheekSac);
    } else {
        const hairUnder = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true, hasAhoge: false });
        hairUnder.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairUnder.group);

        const helmCfg = { style: 'combat_helm', faceOpenHalfWDeg: 58, browPeak: 0.018 * S, chinGuard: false };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('cracked_hazmat_helm', helmGeo, matMetal));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle' });
        const visorMesh = markNamedPart(makeMesh('hazmat_goggle_visor', visorGeo, matVisor, false));
        visorMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();

        const canGeo = makeLatheProfile([
            [0, -0.032 * S], [0.026 * S, -0.032 * S], [0.030 * S, -0.024 * S],
            [0.030 * S, 0.022 * S], [0.022 * S, 0.032 * S], [0, 0.032 * S]
        ], 12);
        const filterCan = markNamedPart(makeMesh('respirator_filter_canister', canGeo, matMetal));
        filterCan.position.set(-L.headRx * 0.96, L.headH * 0.34, 0.072 * S);
        filterCan.rotation.set(0.22, 0, Math.PI * 0.42);
        trunk.headPivot.add(filterCan);
        canGeo.dispose();

        const ledMesh = makeMesh('respirator_status_led', makeRoundedBox(0.018 * S, 0.018 * S, 0.014 * S, 0.004 * S, 2, 2.4), matAcid, false);
        ledMesh.position.set(0, 0.030 * S, 0);
        filterCan.add(ledMesh);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.04, yEndFrac: 0.68, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.012 * S });
        arm.upperAttachFrame.add(makeMesh(`torn_sleeve_${side}`, sleeveGeo, matCloth));
        sleeveGeo.dispose();

        const wrapGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.24, yEndFrac: 0.80, clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`forearm_wrap_${side}`, wrapGeo, matLeather));
        wrapGeo.dispose();

        if (side === 'l' && sacTier >= 2) {
            const boilMesh = makeMesh('forearm_acid_boil_l', makeSmoothBlob(0.026 * L.sacScale, { amp: 0.14, freq: 3.4, seed: 113 }), matAcid);
            boilMesh.position.set(0.036 * S, -L.lowerArmLen * 0.42, 0.012 * S);
            arm.lowerAttachFrame.add(boilMesh);
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });

        for (let c = 0; c < 2; c++) {
            const clawGeo = makeTaperedTube([[0, 0, 0], [0, -0.024 * S, 0.010 * S], [0, -0.042 * S, 0.022 * S]], [0.008 * S, 0.005 * S, 0.002 * S], 6, 5);
            const claw = makeMesh(`hand_claw_${side}_${c + 1}`, clawGeo, matBone, false);
            claw.position.set(mitten.gripLocalPos[0] + (c === 0 ? -0.014 : 0.014) * S, mitten.gripLocalPos[1] - 0.016 * S, mitten.gripLocalPos[2] + 0.012 * S);
            mitten.host.add(claw);
            clawGeo.dispose();
        }

        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (sacTier >= 3) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.035 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const glandBlob = markNamedPart(makeMesh(`shoulder_acid_gland_${side}`, makeSmoothBlob(0.052 * S, { amp: 0.16, freq: 3.1, scaleX: 1.15, scaleY: 0.92, scaleZ: 1.05, seed: side === 'l' ? 127 : 131 }), matAcid));
            glandBlob.position.set(sgn * 0.032 * S, 0.022 * S, -0.010 * S);
            pPivot.add(glandBlob);
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matCloth, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        if (side === 'r') {
            const kGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.095 * S, 0.098 * S, 0.016 * S, 2.6 / Math.max(0.05, 0.095 * S), 1.4 / Math.max(0.05, 0.098 * S), { oval: 0.72 }), 0.10);
            const kneePad = markNamedPart(makeMesh('salvaged_knee_pad_r', kGeo, matMetal));
            kneePad.position.set(0, -0.012 * S, 0.058 * S);
            leg.lowerAttachFrame.add(kneePad);
            kGeo.dispose();
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matHair, hardware: matMetal }, { leg, soleH: L.soleH, scale: S });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.56], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: sacTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.torsoPivot, [pouchAnchor[0], pouchAnchor[1], pouchAnchor[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_spitter_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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