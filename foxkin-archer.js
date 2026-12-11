// Asset: foxkin_archer | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Foxkin Archer with articulated fox ears, skinned fluffy tail, ranger scarf, and archer asymmetry.

export const meta = {
    id: 'foxkin_archer',
    name: 'Foxkin Archer',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'ranger', 'archer', 'foxkin', 'beastkin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'autumn_fox', options: ['autumn_fox', 'arctic_kitsune', 'shadow_lynx'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'none', options: ['none', 'ranger_hood', 'scout_circlet'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Autumn Fox Scout',
            values: { colorway: 'autumn_fox', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'none', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Swift Apprentice',
            values: { colorway: 'autumn_fox', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Kitsune Captain',
            values: { colorway: 'arctic_kitsune', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'scout_circlet', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Shadow Stalker',
            values: { colorway: 'shadow_lynx', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'ranger_hood', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Frost Hooded Ranger',
            values: { colorway: 'arctic_kitsune', accentColor: '#FF9E2C', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'ranger_hood', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['foxkin_recurve_bow', 'fletched_arrow_quiver', 'forest_spirit_lantern', 'elven_watchtower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, makeRoundedBox, makeCurvedPatch, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeVinylHead,
        evalVinylHeadPoint, makeHoodShell, mountPivotAtLocal, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand,
        buildStylizedBoot, buildHumanoidScarf, snapToSurface,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['autumn_fox', 'arctic_kitsune', 'shadow_lynx'], 'autumn_fox');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['none', 'ranger_hood', 'scout_circlet'], 'none');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        autumn_fox: {
            fur: '#D66A2E', furCream: '#FFF3E0', innerEar: '#E8927C',
            tunic: '#3B8C5A', scarf: '#C93B4B', leather: '#5A3A22', darkLeather: '#3A2416',
            metal: '#D4A24C', hair: '#4A2B1C', gem: '#3FB950', iris: '#F5A623'
        },
        arctic_kitsune: {
            fur: '#E6ECF2', furCream: '#FFFFFF', innerEar: '#F2A2A8',
            tunic: '#2F6FD6', scarf: '#C93B4B', leather: '#4A5568', darkLeather: '#2A313D',
            metal: '#B8C4D0', hair: '#323B4C', gem: '#5CE1E6', iris: '#3B82F6'
        },
        shadow_lynx: {
            fur: '#4E4A5C', furCream: '#D4CFE0', innerEar: '#B87888',
            tunic: '#2E384D', scarf: '#6B2D5C', leather: '#242834', darkLeather: '#181B24',
            metal: '#9CA7B8', hair: '#232732', gem: '#00E5FF', iris: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.autumn_fox;
    const gemHex = resolveHex(accentColor, pal.gem);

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
        tailLen: 0.56 * S,
        earLen: 0.20 * S
    });

    const matFoxFur = makeMat('mat_fox_fur', 'organic_skin', { color: pal.fur, roughness: 0.56, metalness: 0.02, aoMode: 'warm', aoBottom: 0.78 });
    const matFoxCream = makeMat('mat_fox_cream', 'organic_skin', { color: pal.furCream, roughness: 0.50, metalness: 0.02, aoMode: 'warm', aoBottom: 0.82 });
    const matInnerEar = makeMat('mat_fox_inner_ear', 'organic_skin', { color: pal.innerEar, roughness: 0.48, metalness: 0.02 });
    const matBlush = makeMat('mat_fox_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.44, metalness: 0.0 });
    const matTunic = makeMat('mat_char_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matScarf = makeMat('mat_char_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_char_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matDarkLeather = makeMat('mat_char_dark_leather', 'secondary_trim', { color: pal.darkLeather, roughness: 0.76, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_char_metal', 'metal_hardware', { color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_char_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGem = makeMat('mat_char_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('decal_fox_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2A1D15';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F5C563';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.76);
        ctx.lineTo(w * 0.26, h * 0.44);
        ctx.lineTo(w * 0.32, h * 0.20);
        ctx.lineTo(w * 0.44, h * 0.36);
        ctx.lineTo(w * 0.56, h * 0.36);
        ctx.lineTo(w * 0.68, h * 0.20);
        ctx.lineTo(w * 0.74, h * 0.44);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#2A1D15';
        ctx.beginPath();
        ctx.arc(w * 0.42, h * 0.50, w * 0.035, 0, Math.PI * 2);
        ctx.arc(w * 0.58, h * 0.50, w * 0.035, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.autumn_fox;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_fox_fur) matByName.mat_fox_fur.color.set(p.fur);
        if (matByName.mat_fox_cream) matByName.mat_fox_cream.color.set(p.furCream);
        if (matByName.mat_fox_inner_ear) matByName.mat_fox_inner_ear.color.set(p.innerEar);
        if (matByName.mat_char_tunic) matByName.mat_char_tunic.color.set(p.tunic);
        if (matByName.mat_char_scarf) matByName.mat_char_scarf.color.set(p.scarf);
        if (matByName.mat_char_leather) matByName.mat_char_leather.color.set(p.leather);
        if (matByName.mat_char_dark_leather) matByName.mat_char_dark_leather.color.set(p.darkLeather);
        if (matByName.mat_char_metal) matByName.mat_char_metal.color.set(p.metal);
        if (matByName.mat_char_hair) matByName.mat_char_hair.color.set(p.hair);
        if (matByName.mat_char_gem) {
            matByName.mat_char_gem.color.set(g);
            setDayEmissive(matByName.mat_char_gem, g, 0.28);
            setNightEmissive(matByName.mat_char_gem, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matDarkLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matDarkLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 22, lapelFlare: 0.012 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const chestGuardGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.48, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S
    });
    const chestGuard = markNamedPart(makeMesh('char_chest_guard', chestGuardGeo, matLeather));
    chestGuard.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestGuard);
    chestGuardGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(makeMesh('char_belt', beltGeo, matDarkLeather));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleFrameGeo = makeRoundedBox(0.064 * S, 0.054 * S, 0.020 * S, 0.008 * S, 2, 2.5);
    const buckleFrame = makeMesh('char_belt_buckle', buckleFrameGeo, matMetal);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
    const buckleGem = makeMesh('char_belt_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    buckleGem.scale.set(1.0, 1.15, 0.55);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    // Asymmetric leather archer belt pouch on right hip
    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.088 * S, -Math.PI * 0.48, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.052 * S, 0.088 * S, 0.072 * S, 0.014 * S, 2, 2.4);
    const pouchMesh = makeMesh('archer_hip_pouch', pouchGeo, matLeather);
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.set(0, -0.15, -0.08);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.058 * S, 0.036 * S, 0.076 * S, 0.010 * S, 2, 2.4);
    const pouchFlap = makeMesh('archer_pouch_flap', pouchFlapGeo, matDarkLeather);
    pouchFlap.position.set(pouchPos[0] - 0.004 * S, pouchPos[1] + 0.028 * S, pouchPos[2]);
    pouchFlap.rotation.set(0, -0.15, -0.08);
    trunk.torsoPivot.add(pouchFlap);
    pouchFlapGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.014 * S, 0.018 * S, 0.018 * S, 0.004 * S, 2, 2.5);
    const pouchClasp = makeMesh('archer_pouch_clasp', pouchClaspGeo, matMetal);
    pouchClasp.position.set(pouchPos[0] - 0.028 * S, pouchPos[1] + 0.014 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    // Asymmetric diagonal quiver bandolier strap across chest
    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.90, 0.02 * S],
        [-L.torsoW * 0.36, 0.11 * S, 0.02 * S],
        { mode: 'cross_chest', clearance: 0.028 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false }
    );
    const bandolier = markNamedPart(makeMesh('archer_bandolier', strapGeo, matLeather));
    trunk.torsoPivot.add(bandolier);
    strapGeo.dispose();

    // Circular chest fox-crest brooch medallion + decal on upper left chest
    const broochY = L.torsoH * 0.72;
    const broochPos = torsoSpec.evalOuterSurfaceAt(broochY, 0.24, 0.008 * S);
    const broochGeo = makeLatheProfile([
        [0, -0.006 * S], [0.030 * S, -0.006 * S], [0.032 * S, 0.004 * S],
        [0.028 * S, 0.010 * S], [0, 0.010 * S]
    ], 16);
    const broochMesh = makeMesh('fox_chest_brooch', broochGeo, matMetal);
    broochMesh.position.set(broochPos[0], trunk.toUpperTorsoY(broochPos[1]), broochPos[2]);
    broochMesh.rotation.set(Math.PI * 0.5, 0, -0.22);
    trunk.upperTorsoHost.add(broochMesh);
    broochGeo.dispose();

    mountSurfaceDecal('fox_brooch_emblem', broochMesh, matCrestDecal, [0.048 * S, 0.048 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // Dedicated back-view focal anchor: leather harness plate + brass quiver D-ring
    const backPlatePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, Math.PI, 0.006 * S);
    const backPlateGeo = makeRoundedBox(0.14 * S * buildWidth, 0.14 * S, 0.022 * S, 0.008 * S, 2, 2.4);
    const backPlate = makeMesh('back_harness_plate', backPlateGeo, matLeather);
    backPlate.position.set(0, trunk.toUpperTorsoY(backPlatePos[1]), backPlatePos[2]);
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();

    const backRingGeo = new THREE.TorusGeometry(0.026 * S, 0.006 * S, 8, 16);
    const backRing = makeMesh('back_harness_ring', backRingGeo, matMetal);
    backRing.position.set(0, trunk.toUpperTorsoY(backPlatePos[1]), backPlatePos[2] - 0.014 * S);
    trunk.upperTorsoHost.add(backRing);
    backRingGeo.dispose();

    // Sculpted side leather hip tassets
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tasGeo = makeCurvedPatch(0.12 * S, 0.14 * S, 0.014 * S, 3.0, 0.8, { oval: 0.65 });
        const tasMesh = makeMesh(`hip_tasset_${side}`, tasGeo, matLeather);
        tasMesh.position.set(sgn * (pelvisW * 0.48 + 0.012 * S), -0.025 * S, 0.005 * S);
        tasMesh.rotation.set(0, sgn * Math.PI * 0.5, sgn * 0.14);
        trunk.hipsPivot.add(tasMesh);
        tasGeo.dispose();
    }

    // Neck bridge + sculpted collar
    const rNeck = 0.056 * S;
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(rNeck, rNeck * 1.12, 0.11 * S, 12), matFoxFur);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.062 * S, 0], [0.084 * S, 0.012 * S], [0.076 * S, 0.044 * S], [0.062 * S, 0.042 * S], [0, 0.036 * S]
    ], 16);
    const collarMesh = makeMesh('neck_collar', collarGeo, matDarkLeather);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // Head, vinyl foxkin eyes, cheek fluff, facial morphs & hairstyle
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matFoxFur));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.iris, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.fur, skinMat: matFoxFur
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushGeo = makeSmoothBlob(0.022 * S, { scaleX: 1.35, scaleY: 0.72, scaleZ: 0.45, amp: 0.03 });
        const blush = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 31, elevationDeg: -14, normalOffset: -0.004 * S
        });
        blushGeo.dispose();

        // Cream fox cheek fur tufts
        const pCheek0 = evalVinylHeadPoint(L.headH, sgn * 64, -18, -0.010 * S);
        const pCheek1 = evalVinylHeadPoint(L.headH, sgn * 78, -22, 0.036 * S);
        const pCheek2 = evalVinylHeadPoint(L.headH, sgn * 86, -26, 0.068 * S);
        const tuftGeo = makeTaperedTube([pCheek0, pCheek1, pCheek2], [0.036 * S, 0.026 * S, 0.006 * S], 8, 8, {
            profile: 'blade_lock', widthHint: [0, 1, 0]
        });
        const tuftMesh = makeMesh(`fox_cheek_tuft_${sgn > 0 ? 'l' : 'r'}`, tuftGeo, matFoxCream);
        tuftMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(tuftMesh);
        tuftGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matFoxFur, nose: matDarkLeather }, {
        headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: 'cat_omega'
    });

    const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, {
        hasAhoge: headgearStyle !== 'ranger_hood',
        underHelmet: headgearStyle === 'ranger_hood'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    // Articulated Fox Ears (ear_l_pivot, ear_r_pivot)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 54, 52, -0.016 * S);
        const earPivot = mountPivotAtLocal(
            `ear_${side}_pivot`,
            trunk.headPivot,
            [earAnchor[0], earAnchor[1] + L.headH * 0.46, earAnchor[2]],
            { role: 'ear_twitch', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 25], z: [-25, 25] } }
        );
        const earOffset = makeOffsetGroup(earPivot, `ear_${side}_offset`, {
            rot: [0.08, sgn * 0.16, -sgn * (headgearStyle === 'ranger_hood' ? 0.56 : 0.34)]
        });

        const earOuterGeo = makeTaperedTube(
            [[0, -0.015 * S, 0], [0, L.earLen * 0.48, 0.006 * S], [0, L.earLen, -0.010 * S]],
            [0.056 * S, 0.044 * S, 0.009 * S],
            10, 10, { profile: 'd_trim', aspect: 0.62, normalHint: [0, 0, 1] }
        );
        earOffset.add(markNamedPart(makeMesh(`fox_ear_outer_${side}`, earOuterGeo, matFoxFur)));
        earOuterGeo.dispose();

        const earInnerGeo = makeTaperedTube(
            [[0, 0.010 * S, 0.014 * S], [0, L.earLen * 0.46, 0.018 * S], [0, L.earLen * 0.80, 0.006 * S]],
            [0.032 * S, 0.024 * S, 0.005 * S],
            8, 8, { profile: 'd_trim', aspect: 0.45, normalHint: [0, 0, 1] }
        );
        earOffset.add(makeMesh(`fox_ear_inner_${side}`, earInnerGeo, matInnerEar));
        earInnerGeo.dispose();

        const earTipGeo = makeSmoothBlob(0.020 * S, { scaleX: 0.72, scaleY: 1.55, scaleZ: 0.65, amp: 0.06 });
        const earTip = makeMesh(`fox_ear_tip_${side}`, earTipGeo, matFoxCream);
        earTip.position.set(0, L.earLen * 0.94, -0.008 * S);
        earOffset.add(earTip);
        earTipGeo.dispose();

        // Asymmetric brass ear-cuff rings on left ear
        if (side === 'l') {
            for (let i = 0; i < 2; i++) {
                const ringGeo = new THREE.TorusGeometry(0.014 * S, 0.0035 * S, 6, 12);
                const ring = makeMesh(`fox_ear_ring_${i + 1}`, ringGeo, matMetal);
                ring.position.set(0.034 * S, (0.075 + i * 0.024) * S, 0.004 * S);
                ring.rotation.set(Math.PI * 0.5, 0.25, 0);
                earOffset.add(ring);
                ringGeo.dispose();
            }
        }
    }

    // Optional Headgear Structure Knob
    if (headgearStyle === 'ranger_hood') {
        const hoodGeo = makeHoodShell(L.headH, { style: 'ranger_pointed', expand: 1.13, tailLength: 0.22 * S });
        const hoodMesh = markNamedPart(makeMesh('ranger_hood', hoodGeo, matTunic));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();
    } else if (headgearStyle === 'scout_circlet') {
        const circPts = [];
        for (let i = -4; i <= 4; i++) {
            circPts.push(evalVinylHeadPoint(L.headH, i * 20, 30, 0.016 * S));
        }
        const circGeo = makeTaperedTube(circPts, 0.011 * S, 16, 8, { profile: 'strap', aspect: 0.55 });
        const circMesh = markNamedPart(makeMesh('scout_circlet_band', circGeo, matMetal));
        circMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(circMesh);
        circGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 32, 0.026 * S);
        const browGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0));
        const browGem = makeMesh('scout_circlet_gem', browGemGeo, matGem, false);
        browGem.position.set(browPt[0], browPt[1] + L.headH * 0.46, browPt[2]);
        browGem.scale.set(0.85, 1.35, 0.55);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();
    }

    // Skinned Arms, Asymmetric Archery Armguards, Vinyl Mitten Hands & Tiered Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, {
            yStartFrac: side === 'l' ? 0.16 : 0.34,
            yEndFrac: 0.88,
            clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, cuffGeo, matLeather));
        cuffGeo.dispose();

        // Reinforced bow-arm vambrace plate on left forearm
        if (side === 'l') {
            const vamGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.056 * S, 0.13 * S, 0.012 * S, 4.2, 0.6, { oval: 0.55 }), 0.12);
            const vamMesh = makeMesh('archer_vambrace_l', vamGeo, matMetal);
            vamMesh.position.set(0.048 * S, -L.lowerArmLen * 0.50, 0.012 * S);
            vamMesh.rotation.set(0, Math.PI * 0.42, 0);
            arm.lowerAttachFrame.add(vamMesh);
            vamGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matFoxFur, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        // Tier 2: Asymmetric bow-side left pauldron; Tier 3: Twin layered pauldrons
        const buildPauldron = (pauldronsTier === 2 && side === 'l') || pauldronsTier >= 3;
        if (buildPauldron) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                { role: 'pauldron_hinge', order: 'XYZ', axes: ['z'], limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] } }
            );
            const pW = 0.125 * S * (0.88 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.020 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matLeather);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimGeo = makeRoundedBox(pW * 0.86, 0.016 * S, 0.024 * S, 0.005 * S, 2, 2.5);
            const trimMesh = makeMesh(`pauldron_trim_${side}`, trimGeo, matMetal);
            trimMesh.position.set(sgn * (pW * 0.36), 0.034 * S, 0);
            trimMesh.rotation.set(0, 0, -sgn * 0.42);
            pPivot.add(trimMesh);
            trimGeo.dispose();
        }
    }

    // Skinned Legs, Relaxed Agile Ranger Limits, Fur-Trimmed Boots & Thigh Holster
    let legR = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matDarkLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const agileScale = roleProfile.limitsScale || 1.25;
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [Math.round(-40 * agileScale), Math.round(40 * agileScale)], y: [-25, 25], z: [-25, 25] }
        });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matDarkLeather, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });

        const bootCuffGeo = makeConformedLimbCuff(leg, {
            yStartFrac: 0.24, yEndFrac: 0.42, clearance: 0.018 * S, flareTop: 0.014 * S, flareBot: 0.008 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`boot_fur_cuff_${side}`, bootCuffGeo, matFoxCream));
        bootCuffGeo.dispose();

        if (side === 'r') {
            legR = leg;
            const strapBandGeo = makeConformedLimbCuff(leg, {
                segment: 'upper', yStartFrac: 0.36, yEndFrac: 0.56, clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
            });
            leg.upperAttachFrame.add(makeMesh('thigh_holster_strap_r', strapBandGeo, matLeather));
            strapBandGeo.dispose();

            const holsterGeo = makeRoundedBox(0.028 * S, 0.095 * S, 0.044 * S, 0.008 * S, 2, 2.4);
            const holsterMesh = makeMesh('thigh_holster_sheath_r', holsterGeo, matDarkLeather);
            holsterMesh.position.set(-0.072 * S, -L.upperLegLen * 0.46, 0.012 * S);
            leg.upperAttachFrame.add(holsterMesh);
            holsterGeo.dispose();
        }
    }

    // Skinned Ranger Scarf (scarf_pivot -> scarf_1..3_bone)
    buildHumanoidScarf(torsoSpec, trunk, matScarf, { scale: S, side: 'l', tasselMat: matMetal });

    // Skinned Fluffy Fox Tail (tail_pivot -> tail_1..3_bone)
    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.03 * S, -(pelvisD * 0.5 - 0.015 * S)], {
        role: 'tail_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 35], y: [-48, 48], z: [-25, 25] }
    });
    const tailPts = [
        [0, 0, 0.02 * S],
        [0, -0.02 * S, -0.14 * S],
        [0.04 * S, 0.04 * S, -0.34 * S],
        [0.08 * S, 0.16 * S, -0.50 * S]
    ];
    const tailRadii = [0.052 * S, 0.105 * S, 0.118 * S, 0.044 * S];
    const tailRig = makeSkinnedTube('fox_tail', tailPts, tailRadii, matFoxFur, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, pinRoot: true,
        tubularSeg: 18, radialSeg: 12, normalHint: [0, 1, 0]
    });
    const tailTipGeo = makeSmoothBlob(0.068 * S, { scaleX: 0.92, scaleY: 0.96, scaleZ: 1.48, amp: 0.08, seed: 17 });
    const tailTip = markNamedPart(makeMesh('fox_tail_tip', tailTipGeo, matFoxCream));
    tailTip.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2] - 0.015 * S);
    tailRig.tipBone.add(tailTip);
    tailTipGeo.dispose();

    // Standard Mandatory + Ranger Role Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('quiver_slot', trunk.upperTorsoHost, [-0.04 * S, trunk.toUpperTorsoY(L.torsoH * 0.68), -L.torsoD * 0.56], [0, Math.PI, 0.28], {
        accepts: ['ammo_quiver']
    });
    if (legR) {
        addSocket('thigh_holster_r', legR.upperBone, [-0.082 * S, -L.upperLegLen * 0.46, 0.015 * S], [0, -Math.PI * 0.5, 0], {
            accepts: ['weapon_melee']
        });
    }

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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
            lowerArmLength: Number(L.lowerArmLen.toFixed(4)),
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}