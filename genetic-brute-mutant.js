// Asset: genetic_brute_mutant | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Vinyl Chibi Brute Mutant

export const meta = {
    id: 'genetic_brute_mutant',
    name: 'Genetic Brute Mutant',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.54, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'mutant', 'brute', 'orc_monster', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bio_hulk', options: ['bio_hulk', 'crimson_apex', 'abyssal_strain'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.24, min: 1.06, max: 1.38, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'neural_collar', options: ['none', 'neural_collar', 'containment_mask'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Bio Hulk Brute', values: { colorway: 'bio_hulk', accentColor: '', buildWidth: 1.24, pauldronsTier: 2, headgearStyle: 'neural_collar', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Unbound Subject', values: { colorway: 'bio_hulk', accentColor: '', buildWidth: 1.06, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Apex Juggernaut', values: { colorway: 'crimson_apex', accentColor: '', buildWidth: 1.38, pauldronsTier: 3, headgearStyle: 'containment_mask', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Abyssal Overdrive', values: { colorway: 'abyssal_strain', accentColor: '#00E5FF', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'neural_collar', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Containment Alpha', values: { colorway: 'crimson_apex', accentColor: '#FF9E2C', buildWidth: 1.14, pauldronsTier: 2, headgearStyle: 'containment_mask', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bio_containment_pod', 'mutant_scrap_maul', 'hazard_serum_canister', 'cryo_lab_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor,
        mountPivotAtLocal, makeBonePivot, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bio_hulk', 'crimson_apex', 'abyssal_strain'], 'bio_hulk');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.06, 1.38, 1.24);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['none', 'neural_collar', 'containment_mask'], 'neural_collar');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        bio_hulk: { skin: '#5E8C54', pants: '#383E46', leather: '#523B2B', metal: '#4B545F', hazard: '#D4A24C', bone: '#E4DAC6', hair: '#262A34', serum: '#52FF3B' },
        crimson_apex: { skin: '#9E4442', pants: '#2F343D', leather: '#473128', metal: '#5C6570', hazard: '#E69F3C', bone: '#EFE5D1', hair: '#262A34', serum: '#FF3B6B' },
        abyssal_strain: { skin: '#635A8C', pants: '#252933', leather: '#3B3447', metal: '#4A5666', hazard: '#6B8BA4', bone: '#DDE4EE', hair: '#232732', serum: '#00E5FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.bio_hulk;
    const serumHex = resolveHex(accentColor, pal.serum);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.45 * S,
        torsoW: 0.36 * S * buildWidth,
        torsoD: 0.25 * S * (0.94 + buildWidth * 0.06),
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.23 * S,
        lowerArmLen: 0.22 * S,
        hipSpreadX: 0.104 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rNeck: 0.062 * S,
        rEye: 0.062 * 0.42 * S,
        rTank: 0.046 * S,
        rCore: 0.044 * S
    });

    const matSkin = makeMat('mat_mutant_skin', 'organic_skin', { color: pal.skin, roughness: 0.46, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matPants = makeMat('mat_mutant_pants', 'cloth_accent', { color: pal.pants, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_mutant_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_mutant_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30, microKind: 'panel_lines' });
    const matHazard = makeMat('mat_mutant_hazard', 'secondary_trim', { color: pal.hazard, roughness: 0.38, metalness: 0.22 });
    const matBone = makeMat('mat_mutant_bone', 'primary_surface', { color: pal.bone, roughness: 0.56, metalness: 0.02, microKind: 'horn_bone' });
    const matHair = makeMat('mat_mutant_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matGlass = makeMat('mat_mutant_glass', 'glass_clear', { color: '#9EE6FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide });
    const matSerum = makeMat('mat_mutant_serum', 'emissive_core', {
        color: serumHex, roughness: 0.12, metalness: 0.10,
        emissive: serumHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: serumHex, dayEmissiveIntensity: 0.32, nightEmissive: serumHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matSerum, { pulseHz: 0.85, pulseAmpRange: [0.82, 1.18] });

    const decalHazard = makeCanvasDecal('decal_bio_hazard', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#262A34';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.hazard;
        ctx.lineWidth = w * 0.07;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = serumHex;
        for (let i = 0; i < 3; i++) {
            const a = -Math.PI * 0.5 + (i * Math.PI * 2) / 3;
            ctx.beginPath();
            ctx.arc(w * 0.5 + Math.cos(a) * w * 0.16, h * 0.5 + Math.sin(a) * w * 0.16, w * 0.11, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = '#262A34';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.09, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.18, nightEmissive: serumHex, nightEmissiveIntensity: 0.45, nightUseAccent: true });

    const decalCoreDial = makeCanvasDecal('decal_core_dial', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1D222B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = serumHex;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.25, Math.PI * 1.75);
        ctx.stroke();
        ctx.fillStyle = '#E8F4FF';
        ctx.font = `bold ${Math.round(w * 0.18)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('M-09', w * 0.5, h * 0.52, w * 0.58);
    }, { size: 256, clipCircle: true, roughness: 0.22, metalness: 0.12, dayEmissive: serumHex, dayEmissiveIntensity: 0.22, nightEmissive: serumHex, nightEmissiveIntensity: 0.95, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bio_hulk;
        const sHex = rHex(applied.accentColor, p.serum);
        if (matByName.mat_mutant_skin) matByName.mat_mutant_skin.color.set(p.skin);
        if (matByName.mat_mutant_pants) matByName.mat_mutant_pants.color.set(p.pants);
        if (matByName.mat_mutant_leather) matByName.mat_mutant_leather.color.set(p.leather);
        if (matByName.mat_mutant_metal) matByName.mat_mutant_metal.color.set(p.metal);
        if (matByName.mat_mutant_hazard) matByName.mat_mutant_hazard.color.set(p.hazard);
        if (matByName.mat_mutant_bone) matByName.mat_mutant_bone.color.set(p.bone);
        if (matByName.mat_mutant_hair) matByName.mat_mutant_hair.color.set(p.hair);
        if (matByName.mat_mutant_serum) {
            matByName.mat_mutant_serum.color.set(sHex);
            setDayEmissive(matByName.mat_mutant_serum, sHex, 0.32);
            setNightEmissive(matByName.mat_mutant_serum, sHex, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5, waistTuck: 0.80 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.074 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.22 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.044 * S, 2, 2.35, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matPants));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const harnessGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.86, {
        openFrontDeg: 118, clearance: 0.014 * S, thickness: 0.016 * S, lapelFlare: 0.014 * S, hemFlare: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_harness', harnessGeo, matLeather)));
    harnessGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.045 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.068 * S, 0.026 * S, 0.010 * S, 2, 2.5), 0.10);
    const buckleMesh = makeMesh('char_belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();
    mountSurfaceDecal('belt_buckle_decal', buckleMesh, decalHazard, [0.056 * S, 0.056 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 });

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, Math.PI * 0.44, 0.016 * S);
    const pouchGeo = makeRoundedBox(0.058 * S, 0.088 * S, 0.068 * S, 0.014 * S, 2, 2.3);
    const pouchMesh = makeMesh('belt_pouch_mesh', pouchGeo, matHazard);
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const bandStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.56, 0.006 * S);
    const bandEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.78, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, bandStart, bandEnd, {
        mode: 'cross_chest', clearance: 0.008 * S, strapWidth: 0.052 * S, strapThick: 0.014 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(makeMesh('chest_bandolier', bandolierGeo, matHazard));
    bandolierGeo.dispose();

    for (let i = 0; i < 2; i++) {
        const u = 0.34 + i * 0.26;
        const ampPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * (0.72 - u * 0.44), 0.34 - u * 0.62, 0.018 * S);
        const ampGeo = makeLatheProfile([[0, -0.024 * S], [0.012 * S, -0.022 * S], [0.012 * S, 0.022 * S], [0, 0.024 * S]], 10);
        const ampMesh = makeMesh(`bandolier_ampoule_${i + 1}`, ampGeo, matSerum, false);
        ampMesh.position.set(ampPos[0], ampPos[1], ampPos[2]);
        ampMesh.rotation.set(0.15, 0, -0.58);
        trunk.torsoPivot.add(ampMesh);
        ampGeo.dispose();
    }

    const coreSurfacePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, 0, 0.005 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [coreSurfacePos[0], trunk.toUpperTorsoY(coreSurfacePos[1]), coreSurfacePos[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 12, spinAxis: 'z' }
    });
    const coreBezelGeo = makeLatheProfile([[0, -0.014 * S], [L.rCore * 1.16, -0.014 * S], [L.rCore * 1.12, 0.014 * S], [L.rCore * 0.86, 0.018 * S], [0, 0.010 * S]], 16);
    const coreBezel = markNamedPart(makeMesh('chest_core_bezel', coreBezelGeo, matMetal));
    coreBezel.rotation.x = Math.PI * 0.5;
    corePivot.add(coreBezel);
    coreBezelGeo.dispose();

    const coreCapGeo = makeLatheProfile([[0, -0.004 * S], [L.rCore * 0.82, -0.004 * S], [L.rCore * 0.78, 0.014 * S], [0, 0.018 * S]], 14);
    const coreCap = makeMesh('chest_core_glow', coreCapGeo, matSerum, false);
    coreCap.rotation.x = Math.PI * 0.5;
    coreCap.position.z = 0.006 * S;
    corePivot.add(coreCap);
    coreCapGeo.dispose();
    mountSurfaceDecal('chest_core_dial', coreBezel, decalCoreDial, [L.rCore * 1.48, L.rCore * 1.48], { face: '+y', shape: 'circle', surfaceOffset: 0.0045 });

    const backSurfacePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.58, Math.PI, -0.012 * S);
    const packY = trunk.toUpperTorsoY(backSurfacePos[1]);
    const packZ = backSurfacePos[2] - 0.056 * S;
    const packHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.25 * S, 0.12 * S, 0.024 * S, 2, 2.3), 0.10);
    const packHousing = markNamedPart(makeMesh('mutagen_pack_housing', packHousingGeo, matMetal));
    packHousing.position.set(0, packY, packZ);
    trunk.upperTorsoHost.add(packHousing);
    packHousingGeo.dispose();

    const packRecessGeo = makeRecessedPanel(0.14 * S, 0.16 * S, 0.032 * S, 0.018 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' });
    const packRecess = makeMesh('mutagen_pack_recess', packRecessGeo, matHazard);
    packRecess.position.set(0, packY, packZ - 0.068 * S);
    trunk.upperTorsoHost.add(packRecess);
    packRecessGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tx = sgn * 0.088 * S;
        const tz = packZ - 0.042 * S;
        const innerSerumGeo = makeLatheProfile([[0, -0.095 * S], [L.rTank * 0.74, -0.092 * S], [L.rTank * 0.74, 0.092 * S], [0, 0.095 * S]], 12);
        const innerSerum = makeMesh(`pack_serum_${side}`, innerSerumGeo, matSerum, false);
        innerSerum.position.set(tx, packY, tz);
        trunk.upperTorsoHost.add(innerSerum);
        innerSerumGeo.dispose();

        const outerGlassGeo = makeLatheProfile([[0, -0.105 * S], [L.rTank, -0.102 * S], [L.rTank, 0.102 * S], [0, 0.105 * S]], 14);
        const outerGlass = makeMesh(`pack_tank_${side}`, outerGlassGeo, matGlass, false);
        outerGlass.position.set(tx, packY, tz);
        trunk.upperTorsoHost.add(outerGlass);
        outerGlassGeo.dispose();

        for (const capSgn of [-1, 1]) {
            const capGeo = makeLatheProfile([[0, -0.016 * S], [L.rTank * 1.14, -0.014 * S], [L.rTank * 1.14, 0.014 * S], [0, 0.016 * S]], 12);
            const capMesh = makeMesh(`pack_cap_${side}_${capSgn > 0 ? 'top' : 'bot'}`, capGeo, matHazard);
            capMesh.position.set(tx, packY + capSgn * 0.108 * S, tz);
            trunk.upperTorsoHost.add(capMesh);
            capGeo.dispose();
        }

        const hosePts = [
            [tx, packY + 0.115 * S, tz],
            [sgn * 0.115 * S, packY + 0.185 * S, tz + 0.03 * S],
            [sgn * 0.095 * S, trunk.toUpperTorsoY(L.torsoH * 0.94), 0.01 * S],
            [sgn * 0.052 * S, trunk.toUpperTorsoY(L.torsoH * 0.86), 0.03 * S]
        ];
        const hoseGeo = makeTaperedTube(hosePts, [0.014 * S, 0.013 * S, 0.012 * S, 0.011 * S], 14, 8);
        trunk.upperTorsoHost.add(makeMesh(`pack_hose_${side}`, hoseGeo, matLeather));
        hoseGeo.dispose();
    }

    for (let i = 0; i < 3; i++) {
        const sy = packY + (0.065 - i * 0.065) * S;
        const spikeGeo = makeTaperedTube([[0, sy, packZ - 0.052 * S], [0, sy + 0.016 * S, packZ - 0.115 * S], [0, sy + 0.034 * S, packZ - 0.155 * S]], [0.022 * S, 0.014 * S, 0.003 * S], 8, 7);
        trunk.upperTorsoHost.add(makeMesh(`dorsal_spine_${i + 1}`, spikeGeo, matBone));
        spikeGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(L.rNeck * 0.94, L.rNeck * 1.06, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: serumHex, pupilShape: 'slit', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22 });
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin, teeth: matBone }, {
        headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw', accentColor: serumHex
    });

    const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, {
        underHelmet: headgearStyle === 'containment_mask', claspMat: matMetal, hasTail: true
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 88, 2, -0.010 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [earAnchor[0], L.headH * 0.46 + earAnchor[1], earAnchor[2]], {
            role: 'ear_twitch', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-20, 20], z: [-18, 18] }
        });
        const earOff = makeOffsetGroup(earPivot, `ear_${side}_offset`, { rot: [0.08, -sgn * 0.22, sgn * 0.14] });
        const earGeo = makeTaperedTube([[0, 0, 0], [sgn * 0.055 * S, 0.022 * S, -0.015 * S], [sgn * 0.095 * S, 0.048 * S, -0.032 * S]], [0.028 * S, 0.020 * S, 0.005 * S], 8, 8, { profile: 'ribbon', aspect: 0.55, normalHint: [0, 0, 1] });
        earOff.add(makeMesh(`ear_${side}_mesh`, earGeo, matSkin));
        earGeo.dispose();
        if (side === 'l') {
            const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 8, 14);
            const ringMesh = makeMesh('ear_ring_l', ringGeo, matHazard);
            ringMesh.position.set(0.058 * S, 0.012 * S, -0.014 * S);
            ringMesh.rotation.y = Math.PI * 0.42;
            earOff.add(ringMesh);
            ringGeo.dispose();
        }
    }

    const hornLStart = evalVinylHeadPoint(L.headH, 36, 46, -0.014 * S);
    const hornLGeo = makeTaperedTube([
        [hornLStart[0], L.headH * 0.46 + hornLStart[1], hornLStart[2]],
        [hornLStart[0] + 0.055 * S, L.headH * 0.46 + hornLStart[1] + 0.048 * S, hornLStart[2] + 0.032 * S],
        [hornLStart[0] + 0.088 * S, L.headH * 0.46 + hornLStart[1] + 0.115 * S, hornLStart[2] + 0.018 * S]
    ], [0.028 * S, 0.018 * S, 0.004 * S], 10, 8);
    trunk.headPivot.add(markNamedPart(makeMesh('mutant_horn_l', hornLGeo, matBone)));
    hornLGeo.dispose();

    const hornRStart = evalVinylHeadPoint(L.headH, -36, 46, -0.014 * S);
    const hornRGeo = makeTaperedTube([
        [hornRStart[0], L.headH * 0.46 + hornRStart[1], hornRStart[2]],
        [hornRStart[0] - 0.036 * S, L.headH * 0.46 + hornRStart[1] + 0.032 * S, hornRStart[2] + 0.020 * S]
    ], [0.028 * S, 0.020 * S], 6, 8);
    trunk.headPivot.add(markNamedPart(makeMesh('mutant_horn_r_broken', hornRGeo, matBone)));
    hornRGeo.dispose();

    if (headgearStyle === 'neural_collar') {
        const collarGeo = makeLatheProfile([
            [L.rNeck * 1.18, -0.028 * S], [L.rNeck * 1.62, -0.026 * S], [L.rNeck * 1.72, 0],
            [L.rNeck * 1.56, 0.028 * S], [L.rNeck * 1.16, 0.026 * S], [L.rNeck * 1.18, -0.028 * S]
        ], 18);
        const collarMesh = markNamedPart(makeMesh('neural_collar_ring', collarGeo, matMetal));
        collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.022 * S), 0);
        trunk.upperTorsoHost.add(collarMesh);
        collarGeo.dispose();

        for (const sgn of [-1, 1]) {
            const nodeGeo = makeRoundedBox(0.028 * S, 0.036 * S, 0.036 * S, 0.008 * S, 2, 2.4);
            const nodeMesh = makeMesh(`collar_node_${sgn > 0 ? 'l' : 'r'}`, nodeGeo, matSerum, false);
            nodeMesh.position.set(sgn * (L.rNeck * 1.66), trunk.toUpperTorsoY(L.torsoH + 0.024 * S), 0.022 * S);
            trunk.upperTorsoHost.add(nodeMesh);
            nodeGeo.dispose();
        }

        const implantPos = evalVinylHeadPoint(L.headH, -48, 18, 0.004 * S);
        const implantGeo = makeRoundedBox(0.032 * S, 0.044 * S, 0.048 * S, 0.008 * S, 2, 2.3);
        const implantMesh = makeMesh('temple_neural_implant', implantGeo, matMetal);
        implantMesh.position.set(implantPos[0], L.headH * 0.46 + implantPos[1], implantPos[2]);
        trunk.headPivot.add(implantMesh);
        implantGeo.dispose();
    } else if (headgearStyle === 'containment_mask') {
        const helmCfg = { style: 'combat_helm', faceOpenHalfWDeg: 56, chinGuard: false, expand: 1.09, wallThick: 0.018 * S };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('containment_helm', helmGeo, matMetal));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle' });
        const visorMesh = markNamedPart(makeMesh('containment_visor', visorGeo, matSerum, false));
        visorMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();

        for (const sgn of [-1, 1]) {
            const podPos = evalVinylHeadPoint(L.headH, sgn * 72, -16, 0.020 * S);
            const podGeo = makeLatheProfile([[0, -0.022 * S], [0.028 * S, -0.020 * S], [0.028 * S, 0.020 * S], [0, 0.022 * S]], 12);
            const podMesh = makeMesh(`mask_filter_${sgn > 0 ? 'l' : 'r'}`, podGeo, matHazard);
            podMesh.position.set(podPos[0], L.headH * 0.46 + podPos[1], podPos[2]);
            podMesh.rotation.z = sgn * Math.PI * 0.45;
            trunk.headPivot.add(podMesh);
            podGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.068 * S, rJoint: 0.058 * S, rEnd: 0.052 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`shackle_bracer_${side}`, cuffGeo, matMetal)));
        cuffGeo.dispose();

        const rivetGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.022 * S, 0.006 * S, 2, 2.2);
        const rivetMesh = makeMesh(`bracer_bolt_${side}`, rivetGeo, matHazard);
        rivetMesh.position.set(sgn * 0.064 * S, -L.lowerArmLen * 0.56, 0.018 * S);
        arm.lowerAttachFrame.add(rivetMesh);
        rivetGeo.dispose();

        if (side === 'l') {
            const spikeGeo = makeTaperedTube([[0.056 * S, -L.lowerArmLen * 0.34, 0], [0.108 * S, -L.lowerArmLen * 0.28, 0.012 * S]], [0.016 * S, 0.003 * S], 6, 7);
            arm.lowerAttachFrame.add(makeMesh('bracer_spike_l', spikeGeo, matBone));
            spikeGeo.dispose();
        } else {
            const veinGeo = makeTaperedTube([[-0.054 * S, -L.upperArmLen * 0.20, 0.028 * S], [-0.064 * S, -L.upperArmLen * 0.55, 0.038 * S], [-0.052 * S, -L.upperArmLen * 0.85, 0.024 * S]], [0.010 * S, 0.012 * S, 0.009 * S], 10, 7);
            arm.upperAttachFrame.add(makeMesh('bicep_vein_r', veinGeo, matSerum, false));
            veinGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S * 1.12 });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const studGeo = makeTaperedTube([[sgn * (L.shoulderHalfW - 0.01 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.05 * S), 0], [sgn * (L.shoulderHalfW + 0.03 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.095 * S), -0.01 * S]], [0.018 * S, 0.004 * S], 6, 7);
            trunk.upperTorsoHost.add(makeMesh(`shoulder_bone_stud_${side}`, studGeo, matBone));
            studGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.145 * S * (0.88 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.155 * S, 0.026 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.155 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matMetal));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrimGeo = makeRoundedBox(0.032 * S, 0.022 * S, 0.088 * S, 0.006 * S, 2, 2.2);
            const pTrim = makeMesh(`pauldron_trim_${side}`, pTrimGeo, matHazard);
            pTrim.position.set(sgn * (pW * 0.36), 0.068 * S, 0);
            pTrim.rotation.z = -sgn * 0.34;
            pPivot.add(pTrim);
            pTrimGeo.dispose();

            if (pauldronsTier >= 3) {
                for (let k = 0; k < 2; k++) {
                    const kz = (k === 0 ? 0.034 : -0.034) * S;
                    const pSpikeGeo = makeTaperedTube([[sgn * (pW * 0.42), 0.065 * S, kz], [sgn * (pW * 0.72), 0.135 * S, kz * 1.2]], [0.017 * S, 0.003 * S], 6, 7);
                    pPivot.add(makeMesh(`pauldron_spike_${side}_${k + 1}`, pSpikeGeo, matBone));
                    pSpikeGeo.dispose();
                }
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matPants, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.076 * S, rJoint: 0.062 * S, rEnd: 0.054 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.095 * S, 0.088 * S, 0.020 * S, 2.4 / (0.095 * S), 1.4 / (0.088 * S), { oval: 0.72 }), 0.10);
        const kneeMesh = makeMesh(`knee_guard_${side}`, kneeGeo, matMetal);
        kneeMesh.position.set(0, -0.032 * S, 0.068 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matHair, hardware: matMetal }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.04 * S, -pelvisD * 0.44], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 32], y: [-45, 45] }
    });
    const tailPts = [[0, 0, 0.02 * S], [0, -0.03 * S, -0.11 * S], [0, -0.02 * S, -0.24 * S], [0, 0.05 * S, -0.36 * S]];
    const tailRig = makeSkinnedTube('mutant_tail', tailPts, [0.044 * S, 0.034 * S, 0.024 * S, 0.012 * S], matSkin, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, pinRoot: true, tubularSeg: 14, radialSeg: 10
    });
    for (let i = 0; i < tailRig.bones.length; i++) {
        registerJoint(tailRig.bones[i], { role: 'tail_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 25], y: [-35, 35] } });
    }
    const tailSpikeGeo = makeTaperedTube([[0, 0, 0], [0, 0.028 * S, -0.068 * S]], [0.014 * S, 0.003 * S], 6, 7);
    const tailSpike = makeMesh('tail_tip_spike', tailSpikeGeo, matBone);
    tailSpike.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2]);
    tailRig.tipBone.add(tailSpike);
    tailSpikeGeo.dispose();

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, packY, packZ - 0.095 * S], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, -0.01 * S, 0.095 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    }
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0] + 0.02 * S, 0.09 * S, pouchPos[2]], [0, Math.PI * 0.5, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.85, trunk.toUpperTorsoY(L.shoulderLocalY + 0.11 * S), -0.03 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });

    addAutoCollider(animGroup, { name: 'col_brute_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addCollider({
        name: 'col_mutagen_pack', type: 'box', parentNode: trunk.upperTorsoHost,
        center: [0, packY, packZ - 0.02 * S], halfExtents: [0.14 * S, 0.14 * S, 0.09 * S], layer: 'character'
    });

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