// Asset: street_samurai | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Cyber-Ronin with Armored Tech-Haori, Modular Pauldrons & Headgear
// Rig: biped_humanoid (11-joint / 15-joint unified skeleton + skinned coattail + visor hinge)

export const meta = {
    id: 'street_samurai',
    name: 'Street Samurai',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'cyberpunk', 'samurai', 'street', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neon_ronin', options: ['neon_ronin', 'crimson_shogun', 'ghost_chrome'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.18, step: 0.07 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'cyber_visor', options: ['cyber_visor', 'oni_helm', 'topknot_bare'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Neon Ronin', values: { colorway: 'neon_ronin', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'cyber_visor', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Street Runner', values: { colorway: 'ghost_chrome', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'topknot_bare', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Shogun', values: { colorway: 'crimson_shogun', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'oni_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Midnight Neon', values: { colorway: 'neon_ronin', accentColor: '#FF3B6B', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'oni_helm', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Chrome Ronin', values: { colorway: 'ghost_chrome', accentColor: '#00E5FF', buildWidth: 0.97, pauldronsTier: 3, headgearStyle: 'cyber_visor', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['neon_cyber_katana', 'cyber_oni_mask', 'neon_ramen_stall', 'cyberpunk_hover_bike'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead, mountPivotAtLocal, makeBonePivot,
        makeHelmetShell, makeHelmetVisor, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle, evalVinylHeadPoint,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, bindAutoSkinByAxis,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neon_ronin', 'crimson_shogun', 'ghost_chrome'], 'neon_ronin');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.18, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['cyber_visor', 'oni_helm', 'topknot_bare'], 'cyber_visor');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        neon_ronin: { jacket: '#262B36', under: '#3A414E', leather: '#4E3228', armor: '#B8C4D0', brass: '#D4A24C', skin: '#F4C6A8', hair: '#232734', neon: '#00E5FF' },
        crimson_shogun: { jacket: '#8F2838', under: '#2A2E38', leather: '#3F2A22', armor: '#3A414A', brass: '#E2B24E', skin: '#F2C1A0', hair: '#1F222C', neon: '#FF9E2C' },
        ghost_chrome: { jacket: '#DCE3EC', under: '#343B46', leather: '#2E333B', armor: '#6A7484', brass: '#B8C4D0', skin: '#F0C4A8', hair: '#2A3140', neon: '#FF3B6B' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.neon_ronin;
    const neonHex = resolveHex(accentColor, pal.neon);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.345 * S * buildWidth, torsoD: 0.242 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.096 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_char_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matJacket = makeMat('mat_char_jacket', 'cloth_accent', { color: pal.jacket, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matUnder = makeMat('mat_char_under', 'primary_surface', { color: pal.under, roughness: 0.76, metalness: 0.04, microKind: 'carbon_weave' });
    const matLeather = makeMat('mat_char_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matArmor = makeMat('mat_char_armor', 'metal_hardware', { color: pal.armor, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35, microKind: 'panel_lines' });
    const matBrass = makeMat('mat_char_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matHair = makeMat('mat_char_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matVisor = makeMat('mat_char_visor', 'glass_clear', { color: '#1B2A38', roughness: 0.10, metalness: 0.25, transparent: true, opacity: 0.78, depthWrite: false });
    const matNeon = makeMat('mat_char_neon', 'emissive_core', {
        color: neonHex, roughness: 0.14, metalness: 0.10,
        emissive: neonHex, emissiveIntensity: nightMode ? 1.40 : 0.30,
        dayEmissive: neonHex, dayEmissiveIntensity: 0.30, nightEmissive: neonHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const matBackDecal = makeCanvasDecal('mat_back_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'cyber_hex', { bgColor: '#161A22', primaryColor: pal.brass, accentColor: neonHex, transparentBg: true });
        ctx.strokeStyle = neonHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        ctx.font = `bold ${Math.round(h * 0.26)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RONIN', w * 0.5, h * 0.52, w * 0.62);
    }, { size: 512, roughness: 0.32, metalness: 0.15, emissive: neonHex, emissiveIntensity: nightMode ? 0.65 : 0.12, dayEmissive: neonHex, dayEmissiveIntensity: 0.12, nightEmissive: neonHex, nightEmissiveIntensity: 0.65, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neon_ronin;
        const n = rHex(applied.accentColor, p.neon);
        if (matByName.mat_char_jacket) matByName.mat_char_jacket.color.set(p.jacket);
        if (matByName.mat_char_under) matByName.mat_char_under.color.set(p.under);
        if (matByName.mat_char_leather) matByName.mat_char_leather.color.set(p.leather);
        if (matByName.mat_char_armor) matByName.mat_char_armor.color.set(p.armor);
        if (matByName.mat_char_brass) matByName.mat_char_brass.color.set(p.brass);
        if (matByName.mat_char_hair) matByName.mat_char_hair.color.set(p.hair);
        if (matByName.mat_char_neon) {
            matByName.mat_char_neon.color.set(n);
            setDayEmissive(matByName.mat_char_neon, n, 0.30);
            setNightEmissive(matByName.mat_char_neon, n, 1.40);
        }
        if (matByName.mat_back_crest) {
            setDayEmissive(matByName.mat_back_crest, n, 0.12);
            setNightEmissive(matByName.mat_back_crest, n, 0.65);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.205 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matUnder);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    trunk.torsoPivot.add(markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matUnder)));

    const haoriGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 28, lapelFlare: 0.016 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('tech_haori', haoriGeo, matJacket)));
    haoriGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.50, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('chest_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const obiGeo = makeConformedGarmentShell(torsoSpec, 0.045 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('obi_sash', obiGeo, matLeather)));
    obiGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.092 * S, 0, 0.003 * S);
    const obiBuckle = makeMesh('obi_buckle', makeRoundedBox(0.064 * S, 0.052 * S, 0.024 * S, 0.008 * S, 2, 2.5), matBrass);
    obiBuckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(obiBuckle);

    const obiCore = makeMesh('obi_neon_core', makeRoundedBox(0.032 * S, 0.020 * S, 0.010 * S, 0.003 * S, 2, 2.4), matNeon, false);
    obiCore.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.011 * S);
    trunk.torsoPivot.add(obiCore);

    const collarGeo = makeLatheProfile([
        [0.068 * S, 0], [0.088 * S, 0], [0.104 * S, 0.068 * S], [0.084 * S, 0.072 * S], [0.068 * S, 0]
    ], 18);
    const techCollar = makeMesh('tech_collar', collarGeo, matJacket);
    techCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), -0.006 * S);
    trunk.upperTorsoHost.add(techCollar);
    collarGeo.dispose();

    const collarRimGeo = makeLatheProfile([
        [0.094 * S, 0], [0.107 * S, 0], [0.108 * S, 0.012 * S], [0.094 * S, 0.012 * S], [0.094 * S, 0]
    ], 18);
    const collarRim = makeMesh('collar_neon_rim', collarRimGeo, matNeon, false);
    collarRim.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.044 * S), -0.006 * S);
    trunk.upperTorsoHost.add(collarRim);
    collarRimGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.55, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.15, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.018 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(makeMesh('chest_bandolier', bandolierGeo, matLeather));
    bandolierGeo.dispose();

    for (let i = 0; i < 2; i++) {
        const pPos = torsoSpec.evalOuterSurfaceAt(0.24 * S + i * 0.075 * S, 0.28 - i * 0.14, 0.010 * S);
        const pouch = makeMesh(`chest_pouch_${i + 1}`, makeRoundedBox(0.044 * S, 0.056 * S, 0.028 * S, 0.008 * S, 2, 2.4), matArmor);
        pouch.position.set(pPos[0], pPos[1], pPos[2]);
        pouch.rotation.set(0, 0.25 - i * 0.12, -0.35);
        trunk.torsoPivot.add(pouch);
    }

    const sheathFrog = makeMesh('hip_sheath_frog', makeRoundedBox(0.036 * S, 0.078 * S, 0.052 * S, 0.008 * S, 2, 2.4), matLeather);
    sheathFrog.position.set(pelvisW * 0.50 + 0.012 * S, 0.035 * S, -0.025 * S);
    sheathFrog.rotation.set(0.32, 0, -0.18);
    trunk.hipsPivot.add(sheathFrog);

    const dorsalY = trunk.toUpperTorsoY(L.torsoH * 0.58);
    const dorsalZ = -(L.torsoD * 0.50 + 0.032 * S);
    const dorsalPack = markNamedPart(makeMesh('dorsal_pack_base', makeRoundedBox(0.17 * S, 0.21 * S, 0.076 * S, 0.018 * S, 2, 2.5, 0.92), matArmor));
    dorsalPack.position.set(0, dorsalY, dorsalZ);
    trunk.upperTorsoHost.add(dorsalPack);

    for (const sgn of [-1, 1]) {
        const vent = makeMesh(`dorsal_pack_vent_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.038 * S, 0.13 * S, 0.042 * S, 0.008 * S, 2, 2.4), matUnder);
        vent.position.set(sgn * 0.068 * S, dorsalY - 0.012 * S, dorsalZ - 0.028 * S);
        trunk.upperTorsoHost.add(vent);
    }
    const dorsalNeon = makeMesh('dorsal_neon_strip', makeRoundedBox(0.018 * S, 0.14 * S, 0.014 * S, 0.004 * S, 2, 2.4), matNeon, false);
    dorsalNeon.position.set(0, dorsalY, dorsalZ - 0.036 * S);
    trunk.upperTorsoHost.add(dorsalNeon);

    mountSurfaceDecal('dorsal_crest_decal', dorsalPack, matBackDecal, [0.11 * S, 0.11 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    const coattailPivot = makeBonePivot('coattail_pivot', trunk.hipsPivot, [0, 0.05 * S, -(pelvisD * 0.5 + 0.014 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 42], z: [-18, 18] }
    });
    const coattailGeo = makeSubdividedSheet(0.24 * S * buildWidth, 0.34 * S, 0.010 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.85, bottomWidthRatio: 1.18, curveZ: -0.045 * S, wrapCurvX: 1.15, centered: false
    });
    const coattailRig = bindAutoSkinByAxis('coattail_back', coattailGeo, matJacket, {
        boneCount: 3, bonePrefix: 'coattail', axis: 'y', invert: true, pinRoot: true, parent: coattailPivot
    });
    coattailRig.mesh.receiveShadow = false;
    coattailGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: neonHex, pupilShape: 'round', highlightStyle: 'anime_dual', showLash: true, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    if (headgearStyle === 'oni_helm') {
        const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        underHair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(underHair.group);

        const helmCfg = {
            style: 'combat_helm', faceOpenHalfWDeg: 56, faceTopElevDeg: 26, faceBotElevDeg: -20,
            browPeak: 0.018 * S, napeFlare: 0.026 * S, crownRidge: 0.012 * S
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('kabuto_helm', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [0, L.headH * 0.46 + 0.04 * S, 0.02 * S], {
            role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 0] }
        });
        const helmVisorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle', pivotOrigin: [0, 0.04 * S, 0.02 * S] });
        visorPivot.add(markNamedPart(makeMesh('kabuto_visor', helmVisorGeo, matVisor)));
        helmVisorGeo.dispose();

        for (const sgn of [-1, 1]) {
            const crestPts = [
                [0, L.headH * 0.46 + 0.13 * S, 0.195 * S],
                [sgn * 0.068 * S, L.headH * 0.46 + 0.21 * S, 0.205 * S],
                [sgn * 0.135 * S, L.headH * 0.46 + 0.29 * S, 0.175 * S]
            ];
            const crestGeo = makeTaperedTube(crestPts, [0.014 * S, 0.011 * S, 0.004 * S], 10, 8, { profile: 'blade_lock', widthHint: [0, 0, 1] });
            trunk.headPivot.add(makeMesh(`maedate_horn_${sgn > 0 ? 'l' : 'r'}`, crestGeo, matBrass));
            crestGeo.dispose();

            const earPt = evalVinylHeadPoint(L.headH, sgn * 88, -8, 0.028 * S);
            const wing = makeMesh(`kabuto_wing_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.022 * S, 0.095 * S, 0.078 * S, 0.006 * S, 2, 2.4), matArmor);
            wing.position.set(earPt[0], L.headH * 0.46 + earPt[1], earPt[2]);
            wing.rotation.set(0, sgn * 0.22, -sgn * 0.18);
            trunk.headPivot.add(wing);
        }
    } else {
        const topknot = buildStylizedHairstyle(L.headH, 'topknot', matHair, { claspMat: matBrass, hasTail: true });
        topknot.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(topknot.group);

        for (const sgn of [-1, 1]) {
            const earPt = evalVinylHeadPoint(L.headH, sgn * 90, -2, 0.012 * S);
            const comm = makeMesh(`ear_comm_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, 0.056 * S, 0.044 * S, 0.007 * S, 2, 2.4), matArmor);
            comm.position.set(earPt[0], L.headH * 0.46 + earPt[1], earPt[2]);
            trunk.headPivot.add(comm);

            const commLed = makeMesh(`ear_comm_led_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.008 * S, 0.026 * S, 0.010 * S, 0.002 * S, 2, 2.2), matNeon, false);
            commLed.position.set(earPt[0] + sgn * 0.012 * S, L.headH * 0.46 + earPt[1], earPt[2] + 0.008 * S);
            trunk.headPivot.add(commLed);
        }

        if (headgearStyle === 'cyber_visor') {
            const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [0, L.headH * 0.46 + 0.04 * S, 0.02 * S], {
                role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 0] }
            });
            const goggleGeo = makeHelmetVisor(L.headH, {
                visorStyle: 'combat_goggle', faceOpenHalfWDeg: 64, faceTopElevDeg: 20, faceBotElevDeg: -14,
                pivotOrigin: [0, 0.04 * S, 0.02 * S]
            });
            visorPivot.add(markNamedPart(makeMesh('cyber_visor_lens', goggleGeo, matVisor)));
            goggleGeo.dispose();

            for (const sgn of [-1, 1]) {
                const tPt = evalVinylHeadPoint(L.headH, sgn * 66, 2, 0.020 * S);
                const emitter = makeMesh(`visor_emitter_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * S, 0.032 * S, 0.036 * S, 0.005 * S, 2, 2.4), matNeon, false);
                emitter.position.set(tPt[0], tPt[1] - 0.04 * S, tPt[2] - 0.02 * S);
                visorPivot.add(emitter);
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const isCyberArm = side === 'r';
        const arm = makeSkinnedLimb(`arm_${side}`, isCyberArm ? matArmor : matJacket, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const upperBandGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.42, yEndFrac: 0.66, clearance: 0.012 * S, flareTop: 0.005 * S, flareBot: 0.005 * S });
        arm.upperAttachFrame.add(makeMesh(`upper_band_${side}`, upperBandGeo, isCyberArm ? matNeon : matLeather));
        upperBandGeo.dispose();

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, cuffGeo, isCyberArm ? matUnder : matArmor));
        cuffGeo.dispose();

        const kotePlate = makeMesh(`kote_plate_${side}`, makeRoundedBox(0.024 * S, 0.11 * S, 0.046 * S, 0.006 * S, 2, 2.4), isCyberArm ? matBrass : matArmor);
        kotePlate.position.set(sgn * 0.048 * S, -L.lowerArmLen * 0.46, 0);
        arm.lowerAttachFrame.add(kotePlate);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, isCyberArm ? matArmor : matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const cap = makeMesh(`shoulder_cap_${side}`, makeRoundedBox(0.088 * S, 0.042 * S, 0.092 * S, 0.014 * S, 2, 2.4), matArmor);
            cap.position.set(sgn * 0.016 * S, 0.012 * S, 0);
            arm.upperAttachFrame.add(cap);
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const tiers = pauldronsTier === 3 ? 3 : 2;
            for (let t = 0; t < tiers; t++) {
                const pW = (0.115 + t * 0.014) * S;
                const pH = 0.072 * S;
                const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.018 * S, 2.4 / Math.max(0.05, pW), 1.2 / Math.max(0.05, pH), { oval: 0.45 }), 0.12);
                const pMesh = makeMesh(`sode_plate_${side}_${t + 1}`, pGeo, t === 0 ? matArmor : (t === 1 ? matJacket : matBrass));
                pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * (0.36 + t * 0.10));
                pMesh.position.set(sgn * (0.042 * S + t * 0.014 * S), 0.024 * S - t * 0.044 * S, 0);
                pPivot.add(pMesh);
                pGeo.dispose();
            }
            if (pauldronsTier === 3) {
                const pNeon = makeMesh(`pauldron_neon_${side}`, makeRoundedBox(0.016 * S, 0.014 * S, 0.086 * S, 0.003 * S, 2, 2.4), matNeon, false);
                pNeon.position.set(sgn * 0.068 * S, 0.038 * S, 0);
                pPivot.add(pNeon);
            }
        }
    }

    let legRRef = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matUnder, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.070 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        if (side === 'r') legRRef = leg;
        const limScale = roleProfile.limitsScale ?? 1.0;
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [Math.round(-45 * limScale), Math.round(45 * limScale)], z: side === 'l' ? [-12, 35] : [-35, 12] }
        });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.082 * S, 0.088 * S, 0.018 * S, 3.2, 2.2, { oval: 0.65 }), 0.12);
        const kneePad = makeMesh(`suneate_knee_${side}`, kneeGeo, matArmor);
        kneePad.position.set(0, -0.025 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        if (side === 'r') {
            const holster = makeMesh('thigh_holster_mesh', makeRoundedBox(0.036 * S, 0.11 * S, 0.064 * S, 0.008 * S, 2, 2.4), matLeather);
            holster.position.set(-0.072 * S, -L.upperLegLen * 0.45, 0.008 * S);
            leg.upperAttachFrame.add(holster);
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matUnder, hardware: matArmor
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.62), -(L.torsoD * 0.50 + 0.072 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.50 + 0.026 * S, 0.035 * S, -0.025 * S], [0.32, 0, 0], {
        accepts: ['weapon_melee']
    });
    if (legRRef) {
        addSocket('thigh_holster_r', legRRef.upperBone, [-0.084 * S, -L.upperLegLen * 0.45, 0.008 * S], [0, -Math.PI * 0.5, 0], {
            accepts: ['weapon_ranged', 'weapon_melee']
        });
    }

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