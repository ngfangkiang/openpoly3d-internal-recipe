// Asset: infected_hulking_brute | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi hulking infected brute with asymmetric bone/scrap armor, bioluminescent spore cysts, and tusked jaw rig.
export const meta = {
    id: 'infected_hulking_brute',
    name: 'Infected Hulking Brute',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'monster', 'orc', 'infected', 'brute', 'post_apocalyptic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'toxic_blight', options: ['toxic_blight', 'crimson_spore', 'ash_plague'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.24, min: 1.08, max: 1.36, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        mutationStage: { type: 'select', group: 'structure', default: 'barbed', options: ['standard', 'barbed', 'juggernaut'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Blight Brute', values: { colorway: 'toxic_blight', accentColor: '', buildWidth: 1.24, pauldronsTier: 2, mutationStage: 'barbed', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Runt Stalker', values: { colorway: 'ash_plague', accentColor: '', buildWidth: 1.08, pauldronsTier: 1, mutationStage: 'standard', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Alpha Juggernaut', values: { colorway: 'crimson_spore', accentColor: '', buildWidth: 1.36, pauldronsTier: 3, mutationStage: 'juggernaut', nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Bioluminescent Horror', values: { colorway: 'toxic_blight', accentColor: '#39FF14', buildWidth: 1.24, pauldronsTier: 3, mutationStage: 'barbed', nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Spore Crusher', values: { colorway: 'crimson_spore', accentColor: '#FF3B6B', buildWidth: 1.32, pauldronsTier: 1, mutationStage: 'juggernaut', nightMode: false, scale: 1.1 } }
    },
    relatedAssets: ['rebar_concrete_maul', 'biohazard_spore_barrel', 'quarantine_barricade_2m', 'mutated_stalker_hound'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeSmoothBlob,
        makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        mountPivotAtLocal, makeBonePivot, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['toxic_blight', 'crimson_spore', 'ash_plague'], 'toxic_blight');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.08, 1.36, 1.24);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const mutationStage = pick(options.mutationStage, ['standard', 'barbed', 'juggernaut'], 'barbed');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, mutationStage, nightMode, scale: S });

    const PALETTES = {
        toxic_blight: { skin: '#6E7F63', cloth: '#3B4248', leather: '#4D3A2B', metal: '#6E7580', bone: '#D1C4A7', pustule: '#8CFF2E', hazard: '#D49B2A' },
        crimson_spore: { skin: '#7C5A5C', cloth: '#352D32', leather: '#4A2E28', metal: '#5D636B', bone: '#DACDB5', pustule: '#FF3B6B', hazard: '#C95D32' },
        ash_plague: { skin: '#676E76', cloth: '#2D343A', leather: '#3D342E', metal: '#848D99', bone: '#C6BFB0', pustule: '#00E5FF', hazard: '#B88B3A' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.toxic_blight;
    const pustuleHex = resolveHex(accentColor, pal.pustule);

    const L = strictLayout({
        S,
        headH: 0.41 * S,
        headRx: 0.22 * S,
        headRz: 0.205 * S,
        torsoH: 0.48 * S,
        torsoW: 0.36 * S * buildWidth,
        torsoD: 0.27 * S,
        hipY: 0.65 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.20 * S,
        neckLocalY: 0.49 * S,
        shoulderLocalY: 0.41 * S,
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.24 * S,
        lowerArmLen: 0.23 * S,
        rArmTop: 0.072 * S,
        rArmJoint: 0.062 * S,
        rArmEnd: 0.054 * S,
        hipSpreadX: 0.102 * S * buildWidth,
        upperLegLen: 0.31 * S,
        lowerLegLen: 0.30 * S,
        rLegTop: 0.080 * S,
        rLegJoint: 0.066 * S,
        rLegEnd: 0.056 * S,
        soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_brute_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.46, metalness: 0.02, microKind: 'hide_wrinkle', weathering: 'subtle'
    });
    const matCloth = makeMat('mat_brute_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_brute_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matMetal = makeMat('mat_brute_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.25, microKind: 'metal', weathering: 'subtle'
    });
    const matBone = makeMat('mat_brute_bone', 'primary_surface', {
        color: pal.bone, roughness: 0.58, metalness: 0.03, microKind: 'horn_bone', aoBottom: 0.74
    });
    const matHazard = makeMat('mat_brute_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.42, metalness: 0.18, hdrMetalness: 0.35
    });
    const matPustule = makeMat('mat_brute_pustule', 'emissive_core', {
        color: pustuleHex, roughness: 0.14, metalness: 0.08,
        emissive: pustuleHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: pustuleHex, dayEmissiveIntensity: 0.32,
        nightEmissive: pustuleHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matHazardDecal = makeCanvasDecal('mat_brute_quarantine_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#D49B2A';
        ctx.fillRect(16, 20, w - 32, h - 40);
        ctx.strokeStyle = '#23272D';
        ctx.lineWidth = 14;
        ctx.strokeRect(24, 28, w - 48, h - 56);
        ctx.fillStyle = '#23272D';
        for (let i = -2; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 64, 28);
            ctx.lineTo(i * 64 + 30, 28);
            ctx.lineTo(i * 64 - 10, 96);
            ctx.lineTo(i * 64 - 40, 96);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#23272D';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BIO-09', w * 0.5, h * 0.64, w - 72);
    }, { size: 256, roughness: 0.48, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.toxic_blight;
        const g = rHex(applied.accentColor, p.pustule);
        if (matByName.mat_brute_skin) matByName.mat_brute_skin.color.set(p.skin);
        if (matByName.mat_brute_cloth) matByName.mat_brute_cloth.color.set(p.cloth);
        if (matByName.mat_brute_leather) matByName.mat_brute_leather.color.set(p.leather);
        if (matByName.mat_brute_metal) matByName.mat_brute_metal.color.set(p.metal);
        if (matByName.mat_brute_bone) matByName.mat_brute_bone.color.set(p.bone);
        if (matByName.mat_brute_hazard) matByName.mat_brute_hazard.color.set(p.hazard);
        if (matByName.mat_brute_pustule) {
            matByName.mat_brute_pustule.color.set(g);
            setDayEmissive(matByName.mat_brute_pustule, g, 0.32);
            setNightEmissive(matByName.mat_brute_pustule, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5, waistTuck: 0.84, hipFlare: 0.96
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + L.rLegTop * 1.35);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.15 * S, Math.max(hipSlice.rz * 2, 0.23 * S), 0.044 * S, 2, 2.35, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matCloth));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('brute_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const waistWrapGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.34, {
        clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.020 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('tattered_waist_wrap', waistWrapGeo, matCloth)));
    waistWrapGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('restraint_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.062 * S, 0.026 * S, 0.010 * S, 2, 2.5), 0.12);
    const buckleMesh = markNamedPart(makeMesh('belt_clamp_buckle', buckleGeo, matMetal));
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleCoreGeo = makeRoundedBox(0.032 * S, 0.026 * S, 0.016 * S, 0.006 * S, 2, 2.5);
    const buckleCore = makeMesh('belt_hazard_latch', buckleCoreGeo, matHazard);
    buckleCore.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(buckleCore);
    buckleCoreGeo.dispose();

    // Asymmetric containment strap across torso
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, Math.PI * 0.32, 0.004 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -Math.PI * 0.36, 0.004 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.014 * S, strapWidth: 0.056 * S, strapThick: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('containment_bandolier', strapGeo, matLeather)));
    strapGeo.dispose();

    // Right chest riveted scrap-iron containment plate + quarantine decal
    const platePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, -0.42, 0.006 * S);
    const plateW = 0.165 * S;
    const plateH = 0.145 * S;
    const chestPlateGeo = bakeConvexEdgeHighlight(makeCurvedPatch(plateW, plateH, 0.020 * S, 1.8 / plateW, 1.2 / plateH, { oval: 0.18 }), 0.14);
    const chestPlate = markNamedPart(makeMesh('chest_scrap_plate', chestPlateGeo, matMetal));
    chestPlate.position.set(platePos[0], trunk.toUpperTorsoY(platePos[1]), platePos[2]);
    chestPlate.rotation.set(-0.08, -0.38, -0.06);
    trunk.upperTorsoHost.add(chestPlate);
    chestPlateGeo.dispose();

    mountSurfaceDecal('quarantine_chest_decal', chestPlate, matHazardDecal, [plateW * 0.68, plateH * 0.56], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const rivetGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.014 * S, 8);
    for (const [rx, ry] of [[-0.058, 0.048], [0.058, 0.048], [-0.058, -0.048], [0.058, -0.048]]) {
        const riv = makeMesh(`chest_rivet_${rx > 0 ? 'l' : 'r'}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matHazard);
        riv.rotation.x = Math.PI * 0.5;
        riv.position.set(rx * S, ry * S, 0.010 * S);
        chestPlate.add(riv);
    }
    rivetGeo.dispose();

    // Left chest bioluminescent spore pustule cluster (Hero Asymmetry)
    const chestPustuleSpecs = [
        { y: L.torsoH * 0.68, ang: 0.46, r: 0.044 * S, seed: 11 },
        { y: L.torsoH * 0.54, ang: 0.64, r: 0.032 * S, seed: 17 },
        { y: L.torsoH * 0.78, ang: 0.62, r: 0.028 * S, seed: 23 }
    ];
    for (const [idx, sp] of chestPustuleSpecs.entries()) {
        const p = torsoSpec.evalOuterSurfaceAt(sp.y, sp.ang, -0.008 * S);
        const blobGeo = makeSmoothBlob(sp.r, { amp: 0.14, freq: 2.8, scaleX: 1.12, scaleY: 0.94, scaleZ: 0.88, seed: sp.seed });
        const blob = makeMesh(`chest_pustule_${idx}`, blobGeo, matPustule);
        blob.position.set(p[0], trunk.toUpperTorsoY(p[1]), p[2]);
        blob.rotation.set(0.1 * (rand() - 0.5), sp.ang * 0.6, 0.15 * (rand() - 0.5));
        trunk.upperTorsoHost.add(blob);
        blobGeo.dispose();
    }

    // Back-3/4 Focal Anchor: Dorsal spinal vertebrae ridge + left-scapula spore cluster + right-scapula containment canister
    const spineCount = mutationStage === 'standard' ? 3 : 5;
    for (let i = 0; i < spineCount; i++) {
        const frac = 0.26 + (i / Math.max(1, spineCount - 1)) * 0.64;
        const yBack = L.torsoH * frac;
        const pBack = torsoSpec.evalOuterSurfaceAt(yBack, Math.PI, -0.012 * S);
        const spikeLen = (0.068 + (i % 2 === 0 ? 0.024 : 0.008) + (mutationStage === 'juggernaut' ? 0.032 : 0)) * S;
        const spikeGeo = makeTaperedTube(
            [[0, 0, 0], [0, spikeLen * 0.42, -spikeLen * 0.62], [0, spikeLen * 0.76, -spikeLen]],
            [0.026 * S, 0.017 * S, 0.004 * S], 8, 7
        );
        const spike = makeMesh(`dorsal_spine_${i}`, spikeGeo, matBone);
        spike.position.set(pBack[0], trunk.toUpperTorsoY(pBack[1]), pBack[2]);
        trunk.upperTorsoHost.add(spike);
        spikeGeo.dispose();
    }

    const backSacPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, Math.PI - 0.52, -0.010 * S);
    const backSacGeo = makeSmoothBlob(0.062 * S, { amp: 0.16, freq: 2.5, scaleX: 1.08, scaleY: 1.15, scaleZ: 0.84, seed: 31 });
    const backSac = markNamedPart(makeMesh('dorsal_spore_sac', backSacGeo, matPustule));
    backSac.position.set(backSacPos[0], trunk.toUpperTorsoY(backSacPos[1]), backSacPos[2]);
    trunk.upperTorsoHost.add(backSac);
    backSacGeo.dispose();

    const canisterPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, -Math.PI + 0.48, 0.012 * S);
    const canisterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.145 * S, 0.072 * S, 0.018 * S, 2, 2.4), 0.12);
    const canister = markNamedPart(makeMesh('back_containment_pack', canisterGeo, matMetal));
    canister.position.set(canisterPos[0], trunk.toUpperTorsoY(canisterPos[1]), canisterPos[2]);
    canister.rotation.set(0.08, -0.34, -0.10);
    trunk.upperTorsoHost.add(canister);
    canisterGeo.dispose();

    const canisterBandGeo = makeRoundedBox(0.096 * S, 0.028 * S, 0.080 * S, 0.008 * S, 2, 2.5);
    const canisterBand = makeMesh('back_pack_hazard_band', canisterBandGeo, matHazard);
    canisterBand.position.set(0, 0.026 * S, 0);
    canister.add(canisterBand);
    canisterBandGeo.dispose();

    if (mutationStage === 'juggernaut') {
        for (const sgn of [-1, 1]) {
            const pHorn = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.84, Math.PI - sgn * 0.46, -0.016 * S);
            const hornGeo = makeTaperedTube(
                [[0, 0, 0], [sgn * 0.055 * S, 0.095 * S, -0.068 * S], [sgn * 0.095 * S, 0.175 * S, -0.105 * S]],
                [0.036 * S, 0.024 * S, 0.006 * S], 10, 8
            );
            const horn = markNamedPart(makeMesh(`dorsal_juggernaut_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matBone));
            horn.position.set(pHorn[0], trunk.toUpperTorsoY(pHorn[1]), pHorn[2]);
            trunk.upperTorsoHost.add(horn);
            hornGeo.dispose();
        }
    }

    // Thick bull neck + trapezius ridges
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.066 * S, 0.082 * S, 0.12 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    for (const sgn of [-1, 1]) {
        const trapGeo = makeTaperedTube(
            [[sgn * 0.042 * S, trunk.toUpperTorsoY(L.torsoH + 0.032 * S), -0.018 * S], [sgn * L.shoulderHalfW * 0.78, trunk.toUpperTorsoY(L.torsoH * 0.86), -0.022 * S]],
            [0.044 * S, 0.052 * S], 6, 8
        );
        trunk.upperTorsoHost.add(makeMesh(`trap_muscle_${sgn > 0 ? 'l' : 'r'}`, trapGeo, matSkin));
        trapGeo.dispose();
    }

    // Head, feral eyes, brow ridge, tusked jaw & cranial mutations
    const headMesh = markNamedPart(makeMesh('brute_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pustuleHex, pupilShape: 'slit', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matSkin, teeth: matBone
    }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle || 'feral_snout', mouthStyle: roleProfile.mouthStyle || 'tusked_jaw'
    });

    // Heavy furrowed brow ridge across upper forehead
    const browPts = [-36, -16, 0, 16, 36].map((az) => {
        const pt = evalVinylHeadPoint(L.headH, az, az === 0 ? 11 : 17, 0.010 * S);
        return [pt[0], pt[1] + L.headH * 0.46, pt[2]];
    });
    const browGeo = makeTaperedTube(browPts, [0.016 * S, 0.024 * S, 0.020 * S, 0.024 * S, 0.016 * S], 10, 7);
    trunk.headPivot.add(markNamedPart(makeMesh('brute_brow_ridge', browGeo, matSkin)));
    browGeo.dispose();

    // Asymmetric cranial bone horns (intact left horn, jagged broken right horn)
    const hornLBase = evalVinylHeadPoint(L.headH, 46, 46, -0.012 * S);
    const hornLGeo = makeTaperedTube(
        [[0, 0, 0], [0.048 * S, 0.056 * S, -0.018 * S], [0.072 * S, 0.118 * S, -0.056 * S]],
        [0.028 * S, 0.018 * S, 0.004 * S], 9, 8
    );
    const hornL = markNamedPart(makeMesh('cranial_horn_l', hornLGeo, matBone));
    hornL.position.set(hornLBase[0], hornLBase[1] + L.headH * 0.46, hornLBase[2]);
    trunk.headPivot.add(hornL);
    hornLGeo.dispose();

    const hornRBase = evalVinylHeadPoint(L.headH, -46, 46, -0.012 * S);
    const hornRGeo = makeTaperedTube(
        [[0, 0, 0], [-0.032 * S, 0.036 * S, -0.010 * S]],
        [0.026 * S, 0.018 * S], 6, 8
    );
    const hornR = markNamedPart(makeMesh('cranial_horn_stub_r', hornRGeo, matBone));
    hornR.position.set(hornRBase[0], hornRBase[1] + L.headH * 0.46, hornRBase[2]);
    trunk.headPivot.add(hornR);
    hornRGeo.dispose();

    // Sagittal rear cranial bone crest (strictly back-crown az = 180, never piercing front face)
    const crestPts = [62, 42, 20, -2].map((el) => {
        const pt = evalVinylHeadPoint(L.headH, 180, el, 0.016 * S);
        return [pt[0], pt[1] + L.headH * 0.46, pt[2]];
    });
    const crestGeo = makeTaperedTube(crestPts, [0.014 * S, 0.026 * S, 0.022 * S, 0.010 * S], 8, 6, {
        profile: 'blade_lock', widthHint: [1, 0, 0]
    });
    trunk.headPivot.add(makeMesh('cranial_back_crest', crestGeo, matBone));
    crestGeo.dispose();

    // Glowing cranial spore nodules on back-left skull
    for (const [idx, [az, el, rMul]] of [[130, 44, 0.030], [154, 24, 0.024]].entries()) {
        const pt = evalVinylHeadPoint(L.headH, az, el, -0.006 * S);
        const nodGeo = makeSmoothBlob(rMul * S, { amp: 0.14, freq: 2.6, seed: 41 + idx * 7 });
        const nod = makeMesh(`cranial_spore_${idx}`, nodGeo, matPustule);
        nod.position.set(pt[0], pt[1] + L.headH * 0.46, pt[2]);
        trunk.headPivot.add(nod);
        nodGeo.dispose();
    }

    // Arms, asymmetric shackles / bone spurs, vinyl mitten hands & pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: L.rArmTop, rJoint: L.rArmJoint, rEnd: L.rArmEnd,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffMat = side === 'l' ? matBone : matMetal;
        const cuffGeo = makeConformedLimbCuff(arm, {
            clearance: 0.015 * S, flareTop: 0.014 * S, flareBot: 0.008 * S, yStartFrac: 0.16, yEndFrac: 0.84
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`forearm_guard_${side}`, cuffGeo, cuffMat)));
        cuffGeo.dispose();

        if (side === 'l' && mutationStage !== 'standard') {
            for (const [k, yOff] of [-0.07, -0.14].entries()) {
                const spurGeo = makeTaperedTube(
                    [[0.044 * S, yOff * S, 0], [0.095 * S, (yOff + 0.032) * S, -0.028 * S]],
                    [0.018 * S, 0.004 * S], 6, 7
                );
                arm.lowerAttachFrame.add(makeMesh(`forearm_bone_spur_${k}`, spurGeo, matBone));
                spurGeo.dispose();
            }
            const armSacGeo = makeSmoothBlob(0.032 * S, { amp: 0.14, freq: 2.8, seed: 53 });
            const armSac = makeMesh('forearm_pustule_l', armSacGeo, matPustule);
            armSac.position.set(0.042 * S, -0.105 * S, 0.022 * S);
            arm.lowerAttachFrame.add(armSac);
            armSacGeo.dispose();
        } else if (side === 'r') {
            const shackleRingGeo = new THREE.TorusGeometry(0.024 * S, 0.007 * S, 8, 12);
            const shackleRing = makeMesh('shackle_link_r', shackleRingGeo, matMetal);
            shackleRing.position.set(-0.068 * S, -0.145 * S, 0);
            shackleRing.rotation.y = Math.PI * 0.5;
            arm.lowerAttachFrame.add(shackleRing);
            shackleRingGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S * 1.12
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.14 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.15 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.6 / pW, 1.4 / pH, { oval: 0.68 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, side === 'l' ? matBone : matMetal));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.026 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (side === 'l') {
                const pSacGeo = makeSmoothBlob(0.036 * S, { amp: 0.16, freq: 2.6, seed: 61 });
                const pSac = makeMesh('pauldron_spore_l', pSacGeo, matPustule);
                pSac.position.set(pW * 0.44, 0.056 * S, 0.012 * S);
                pPivot.add(pSac);
                pSacGeo.dispose();
            } else {
                const trimBarGeo = makeRoundedBox(pW * 0.72, 0.022 * S, 0.030 * S, 0.006 * S, 2, 2.4);
                const trimBar = makeMesh('pauldron_hazard_bar_r', trimBarGeo, matHazard);
                trimBar.position.set(-pW * 0.38, 0.046 * S, 0.024 * S);
                trimBar.rotation.z = 0.40;
                pPivot.add(trimBar);
                trimBarGeo.dispose();
            }

            if (pauldronsTier >= 3) {
                for (const [k, zOff] of [-0.032, 0.032].entries()) {
                    const pSpikeGeo = makeTaperedTube(
                        [[sgn * pW * 0.42, 0.040 * S, zOff * S], [sgn * (pW * 0.78), 0.128 * S, zOff * 1.2 * S]],
                        [0.018 * S, 0.004 * S], 6, 7
                    );
                    pPivot.add(makeMesh(`pauldron_spike_${side}_${k}`, pSpikeGeo, side === 'l' ? matBone : matMetal));
                    pSpikeGeo.dispose();
                }
            }
        }
    }

    // Legs, asymmetric knee/shin guards & heavy industrial boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matCloth, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: L.rLegTop, rJoint: L.rLegJoint, rEnd: L.rLegEnd,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const shinGuardGeo = makeConformedLimbCuff(leg, {
            clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S, yStartFrac: 0.12, yEndFrac: 0.62
        });
        leg.lowerAttachFrame.add(makeMesh(`shin_guard_${side}`, shinGuardGeo, side === 'r' ? matMetal : matLeather));
        shinGuardGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matMetal, hardware: matHazard
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Skinned tattered rear waist loincloth when mutated
    if (mutationStage !== 'standard') {
        const ragPivot = makeBonePivot('rag_pivot', trunk.hipsPivot, [0, 0.045 * S, -(L.torsoD * 0.5 + 0.022 * S)], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-12, 38], z: [-18, 18] }
        });
        const ragGeo = makeSubdividedSheet(0.22 * S * buildWidth, 0.28 * S, 0.012 * S, {
            segX: 5, segY: 6, topWidthRatio: 0.88, bottomWidthRatio: 1.18,
            curveZ: -0.045 * S, wrapCurvX: 1.1, pleatAmp: 0.010 * S, pleatCount: 3, centered: false
        });
        const ragRig = bindAutoSkinByAxis('tattered_waist_rag', ragGeo, matCloth, {
            boneCount: 2, bonePrefix: 'rag', axis: 'y', invert: true, pinRoot: true, parent: ragPivot, ignoreGroundAlign: true
        });
        for (const bone of ragRig.bones) {
            registerJoint(bone, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 35], z: [-16, 16] } });
        }
        ragGeo.dispose();
    }

    // Mandatory + Role Sockets & Physics Collider
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.52 + 0.03 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, -0.015 * S, L.headRz * 0.92], [0, 0, 0], {
            accepts: ['vfx_breath']
        });
    }
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.52, 0.08 * S, 0.04 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_brute_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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