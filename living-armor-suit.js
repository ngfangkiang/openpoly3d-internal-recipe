// Asset: living_armor_suit | Pack: character_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'living_armor_suit',
    name: 'Living Armor Suit',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'articulated_visor', 'energy_core'],
    sceneTags: ['character', 'paladin', 'knight', 'armor', 'undead', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_sentinel', options: ['iron_sentinel', 'gilded_paladin', 'obsidian_wraith'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.94, max: 1.24, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'great_helm', options: ['great_helm', 'horned_crest', 'royal_crown'] },
        hasCape: { type: 'boolean', group: 'structure', default: true },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Iron Sentinel', values: { colorway: 'iron_sentinel', accentColor: '', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'great_helm', hasCape: true, scale: 1.0 } },
        compact_min: { label: 'Squire Plate', values: { colorway: 'iron_sentinel', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'great_helm', hasCape: false, scale: 0.85 } },
        grand_max: { label: 'Royal Juggernaut', values: { colorway: 'gilded_paladin', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'royal_crown', hasCape: true, scale: 1.2 } },
        night_or_state: { label: 'Obsidian Wraith', values: { colorway: 'obsidian_wraith', accentColor: '#00E5FF', buildWidth: 1.06, pauldronsTier: 3, headgearStyle: 'horned_crest', hasCape: true, scale: 1.05 } },
        alt_silhouette: { label: 'Crowned Vanguard', values: { colorway: 'gilded_paladin', accentColor: '#FF3B6B', buildWidth: 1.18, pauldronsTier: 2, headgearStyle: 'royal_crown', hasCape: false, scale: 1.0 } }
    },
    relatedAssets: ['runed_greatsword', 'kite_heraldic_shield', 'dungeon_armor_stand', 'arcane_brazier_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeBeveledExtrude,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, makeVinylHead,
        makeHelmetShell, makeHelmetVisor, evalVinylHeadPoint,
        mountPivotAtLocal, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, buildHumanoidCape,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_sentinel', 'gilded_paladin', 'obsidian_wraith'], 'iron_sentinel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.24, 1.12);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['great_helm', 'horned_crest', 'royal_crown'], 'great_helm');
    const hasCape = options.hasCape !== undefined ? Boolean(options.hasCape) : true;
    const S = clamp(options.scale, 0.85, 1.25, 1.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, hasCape, scale: S });

    const PALETTES = {
        iron_sentinel: { plate: '#9EAAB8', trim: '#D4A24C', leather: '#5A3A22', cape: '#A62E3C', underVoid: '#232834', core: '#00E5FF' },
        gilded_paladin: { plate: '#C8D0DA', trim: '#E5B94E', leather: '#6B4426', cape: '#2F5FA8', underVoid: '#262B38', core: '#FF9E2C' },
        obsidian_wraith: { plate: '#3A414E', trim: '#8F9AA8', leather: '#2B2420', cape: '#4A2B5E', underVoid: '#1B1E28', core: '#00E5FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.iron_sentinel;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.048 * S,
        rNeck: 0.058 * S,
        rEye: 0.062 * 0.42 * S,
        rCore: 0.036 * S,
        rSeal: 0.058 * S,
        rRivet: 0.011 * S
    });

    const matPlate = makeMat('mat_armor_plate', 'primary_surface', {
        color: pal.plate, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.28, microKind: 'metal'
    });
    const matTrim = makeMat('mat_armor_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.36
    });
    const matLeather = makeMat('mat_armor_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCape = makeMat('mat_armor_cape', 'cloth_accent', {
        color: pal.cape, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matUnderVoid = makeMat('mat_armor_void', 'organic_skin', {
        color: pal.underVoid, roughness: 0.88, metalness: 0.04, aoBottom: 0.72, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_soul_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.55,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.55,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSealDecal = makeCanvasDecal('mat_back_seal_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: '#2B313D', primaryColor: pal.trim, accentColor: coreHex, transparentBg: false
        });
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = Math.max(4, w * 0.024);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.38, metalness: 0.25,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_sentinel;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_armor_plate) matByName.mat_armor_plate.color.set(p.plate);
        if (matByName.mat_armor_trim) matByName.mat_armor_trim.color.set(p.trim);
        if (matByName.mat_armor_leather) matByName.mat_armor_leather.color.set(p.leather);
        if (matByName.mat_armor_cape) matByName.mat_armor_cape.color.set(p.cape);
        if (matByName.mat_armor_void) matByName.mat_armor_void.color.set(p.underVoid);
        if (matByName.mat_soul_core) {
            matByName.mat_soul_core.color.set(g);
            setDayEmissive(matByName.mat_soul_core, g, 0.55);
            setNightEmissive(matByName.mat_soul_core, g, 1.55);
        }
        if (matByName.mat_back_seal_decal) {
            setDayEmissive(matByName.mat_back_seal_decal, g, 0.22);
            setNightEmissive(matByName.mat_back_seal_decal, g, 0.85);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.22 * S);
    const pelvisGeo = bakeConvexEdgeHighlight(makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.040 * S, 2, 2.35, 1.0), 0.10);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_fauld', pelvisGeo, matPlate));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tassetGeo = bakeConvexEdgeHighlight(
            makeCurvedPatch(0.115 * S, 0.14 * S, 0.018 * S, 2.2 / (0.115 * S), 0.8 / (0.14 * S), { oval: 0.45 }), 0.10
        );
        const tasset = makeMesh(`hip_tasset_${side}`, tassetGeo, matPlate);
        tasset.position.set(sgn * (pelvisW * 0.48), -0.025 * S, 0.045 * S);
        tasset.rotation.set(-0.14, sgn * 0.48, sgn * 0.10);
        trunk.hipsPivot.add(tasset);
        tassetGeo.dispose();
    }

    const codpieceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.105 * S, 0.045 * S, 0.016 * S, 2, 2.3, 0.78), 0.10);
    const codpiece = makeMesh('pelvis_center_plate', codpieceGeo, matTrim);
    codpiece.position.set(0, -0.01 * S, pelvisD * 0.48);
    trunk.hipsPivot.add(codpiece);
    codpieceGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('armor_under_torso', torsoSpec.makeTorsoGeo(), matUnderVoid));
    trunk.torsoPivot.add(torsoMesh);

    const cuirassGeo = bakeConvexEdgeHighlight(
        makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.94, {
            isArmorPlate: true, clearance: 0.012 * S, thickness: 0.022 * S
        }), 0.12
    );
    const cuirassMesh = markNamedPart(makeMesh('armor_cuirass', cuirassGeo, matPlate));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const lamellarGeo = bakeConvexEdgeHighlight(
        makeConformedGarmentShell(torsoSpec, L.torsoH * 0.16, L.torsoH * 0.42, {
            isTrimBand: true, clearance: 0.010 * S, thickness: 0.014 * S
        }), 0.09
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('armor_plackart', lamellarGeo, matPlate)));
    lamellarGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('armor_waist_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.026 * S, 0.009 * S, 2, 2.5), 0.10);
    const buckle = makeMesh('armor_belt_buckle', buckleGeo, matTrim);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const baldricStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.46, 0.006 * S);
    const baldricEnd = torsoSpec.evalOuterSurfaceAt(0.10 * S, -1.12, 0.006 * S);
    const baldricGeo = makeTorsoConformedStrap(torsoSpec, baldricStart, baldricEnd, {
        mode: 'cross_chest', clearance: 0.026 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('armor_baldric_strap', baldricGeo, matLeather)));
    baldricGeo.dispose();

    const claspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.56, -0.22, 0.018 * S);
    const claspGeo = makeRoundedBox(0.036 * S, 0.044 * S, 0.018 * S, 0.006 * S, 2, 2.4);
    const claspMesh = makeMesh('armor_baldric_clasp', claspGeo, matTrim);
    claspMesh.position.set(claspPos[0], claspPos[1], claspPos[2]);
    claspMesh.rotation.set(0, -0.25, -0.58);
    trunk.torsoPivot.add(claspMesh);
    claspGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, -1.25, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.064 * S, 0.088 * S, 0.046 * S, 0.014 * S, 2, 2.4);
    const pouchMesh = makeMesh('armor_reliquary_pouch_r', pouchGeo, matLeather);
    pouchMesh.position.set(pouchPos[0], pouchPos[1] - 0.015 * S, pouchPos[2]);
    pouchMesh.rotation.set(0, -1.25, 0);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const coreAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.010 * S);
    const coreBezelGeo = makeLatheProfile([
        [0, 0], [L.rCore * 1.48, 0], [L.rCore * 1.48, 0.016 * S],
        [L.rCore * 1.15, 0.024 * S], [L.rCore * 0.85, 0.016 * S], [0, 0.010 * S]
    ], 12);
    const coreBezel = makeMesh('chest_core_bezel', coreBezelGeo, matTrim);
    coreBezel.position.set(coreAnchor[0], trunk.toUpperTorsoY(coreAnchor[1]), coreAnchor[2] - 0.006 * S);
    coreBezel.rotation.x = Math.PI * 0.5;
    trunk.upperTorsoHost.add(coreBezel);
    coreBezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [
        coreAnchor[0], trunk.toUpperTorsoY(coreAnchor[1]), coreAnchor[2] + 0.010 * S
    ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0.003, bobHz: 1.1 }
    });
    const rawCoreGeo = new THREE.OctahedronGeometry(L.rCore * 0.92, 0);
    rawCoreGeo.scale(0.86, 1.18, 0.62);
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(rawCoreGeo, true), 0.16);
    corePivot.add(markNamedPart(makeMesh('soul_core_crystal', coreGeo, matCore, false)));
    coreGeo.dispose();

    const backAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.70, Math.PI, 0.008 * S);
    const sealGeo = makeLatheProfile([
        [0, 0], [L.rSeal * 1.18, 0], [L.rSeal * 1.18, 0.022 * S],
        [L.rSeal * 0.98, 0.028 * S], [0, 0.028 * S]
    ], 14);
    const backSeal = markNamedPart(makeMesh('armor_back_seal', sealGeo, matTrim));
    backSeal.position.set(backAnchor[0], trunk.toUpperTorsoY(backAnchor[1]), backAnchor[2] + 0.008 * S);
    backSeal.rotation.x = -Math.PI * 0.5;
    trunk.upperTorsoHost.add(backSeal);
    sealGeo.dispose();
    mountSurfaceDecal('armor_back_seal_decal', backSeal, matSealDecal, [L.rSeal * 1.65, L.rSeal * 1.65], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: trunk.upperTorsoHost
    });

    const gorgetGeo = makeLatheProfile([
        [0, 0], [L.rNeck * 1.52, 0], [L.rNeck * 1.62, 0.025 * S],
        [L.rNeck * 1.38, 0.052 * S], [L.rNeck * 1.18, 0.048 * S], [0, 0.036 * S]
    ], 16);
    const gorgetMesh = markNamedPart(makeMesh('armor_gorget_collar', gorgetGeo, matTrim));
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.024 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const neckGeo = new THREE.CylinderGeometry(L.rNeck, L.rNeck * 1.12, 0.12 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matUnderVoid);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.016 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('armor_void_head', makeVinylHead(L.headH, 20), matUnderVoid));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: coreHex, scleraColor: '#121620',
            pupilShape: 'slit', highlightStyle: 'star', showLash: false, showEyelid: false, skinMat: matUnderVoid
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -2, normalOffset: -L.rEye * 0.22
        });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matUnderVoid }, {
        headH: L.headH, noseStyle: 'none', mouthStyle: 'none'
    });

    const helmCfg = {
        style: 'combat_helm',
        expand: 1.13,
        crownExpand: 1.15,
        sideExpand: 1.14,
        backExpand: 1.14,
        wallThick: 0.018 * S,
        faceOpenHalfWDeg: 52,
        faceTopElevDeg: 22,
        faceBotElevDeg: -18,
        chinGuard: true,
        crownRidge: 0.022 * S,
        napeFlare: 0.018 * S
    };
    const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
    const helmMesh = markNamedPart(makeMesh('armor_helmet_shell', helmGeo, matPlate));
    helmMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(helmMesh);
    helmGeo.dispose();

    const visorPivotLocal = [0, 0.032 * S, 0.018 * S];
    const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [
        visorPivotLocal[0], headCenterY + visorPivotLocal[1], visorPivotLocal[2]
    ], {
        role: 'visor_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 5] }
    });
    const visorOpenRad = headgearStyle === 'royal_crown' ? -0.34 : -0.16;
    const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', { rot: [visorOpenRad, 0, 0] });
    const visorGeo = bakeConvexEdgeHighlight(makeHelmetVisor(L.headH, {
        ...helmCfg,
        visorStyle: 'tactical_armored',
        keelRidge: 0.016 * S,
        browStep: 0.012 * S,
        pivotOrigin: visorPivotLocal
    }), 0.14);
    visorOffset.add(markNamedPart(makeMesh('armor_helmet_visor', visorGeo, matTrim)));
    visorGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rivetPt = evalVinylHeadPoint(L.headH, sgn * 84, 8, 0.024 * S);
        const rivetGeo = new THREE.CylinderGeometry(L.rRivet * 1.4, L.rRivet * 1.4, 0.016 * S, 8);
        const rivetMesh = makeMesh(`visor_hinge_rivet_${side}`, rivetGeo, matTrim);
        rivetMesh.position.set(rivetPt[0], headCenterY + rivetPt[1], rivetPt[2]);
        rivetMesh.rotation.z = Math.PI * 0.5;
        trunk.headPivot.add(rivetMesh);
        rivetGeo.dispose();
    }

    if (headgearStyle === 'great_helm') {
        const crestPts = [
            [-0.14 * S, 0.00], [-0.11 * S, 0.095 * S], [0.02 * S, 0.115 * S],
            [0.14 * S, 0.068 * S], [0.12 * S, -0.01 * S]
        ];
        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.024 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.010 * S }), 0.12);
        const crestMesh = markNamedPart(makeMesh('helm_sagittal_crest', crestGeo, matTrim));
        crestMesh.position.set(0, headCenterY + L.headH * 0.44, -0.01 * S);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();
    } else if (headgearStyle === 'horned_crest') {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const hBase = evalVinylHeadPoint(L.headH, sgn * 64, 34, 0.016 * S);
            const hornPts = [
                [hBase[0] - sgn * 0.012 * S, headCenterY + hBase[1] - 0.008 * S, hBase[2]],
                [hBase[0] + sgn * 0.065 * S, headCenterY + hBase[1] + 0.045 * S, hBase[2] + 0.015 * S],
                [hBase[0] + sgn * 0.095 * S, headCenterY + hBase[1] + 0.135 * S, hBase[2] + 0.042 * S],
                [hBase[0] + sgn * 0.055 * S, headCenterY + hBase[1] + 0.215 * S, hBase[2] + 0.068 * S]
            ];
            const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(hornPts, [0.028 * S, 0.022 * S, 0.013 * S, 0.004 * S], 12, 8), 0.12);
            trunk.headPivot.add(markNamedPart(makeMesh(`helm_horn_${side}`, hornGeo, matTrim)));
            hornGeo.dispose();
        }
        const browGemPt = evalVinylHeadPoint(L.headH, 0, 34, 0.030 * S);
        const browGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0), true);
        const browGem = makeMesh('helm_brow_rune_gem', browGemGeo, matCore, false);
        browGem.position.set(browGemPt[0], headCenterY + browGemPt[1], browGemPt[2]);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();
    } else if (headgearStyle === 'royal_crown') {
        const crownBandGeo = makeLatheProfile([
            [0, 0], [L.headRx * 1.10, 0], [L.headRx * 1.15, 0.038 * S],
            [L.headRx * 1.04, 0.044 * S], [L.headRx * 0.96, 0.010 * S], [0, 0.006 * S]
        ], 16);
        const crownBand = markNamedPart(makeMesh('helm_royal_crown_band', crownBandGeo, matTrim));
        crownBand.position.set(0, headCenterY + L.headH * 0.30, 0);
        trunk.headPivot.add(crownBand);
        crownBandGeo.dispose();

        for (let i = 0; i < 5; i++) {
            const ang = (i - 2) * 0.52;
            const spireH = (i === 2 ? 0.088 : 0.064) * S;
            const spireGeo = makeFaceted(new THREE.ConeGeometry(0.022 * S, spireH, 4), true);
            const spire = makeMesh(`crown_spire_${i}`, spireGeo, matTrim);
            spire.position.set(
                Math.sin(ang) * L.headRx * 1.09,
                headCenterY + L.headH * 0.34 + spireH * 0.45,
                Math.cos(ang) * L.headRz * 1.10
            );
            spire.rotation.y = ang;
            trunk.headPivot.add(spire);
            spireGeo.dispose();
        }
    }

    const limScale = roleProfile.limitsScale || 0.72;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matUnderVoid, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.062 * S, rJoint: 0.052 * S, rEnd: 0.045 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 21, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const rerebraceGeo = bakeConvexEdgeHighlight(
            makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.16, yEndFrac: 0.84, clearance: 0.015 * S, flareTop: 0.008 * S, flareBot: 0.006 * S }), 0.10
        );
        arm.upperAttachFrame.add(makeMesh(`rerebrace_${side}`, rerebraceGeo, matPlate));
        rerebraceGeo.dispose();

        const vambraceGeo = bakeConvexEdgeHighlight(
            makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.10, yEndFrac: 0.88, clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.006 * S }), 0.10
        );
        arm.lowerAttachFrame.add(makeMesh(`vambrace_${side}`, vambraceGeo, matPlate));
        vambraceGeo.dispose();

        const couterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.088 * S, 0.022 * S, 2, 2.3), 0.10);
        const couter = makeMesh(`elbow_couter_${side}`, couterGeo, matTrim);
        couter.position.set(0, 0.008 * S, -0.014 * S);
        arm.lowerAttachFrame.add(couter);
        couterGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matPlate, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0
            ], {
                role: 'pauldron_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.135 * S * (0.88 + pauldronsTier * 0.12);
            const pH = 0.145 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.7 / pW, 1.4 / pH, { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matPlate));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimGeo = makeRoundedBox(pW * 0.84, 0.022 * S, 0.095 * S, 0.008 * S, 2, 2.4);
            const trimMesh = makeMesh(`pauldron_trim_${side}`, trimGeo, matTrim);
            trimMesh.position.set(sgn * (pW * 0.42), -0.028 * S, 0);
            trimMesh.rotation.z = -sgn * 0.48;
            pPivot.add(trimMesh);
            trimGeo.dispose();

            if (pauldronsTier >= 3) {
                const finPts = [[-0.065 * S, 0], [-0.025 * S, 0.072 * S], [0.055 * S, 0.048 * S], [0.065 * S, 0]];
                const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S }), 0.12);
                const finMesh = makeMesh(`pauldron_fin_${side}`, finGeo, matTrim);
                finMesh.position.set(sgn * (pW * 0.32), 0.052 * S, 0);
                finMesh.rotation.z = -sgn * 0.32;
                pPivot.add(finMesh);
                finGeo.dispose();
            }

            if (side === 'r') {
                const besagewGeo = new THREE.CylinderGeometry(0.046 * S, 0.046 * S, 0.016 * S, 10);
                const besagew = makeMesh('pauldron_besagew_r', besagewGeo, matTrim);
                besagew.position.set(-0.022 * S, -0.018 * S, 0.062 * S);
                besagew.rotation.x = Math.PI * 0.5;
                pPivot.add(besagew);
                besagewGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matUnderVoid, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.072 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: {
                x: [Math.round(-36 * limScale), Math.round(36 * limScale)],
                y: [-16, 16],
                z: side === 'l' ? [-10, 22] : [-22, 10]
            }
        });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const cuisseGeo = bakeConvexEdgeHighlight(
            makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.14, yEndFrac: 0.86, clearance: 0.015 * S, flareTop: 0.010 * S, flareBot: 0.006 * S }), 0.10
        );
        leg.upperAttachFrame.add(makeMesh(`cuisse_${side}`, cuisseGeo, matPlate));
        cuisseGeo.dispose();

        const poleynGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.088 * S, 0.076 * S, 0.022 * S, 2, 2.3), 0.12);
        const poleyn = makeMesh(`knee_poleyn_${side}`, poleynGeo, matTrim);
        poleyn.position.set(0, 0.012 * S, 0.032 * S);
        leg.lowerAttachFrame.add(poleyn);
        poleynGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matPlate, sole: matUnderVoid, hardware: matTrim
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    if (hasCape) {
        buildHumanoidCape(torsoSpec, trunk, matCape, {
            scale: S, style: 'full_cape', length: 0.68 * S, flareZ: -0.10 * S,
            extraBackClearance: 0.022 * S, claspMat: matTrim, shoulderStrap: true
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.5 + 0.045 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.52, 0.02 * S, -0.02 * S], [0.22, 0, 0.14], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_living_armor_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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