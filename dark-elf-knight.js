// Asset: dark_elf_knight | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: Armored Dark Elf Knight (paladin_knight) | Vinyl Chibi + Hybrid Soft-Rigging
// Knobs: colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, hasCape, scale

export const meta = {
    id: 'dark_elf_knight',
    name: 'Dark Elf Knight',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'knight', 'dark_elf', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_dusk', options: ['obsidian_dusk', 'blood_moon', 'silver_eclipse'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.90, max: 1.20, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'circlet', options: ['circlet', 'combat_helm', 'hood'] },
        hasCape: { type: 'boolean', group: 'structure', default: true },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Dusk', values: { colorway: 'obsidian_dusk', accentColor: '', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'circlet', hasCape: true, scale: 1.0 } },
        compact_min: { label: 'Shadow Scout', values: { colorway: 'obsidian_dusk', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'hood', hasCape: false, scale: 0.85 } },
        grand_max: { label: 'Blood Moon Champion', values: { colorway: 'blood_moon', accentColor: '', buildWidth: 1.20, pauldronsTier: 3, headgearStyle: 'combat_helm', hasCape: true, scale: 1.20 } },
        night_or_state: { label: 'Dusk Sentinel', values: { colorway: 'obsidian_dusk', accentColor: '#FF3B6B', buildWidth: 1.02, pauldronsTier: 2, headgearStyle: 'combat_helm', hasCape: true, scale: 1.0 } },
        alt_silhouette: { label: 'Silver Eclipse', values: { colorway: 'silver_eclipse', accentColor: '#00E5FF', buildWidth: 0.96, pauldronsTier: 3, headgearStyle: 'circlet', hasCape: false, scale: 1.05 } }
    },
    relatedAssets: ['dark_elf_runeblade', 'obsidian_kite_shield', 'dusk_warhorse_mount', 'elven_shadow_citadel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, makeHelmetVisor, makeHoodShell,
        mountPivotAtLocal, makeOffsetGroup, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_dusk', 'blood_moon', 'silver_eclipse'], 'obsidian_dusk');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.20, 1.06);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['circlet', 'combat_helm', 'hood'], 'circlet');
    const hasCape = options.hasCape !== undefined ? Boolean(options.hasCape) : true;
    const S = clamp(options.scale, 0.85, 1.20, 1.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, hasCape, scale: S });

    const PALETTES = {
        obsidian_dusk: { armor: '#2E3342', cloth: '#4E2656', leather: '#302938', trim: '#B8C0D4', skin: '#9A8FA8', blush: '#B87898', hair: '#DFE4F0', gem: '#C83BFF' },
        blood_moon: { armor: '#292630', cloth: '#7D1E2E', leather: '#3B2626', trim: '#D4A24C', skin: '#A496AD', blush: '#C47A8A', hair: '#E6E2DC', gem: '#FF3B6B' },
        silver_eclipse: { armor: '#465164', cloth: '#2A3B6E', leather: '#2C323E', trim: '#CAD4E0', skin: '#9BA0B8', blush: '#A882A4', hair: '#EBF2FA', gem: '#00E5FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.obsidian_dusk;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.45 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.245 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.202 * S * buildWidth,
        upperArmLen: 0.225 * S,
        lowerArmLen: 0.215 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.046 * S
    });

    const matSkin = makeMat('mat_char_skin', 'organic_skin', { color: pal.skin, roughness: 0.45, metalness: 0.02 });
    const matBlush = makeMat('mat_char_blush', 'organic_skin', { color: pal.blush, roughness: 0.50, metalness: 0.0, transparent: true, opacity: 0.45 });
    const matHair = makeMat('mat_char_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matCloth = makeMat('mat_char_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_char_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matArmor = makeMat('mat_char_armor', 'primary_surface', { color: pal.armor, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, hdrClearcoat: 0.28 });
    const matTrim = makeMat('mat_char_trim', 'metal_hardware', { color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.38 });
    const matGem = makeMat('mat_char_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matVisor = makeMat('mat_char_visor', 'glass_clear', {
        color: '#1E2433', roughness: 0.10, metalness: 0.42,
        emissive: gemHex, emissiveIntensity: nightMode ? 0.85 : 0.14,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.14,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_dark_elf_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#1B1D29';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy + h * 0.02, w * 0.23, 0.22 * Math.PI, 1.78 * Math.PI);
        ctx.arc(cx + w * 0.08, cy + h * 0.02, w * 0.18, 1.78 * Math.PI, 0.22 * Math.PI, true);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.trim;
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.30);
        ctx.lineTo(cx + w * 0.06, cy);
        ctx.lineTo(cx, cy + h * 0.30);
        ctx.lineTo(cx - w * 0.06, cy);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.30 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_dusk;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_char_armor) matByName.mat_char_armor.color.set(p.armor);
        if (matByName.mat_char_cloth) matByName.mat_char_cloth.color.set(p.cloth);
        if (matByName.mat_char_leather) matByName.mat_char_leather.color.set(p.leather);
        if (matByName.mat_char_trim) matByName.mat_char_trim.color.set(p.trim);
        if (matByName.mat_char_skin) matByName.mat_char_skin.color.set(p.skin);
        if (matByName.mat_char_hair) matByName.mat_char_hair.color.set(p.hair);
        if (matByName.mat_char_gem) {
            matByName.mat_char_gem.color.set(g);
            setDayEmissive(matByName.mat_char_gem, g, 0.28);
            setNightEmissive(matByName.mat_char_gem, g, 1.45);
        }
        if (matByName.mat_char_visor) {
            setDayEmissive(matByName.mat_char_visor, g, 0.14);
            setNightEmissive(matByName.mat_char_visor, g, 0.85);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.070 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.032 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const surcoatGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, { clearance: 0.013 * S, thickness: 0.014 * S, hemFlare: 0.022 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_surcoat', surcoatGeo, matCloth)));
    surcoatGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(
        makeConformedGarmentShell(torsoSpec, L.torsoH * 0.45, L.torsoH * 0.94, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S }),
        0.10
    );
    const cuirassMesh = markNamedPart(makeMesh('char_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.062 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.104 * S, 0, 0.003 * S);
    const buckleFrame = makeMesh('char_belt_buckle', makeRoundedBox(0.068 * S, 0.056 * S, 0.022 * S, 0.010 * S, 2, 2.5), matTrim);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);

    const buckleGem = makeMesh('char_belt_gem', makeRoundedBox(0.026 * S, 0.030 * S, 0.016 * S, 0.006 * S, 2, 2.6), matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.008 * S);
    trunk.torsoPivot.add(buckleGem);

    const medPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.003 * S);
    const rMedallion = 0.044 * S;
    const medGeo = makeLatheProfile([[0, -0.010 * S], [rMedallion, -0.010 * S], [rMedallion * 0.94, 0.010 * S], [0, 0.010 * S]], 16);
    medGeo.rotateX(Math.PI * 0.5);
    const medMesh = markNamedPart(makeMesh('chest_medallion', medGeo, matTrim));
    medMesh.position.set(medPos[0], trunk.toUpperTorsoY(medPos[1]), medPos[2]);
    trunk.upperTorsoHost.add(medMesh);
    medGeo.dispose();
    mountSurfaceDecal('chest_crest_decal', medMesh, matCrestDecal, [rMedallion * 1.72, rMedallion * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    for (let i = 0; i < 3; i++) {
        const yBack = L.torsoH * (0.52 + i * 0.16);
        const backPt = torsoSpec.evalOuterSurfaceAt(yBack, Math.PI, 0.002 * S);
        const spW = (0.082 - i * 0.008) * S;
        const spGeo = bakeConvexEdgeHighlight(makeRoundedBox(spW, 0.048 * S, 0.026 * S, 0.009 * S, 2, 2.4, 0.88), 0.10);
        const spMesh = makeMesh(`back_spine_plate_${i + 1}`, spGeo, i === 1 ? matTrim : matArmor);
        spMesh.position.set(backPt[0], trunk.toUpperTorsoY(backPt[1]), backPt[2] - 0.004 * S);
        trunk.upperTorsoHost.add(spMesh);
        spGeo.dispose();
    }

    const baldricStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.42, 0.008 * S);
    const baldricEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.22, 0.008 * S);
    const baldricGeo = makeTorsoConformedStrap(torsoSpec, baldricStart, baldricEnd, {
        mode: 'cross_chest', clearance: 0.016 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('chest_baldric_strap', baldricGeo, matLeather)));
    baldricGeo.dispose();

    const pouchPt = torsoSpec.evalOuterSurfaceAt(0.095 * S, -Math.PI * 0.56, 0.018 * S);
    const pouchMesh = markNamedPart(makeMesh('hip_pouch_r', makeRoundedBox(0.056 * S, 0.088 * S, 0.072 * S, 0.014 * S, 2, 2.4), matLeather));
    pouchMesh.position.set(pouchPt[0], pouchPt[1] - 0.018 * S, pouchPt[2]);
    pouchMesh.rotation.set(0, -0.22, -0.10);
    trunk.torsoPivot.add(pouchMesh);
    const pouchClasp = makeMesh('hip_pouch_clasp_r', makeRoundedBox(0.018 * S, 0.022 * S, 0.026 * S, 0.004 * S, 2, 2.4), matTrim, false);
    pouchClasp.position.set(pouchPt[0] - 0.024 * S, pouchPt[1] - 0.014 * S, pouchPt[2] + 0.006 * S);
    trunk.torsoPivot.add(pouchClasp);

    const tabardGeo = makeSubdividedSheet(0.115 * S, 0.25 * S, 0.012 * S, {
        segX: 4, segY: 6, topWidthRatio: 0.84, bottomWidthRatio: 1.12, wrapCurvX: 0.9, curveZ: 0.022 * S, centered: false
    });
    const tabardMesh = markNamedPart(makeMesh('front_tabard', tabardGeo, matCloth));
    tabardMesh.position.set(0, 0.068 * S, bucklePos[2] - 0.006 * S);
    trunk.torsoPivot.add(tabardMesh);
    tabardGeo.dispose();

    const tabardTrim = makeMesh('front_tabard_trim', makeRoundedBox(0.118 * S, 0.022 * S, 0.018 * S, 0.005 * S, 2, 2.4), matTrim);
    tabardTrim.position.set(0, 0.068 * S - 0.235 * S, bucklePos[2] + 0.014 * S);
    trunk.torsoPivot.add(tabardTrim);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hipPt = torsoSpec.evalOuterSurfaceAt(0.058 * S, sgn * Math.PI * 0.42, 0.006 * S);
        const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.11 * S, 0.145 * S, 0.016 * S, 2.2 / Math.max(0.06, 0.11 * S), 0.7 / Math.max(0.06, 0.145 * S), { oval: 0.55 }), 0.10);
        const tassetMesh = makeMesh(`hip_tasset_${side}`, tassetGeo, matArmor);
        tassetMesh.position.set(hipPt[0] + sgn * 0.006 * S, hipPt[1] - 0.052 * S, hipPt[2] + 0.014 * S);
        tassetMesh.rotation.set(0.12, sgn * Math.PI * 0.42, sgn * 0.18);
        trunk.hipsPivot.add(tassetMesh);
        tassetGeo.dispose();
    }
    const leftFauldPt = torsoSpec.evalOuterSurfaceAt(0.022 * S, Math.PI * 0.48, 0.010 * S);
    const leftFauld = makeMesh('hip_fauld_l_extra', makeCurvedPatch(0.092 * S, 0.115 * S, 0.014 * S, 2.0 / Math.max(0.06, 0.092 * S), 0.6 / Math.max(0.06, 0.115 * S), { oval: 0.6 }), matTrim);
    leftFauld.position.set(leftFauldPt[0] + 0.014 * S, leftFauldPt[1] - 0.125 * S, leftFauldPt[2] + 0.008 * S);
    leftFauld.rotation.set(0.08, Math.PI * 0.48, 0.24);
    trunk.hipsPivot.add(leftFauld);

    const gorgetGeo = makeLatheProfile([
        [0, 0], [0.108 * S, 0], [0.102 * S, 0.022 * S], [0.082 * S, 0.052 * S], [0.072 * S, 0.056 * S], [0, 0.056 * S]
    ], 18, [1.08, 1.0, 1.0]);
    const gorgetMesh = markNamedPart(makeMesh('neck_gorget', gorgetGeo, matTrim));
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.028 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.12 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.016 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earRoot = evalVinylHeadPoint(L.headH, sgn * 88, -2, -0.014 * S);
        const earPts = [
            [earRoot[0], headCenterY + earRoot[1], earRoot[2]],
            [earRoot[0] + sgn * 0.055 * S, headCenterY + earRoot[1] + 0.018 * S, earRoot[2] - 0.022 * S],
            [earRoot[0] + sgn * 0.118 * S, headCenterY + earRoot[1] + 0.052 * S, earRoot[2] - 0.054 * S],
            [earRoot[0] + sgn * 0.162 * S, headCenterY + earRoot[1] + 0.086 * S, earRoot[2] - 0.084 * S]
        ];
        const earGeo = makeTaperedTube(earPts, [0.026 * S, 0.022 * S, 0.014 * S, 0.004 * S], 10, 8, {
            profile: 'blade_lock', aspect: 0.55, widthHint: [0, 1, 0]
        });
        trunk.headPivot.add(markNamedPart(makeMesh(`elf_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();
    }
    const earRingPos = evalVinylHeadPoint(L.headH, 88, -2, 0.062 * S);
    const rEarRing = 0.017 * S;
    const earCuff = makeMesh('elf_ear_cuff_l', new THREE.TorusGeometry(rEarRing, 0.0045 * S, 8, 12), matTrim, false);
    earCuff.position.set(earRingPos[0] + 0.016 * S, headCenterY + earRingPos[1] + 0.028 * S, earRingPos[2] - 0.030 * S);
    earCuff.rotation.set(0.35, 0.45, -0.40);
    trunk.headPivot.add(earCuff);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.036 * S, 0.016 * S, 0.008 * S, 0.004 * S, 2, 2.2);
        const blushMesh = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: 0.002 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        hasAhoge: false, underHelmet: headgearStyle !== 'circlet'
    });
    hair.group.position.set(0, headCenterY, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'circlet') {
        const bandPts = [];
        for (let i = 0; i <= 12; i++) {
            const az = -150 + (300 * i) / 12;
            const el = 20 + Math.cos((az * Math.PI) / 180) * 6;
            const pt = evalVinylHeadPoint(L.headH, az, el, 0.018 * S);
            bandPts.push([pt[0], headCenterY + pt[1], pt[2]]);
        }
        const circletGeo = makeTaperedTube(bandPts, 0.011 * S, 20, 8, { profile: 'd_trim', aspect: 1.35, normalHint: [0, 1, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('elven_circlet_band', circletGeo, matTrim)));
        circletGeo.dispose();

        const crestPt = evalVinylHeadPoint(L.headH, 0, 29, 0.022 * S);
        const crestMesh = makeMesh('elven_circlet_crest', makeRoundedBox(0.044 * S, 0.056 * S, 0.016 * S, 0.006 * S, 2, 2.5, 0.72), matTrim);
        crestMesh.position.set(crestPt[0], headCenterY + crestPt[1] + 0.016 * S, crestPt[2]);
        trunk.headPivot.add(crestMesh);

        const circletGem = makeMesh('elven_circlet_gem', makeRoundedBox(0.020 * S, 0.030 * S, 0.016 * S, 0.005 * S, 2, 2.6), matGem, false);
        circletGem.position.set(crestPt[0], headCenterY + crestPt[1] + 0.014 * S, crestPt[2] + 0.007 * S);
        trunk.headPivot.add(circletGem);
    } else if (headgearStyle === 'combat_helm') {
        const helmCfg = {
            style: 'combat_helm',
            faceOpenHalfWDeg: 52,
            faceTopElevDeg: 26,
            faceBotElevDeg: -24,
            crownRidge: 0.020 * S,
            browPeak: 0.016 * S,
            napeFlare: 0.018 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('knight_combat_helm', helmGeo, matArmor));
        helmMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorPivotRel = [0, 0.036 * S, 0.012 * S];
        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [
            visorPivotRel[0], headCenterY + visorPivotRel[1], visorPivotRel[2]
        ], { role: 'helmet_visor', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-48, 0] } });
        const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', { rot: [-0.06, 0, 0] });
        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle', pivotOrigin: visorPivotRel });
        visorOffset.add(markNamedPart(makeMesh('knight_helm_visor', visorGeo, matVisor)));
        visorGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const finBase = evalVinylHeadPoint(L.headH, sgn * 72, 24, 0.028 * S);
            const finPts = [
                [finBase[0], headCenterY + finBase[1], finBase[2]],
                [finBase[0] + sgn * 0.045 * S, headCenterY + finBase[1] + 0.058 * S, finBase[2] - 0.055 * S],
                [finBase[0] + sgn * 0.072 * S, headCenterY + finBase[1] + 0.115 * S, finBase[2] - 0.115 * S]
            ];
            const finGeo = makeTaperedTube(finPts, [0.016 * S, 0.013 * S, 0.004 * S], 10, 6, { profile: 'blade_lock', aspect: 0.45, widthHint: [0, 1, 0] });
            trunk.headPivot.add(makeMesh(`helm_winglet_${side}`, finGeo, matTrim));
            finGeo.dispose();
        }
    } else {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'assassin_cowl', faceOpenHalfWDeg: 56, faceTopElevDeg: 32, faceBotElevDeg: -30, browPeak: 0.020 * S, tailLength: 0.14 * S
        });
        const hoodMesh = markNamedPart(makeMesh('knight_shadow_hood', hoodGeo, matCloth));
        hoodMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const broochPt = evalVinylHeadPoint(L.headH, 0, 36, 0.036 * S);
        const hoodBrooch = makeMesh('hood_brow_gem', makeRoundedBox(0.026 * S, 0.026 * S, 0.016 * S, 0.006 * S, 2, 2.5), matGem, false);
        hoodBrooch.position.set(broochPt[0], headCenterY + broochPt[1], broochPt[2]);
        trunk.headPivot.add(hoodBrooch);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matArmor, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.043 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const rerebraceGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.22, yEndFrac: 0.78, clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        arm.upperAttachFrame.add(makeMesh(`rerebrace_${side}`, rerebraceGeo, matLeather));
        rerebraceGeo.dispose();

        const couterGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.068 * S, 0.072 * S, 0.014 * S, 3.2 / Math.max(0.05, 0.068 * S), 2.0 / Math.max(0.05, 0.072 * S), { oval: 0.8 }), 0.12);
        const couter = makeMesh(`elbow_couter_${side}`, couterGeo, matTrim);
        couter.position.set(sgn * 0.016 * S, 0, -0.046 * S);
        couter.rotation.set(0, Math.PI + sgn * 0.28, 0);
        arm.lowerAttachFrame.add(couter);
        couterGeo.dispose();

        const vambraceGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.84, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S }), 0.10);
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`vambrace_${side}`, vambraceGeo, matArmor)));
        vambraceGeo.dispose();

        const cuffTrimGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.10, yEndFrac: 0.24, clearance: 0.020 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`vambrace_trim_${side}`, cuffTrimGeo, matTrim));
        cuffTrimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matArmor, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capGeo = makeCurvedPatch(0.115 * S, 0.115 * S, 0.018 * S, 2.8 / Math.max(0.05, 0.115 * S), 1.5 / Math.max(0.05, 0.115 * S), { oval: 0.78 });
            const capMesh = makeMesh(`shoulder_guard_${side}`, capGeo, matArmor);
            capMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.45);
            capMesh.position.set(sgn * (L.shoulderHalfW + 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S), 0);
            trunk.upperTorsoHost.add(capMesh);
            capGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 45] } : { z: [-45, 10] }
            });
            const pW = (0.135 + (pauldronsTier - 2) * 0.025) * S;
            const pH = (0.145 + (pauldronsTier - 2) * 0.020) * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.022 * S, 2.7 / Math.max(0.06, pW), 1.4 / Math.max(0.06, pH), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.36), 0.026 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrim = makeMesh(`pauldron_trim_${side}`, makeRoundedBox(0.022 * S, 0.024 * S, pH * 0.78, 0.006 * S, 2, 2.4), matTrim);
            pTrim.position.set(sgn * (pW * 0.68), 0.008 * S, 0);
            pTrim.rotation.set(0, 0, -sgn * 0.42);
            pPivot.add(pTrim);

            const pGem = makeMesh(`pauldron_gem_${side}`, makeRoundedBox(0.020 * S, 0.024 * S, 0.022 * S, 0.005 * S, 2, 2.5), matGem, false);
            pGem.position.set(sgn * (pW * 0.42), 0.044 * S, 0.024 * S);
            pPivot.add(pGem);

            if (pauldronsTier >= 3) {
                const finPts = [
                    [sgn * 0.024 * S, 0.036 * S, 0],
                    [sgn * 0.078 * S, 0.095 * S, -0.012 * S],
                    [sgn * 0.132 * S, 0.145 * S, -0.028 * S]
                ];
                const finGeo = makeTaperedTube(finPts, [0.022 * S, 0.016 * S, 0.005 * S], 10, 6, { profile: 'blade_lock', aspect: 0.48, widthHint: [0, 0, 1] });
                pPivot.add(makeMesh(`pauldron_wing_${side}`, finGeo, matTrim));
                finGeo.dispose();
            }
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
            limitsDeg: { x: [-26, 26], y: [-18, 18], z: side === 'l' ? [-12, 24] : [-24, 12] }
        };
        registerJoint(leg.upperBone, legUpperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const cuisseGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.20, yEndFrac: 0.80, clearance: 0.013 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        leg.upperAttachFrame.add(makeMesh(`cuisse_${side}`, cuisseGeo, matArmor));
        cuisseGeo.dispose();

        const poleynGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.088 * S, 0.096 * S, 0.018 * S, 3.0 / Math.max(0.05, 0.088 * S), 1.8 / Math.max(0.05, 0.096 * S), { oval: 0.72 }), 0.12);
        const poleyn = markNamedPart(makeMesh(`knee_poleyn_${side}`, poleynGeo, matTrim));
        poleyn.position.set(0, 0.004 * S, 0.062 * S);
        leg.lowerAttachFrame.add(poleyn);
        poleynGeo.dispose();

        const greaveGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.82, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.008 * S }), 0.10);
        leg.lowerAttachFrame.add(markNamedPart(makeMesh(`greave_${side}`, greaveGeo, matArmor)));
        greaveGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matArmor, sole: matLeather, hardware: matTrim
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    if (hasCape) {
        buildHumanoidCape(torsoSpec, trunk, matCloth, {
            scale: S, style: 'full_cape', length: 0.72 * S, topWidth: 0.34 * S * buildWidth,
            flareZ: -0.11 * S, pleatAmp: 0.014 * S, pleatCount: 4, claspMat: matTrim, shoulderStrap: true
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.hipSpreadX + 0.115 * S, 0.03 * S, -0.02 * S], [0.22, Math.PI * 0.5, 0], {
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