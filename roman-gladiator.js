// Asset: roman_gladiator | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Roman Gladiator (Murmillo/Thraex) with asymmetric galerus, manica, hinged visor, and skinned cape.
export const meta = {
    id: 'roman_gladiator',
    name: 'Roman Gladiator',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'gladiator', 'paladin', 'warrior', 'roman', 'arena', 'vinyl_chibi'],
    region: ['greco_roman'],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_crimson', options: ['imperial_crimson', 'bronze_champion', 'obsidian_arena'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.96, max: 1.24, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'crested_helm', options: ['crested_helm', 'open_helm', 'bare_head'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Murmillo', values: { colorway: 'imperial_crimson', accentColor: '', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'crested_helm', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Retiarius', values: { colorway: 'bronze_champion', accentColor: '', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'bare_head', nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Arena Champion', values: { colorway: 'imperial_crimson', accentColor: '#FF9E2C', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'crested_helm', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Torchlit Gladiator', values: { colorway: 'obsidian_arena', accentColor: '#FF3B6B', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'open_helm', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Thraex Duelist', values: { colorway: 'bronze_champion', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 3, headgearStyle: 'open_helm', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gladiator_gladius_sword', 'roman_scutum_shield', 'arena_trident_spear', 'colosseum_arena_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, makeHelmetVisor, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, bindAutoSkinByAxis, makeCanvasDecal, mountSurfaceDecal,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_crimson', 'bronze_champion', 'obsidian_arena'], 'imperial_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.96, 1.24, 1.12);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['crested_helm', 'open_helm', 'bare_head'], 'crested_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        imperial_crimson: { tunic: '#B8333E', leather: '#5A3A22', bronze: '#D4A24C', iron: '#434B56', plume: '#C93B4B', skin: '#EAB996', hair: '#3B2820', gem: '#FF9E2C' },
        bronze_champion: { tunic: '#2F5E8C', leather: '#4D331E', bronze: '#C78E40', iron: '#3A414A', plume: '#E6B84C', skin: '#E5B28E', hair: '#2A2D36', gem: '#00E5FF' },
        obsidian_arena: { tunic: '#2E3440', leather: '#242022', bronze: '#A8824A', iron: '#323842', plume: '#9E2A3B', skin: '#DFA986', hair: '#232732', gem: '#FF3B6B' }
    };
    const roleProfile = inferHumanoidRoleProfile({ roleHint: 'paladin_knight', id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.imperial_crimson;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.415 * S,
        headRx: 0.218 * S,
        headRz: 0.202 * S,
        torsoH: 0.445 * S,
        torsoW: 0.345 * S * buildWidth,
        torsoD: 0.245 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.455 * S,
        shoulderLocalY: 0.375 * S,
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_glad_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matTunic = makeMat('mat_glad_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_glad_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBronze = makeMat('mat_glad_bronze', 'primary_surface', { color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30 });
    const matIron = makeMat('mat_glad_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86 });
    const matPlume = makeMat('mat_glad_plume', 'cloth_accent', { color: pal.plume, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matHair = makeMat('mat_glad_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matGem = makeMat('mat_glad_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.25, nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_glad_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.fillStyle = '#3B2314';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF0C2';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.moveTo(cx - rOuter * 0.46, cy - rOuter * 0.42);
        ctx.lineTo(cx + rOuter * 0.46, cy + rOuter * 0.42);
        ctx.moveTo(cx + rOuter * 0.46, cy - rOuter * 0.42);
        ctx.lineTo(cx - rOuter * 0.46, cy + rOuter * 0.42);
        ctx.stroke();
        ctx.fillStyle = '#E6B84C';
        ctx.font = `bold ${Math.round(w * 0.20)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SPQR', cx, cy + rOuter * 0.04, w * 0.62);
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_crimson;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_glad_tunic) matByName.mat_glad_tunic.color.set(p.tunic);
        if (matByName.mat_glad_leather) matByName.mat_glad_leather.color.set(p.leather);
        if (matByName.mat_glad_bronze) matByName.mat_glad_bronze.color.set(p.bronze);
        if (matByName.mat_glad_iron) matByName.mat_glad_iron.color.set(p.iron);
        if (matByName.mat_glad_plume) matByName.mat_glad_plume.color.set(p.plume);
        if (matByName.mat_glad_skin) matByName.mat_glad_skin.color.set(p.skin);
        if (matByName.mat_glad_hair) matByName.mat_glad_hair.color.set(p.hair);
        if (matByName.mat_glad_gem) {
            matByName.mat_glad_gem.color.set(g);
            setDayEmissive(matByName.mat_glad_gem, g, 0.25);
            setNightEmissive(matByName.mat_glad_gem, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.205 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matTunic);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.90, { clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.022 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.92, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S });
    const cuirass = markNamedPart(makeMesh('char_cuirass', cuirassGeo, matBronze));
    cuirass.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirass);
    cuirassGeo.dispose();

    const balteusGeo = makeConformedGarmentShell(torsoSpec, 0.035 * S, 0.15 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_balteus', balteusGeo, matLeather)));
    balteusGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.092 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.062 * S, 0.024 * S, 0.010 * S, 2, 2.5), 0.12);
    const buckle = makeMesh('char_belt_buckle', buckleGeo, matBronze);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const beltGemGeo = makeRoundedBox(0.028 * S, 0.026 * S, 0.018 * S, 0.008 * S, 2, 2.4);
    const beltGem = makeMesh('char_belt_gem', beltGemGeo, matGem, false);
    beltGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(beltGem);
    beltGemGeo.dispose();

    for (const [idx, ang] of [-1.45, -0.72, 0.72, 1.45, Math.PI].entries()) {
        const sp = torsoSpec.evalOuterSurfaceAt(0.092 * S, ang, 0.002 * S);
        const stud = makeMesh(`belt_stud_${idx}`, new THREE.CylinderGeometry(0.012 * S, 0.014 * S, 0.012 * S, 8), matBronze, false);
        stud.position.set(sp[0], sp[1], sp[2]);
        stud.rotation.set(Math.PI * 0.5, 0, -ang);
        trunk.torsoPivot.add(stud);
    }

    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.90, 0.01 * S],
        [-L.torsoW * 0.36, 0.11 * S, 0.02 * S],
        { inBackMountSpace: false, clearance: 0.028 * S, strapWidth: 0.048 * S, strapThick: 0.014 * S }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_bandolier', strapGeo, matLeather)));
    strapGeo.dispose();

    const rBoss = 0.042 * S;
    const bossPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0.18, 0.010 * S);
    const bossProfile = [[0, -0.012 * S], [rBoss, -0.010 * S], [rBoss * 1.04, 0], [rBoss * 0.92, 0.012 * S], [0, 0.012 * S]];
    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile(bossProfile, 16), 0.10);
    const chestBoss = makeMesh('char_chest_boss', bossGeo, matBronze);
    chestBoss.rotation.set(Math.PI * 0.5, 0, 0);
    chestBoss.position.set(bossPos[0], trunk.toUpperTorsoY(bossPos[1]), bossPos[2]);
    trunk.upperTorsoHost.add(chestBoss);
    bossGeo.dispose();
    mountSurfaceDecal('char_chest_emblem', chestBoss, matCrestDecal, [rBoss * 1.56, rBoss * 1.56], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const backPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.64, Math.PI, 0.008 * S);
    const backClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.095 * S, 0.024 * S, 0.012 * S, 2, 2.4), 0.10);
    const backClasp = makeMesh('char_back_clasp', backClaspGeo, matBronze);
    backClasp.position.set(backPos[0], trunk.toUpperTorsoY(backPos[1]), backPos[2]);
    trunk.upperTorsoHost.add(backClasp);
    backClaspGeo.dispose();

    const lappetAngles = [-1.15, -0.58, 0, 0.58, 1.15];
    for (const [idx, ang] of lappetAngles.entries()) {
        const lpGeo = makeRoundedBox(0.052 * S, 0.145 * S, 0.016 * S, 0.006 * S, 2, 2.3, 0.88);
        const lp = makeMesh(`pteruges_strip_${idx}`, lpGeo, idx % 2 === 0 ? matLeather : matBronze);
        const rx = pelvisW * 0.5 + 0.006 * S;
        const rz = pelvisD * 0.5 + 0.006 * S;
        lp.position.set(Math.sin(ang) * rx, -0.045 * S, Math.cos(ang) * rz);
        lp.rotation.set(-0.14 * Math.cos(ang), ang, 0.14 * Math.sin(ang));
        trunk.hipsPivot.add(lp);
        lpGeo.dispose();
    }

    const rearSkirtGeo = makeSubdividedSheet(0.20 * S, 0.21 * S, 0.012 * S, {
        segX: 6, segY: 8, topWidthRatio: 0.92, bottomWidthRatio: 1.15, curveZ: -0.045 * S, wrapCurvX: 1.2, centered: false
    });
    const rearSkirtPivot = makeBonePivot('pteruges_rear_pivot', trunk.hipsPivot, [0, 0.035 * S, -(pelvisD * 0.5 + 0.012 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 35], z: [-15, 15] }
    });
    const rearSkirtRig = bindAutoSkinByAxis('char_pteruges_rear', rearSkirtGeo, matTunic, {
        boneCount: 2, bonePrefix: 'pteruges_rear', axis: 'y', invert: true, parent: rearSkirtPivot
    });
    rearSkirtRig.mesh.receiveShadow = false;
    rearSkirtGeo.dispose();

    const pouchGeo = makeRoundedBox(0.052 * S, 0.082 * S, 0.068 * S, 0.014 * S, 2, 2.3);
    const hipPouch = makeMesh('hip_pouch_r', pouchGeo, matLeather);
    hipPouch.position.set(-(pelvisW * 0.5 + 0.018 * S), 0.025 * S, 0.01 * S);
    hipPouch.rotation.set(0, 0, -0.14);
    trunk.hipsPivot.add(hipPouch);
    pouchGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.058 * S, 0.064 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const gorgetProfile = [[0.062 * S, 0], [0.092 * S, 0.008 * S], [0.088 * S, 0.038 * S], [0.064 * S, 0.044 * S], [0.060 * S, 0.010 * S], [0.062 * S, 0]];
    const gorgetGeo = makeLatheProfile(gorgetProfile, 16);
    const gorget = makeMesh('neck_gorget', gorgetGeo, matBronze);
    gorget.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(gorget);
    gorgetGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.tunic, pupilShape: roleProfile.pupilShape,
            highlightStyle: roleProfile.highlightStyle, showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, headgearStyle === 'bare_head' ? 'spiky_hero' : 'short_crop', matHair, {
        hasAhoge: headgearStyle === 'bare_head',
        underHelmet: headgearStyle !== 'bare_head'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle !== 'bare_head') {
        const helmCfg = {
            style: 'combat_helm',
            expand: 1.07,
            crownExpand: 1.11,
            wallThick: 0.018 * S,
            faceOpenHalfWDeg: 52,
            faceTopElevDeg: 20,
            faceBotElevDeg: -26,
            brimWidth: 0.038 * S,
            browPeak: 0.018 * S,
            napeFlare: 0.030 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('gladiator_helm', helmGeo, matBronze));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const browGemPt = evalVinylHeadPoint(L.headH, 0, 34, 0.030 * S);
        const browGem = makeMesh('helm_brow_gem', makeRoundedBox(0.024 * S, 0.028 * S, 0.016 * S, 0.006 * S, 2, 2.3), matGem, false);
        browGem.position.set(browGemPt[0], L.headH * 0.46 + browGemPt[1], browGemPt[2]);
        trunk.headPivot.add(browGem);

        if (headgearStyle === 'crested_helm') {
            const ridgePts = [
                evalVinylHeadPoint(L.headH, 0, 56, 0.032 * S),
                evalVinylHeadPoint(L.headH, 0, 82, 0.046 * S),
                evalVinylHeadPoint(L.headH, 180, 74, 0.048 * S),
                evalVinylHeadPoint(L.headH, 180, 40, 0.038 * S),
                evalVinylHeadPoint(L.headH, 180, 14, 0.026 * S)
            ];
            const ridgeGeo = makeTaperedTube(ridgePts, [0.012 * S, 0.018 * S, 0.020 * S, 0.016 * S, 0.010 * S], 14, 8, {
                profile: 'd_trim', widthHint: [1, 0, 0]
            });
            const ridgeMesh = makeMesh('helm_crest_ridge', ridgeGeo, matIron);
            ridgeMesh.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(ridgeMesh);
            ridgeGeo.dispose();

            const plumePts = [
                evalVinylHeadPoint(L.headH, 0, 62, 0.072 * S),
                evalVinylHeadPoint(L.headH, 0, 86, 0.115 * S),
                evalVinylHeadPoint(L.headH, 180, 70, 0.122 * S),
                evalVinylHeadPoint(L.headH, 180, 36, 0.098 * S),
                evalVinylHeadPoint(L.headH, 180, 6, 0.068 * S)
            ];
            const plumeGeo = makeTaperedTube(plumePts, [0.018 * S, 0.044 * S, 0.048 * S, 0.038 * S, 0.016 * S], 16, 10, {
                profile: 'blade_lock', aspect: 1.55, widthHint: [1, 0, 0]
            });
            const plumeMesh = markNamedPart(makeMesh('helm_crest_plume', plumeGeo, matPlume));
            plumeMesh.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(plumeMesh);
            plumeGeo.dispose();

            const visorPivotOffset = [0, 0.038 * S, 0.036 * S];
            const visorPivot = makeBonePivot('visor_pivot', trunk.headPivot, [visorPivotOffset[0], L.headH * 0.46 + visorPivotOffset[1], visorPivotOffset[2]], {
                role: 'visor_hinge', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 0] }
            });
            const visorGeo = bakeConvexEdgeHighlight(makeHelmetVisor(L.headH, {
                ...helmCfg, visorStyle: 'tactical_armored', pivotOrigin: visorPivotOffset
            }), 0.10);
            visorPivot.add(markNamedPart(makeMesh('gladiator_visor', visorGeo, matIron)));
            visorGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.043 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        if (side === 'r') {
            const manicaUpper = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.24, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
            arm.upperAttachFrame.add(markNamedPart(makeMesh('manica_upper_r', manicaUpper, matBronze)));
            const bracerR = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.86, clearance: 0.015 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
            arm.lowerAttachFrame.add(markNamedPart(makeMesh('bracer_r', bracerR, matBronze)));
        } else {
            const bracerL = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.84, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
            arm.lowerAttachFrame.add(markNamedPart(makeMesh('bracer_l', bracerL, matLeather)));
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = makeBonePivot(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0], {
                role: 'pauldron_hinge', kind: 'skinned_bone', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.13 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.145 * S, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.145 * S), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matBronze));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (side === 'l' || pauldronsTier >= 3) {
                const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.115 * S, 0.125 * S, 0.008 * S, 2, 2.4, 0.76), 0.12);
                const galerus = makeMesh(`galerus_fin_${side}`, finGeo, matIron);
                galerus.position.set(sgn * 0.016 * S, 0.072 * S, 0);
                galerus.rotation.set(0, 0, -sgn * 0.18);
                pPivot.add(galerus);
                finGeo.dispose();
            }
        } else if (side === 'l') {
            const capGeo = makeCurvedPatch(0.11 * S, 0.115 * S, 0.018 * S, 2.6 / (0.11 * S), 1.4 / (0.115 * S), { oval: 0.75 });
            const capMesh = makeMesh('shoulder_cap_l', capGeo, matLeather);
            capMesh.rotation.set(-Math.PI * 0.5, 0, -0.38);
            capMesh.position.set(L.shoulderHalfW + 0.018 * S, trunk.toUpperTorsoY(L.shoulderLocalY + 0.048 * S), 0);
            trunk.upperTorsoHost.add(capMesh);
            capGeo.dispose();
        }
    }

    const legLimitsScale = roleProfile.limitsScale || 0.72;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSkin, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const upperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [Math.round(-42 * legLimitsScale), Math.round(32 * legLimitsScale)], z: side === 'l' ? [-10, 26] : [-26, 10] } };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.74, clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        leg.lowerAttachFrame.add(markNamedPart(makeMesh(`greave_${side}`, greaveGeo, matBronze)));

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.036 * S, 0.014 * S, 2, 2.4), 0.10);
        const kneeGuard = makeMesh(`knee_guard_${side}`, kneeGeo, matIron);
        kneeGuard.position.set(0, -0.025 * S, 0.054 * S);
        leg.lowerAttachFrame.add(kneeGuard);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matIron, hardware: matBronze }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    if (pauldronsTier >= 2) {
        buildHumanoidCape(torsoSpec, trunk, matPlume, {
            scale: S, style: 'full_cape', length: 0.64 * S, flareZ: -0.10 * S, claspMat: matBronze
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
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.52, 0.02 * S, -0.015 * S], [0.22, 0, 0.14], {
        accepts: ['weapon_melee']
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