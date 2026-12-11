// Asset: goblin_paladin | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Vinyl Chibi Goblin Paladin

export const meta = {
    id: 'goblin_paladin',
    name: 'Goblin Paladin',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'goblin', 'paladin', 'knight', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunlit_oath', options: ['sunlit_oath', 'iron_bastion', 'twilight_crusader'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.94, max: 1.24, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'open_helm', options: ['open_helm', 'combat_helm', 'bare'] },
        hasCape: { type: 'boolean', group: 'structure', default: true },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sunlit Oath', values: { colorway: 'sunlit_oath', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'open_helm', hasCape: true, scale: 1.0 } },
        compact_min: { label: 'Squire Initiate', values: { colorway: 'sunlit_oath', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'bare', hasCape: false, scale: 0.85 } },
        grand_max: { label: 'Grand Champion', values: { colorway: 'iron_bastion', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'combat_helm', hasCape: true, scale: 1.2 } },
        night_or_state: { label: 'Twilight Crusader', values: { colorway: 'twilight_crusader', accentColor: '#00E5FF', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'combat_helm', hasCape: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unhelmed Templar', values: { colorway: 'iron_bastion', accentColor: '#FF9E2C', buildWidth: 1.14, pauldronsTier: 3, headgearStyle: 'bare', hasCape: false, scale: 1.05 } }
    },
    relatedAssets: ['paladin_sunhammer', 'goblin_kite_shield', 'holy_reliquary_chest', 'sanctuary_chapel_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor,
        bakeConvexEdgeHighlight, makeBonePivot, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, buildHumanoidCape,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunlit_oath', 'iron_bastion', 'twilight_crusader'], 'sunlit_oath');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.24, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['open_helm', 'combat_helm', 'bare'], 'open_helm');
    const hasCape = options.hasCape !== undefined ? Boolean(options.hasCape) : true;
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, hasCape, scale: S });

    const PALETTES = {
        sunlit_oath: { steel: '#C2CDD8', brass: '#D9A74A', cloth: '#2F6FD6', leather: '#5A3A22', skin: '#6FA958', hair: '#2A2F3A', sole: '#343A42', gem: '#FF9E2C', blush: '#D9856A' },
        iron_bastion: { steel: '#9BA6B4', brass: '#C9963E', cloth: '#B83846', leather: '#4B3120', skin: '#639C52', hair: '#3B2820', sole: '#2D323A', gem: '#FF6B35', blush: '#C97B63' },
        twilight_crusader: { steel: '#525C6E', brass: '#C8A252', cloth: '#3B3468', leather: '#352822', skin: '#548C56', hair: '#232732', sole: '#252930', gem: '#00E5FF', blush: '#7FA36E' }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.sunlit_oath;
    const gemHex = resolveHex(accentColor, pal.gem);
    const isTwilight = colorway === 'twilight_crusader';

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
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
        soleH: 0.046 * S,
        rEye: 0.064 * 0.42 * S,
        rCore: 0.032 * S,
        rRivet: 0.0085 * S
    });

    const matSkin = makeMat('mat_goblin_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_goblin_blush', 'organic_skin', { color: pal.blush, roughness: 0.48, metalness: 0.02 });
    const matCloth = makeMat('mat_paladin_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_paladin_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matSteel = makeMat('mat_paladin_steel', 'primary_surface', { color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30 });
    const matBrass = makeMat('mat_paladin_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.38 });
    const matHair = makeMat('mat_goblin_hair', 'secondary_trim', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matSole = makeMat('mat_paladin_sole', 'stone_mineral', { color: pal.sole, roughness: 0.88, metalness: 0.02 });
    const matGem = makeMat('mat_oath_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.14,
        emissive: gemHex, emissiveIntensity: isTwilight ? 1.35 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matHeraldry = makeCanvasDecal('mat_paladin_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.cloth,
            primaryColor: pal.brass,
            accentColor: gemHex,
            transparentBg: false
        });
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OATH', w * 0.5, h * 0.76, w * 0.56);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.32, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunlit_oath;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_goblin_skin) matByName.mat_goblin_skin.color.set(p.skin);
        if (matByName.mat_goblin_blush) matByName.mat_goblin_blush.color.set(p.blush);
        if (matByName.mat_paladin_cloth) matByName.mat_paladin_cloth.color.set(p.cloth);
        if (matByName.mat_paladin_leather) matByName.mat_paladin_leather.color.set(p.leather);
        if (matByName.mat_paladin_steel) matByName.mat_paladin_steel.color.set(p.steel);
        if (matByName.mat_paladin_brass) matByName.mat_paladin_brass.color.set(p.brass);
        if (matByName.mat_goblin_hair) matByName.mat_goblin_hair.color.set(p.hair);
        if (matByName.mat_oath_gem) {
            matByName.mat_oath_gem.color.set(g);
            setDayEmissive(matByName.mat_oath_gem, g, 0.28);
            setNightEmissive(matByName.mat_oath_gem, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.070 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('paladin_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, { clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.024 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('paladin_tunic', tunicGeo, matCloth)));
    tunicGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.94, { isArmorPlate: true, clearance: 0.009 * S, thickness: 0.020 * S }), 0.12);
    const cuirassMesh = markNamedPart(makeMesh('paladin_cuirass', cuirassGeo, matSteel));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const chestTrimGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.49, { isTrimBand: true, thickness: 0.012 * S });
    const chestTrim = makeMesh('cuirass_brass_trim', chestTrimGeo, matBrass);
    chestTrim.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestTrim);
    chestTrimGeo.dispose();

    const corePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.002 * S);
    const corePivot = makeBonePivot('core_pivot', trunk.upperTorsoHost, [corePos[0], trunk.toUpperTorsoY(corePos[1]), corePos[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z' }
    });
    const bezelGeo = makeLatheProfile([[0, -0.008 * S], [L.rCore * 1.38, -0.008 * S], [L.rCore * 1.44, 0.005 * S], [L.rCore * 1.05, 0.014 * S], [0, 0.014 * S]], 16);
    const bezelMesh = makeMesh('oath_core_bezel', bezelGeo, matBrass);
    bezelMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(bezelMesh);
    bezelGeo.dispose();

    const gemGeo = new THREE.OctahedronGeometry(L.rCore, 1);
    gemGeo.scale(1.0, 1.12, 0.58);
    const gemMesh = markNamedPart(makeMesh('oath_core_gem', gemGeo, matGem, false));
    gemMesh.position.set(0, 0, 0.014 * S);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    mountSurfaceDecal('paladin_chest_heraldry', cuirassMesh, matHeraldry, [0.105 * S, 0.105 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, -0.045 * S], conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    const backPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, Math.PI, 0.004 * S);
    const backCrestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 0.036 * S, 0.012 * S, 2, 2.3), 0.10);
    const backCrest = markNamedPart(makeMesh('back_reliquary_plate', backCrestGeo, matSteel));
    backCrest.position.set(backPos[0], trunk.toUpperTorsoY(backPos[1]), backPos[2] - 0.008 * S);
    trunk.upperTorsoHost.add(backCrest);
    backCrestGeo.dispose();

    const backRingGeo = new THREE.TorusGeometry(0.038 * S, 0.009 * S, 8, 16);
    const backRing = makeMesh('back_oath_ring', backRingGeo, matBrass);
    backRing.position.set(backPos[0], trunk.toUpperTorsoY(backPos[1]), backPos[2] - 0.028 * S);
    trunk.upperTorsoHost.add(backRing);
    backRingGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('paladin_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.068 * S, 0.058 * S, 0.024 * S, 0.010 * S, 2, 2.5);
    const buckleMesh = makeMesh('paladin_belt_buckle', buckleGeo, matBrass);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const tabardPos = torsoSpec.evalOuterSurfaceAt(0.06 * S, 0, 0.006 * S);
    const tabardGeo = makeSubdividedSheet(0.135 * S, 0.25 * S, 0.012 * S, {
        segX: 6, segY: 8, topWidthRatio: 0.88, bottomWidthRatio: 1.12, curveZ: 0.018 * S, wrapCurvX: 0.65, centered: false
    });
    const tabardMesh = markNamedPart(makeMesh('paladin_front_tabard', tabardGeo, matCloth));
    tabardMesh.position.set(0, tabardPos[1], tabardPos[2] - 0.002 * S);
    trunk.torsoPivot.add(tabardMesh);
    tabardGeo.dispose();

    const tabardHemGeo = makeRoundedBox(0.142 * S, 0.018 * S, 0.018 * S, 0.005 * S, 2, 2.4);
    const tabardHem = makeMesh('tabard_gold_hem', tabardHemGeo, matBrass);
    tabardHem.position.set(0, tabardPos[1] - 0.235 * S, tabardPos[2] + 0.014 * S);
    trunk.torsoPivot.add(tabardHem);
    tabardHemGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.48, 0.012 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.10 * S, -1.25, 0.012 * S);
    const baldricGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.028 * S, strapWidth: 0.040 * S, strapThick: 0.011 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('paladin_baldric_strap', baldricGeo, matLeather)));
    baldricGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, -Math.PI * 0.48, 0.014 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.095 * S, 0.088 * S, 0.016 * S, 2, 2.4);
    const pouchMesh = markNamedPart(makeMesh('oath_scroll_pouch_r', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0] - 0.012 * S, pouchPos[1] - 0.018 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.020 * S, 0.024 * S, 0.026 * S, 0.005 * S, 2, 2.4);
    const pouchClasp = makeMesh('pouch_clasp_r', pouchClaspGeo, matBrass);
    pouchClasp.position.set(pouchPos[0] - 0.038 * S, pouchPos[1] - 0.006 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const gorgetGeo = makeLatheProfile([
        [0, -0.022 * S], [0.098 * S, -0.022 * S], [0.106 * S, 0.0], [0.086 * S, 0.026 * S], [0, 0.026 * S]
    ], 18, [1.06, 1.0, 0.96]);
    const gorgetMesh = markNamedPart(makeMesh('paladin_gorget', gorgetGeo, matBrass));
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.008 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const headMesh = markNamedPart(makeMesh('goblin_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: L.rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22 });

        const blushGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
        blushGeo.scale(1.3, 0.65, 0.35);
        const blushMesh = makeMesh(`cheek_blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.004 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw'
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earRoot = evalVinylHeadPoint(L.headH, sgn * 88, 2, -0.018 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, trunk.headPivot, [earRoot[0], L.headH * 0.46 + earRoot[1], earRoot[2]], {
            role: 'goblin_ear', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: side === 'l' ? { y: [-24, 18], z: [-18, 22] } : { y: [-18, 24], z: [-22, 18] }
        });
        const earPts = [
            [0, 0, 0],
            [sgn * 0.085 * S, 0.018 * S, -0.020 * S],
            [sgn * 0.175 * S, 0.052 * S, -0.046 * S],
            [sgn * 0.245 * S, 0.088 * S, -0.068 * S]
        ];
        const earGeo = makeTaperedTube(earPts, [0.038 * S, 0.032 * S, 0.020 * S, 0.005 * S], 12, 10, {
            profile: 'blade_lock', aspect: 0.56, normalHint: [0, 0, 1], capEnds: true
        });
        earPivot.add(markNamedPart(makeMesh(`goblin_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();

        if (side === 'l') {
            const cuffGeo = new THREE.TorusGeometry(0.023 * S, 0.006 * S, 8, 14);
            const cuffMesh = makeMesh('goblin_ear_cuff_l', cuffGeo, matBrass);
            cuffMesh.position.set(0.145 * S, 0.042 * S, -0.038 * S);
            cuffMesh.rotation.set(0.25, 1.25, 0.35);
            earPivot.add(cuffMesh);
            cuffGeo.dispose();
        }
    }

    const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, {
        underHelmet: headgearStyle !== 'bare', hasTail: true, claspMat: matBrass
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'open_helm' || headgearStyle === 'combat_helm') {
        const helmCfg = headgearStyle === 'open_helm'
            ? { style: 'open_face', faceOpenHalfWDeg: 58, faceTopElevDeg: 28, crownRidge: 0.026 * S, rimBevel: 0.010 * S }
            : { style: 'combat_helm', faceOpenHalfWDeg: 56, faceTopElevDeg: 30, faceBotElevDeg: -18, chinGuard: false, crownRidge: 0.030 * S, rimBevel: 0.010 * S };

        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.14);
        const helmMesh = markNamedPart(makeMesh('paladin_helmet', helmGeo, matSteel));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const crestPts = [
            [0, L.headH * 0.46 + 0.175 * S, 0.125 * S],
            [0, L.headH * 0.46 + 0.255 * S, 0.045 * S],
            [0, L.headH * 0.46 + 0.245 * S, -0.095 * S],
            [0, L.headH * 0.46 + 0.145 * S, -0.195 * S]
        ];
        const crestGeo = makeTaperedTube(crestPts, [0.012 * S, 0.022 * S, 0.020 * S, 0.010 * S], 12, 8, {
            profile: 'blade_lock', aspect: 0.45, widthHint: [1, 0, 0], capEnds: true
        });
        trunk.headPivot.add(markNamedPart(makeMesh('helmet_sun_crest', crestGeo, matBrass)));
        crestGeo.dispose();

        const browGemPos = evalVinylHeadPoint(L.headH, 0, 38, 0.038 * S);
        const browGemGeo = new THREE.OctahedronGeometry(0.018 * S, 0);
        const browGem = makeMesh('helmet_brow_gem', browGemGeo, matGem, false);
        browGem.position.set(browGemPos[0], L.headH * 0.46 + browGemPos[1], browGemPos[2]);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();

        if (headgearStyle === 'combat_helm') {
            const visorPivotOffset = [0, 0.06 * S, 0.04 * S];
            const visorPivot = makeBonePivot('visor_pivot', trunk.headPivot, [
                visorPivotOffset[0], L.headH * 0.46 + visorPivotOffset[1], visorPivotOffset[2]
            ], { role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 0] } });
            const visorHost = makeOffsetGroup(visorPivot, 'visor_offset', { rot: [-0.08, 0, 0] });
            const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle', pivotOrigin: visorPivotOffset });
            visorHost.add(markNamedPart(makeMesh('paladin_visor', visorGeo, matBrass)));
            visorGeo.dispose();
        }
    } else {
        const circletGeo = new THREE.TorusGeometry(L.headRx * 1.01, 0.014 * S, 8, 24);
        circletGeo.scale(1.0, 0.94, 1.0);
        const circletMesh = markNamedPart(makeMesh('oath_circlet', circletGeo, matBrass));
        circletMesh.position.set(0, L.headH * 0.46 + 0.088 * S, 0.008 * S);
        circletMesh.rotation.x = Math.PI * 0.5 + 0.12;
        trunk.headPivot.add(circletMesh);
        circletGeo.dispose();

        const circletGemPos = evalVinylHeadPoint(L.headH, 0, 26, 0.022 * S);
        const cGemGeo = new THREE.OctahedronGeometry(0.020 * S, 0);
        const cGem = makeMesh('circlet_oath_gem', cGemGeo, matGem, false);
        cGem.position.set(circletGemPos[0], L.headH * 0.46 + circletGemPos[1], circletGemPos[2]);
        trunk.headPivot.add(cGem);
        cGemGeo.dispose();
    }

    const limitScale = roleProfile.limitsScale || 0.70;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCloth, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const vambraceGeo = makeConformedLimbCuff(arm, { clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`vambrace_${side}`, vambraceGeo, matSteel)));
        vambraceGeo.dispose();

        const elbowGeo = makeRoundedBox(0.052 * S, 0.052 * S, 0.042 * S, 0.016 * S, 2, 2.4);
        const elbowRondel = makeMesh(`elbow_rondel_${side}`, elbowGeo, matBrass);
        elbowRondel.position.set(sgn * 0.046 * S, 0.005 * S, -0.018 * S);
        arm.lowerAttachFrame.add(elbowRondel);
        elbowGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSteel, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = makeBonePivot(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.13 * S * (0.86 + pauldronsTier * 0.13);
            const pH = 0.145 * S * (0.88 + pauldronsTier * 0.08);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.7 / Math.max(0.05, pW), 1.5 / Math.max(0.05, pH), { oval: 0.72 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matSteel));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimGeo = makeCurvedPatch(pW * 1.04, 0.026 * S, 0.016 * S, 2.6 / Math.max(0.05, pW), 0.4, { oval: 0.35 });
            const trimMesh = makeMesh(`pauldron_trim_${side}`, trimGeo, matBrass);
            trimMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            trimMesh.position.set(sgn * (pW * 0.48), -0.020 * S, 0);
            pPivot.add(trimMesh);
            trimGeo.dispose();

            const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
            const rivet = makeMesh(`pauldron_rivet_${side}`, rivetGeo, matBrass, false);
            rivet.position.set(sgn * (pW * 0.30), 0.054 * S, 0.034 * S);
            pPivot.add(rivet);
            rivetGeo.dispose();

            if (pauldronsTier === 3) {
                const finGeo = makeRoundedBox(0.022 * S, 0.068 * S, 0.115 * S, 0.008 * S, 2, 2.4);
                const finMesh = makeMesh(`pauldron_crest_${side}`, finGeo, matBrass);
                finMesh.position.set(sgn * (pW * 0.22), 0.064 * S, 0);
                finMesh.rotation.z = -sgn * 0.25;
                pPivot.add(finMesh);
                finGeo.dispose();

                const studGeo = new THREE.OctahedronGeometry(0.014 * S, 0);
                const stud = makeMesh(`pauldron_gem_${side}`, studGeo, matGem, false);
                stud.position.set(sgn * (pW * 0.36), 0.048 * S, 0.048 * S);
                pPivot.add(stud);
                studGeo.dispose();
            }
        } else {
            const capGeo = makeCurvedPatch(0.105 * S, 0.105 * S, 0.018 * S, 2.4 / (0.105 * S), 1.4 / (0.105 * S), { oval: 0.75 });
            const capMesh = makeMesh(`shoulder_cap_${side}`, capGeo, matLeather);
            capMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.38);
            capMesh.position.set(sgn * 0.032 * S, 0.018 * S, 0);
            arm.upperAttachFrame.add(capMesh);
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
        const legUpperSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: {
                x: [Math.round(-36 * limitScale), Math.round(32 * limitScale)],
                y: [-16, 16],
                z: side === 'l' ? [-12, 24] : [-24, 12]
            }
        };
        registerJoint(leg.upperBone, legUpperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = makeConformedLimbCuff(leg, { yStartFrac: 0.08, yEndFrac: 0.72, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        leg.lowerAttachFrame.add(markNamedPart(makeMesh(`greave_${side}`, greaveGeo, matSteel)));
        greaveGeo.dispose();

        const kneeGeo = makeRoundedBox(0.068 * S, 0.064 * S, 0.034 * S, 0.016 * S, 2, 2.4);
        const kneeMesh = makeMesh(`knee_rondel_${side}`, kneeGeo, matBrass);
        kneeMesh.position.set(0, -0.012 * S, 0.058 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matSteel, sole: matSole, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    if (hasCape) {
        buildHumanoidCape(torsoSpec, trunk, matCloth, {
            scale: S, style: 'full_cape', length: 0.68 * S, flareZ: -0.10 * S, claspMat: matBrass
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.hipSpreadX + 0.095 * S, 0.04 * S, -0.02 * S], [0.25, 0, 0.15], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_goblin_paladin_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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