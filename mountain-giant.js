// Asset: mountain_giant | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Pivot: bottom-center

export const meta = {
    id: 'mountain_giant',
    name: 'Mountain Giant',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'giant', 'monster', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_hill', options: ['granite_hill', 'frost_jotun', 'ember_titan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.22, min: 1.08, max: 1.36, step: 0.07 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'wild_mane', options: ['wild_mane', 'iron_brow', 'horned_helm'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Granite Hill Giant', values: { colorway: 'granite_hill', accentColor: '', buildWidth: 1.22, pauldronsTier: 2, headgearStyle: 'wild_mane', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Crag Giant', values: { colorway: 'granite_hill', accentColor: '', buildWidth: 1.08, pauldronsTier: 1, headgearStyle: 'wild_mane', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Ember War Titan', values: { colorway: 'ember_titan', accentColor: '', buildWidth: 1.36, pauldronsTier: 3, headgearStyle: 'horned_helm', nightMode: false, scale: 1.3 } },
        night_or_state: { label: 'Frost Jotun', values: { colorway: 'frost_jotun', accentColor: '#00E5FF', buildWidth: 1.22, pauldronsTier: 2, headgearStyle: 'iron_brow', nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Horned Glacier Lord', values: { colorway: 'frost_jotun', accentColor: '#FF9E2C', buildWidth: 1.15, pauldronsTier: 3, headgearStyle: 'horned_helm', nightMode: false, scale: 1.1 } }
    },
    relatedAssets: ['giant_stone_greatclub', 'giant_runestone_buckler', 'nordic_bone_horn', 'highland_monolith_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeBeveledExtrude,
        makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeVinylHead, makeHelmetShell, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle, evalVinylHeadPoint,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_hill', 'frost_jotun', 'ember_titan'], 'granite_hill');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.08, 1.36, 1.22);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['wild_mane', 'iron_brow', 'horned_helm'], 'wild_mane');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.3, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        granite_hill: { skin: '#A69586', pelt: '#5B4636', leather: '#4C3322', stone: '#767E88', iron: '#3E454E', brass: '#D4A24C', hair: '#322924', horn: '#E2D4B7', rune: '#FF9E2C', eye: '#D9822B' },
        frost_jotun: { skin: '#9AB8CC', pelt: '#3A4A5C', leather: '#2E3440', stone: '#8FA3B5', iron: '#4B5766', brass: '#C7D3DF', hair: '#DCE7F2', horn: '#EAE4D8', rune: '#00E5FF', eye: '#38BDF8' },
        ember_titan: { skin: '#6E5A54', pelt: '#4A2C2A', leather: '#3A231E', stone: '#524D54', iron: '#353942', brass: '#D98A36', hair: '#262326', horn: '#D8C7A8', rune: '#FF4D2E', eye: '#FF6B35' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, roleHint: 'orc_monster' });
    const pal = PALETTES[colorway] || PALETTES.granite_hill;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S,
        headH: 0.41 * S, headRx: 0.215 * S, headRz: 0.20 * S,
        torsoH: 0.45 * S, torsoW: 0.36 * S * buildWidth, torsoD: 0.26 * S,
        hipY: 0.67 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.19 * S, neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S, shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.23 * S, lowerArmLen: 0.22 * S,
        hipSpreadX: 0.105 * S * buildWidth, upperLegLen: 0.31 * S, lowerLegLen: 0.31 * S, soleH: 0.048 * S,
        backSlabW: 0.24 * S, backSlabH: 0.30 * S, backSlabD: 0.056 * S
    });

    const matSkin = makeMat('mat_giant_skin', 'organic_skin', { color: pal.skin, roughness: 0.48, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matPelt = makeMat('mat_giant_pelt', 'cloth_accent', { color: pal.pelt, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_giant_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matStone = makeMat('mat_giant_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matIron = makeMat('mat_giant_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.22 });
    const matBrass = makeMat('mat_giant_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_giant_hair', 'primary_surface', { color: pal.hair, roughness: 0.50, metalness: 0.04, aoBottom: 0.72 });
    const matHorn = makeMat('mat_giant_horn', 'secondary_trim', { color: pal.horn, roughness: 0.56, metalness: 0.02, microKind: 'horn_bone' });
    const matRune = makeMat('mat_giant_rune', 'emissive_core', {
        color: runeHex, roughness: 0.14, metalness: 0.12,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.25, nightEmissive: runeHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_giant_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.42;
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = w * 0.055;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.74);
        ctx.lineTo(cx, cy + rOuter * 0.74);
        ctx.moveTo(cx - rOuter * 0.42, cy - rOuter * 0.26);
        ctx.lineTo(cx, cy - rOuter * 0.68);
        ctx.lineTo(cx + rOuter * 0.42, cy - rOuter * 0.26);
        ctx.moveTo(cx - rOuter * 0.38, cy + rOuter * 0.30);
        ctx.lineTo(cx + rOuter * 0.38, cy - rOuter * 0.08);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.10,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.15 : 0.20,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.20, nightEmissive: runeHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_hill;
        const g = rHex(applied.accentColor, p.rune);
        if (matByName.mat_giant_skin) matByName.mat_giant_skin.color.set(p.skin);
        if (matByName.mat_giant_pelt) matByName.mat_giant_pelt.color.set(p.pelt);
        if (matByName.mat_giant_leather) matByName.mat_giant_leather.color.set(p.leather);
        if (matByName.mat_giant_stone) matByName.mat_giant_stone.color.set(p.stone);
        if (matByName.mat_giant_iron) matByName.mat_giant_iron.color.set(p.iron);
        if (matByName.mat_giant_brass) matByName.mat_giant_brass.color.set(p.brass);
        if (matByName.mat_giant_hair) matByName.mat_giant_hair.color.set(p.hair);
        if (matByName.mat_giant_horn) matByName.mat_giant_horn.color.set(p.horn);
        if (matByName.mat_giant_rune) {
            matByName.mat_giant_rune.color.set(g);
            setDayEmissive(matByName.mat_giant_rune, g, 0.25);
            setNightEmissive(matByName.mat_giant_rune, g, 1.35);
        }
        if (matByName.mat_giant_rune_decal) {
            setDayEmissive(matByName.mat_giant_rune_decal, g, 0.20);
            setNightEmissive(matByName.mat_giant_rune_decal, g, 1.15);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.078 * S * 1.32);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.22 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.16 * S, pelvisD, 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const loinFrontGeo = makeRoundedBox(0.15 * S * buildWidth, 0.19 * S, 0.032 * S, 0.012 * S, 2, 2.3, 0.82);
    const loinFront = makeMesh('loincloth_front', loinFrontGeo, matPelt);
    loinFront.position.set(0, -0.05 * S, pelvisD * 0.48 + 0.008 * S);
    loinFront.rotation.x = -0.10;
    trunk.hipsPivot.add(loinFront);
    loinFrontGeo.dispose();

    const loinBackGeo = makeRoundedBox(0.16 * S * buildWidth, 0.20 * S, 0.032 * S, 0.012 * S, 2, 2.3, 0.85);
    const loinBack = makeMesh('loincloth_back', loinBackGeo, matPelt);
    loinBack.position.set(0, -0.05 * S, -(pelvisD * 0.48 + 0.008 * S));
    loinBack.rotation.x = 0.12;
    trunk.hipsPivot.add(loinBack);
    loinBackGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.06 * S, -Math.PI * 0.52, 0.032 * S);
    const pouchGeo = makeRoundedBox(0.088 * S, 0.115 * S, 0.095 * S, 0.022 * S, 2, 2.3, 0.92);
    const pouchMesh = markNamedPart(makeMesh('hip_trophy_pouch', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], 0.01 * S, pouchPos[2]);
    pouchMesh.rotation.z = 0.14;
    trunk.hipsPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.026 * S, 0.032 * S, 0.038 * S, 0.006 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp', pouchClaspGeo, matBrass, false);
    pouchClasp.position.set(pouchPos[0] - 0.044 * S, 0.022 * S, pouchPos[2]);
    trunk.hipsPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('giant_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, L.torsoH * 0.92, {
        clearance: 0.015 * S, thickness: 0.020 * S, openFrontDeg: 74, lapelFlare: 0.014 * S, hemFlare: 0.020 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('giant_pelt_vest', vestGeo, matPelt)));
    vestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.020 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('giant_war_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.092 * S, 0, 0.006 * S);
    const buckleFrameGeo = makeRoundedBox(0.092 * S, 0.078 * S, 0.028 * S, 0.012 * S, 2, 2.5);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matIron);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleRuneGeo = makeFaceted(makeRoundedBox(0.042 * S, 0.042 * S, 0.022 * S, 0.008 * S, 1, 2.0));
    const buckleRune = makeMesh('belt_buckle_rune', buckleRuneGeo, matRune, false);
    buckleRune.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.014 * S);
    buckleRune.rotation.z = Math.PI * 0.25;
    trunk.torsoPivot.add(buckleRune);
    buckleRuneGeo.dispose();

    for (const sgn of [-1, 1]) {
        const studPos = torsoSpec.evalOuterSurfaceAt(0.092 * S, sgn * 0.72, 0.004 * S);
        const studGeo = new THREE.CylinderGeometry(0.015 * S, 0.018 * S, 0.016 * S, 8);
        const stud = makeMesh(`belt_rivet_${sgn > 0 ? 'l' : 'r'}`, studGeo, matBrass, false);
        stud.position.set(studPos[0], studPos[1], studPos[2]);
        stud.rotation.x = Math.PI * 0.5;
        stud.rotation.z = -sgn * 0.72;
        trunk.torsoPivot.add(stud);
        studGeo.dispose();
    }

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.62, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.18, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.014 * S, strapWidth: 0.056 * S, strapThick: 0.016 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('chest_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const claspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, 0.16, 0.022 * S);
    const claspGeo = makeRoundedBox(0.048 * S, 0.048 * S, 0.022 * S, 0.008 * S, 2, 2.4);
    const chestClasp = makeMesh('bandolier_clasp', claspGeo, matBrass, false);
    chestClasp.position.set(claspPos[0], claspPos[1], claspPos[2]);
    chestClasp.rotation.z = -0.58;
    trunk.torsoPivot.add(chestClasp);
    claspGeo.dispose();

    const backSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.60, 0.018 * S);
    const backSlabZ = -(backSlice.rz + L.backSlabD * 0.44);
    const backSlabPts = [
        [-L.backSlabW * 0.44, -L.backSlabH * 0.5],
        [L.backSlabW * 0.44, -L.backSlabH * 0.5],
        [L.backSlabW * 0.52, L.backSlabH * 0.18],
        [L.backSlabW * 0.24, L.backSlabH * 0.5],
        [-L.backSlabW * 0.24, L.backSlabH * 0.5],
        [-L.backSlabW * 0.52, L.backSlabH * 0.18]
    ];
    const backSlabGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(backSlabPts, L.backSlabD, 0.012 * S, { axis: 'z', bevelSegments: 2 })), 0.10);
    const backSlab = markNamedPart(makeMesh('back_runestone_slab', backSlabGeo, matStone));
    backSlab.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.60), backSlabZ);
    trunk.upperTorsoHost.add(backSlab);
    backSlabGeo.dispose();

    for (const [idx, yFrac] of [0.22, -0.22].entries()) {
        const bandGeo = makeRoundedBox(L.backSlabW * 1.04, 0.028 * S, L.backSlabD + 0.018 * S, 0.008 * S, 2, 2.3);
        const band = makeMesh(`back_slab_band_${idx + 1}`, bandGeo, matIron);
        band.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.60) + yFrac * L.backSlabH, backSlabZ);
        trunk.upperTorsoHost.add(band);
        bandGeo.dispose();
    }

    mountSurfaceDecal('back_rune_sigil', backSlab, matRuneDecal, [L.backSlabW * 0.64, L.backSlabW * 0.64], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    const neckGeo = new THREE.CylinderGeometry(0.064 * S, 0.074 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.014 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const headMesh = markNamedPart(makeMesh('giant_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.056 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.eye, pupilShape: 'round', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const browPt = evalVinylHeadPoint(L.headH, sgn * 22, 11, 0.008 * S);
        const browGeo = makeRoundedBox(0.068 * S, 0.022 * S, 0.026 * S, 0.008 * S, 2, 2.3);
        const brow = makeMesh(`brow_ridge_${sgn > 0 ? 'l' : 'r'}`, browGeo, matHair, false);
        brow.position.set(browPt[0], L.headH * 0.46 + browPt[1], browPt[2]);
        brow.rotation.set(0.12, sgn * 0.34, -sgn * 0.22);
        trunk.headPivot.add(brow);
        browGeo.dispose();

        const earPt = evalVinylHeadPoint(L.headH, sgn * 90, -2, 0.006 * S);
        const earGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, scaleX: 0.65, scaleY: 1.25, scaleZ: 0.95, amp: 0.08, seed: 11 + sgn });
        const ear = makeMesh(`ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, matSkin);
        ear.position.set(earPt[0], L.headH * 0.46 + earPt[1], earPt[2]);
        trunk.headPivot.add(ear);
        earGeo.dispose();
    }

    const beardGeo = makeSmoothBlob(0.135 * S, { wSeg: 14, hSeg: 12, scaleX: 1.05, scaleY: 0.92, scaleZ: 0.72, amp: 0.14, freq: 3.2, seed: 29 });
    const beardMesh = markNamedPart(makeMesh('giant_beard', beardGeo, matHair));
    beardMesh.position.set(0, L.headH * 0.14, L.headRz * 0.56);
    trunk.headPivot.add(beardMesh);
    beardGeo.dispose();

    for (const sgn of [-1, 1]) {
        const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.0055 * S, 8, 12);
        const ring = makeMesh(`beard_ring_${sgn > 0 ? 'l' : 'r'}`, ringGeo, matBrass, false);
        ring.position.set(sgn * 0.048 * S, L.headH * 0.02, L.headRz * 0.78);
        ring.rotation.x = Math.PI * 0.42;
        trunk.headPivot.add(ring);
        ringGeo.dispose();
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin, teeth: matHorn }, {
        headH: L.headH, noseStyle: 'broad_veteran', mouthStyle: 'tusked_jaw',
        extraFeatureMeshes: [{ mesh: beardMesh, partRole: 'beard' }]
    });

    if (headgearStyle === 'wild_mane') {
        const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: false });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);
    } else if (headgearStyle === 'iron_brow') {
        const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBrass });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const circletPts = [];
        for (let i = 0; i < 16; i++) {
            const az = (i / 16) * 360 - 180;
            const pt = evalVinylHeadPoint(L.headH, az, 26, 0.012 * S);
            circletPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        const circletGeo = makeTaperedTube(circletPts, 0.016 * S, 24, 8, { profile: 'd_trim', closed: true });
        trunk.headPivot.add(markNamedPart(makeMesh('iron_brow_circlet', circletGeo, matIron)));
        circletGeo.dispose();

        const crownPt = evalVinylHeadPoint(L.headH, 0, 32, 0.022 * S);
        const crownGemGeo = makeFaceted(makeRoundedBox(0.036 * S, 0.042 * S, 0.022 * S, 0.006 * S, 1, 2.0));
        const crownGem = makeMesh('brow_rune_gem', crownGemGeo, matRune, false);
        crownGem.position.set(crownPt[0], L.headH * 0.46 + crownPt[1], crownPt[2]);
        trunk.headPivot.add(crownGem);
        crownGemGeo.dispose();
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const helmCfg = { style: 'combat_helm', faceOpenHalfWDeg: 56, chinGuard: false, crownRidge: 0.022 * S };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.10);
        const helmMesh = markNamedPart(makeMesh('giant_horned_helm', helmGeo, matIron));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        for (const sgn of [-1, 1]) {
            const isChipped = sgn < 0;
            const h0 = evalVinylHeadPoint(L.headH, sgn * 58, 34, 0.012 * S);
            const h1 = [h0[0] + sgn * 0.075 * S, h0[1] + 0.035 * S, h0[2] + 0.02 * S];
            const h2 = [h0[0] + sgn * (isChipped ? 0.11 * S : 0.145 * S), h0[1] + (isChipped ? 0.09 * S : 0.145 * S), h0[2] + 0.045 * S];
            const hornPts = [
                [h0[0], L.headH * 0.46 + h0[1], h0[2]],
                [h1[0], L.headH * 0.46 + h1[1], h1[2]],
                [h2[0], L.headH * 0.46 + h2[1], h2[2]]
            ];
            const hornRadii = isChipped ? [0.028 * S, 0.022 * S, 0.014 * S] : [0.028 * S, 0.020 * S, 0.005 * S];
            const hornGeo = makeTaperedTube(hornPts, hornRadii, 12, 8);
            trunk.headPivot.add(makeMesh(`helm_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matHorn));
            hornGeo.dispose();

            const collarGeo = new THREE.CylinderGeometry(0.032 * S, 0.035 * S, 0.020 * S, 10);
            const collar = makeMesh(`helm_horn_collar_${sgn > 0 ? 'l' : 'r'}`, collarGeo, matBrass, false);
            collar.position.set(h0[0], L.headH * 0.46 + h0[1], h0[2]);
            collar.rotation.z = -sgn * 0.88;
            trunk.headPivot.add(collar);
            collarGeo.dispose();
        }
    }

    const limScale = roleProfile.limitsScale || 0.85;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.068 * S, rJoint: 0.058 * S, rEnd: 0.052 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.22, yEndFrac: 0.86, clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, bracerGeo, matLeather));
        bracerGeo.dispose();

        const bandGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.44, yEndFrac: 0.62, clearance: 0.022 * S, flareTop: 0.006 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_iron_band_${side}`, bandGeo, matIron));
        bandGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S * 1.12 });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.018 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.145 * S * (0.88 + pauldronsTier * 0.10);
            const pH = 0.155 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.026 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.76 }), 0.12);
            const pMat = side === 'l' ? matStone : matIron;
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, pMat);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.026 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const rivetGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.018 * S, 8);
            const rivet = makeMesh(`pauldron_rivet_${side}`, rivetGeo, matBrass, false);
            rivet.position.set(sgn * (pW * 0.48), 0.046 * S, 0.032 * S);
            pPivot.add(rivet);
            rivetGeo.dispose();

            if (pauldronsTier >= 3) {
                const spikeGeo = makeFaceted(new THREE.ConeGeometry(0.024 * S, 0.088 * S, 6));
                const spike = makeMesh(`pauldron_spike_${side}`, spikeGeo, matHorn);
                spike.position.set(sgn * (pW * 0.46), 0.068 * S, 0);
                spike.rotation.z = -sgn * 0.45;
                pPivot.add(spike);
                spikeGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.078 * S, rJoint: 0.064 * S, rEnd: 0.056 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const upperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [Math.round(-36 * limScale), Math.round(36 * limScale)], y: [-20, 20], z: [-22, 22] } };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.072 * S, 0.036 * S, 0.014 * S, 2, 2.3), 0.10);
        const kneePlate = makeMesh(`knee_plate_${side}`, kneeGeo, matIron);
        kneePlate.position.set(0, -0.028 * S, 0.062 * S);
        leg.lowerAttachFrame.add(kneePlate);
        kneeGeo.dispose();

        const wrapGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.72, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        leg.lowerAttachFrame.add(makeMesh(`shin_wrap_${side}`, wrapGeo, matPelt));
        wrapGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matStone, hardware: matBrass }, { leg, soleH: L.soleH, scale: S });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.62), -(backSlice.rz + L.backSlabD + 0.01 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.52, 0.02 * S, -0.02 * S], [0.25, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });
    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, -0.015 * S, L.headRz * 0.55], [0, 0, 0], {
            accepts: ['vfx_breath']
        });
    }

    addAutoCollider(animGroup, { name: 'col_giant_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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