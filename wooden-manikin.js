// Asset: wooden_manikin | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Articulated artist's wooden lay figure with turned beech/walnut ball joints, brass hardware pins, and studio proportion markings.

export const meta = {
    id: 'wooden_manikin',
    name: 'Articulated Wooden Manikin',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'manikin', 'wooden', 'artist', 'studio', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'beech_natural', options: ['beech_natural', 'walnut_studio', 'ebony_atelier'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'smooth_wood', options: ['smooth_wood', 'artist_beret', 'brass_finial'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Natural Beech', values: { colorway: 'beech_natural', accentColor: '', buildWidth: 1.0, pauldronsTier: 1, headgearStyle: 'smooth_wood', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tabletop Finial', values: { colorway: 'beech_natural', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'brass_finial', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Master Atelier', values: { colorway: 'walnut_studio', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'artist_beret', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Ebony Nightlamp', values: { colorway: 'ebony_atelier', accentColor: '#FF9E2C', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'brass_finial', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Walnut Painter', values: { colorway: 'walnut_studio', accentColor: '#00E5FF', buildWidth: 0.94, pauldronsTier: 2, headgearStyle: 'artist_beret', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['artist_wooden_easel', 'brass_caliper_compass', 'studio_drafting_stool', 'charcoal_sketch_folio'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeCurvedPatch, bakeConvexEdgeHighlight, makeVinylHead,
        mountPivotAtLocal, registerJoint, registerStyleUpdater,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, buildHumanoidScarf,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['beech_natural', 'walnut_studio', 'ebony_atelier'], 'beech_natural');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['smooth_wood', 'artist_beret', 'brass_finial'], 'smooth_wood');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        beech_natural: { woodLight: '#D8A977', woodMid: '#B57F4A', woodJoint: '#7D4F2A', brass: '#D4A24C', cloth: '#C93B4B', leather: '#5A3A22', ink: '#3B2820', glow: '#FF9E2C' },
        walnut_studio: { woodLight: '#9C6B3F', woodMid: '#7A4F2B', woodJoint: '#4D301A', brass: '#E2B45A', cloth: '#2F6FD6', leather: '#3F2818', ink: '#261A12', glow: '#00E5FF' },
        ebony_atelier: { woodLight: '#524944', woodMid: '#3C3532', woodJoint: '#26211F', brass: '#D9A74A', cloth: '#3B8C5A', leather: '#2E2622', ink: '#E6D6BC', glow: '#FF9E2C' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.beech_natural;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.215 * S, headRz: 0.20 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        rPin: 0.014 * S, rJointBall: 0.044 * S, rCollar: 0.064 * S, rStamp: 0.056 * S
    });

    const matWoodLight = makeMat('mat_manikin_wood_light', 'wood_natural', { color: pal.woodLight, roughness: 0.72, metalness: 0.03, microKind: 'wood', aoBottom: 0.76 });
    const matWoodMid = makeMat('mat_manikin_wood_mid', 'primary_surface', { color: pal.woodMid, roughness: 0.74, metalness: 0.03, microKind: 'wood', aoBottom: 0.74 });
    const matWoodJoint = makeMat('mat_manikin_wood_joint', 'secondary_trim', { color: pal.woodJoint, roughness: 0.78, metalness: 0.04, microKind: 'wood', aoBottom: 0.70 });
    const matBrass = makeMat('mat_manikin_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matCloth = makeMat('mat_manikin_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_manikin_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matStudioGlow = makeMat('mat_manikin_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    const decalChestMat = makeCanvasDecal('mat_manikin_chest_scale', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 28);
        ctx.lineTo(w * 0.5, h - 28);
        ctx.moveTo(34, h * 0.5);
        ctx.lineTo(w - 34, h * 0.5);
        ctx.stroke();
        ctx.lineWidth = 4;
        for (let i = 1; i <= 5; i++) {
            const x = 36 + ((w - 72) * i) / 6;
            const tick = i === 3 ? 22 : 12;
            ctx.beginPath();
            ctx.moveTo(x, h * 0.5 - tick);
            ctx.lineTo(x, h * 0.5 + tick);
            ctx.stroke();
        }
        ctx.fillStyle = pal.ink;
        ctx.font = 'bold 30px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('NO.01 · 1:4', w * 0.5, h - 34, w - 56);
    }, { size: 256, roughness: 0.62, metalness: 0.05 });

    const decalBackStampMat = makeCanvasDecal('mat_manikin_back_stamp', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.ink;
        ctx.font = 'bold 34px serif';
        ctx.textAlign = 'center';
        ctx.fillText('ATELIER', cx, cy - 10, w * 0.62);
        ctx.font = 'bold 26px monospace';
        ctx.fillText('WOOD', cx, cy + 28, w * 0.55);
    }, { size: 256, clipCircle: true, roughness: 0.65, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.beech_natural;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_manikin_wood_light) matByName.mat_manikin_wood_light.color.set(p.woodLight);
        if (matByName.mat_manikin_wood_mid) matByName.mat_manikin_wood_mid.color.set(p.woodMid);
        if (matByName.mat_manikin_wood_joint) matByName.mat_manikin_wood_joint.color.set(p.woodJoint);
        if (matByName.mat_manikin_brass) matByName.mat_manikin_brass.color.set(p.brass);
        if (matByName.mat_manikin_cloth) matByName.mat_manikin_cloth.color.set(p.cloth);
        if (matByName.mat_manikin_leather) matByName.mat_manikin_leather.color.set(p.leather);
        if (matByName.mat_manikin_glow) {
            matByName.mat_manikin_glow.color.set(g);
            setDayEmissive(matByName.mat_manikin_glow, g, 0.22);
            setNightEmissive(matByName.mat_manikin_glow, g, 1.4);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = bakeConvexEdgeHighlight(makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.35, 1.0), 0.10);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_block', pelvisGeo, matWoodLight));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.036 * S, 8);
    pinGeo.rotateZ(Math.PI * 0.5);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hipPin = makeMesh(`hip_dowel_${side}`, pinGeo, matBrass, false);
        hipPin.position.set(sgn * (pelvisW * 0.5 + 0.004 * S), 0.015 * S, 0);
        trunk.hipsPivot.add(hipPin);
    }

    const torsoMesh = markNamedPart(makeMesh('manikin_torso_core', torsoSpec.makeTorsoGeo(), matWoodJoint));
    trunk.torsoPivot.add(torsoMesh);

    const ribcageGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.36, L.torsoH * 0.96, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S }), 0.08);
    const ribcageShell = markNamedPart(makeMesh('manikin_ribcage_block', ribcageGeo, matWoodLight));
    ribcageShell.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(ribcageShell);
    ribcageGeo.dispose();

    const waistBandGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('waist_joint_ring', waistBandGeo, matWoodMid)));
    waistBandGeo.dispose();

    const waistFrontPos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.004 * S);
    const waistClampGeo = makeRoundedBox(0.058 * S, 0.044 * S, 0.024 * S, 0.008 * S, 2, 2.5);
    const waistClamp = makeMesh('waist_brass_clamp', waistClampGeo, matBrass, false);
    waistClamp.position.set(waistFrontPos[0], waistFrontPos[1], waistFrontPos[2]);
    trunk.torsoPivot.add(waistClamp);
    waistClampGeo.dispose();

    const waistStud = makeMesh('waist_align_stud', new THREE.SphereGeometry(0.013 * S, 10, 8), matStudioGlow, false);
    waistStud.position.set(waistFrontPos[0], waistFrontPos[1], waistFrontPos[2] + 0.012 * S);
    trunk.torsoPivot.add(waistStud);

    const chestPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, 0, 0.002 * S);
    const plaqueGeo = makeRoundedBox(0.115 * S, 0.072 * S, 0.014 * S, 0.006 * S, 2, 2.4);
    const chestPlaque = makeMesh('chest_scale_plaque', plaqueGeo, matWoodMid, false);
    chestPlaque.position.set(chestPos[0], trunk.toUpperTorsoY(chestPos[1]), chestPos[2] + 0.004 * S);
    trunk.upperTorsoHost.add(chestPlaque);
    plaqueGeo.dispose();
    mountSurfaceDecal('chest_scale_decal', chestPlaque, decalChestMat, [0.10 * S, 0.06 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const backPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.56, Math.PI, 0.002 * S);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.034 * S, 0.014 * S], [0.024 * S, 0.024 * S], [0.024 * S, 0.042 * S], [0, 0.042 * S]
    ], 14);
    ferruleGeo.rotateX(-Math.PI * 0.5);
    const backFerrule = markNamedPart(makeMesh('back_stand_ferrule', ferruleGeo, matBrass));
    backFerrule.position.set(0, trunk.toUpperTorsoY(backPos[1]), backPos[2] + 0.012 * S);
    trunk.upperTorsoHost.add(backFerrule);
    ferruleGeo.dispose();

    const thumbStem = makeMesh('back_thumbscrew_stem', new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.032 * S, 8), matBrass, false);
    thumbStem.position.set(0, trunk.toUpperTorsoY(backPos[1] + 0.024 * S), backPos[2] - 0.018 * S);
    trunk.upperTorsoHost.add(thumbStem);

    const thumbHead = makeMesh('back_thumbscrew_head', makeRoundedBox(0.032 * S, 0.014 * S, 0.014 * S, 0.004 * S, 2, 2.4), matBrass, false);
    thumbHead.position.set(0, trunk.toUpperTorsoY(backPos[1] + 0.040 * S), backPos[2] - 0.018 * S);
    trunk.upperTorsoHost.add(thumbHead);

    const stampGeo = new THREE.CylinderGeometry(L.rStamp, L.rStamp, 0.014 * S, 16);
    stampGeo.rotateX(Math.PI * 0.5);
    const stampPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.78, Math.PI, 0.002 * S);
    const backStampDisc = makeMesh('back_stamp_disc', stampGeo, matWoodMid, false);
    backStampDisc.position.set(0, trunk.toUpperTorsoY(stampPos[1]), stampPos[2] + 0.002 * S);
    trunk.upperTorsoHost.add(backStampDisc);
    stampGeo.dispose();
    mountSurfaceDecal('back_stamp_decal', backStampDisc, decalBackStampMat, [L.rStamp * 1.76, L.rStamp * 1.76], { face: '-z', shape: 'circle', surfaceOffset: 0.0045 });

    for (let i = 0; i < 3; i++) {
        const py = L.torsoH * (0.24 + i * 0.11);
        const sp = torsoSpec.evalOuterSurfaceAt(py, Math.PI, 0.002 * S);
        const spinePin = makeMesh(`spine_dowel_${i + 1}`, new THREE.SphereGeometry(0.011 * S, 8, 6), matBrass, false);
        spinePin.position.set(0, trunk.toUpperTorsoY(sp[1]), sp[2] - 0.002 * S);
        trunk.upperTorsoHost.add(spinePin);
    }

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, -0.58, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, 1.38, 0.006 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, { mode: 'cross_chest', clearance: 0.014 * S, strapWidth: 0.032 * S, strapThick: 0.009 * S, inBackMountSpace: false });
    trunk.torsoPivot.add(markNamedPart(makeMesh('studio_tool_strap', strapGeo, matLeather)));
    strapGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.10 * S, Math.PI * 0.5, 0.016 * S);
    const pouchBody = markNamedPart(makeMesh('hip_tool_pouch', makeRoundedBox(0.044 * S, 0.088 * S, 0.074 * S, 0.012 * S, 2, 2.4), matLeather));
    pouchBody.position.set(pouchPos[0] + 0.012 * S, pouchPos[1] - 0.01 * S, pouchPos[2] - 0.01 * S);
    trunk.torsoPivot.add(pouchBody);

    const pouchClasp = makeMesh('hip_pouch_clasp', makeRoundedBox(0.016 * S, 0.022 * S, 0.022 * S, 0.004 * S, 2, 2.4), matBrass, false);
    pouchClasp.position.set(pouchPos[0] + 0.034 * S, pouchPos[1] + 0.006 * S, pouchPos[2] - 0.01 * S);
    trunk.torsoPivot.add(pouchClasp);

    for (let i = 0; i < 2; i++) {
        const pencilGeo = makeLatheProfile([[0, 0], [0.006 * S, 0], [0.006 * S, 0.095 * S], [0, 0.118 * S]], 8);
        const pencil = makeMesh(`studio_pencil_${i + 1}`, pencilGeo, i === 0 ? matCloth : matWoodJoint, false);
        pencil.position.set(pouchPos[0] + 0.012 * S, pouchPos[1] + 0.025 * S, pouchPos[2] - 0.024 * S + i * 0.026 * S);
        pencil.rotation.set((i - 0.5) * 0.18, 0, -0.14);
        trunk.torsoPivot.add(pencil);
        pencilGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.054 * S, 0.060 * S, 0.115 * S, 12), matWoodLight);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const neckBall = makeMesh('neck_ball_joint', new THREE.SphereGeometry(0.058 * S, 12, 10), matWoodJoint);
    neckBall.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.004 * S), 0);
    trunk.upperTorsoHost.add(neckBall);

    const neckCollarGeo = makeLatheProfile([
        [0, 0], [L.rCollar, 0], [L.rCollar + 0.014 * S, 0.012 * S], [L.rCollar + 0.008 * S, 0.024 * S], [0, 0.024 * S]
    ], 16);
    const neckCollar = makeMesh('neck_brass_collar', neckCollarGeo, matBrass, false);
    neckCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.016 * S), 0);
    trunk.upperTorsoHost.add(neckCollar);
    neckCollarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('manikin_head', makeVinylHead(L.headH, 20), matWoodLight));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const headPin = makeMesh(`head_pivot_pin_${side}`, pinGeo, matBrass, false);
        headPin.position.set(sgn * (L.headRx - 0.004 * S), L.headH * 0.42, 0);
        trunk.headPivot.add(headPin);
    }

    const rEye = 0.056 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.woodJoint, scleraColor: pal.woodLight,
            highlightStyle: 'single', showLash: false, showEyelid: true, eyelidColor: pal.woodMid, skinMat: matWoodLight
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 21, elevationDeg: -3, normalOffset: -rEye * 0.24 });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matWoodLight, nose: matWoodMid, lip: matWoodJoint }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle === 'none' ? 'vinyl_button' : roleProfile.noseStyle, mouthStyle: 'stoic_line'
    });

    if (headgearStyle === 'artist_beret') {
        const beretGeo = makeLatheProfile([
            [0, 0], [L.headRx * 0.88, 0.008 * S], [L.headRx * 1.18, 0.048 * S], [L.headRx * 1.06, 0.105 * S], [L.headRx * 0.42, 0.128 * S], [0, 0.132 * S]
        ], 20);
        const beret = markNamedPart(makeMesh('artist_beret', beretGeo, matCloth));
        beret.position.set(-0.028 * S, L.headH * 0.84, -0.012 * S);
        beret.rotation.set(-0.14, 0, -0.24);
        trunk.headPivot.add(beret);
        beretGeo.dispose();

        const beretStem = makeMesh('artist_beret_stem', new THREE.CylinderGeometry(0.008 * S, 0.011 * S, 0.042 * S, 8), matCloth, false);
        beretStem.position.set(-0.058 * S, L.headH * 0.96, -0.025 * S);
        beretStem.rotation.set(-0.14, 0, -0.24);
        trunk.headPivot.add(beretStem);

        buildHumanoidScarf(torsoSpec, trunk, matCloth, { scale: S, side: 'l', tasselMat: matBrass });
    } else if (headgearStyle === 'brass_finial') {
        const finialGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.040 * S, 0.018 * S], [0.018 * S, 0.036 * S], [0.030 * S, 0.062 * S], [0.012 * S, 0.088 * S], [0, 0.105 * S]
        ], 14);
        const finial = markNamedPart(makeMesh('brass_crown_finial', finialGeo, matBrass));
        finial.position.set(0, L.headH * 0.91, 0);
        trunk.headPivot.add(finial);
        finialGeo.dispose();

        const finialOrb = makeMesh('brass_finial_glow', new THREE.SphereGeometry(0.018 * S, 10, 8), matStudioGlow, false);
        finialOrb.position.set(0, L.headH * 0.91 + 0.062 * S, 0);
        trunk.headPivot.add(finialOrb);
    }

    const ballGeo = new THREE.SphereGeometry(L.rJointBall, 12, 10);
    const wristBallGeo = new THREE.SphereGeometry(0.034 * S, 10, 8);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matWoodLight, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.054 * S, rJoint: 0.044 * S, rEnd: 0.038 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const shoulderBall = makeMesh(`shoulder_ball_${side}`, ballGeo, matWoodJoint);
        shoulderBall.position.set(0, 0, 0);
        arm.upperAttachFrame.add(shoulderBall);

        const elbowBall = makeMesh(`elbow_ball_${side}`, ballGeo, matWoodJoint);
        elbowBall.position.set(0, 0, 0);
        arm.lowerAttachFrame.add(elbowBall);

        const elbowPin = makeMesh(`elbow_pin_${side}`, pinGeo, matBrass, false);
        elbowPin.position.set(sgn * (0.042 * S), 0, 0);
        arm.lowerAttachFrame.add(elbowPin);

        arm.lowerAttachFrame.add(makeMesh(`forearm_cuff_${side}`, makeConformedLimbCuff(arm, { clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.005 * S }), matWoodMid));

        const wristBall = makeMesh(`wrist_ball_${side}`, wristBallGeo, matWoodJoint);
        wristBall.position.set(arm.endInAttachFrame[0], arm.endInAttachFrame[1], arm.endInAttachFrame[2]);
        arm.lowerAttachFrame.add(wristBall);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matWoodLight, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.012 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.118 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.125 * S, 0.020 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.125 * S), { oval: 0.74 }), 0.10);
            const pMesh = markNamedPart(makeMesh(`deltoid_cap_${side}`, pGeo, matWoodMid));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRivet = makeMesh(`deltoid_rivet_${side}`, new THREE.SphereGeometry(0.013 * S, 8, 6), matBrass, false);
            pRivet.position.set(sgn * (pW * 0.44), 0.044 * S, 0);
            pPivot.add(pRivet);

            if (pauldronsTier >= 3) {
                const bracketGeo = makeRoundedBox(0.024 * S, 0.072 * S, 0.092 * S, 0.006 * S, 2, 2.4);
                const bracket = makeMesh(`caliper_bracket_${side}`, bracketGeo, matBrass, false);
                bracket.position.set(sgn * (pW * 0.54), 0.018 * S, 0);
                bracket.rotation.set(0, 0, -sgn * 0.35);
                pPivot.add(bracket);
                bracketGeo.dispose();
            }
        }
    }

    const kneeBallGeo = new THREE.SphereGeometry(0.052 * S, 12, 10);
    const ankleBallGeo = new THREE.SphereGeometry(0.040 * S, 10, 8);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matWoodLight, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeBall = makeMesh(`knee_ball_${side}`, kneeBallGeo, matWoodJoint);
        kneeBall.position.set(0, 0, 0);
        leg.lowerAttachFrame.add(kneeBall);

        const kneePin = makeMesh(`knee_pin_${side}`, pinGeo, matBrass, false);
        kneePin.position.set(sgn * (0.052 * S), 0, 0);
        leg.lowerAttachFrame.add(kneePin);

        leg.lowerAttachFrame.add(makeMesh(`shin_cuff_${side}`, makeConformedLimbCuff(leg, { clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S }), matWoodMid));

        const ankleBall = makeMesh(`ankle_ball_${side}`, ankleBallGeo, matWoodJoint);
        ankleBall.position.set(leg.endInAttachFrame[0], leg.endInAttachFrame[1], leg.endInAttachFrame[2]);
        leg.lowerAttachFrame.add(ankleBall);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matWoodLight, sole: matWoodJoint, hardware: matBrass }, { leg, soleH: L.soleH, scale: S });
    }

    pinGeo.dispose();
    ballGeo.dispose();
    wristBallGeo.dispose();
    kneeBallGeo.dispose();
    ankleBallGeo.dispose();

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.08 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.56), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.54, 0.06 * S, 0], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small', 'tool']
    });
    addAutoCollider(animGroup, { name: 'col_wooden_manikin', type: 'capsule', parentNode: animGroup, layer: 'character' });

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