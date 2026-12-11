// Asset: wooden_pose_manikin | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Articulated turned-wood artist pose manikin with brass ball-joint hardware and studio calibration harness.
// Supports lite_11 & standard_15 biped_humanoid rigging, 6-channel facial morphs, and blind-plug sockets.

export const meta = {
    id: 'wooden_pose_manikin',
    name: 'Wooden Pose Manikin',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'manikin', 'wooden', 'pose', 'artist_studio', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'natural_beech', options: ['natural_beech', 'warm_walnut', 'ebony_lacquer'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.86, max: 1.18, step: 0.06 },
        jointDetailTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasStudioHarness: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Beech Studio Manikin', values: { woodFinish: 'natural_beech', accentColor: '', buildWidth: 1.0, jointDetailTier: 2, hasStudioHarness: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Slim Sketch Figure', values: { woodFinish: 'natural_beech', accentColor: '', buildWidth: 0.86, jointDetailTier: 1, hasStudioHarness: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Master Caliper Figure', values: { woodFinish: 'warm_walnut', accentColor: '', buildWidth: 1.18, jointDetailTier: 3, hasStudioHarness: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Studio Spotlight Mode', values: { woodFinish: 'ebony_lacquer', accentColor: '#FF9E2C', buildWidth: 1.0, jointDetailTier: 2, hasStudioHarness: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Walnut Artisan Model', values: { woodFinish: 'warm_walnut', accentColor: '#00E5FF', buildWidth: 0.94, jointDetailTier: 3, hasStudioHarness: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['artist_wooden_easel', 'studio_drafting_stool', 'brass_proportion_caliper', 'sketchbook_pencil_cup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeCogPoints,
        makeCurvedPatch, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, makeCanvasDecal, mountSurfaceDecal,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['natural_beech', 'warm_walnut', 'ebony_lacquer'], 'natural_beech');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.86, 1.18, 1.0);
    const jointDetailTier = clampInt(options.jointDetailTier, 1, 3, 2);
    const hasStudioHarness = options.hasStudioHarness !== undefined ? Boolean(options.hasStudioHarness) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ woodFinish, accentColor, buildWidth, jointDetailTier, hasStudioHarness, nightMode, scale: S });

    const PALETTES = {
        natural_beech: { wood: '#D9B382', jointWood: '#A87B4B', brass: '#D4A24C', steel: '#3E4652', leather: '#5A3A22', canvas: '#EFE4CE', eye: '#3B2820', gem: '#FF9E2C' },
        warm_walnut: { wood: '#9C6B3F', jointWood: '#6E4726', brass: '#DFB054', steel: '#363D47', leather: '#472D1A', canvas: '#E8D9BE', eye: '#261B14', gem: '#00E5FF' },
        ebony_lacquer: { wood: '#3A3840', jointWood: '#5A5562', brass: '#E2B659', steel: '#7D8796', leather: '#2A252E', canvas: '#D4C8B4', eye: '#D4A24C', gem: '#FF9E2C' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[woodFinish] || PALETTES.natural_beech;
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
        rShoulderBall: 0.056 * S,
        rElbowBall: 0.046 * S,
        rWristBall: 0.036 * S,
        rHipBall: 0.064 * S,
        rKneeBall: 0.052 * S,
        rNeckBall: 0.056 * S,
        rMedallion: 0.044 * S
    });

    const matWood = makeMat('mat_manikin_wood', 'wood_natural', { color: pal.wood, roughness: 0.64, metalness: 0.02, microKind: 'wood', aoBottom: 0.78 });
    const matJointWood = makeMat('mat_manikin_joint_wood', 'secondary_trim', { color: pal.jointWood, roughness: 0.74, metalness: 0.03, microKind: 'wood', aoBottom: 0.72 });
    const matBrass = makeMat('mat_manikin_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matSteel = makeMat('mat_manikin_steel', 'metal_hardware', { color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86 });
    const matLeather = makeMat('mat_manikin_leather', 'cloth_accent', { color: pal.leather, roughness: 0.78, metalness: 0.03, microKind: 'leather' });
    const matCanvas = makeMat('mat_manikin_canvas', 'primary_surface', { color: pal.canvas, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matAccent = makeMat('mat_manikin_accent', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22, nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalChestMat = makeCanvasDecal('decal_manikin_chest_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#3B2B1B';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.018;
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            const r0 = i % 3 === 0 ? r * 0.56 : r * 0.68;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * r * 0.82, cy + Math.sin(a) * r * 0.82);
            ctx.stroke();
        }
        ctx.fillStyle = '#E6B84C';
        ctx.font = `700 ${Math.round(w * 0.16)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('1:4', cx, cy, w * 0.5);
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.28, nightEmissive: gemHex, nightEmissiveIntensity: 0.45 });

    const decalFaceGuideMat = makeCanvasDecal('decal_manikin_face_guide', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(74, 48, 24, 0.72)';
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.12);
        ctx.lineTo(w * 0.5, h * 0.88);
        ctx.moveTo(w * 0.18, h * 0.56);
        ctx.lineTo(w * 0.82, h * 0.56);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.56, w * 0.09, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 256, roughness: 0.68, metalness: 0.02 });

    const decalBackPlaqueMat = makeCanvasDecal('decal_manikin_back_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#4A3622';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#DFB054';
        ctx.lineWidth = w * 0.04;
        ctx.strokeRect(w * 0.06, h * 0.08, w * 0.88, h * 0.84);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `700 ${Math.round(h * 0.24)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('STUDIO NO.01', w * 0.5, h * 0.38, w * 0.76);
        ctx.fillStyle = '#DFB054';
        ctx.font = `600 ${Math.round(h * 0.19)}px monospace`;
        ctx.fillText('POSE FIGURE', w * 0.5, h * 0.68, w * 0.76);
    }, { width: 256, height: 128, roughness: 0.38, metalness: 0.24 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.natural_beech;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_manikin_wood) matByName.mat_manikin_wood.color.set(p.wood);
        if (matByName.mat_manikin_joint_wood) matByName.mat_manikin_joint_wood.color.set(p.jointWood);
        if (matByName.mat_manikin_brass) matByName.mat_manikin_brass.color.set(p.brass);
        if (matByName.mat_manikin_steel) matByName.mat_manikin_steel.color.set(p.steel);
        if (matByName.mat_manikin_leather) matByName.mat_manikin_leather.color.set(p.leather);
        if (matByName.mat_manikin_canvas) matByName.mat_manikin_canvas.color.set(p.canvas);
        if (matByName.mat_manikin_accent) {
            matByName.mat_manikin_accent.color.set(g);
            setDayEmissive(matByName.mat_manikin_accent, g, 0.22);
            setNightEmissive(matByName.mat_manikin_accent, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);

    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.044 * S, 2, 2.45, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_block', pelvisGeo, matWood));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const waistBallGeo = makeLatheProfile([
        [0, -0.058 * S], [0.042 * S, -0.048 * S], [0.068 * S, -0.018 * S],
        [0.074 * S, 0], [0.068 * S, 0.018 * S], [0.042 * S, 0.048 * S], [0, 0.058 * S]
    ], 16);
    const waistBall = markNamedPart(makeMesh('waist_ball_joint', waistBallGeo, matJointWood));
    waistBall.position.set(0, L.torsoLocalY, 0);
    trunk.hipsPivot.add(waistBall);
    waistBallGeo.dispose();

    const waistRingGeo = makeLatheProfile([
        [0, -0.016 * S], [0.082 * S, -0.016 * S], [0.088 * S, 0], [0.082 * S, 0.016 * S], [0, 0.016 * S]
    ], 18);
    const waistRing = makeMesh('waist_brass_collar', waistRingGeo, matBrass);
    waistRing.position.set(0, L.torsoLocalY - 0.01 * S, 0);
    trunk.hipsPivot.add(waistRing);
    waistRingGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('manikin_ribcage', torsoSpec.makeTorsoGeo(), matWood));
    trunk.torsoPivot.add(torsoMesh);

    const chestPlateGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.92, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.014 * S });
    const chestPlate = markNamedPart(makeMesh('chest_carved_shell', chestPlateGeo, matJointWood));
    chestPlate.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestPlate);
    chestPlateGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.125 * S, { overOuterGarment: true, thickness: 0.014 * S });
    trunk.torsoPivot.add(makeMesh('waist_tension_band', beltGeo, matBrass));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.056 * S, 0.048 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckle = makeMesh('waist_clasp_plate', buckleGeo, matSteel);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const beltGemGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.016 * S, 0.006 * S, 2, 2.4);
    const beltGem = makeMesh('waist_reticle_gem', beltGemGeo, matAccent, false);
    beltGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(beltGem);
    beltGemGeo.dispose();

    const medallionPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        medallionPts.push([Math.cos(a) * L.rMedallion, Math.sin(a) * L.rMedallion]);
    }
    const medallionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(medallionPts, 0.016 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }), 0.10);
    const chestMedPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.004 * S);
    const chestMedallion = markNamedPart(makeMesh('chest_studio_medallion', medallionGeo, matBrass));
    chestMedallion.position.set(chestMedPos[0], trunk.toUpperTorsoY(chestMedPos[1]), chestMedPos[2]);
    trunk.upperTorsoHost.add(chestMedallion);
    medallionGeo.dispose();
    mountSurfaceDecal('decal_chest_dial', chestMedallion, decalChestMat, [L.rMedallion * 1.56, L.rMedallion * 1.56], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Dedicated back-view focal anchor: wooden spine block + brass stand-rod clamp & tension thumbwheel
    const backPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, Math.PI, 0.002 * S);
    const spineBlockGeo = makeRoundedBox(0.11 * S, 0.22 * S, 0.044 * S, 0.012 * S, 2, 2.4);
    const spineBlock = markNamedPart(makeMesh('back_spine_block', spineBlockGeo, matJointWood));
    spineBlock.position.set(0, trunk.toUpperTorsoY(backPos[1]), backPos[2] - 0.012 * S);
    trunk.upperTorsoHost.add(spineBlock);
    spineBlockGeo.dispose();

    const backBracketGeo = makeRoundedBox(0.088 * S, 0.072 * S, 0.036 * S, 0.008 * S, 2, 2.5);
    const backBracket = markNamedPart(makeMesh('back_mount_bracket', backBracketGeo, matBrass));
    backBracket.position.set(0, trunk.toUpperTorsoY(backPos[1] + 0.035 * S), backPos[2] - 0.032 * S);
    trunk.upperTorsoHost.add(backBracket);
    backBracketGeo.dispose();

    const backPlaqueGeo = makeRoundedBox(0.082 * S, 0.042 * S, 0.014 * S, 0.004 * S, 2, 2.4);
    const backPlaque = makeMesh('back_serial_plaque', backPlaqueGeo, matSteel);
    backPlaque.position.set(0, trunk.toUpperTorsoY(backPos[1] - 0.058 * S), backPos[2] - 0.030 * S);
    trunk.upperTorsoHost.add(backPlaque);
    backPlaqueGeo.dispose();
    mountSurfaceDecal('decal_back_plaque', backPlaque, decalBackPlaqueMat, [0.072 * S, 0.034 * S], {
        face: '-z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const knobShaftGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.042 * S, 10);
    knobShaftGeo.rotateX(Math.PI * 0.5);
    const knobShaft = makeMesh('back_tension_shaft', knobShaftGeo, matSteel);
    knobShaft.position.set(0, trunk.toUpperTorsoY(backPos[1] + 0.035 * S), backPos[2] - 0.056 * S);
    trunk.upperTorsoHost.add(knobShaft);
    knobShaftGeo.dispose();

    const thumbwheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, 0.036 * S, 0.028 * S, 0.45), 0.016 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }), 0.12);
    const thumbwheel = markNamedPart(makeMesh('back_tension_wheel', thumbwheelGeo, matBrass));
    thumbwheel.position.set(0, trunk.toUpperTorsoY(backPos[1] + 0.035 * S), backPos[2] - 0.076 * S);
    trunk.upperTorsoHost.add(thumbwheel);
    thumbwheelGeo.dispose();

    // Neck bridge & turned-wood egg head
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.054 * S, 0.060 * S, 0.11 * S, 14), matJointWood);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const neckCollarGeo = makeLatheProfile([
        [0, -0.016 * S], [0.072 * S, -0.016 * S], [0.078 * S, 0], [0.068 * S, 0.016 * S], [0, 0.016 * S]
    ], 16);
    const neckCollar = makeMesh('neck_brass_collar', neckCollarGeo, matBrass);
    neckCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.006 * S), 0);
    trunk.upperTorsoHost.add(neckCollar);
    neckCollarGeo.dispose();

    const neckBallGeo = makeLatheProfile([
        [0, -L.rNeckBall], [L.rNeckBall * 0.72, -L.rNeckBall * 0.72], [L.rNeckBall, 0],
        [L.rNeckBall * 0.72, L.rNeckBall * 0.72], [0, L.rNeckBall]
    ], 14);
    const neckBall = makeMesh('neck_ball_joint', neckBallGeo, matJointWood);
    neckBall.position.set(0, 0.012 * S, 0);
    trunk.headPivot.add(neckBall);
    neckBallGeo.dispose();

    const headMesh = markNamedPart(makeMesh('manikin_head', makeVinylHead(L.headH, 20), matWood));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.056 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.eye, scleraColor: pal.canvas,
            highlightStyle: 'single', showLash: false, showEyelid: true, eyelidColor: pal.wood, skinMat: matWood
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 21, elevationDeg: -4, normalOffset: -rEye * 0.22 });
    }

    mountSurfaceDecal('decal_face_guide', headMesh, decalFaceGuideMat, [0.14 * S, 0.14 * S], {
        face: '+z', shape: 'rect', offsetUV: [0, 0.095 * S], surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matWood, nose: matJointWood, lip: matJointWood }, {
        headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'stoic_line'
    });

    // Turned-wood crown finial & ear-axis brass pivot studs
    const crownPt = evalVinylHeadPoint(L.headH, 0, 90, -0.006 * S);
    const crownFinialGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.038 * S, 0.012 * S], [0.018 * S, 0.026 * S], [0.022 * S, 0.042 * S], [0, 0.048 * S]
    ], 14);
    const crownFinial = markNamedPart(makeMesh('head_crown_finial', crownFinialGeo, matBrass));
    crownFinial.position.set(crownPt[0], L.headH * 0.46 + crownPt[1], crownPt[2]);
    trunk.headPivot.add(crownFinial);
    crownFinialGeo.dispose();

    const earStudGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.024 * S, 0.014 * S], [0.014 * S, 0.020 * S], [0, 0.020 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const earPt = evalVinylHeadPoint(L.headH, sgn * 90, -2, -0.005 * S);
        const earStud = makeMesh(`ear_pivot_stud_${sgn > 0 ? 'l' : 'r'}`, earStudGeo, matBrass);
        earStud.position.set(earPt[0], L.headH * 0.46 + earPt[1], earPt[2]);
        earStud.rotation.z = -sgn * Math.PI * 0.5;
        trunk.headPivot.add(earStud);
    }
    earStudGeo.dispose();

    // Shared turned-wood ball joint geometry builders
    const makeBallGeo = (rad) => makeLatheProfile([
        [0, -rad], [rad * 0.72, -rad * 0.72], [rad, 0], [rad * 0.72, rad * 0.72], [0, rad]
    ], 14);

    const shoulderBallGeo = makeBallGeo(L.rShoulderBall);
    const elbowBallGeo = makeBallGeo(L.rElbowBall);
    const wristBallGeo = makeBallGeo(L.rWristBall);
    const pinGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.106 * S, 8);
    pinGeo.rotateZ(Math.PI * 0.5);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matWood, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sBall = markNamedPart(makeMesh(`shoulder_ball_${side}`, shoulderBallGeo, matJointWood));
        sBall.position.set(0, 0, 0);
        arm.upperAttachFrame.add(sBall);

        const eBall = markNamedPart(makeMesh(`elbow_ball_${side}`, elbowBallGeo, matJointWood));
        eBall.position.set(0, 0, 0);
        arm.lowerAttachFrame.add(eBall);

        const upperCuffGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.18, yEndFrac: 0.82, clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        arm.upperAttachFrame.add(makeMesh(`upper_arm_sleeve_${side}`, upperCuffGeo, matWood));
        upperCuffGeo.dispose();

        const foreCuffGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.84, clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.005 * S });
        arm.lowerAttachFrame.add(makeMesh(`forearm_sleeve_${side}`, foreCuffGeo, matWood));
        foreCuffGeo.dispose();

        if (jointDetailTier >= 2) {
            const ePin = makeMesh(`elbow_pin_${side}`, pinGeo, matBrass);
            ePin.position.set(0, 0, 0);
            arm.lowerAttachFrame.add(ePin);

            const wBall = makeMesh(`wrist_ball_${side}`, wristBallGeo, matJointWood);
            wBall.position.set(arm.endInAttachFrame[0], arm.endInAttachFrame[1] + 0.012 * S, arm.endInAttachFrame[2]);
            arm.lowerAttachFrame.add(wBall);
        }

        if (jointDetailTier >= 3) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S),
                trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S),
                0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.13 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.12 * S, 0.018 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.12 * S), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`caliper_pauldron_${side}`, pGeo, matBrass));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const cuffBandGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.66, yEndFrac: 0.86, clearance: 0.018 * S, flareTop: 0.005 * S, flareBot: 0.005 * S });
            arm.lowerAttachFrame.add(makeMesh(`wrist_brass_band_${side}`, cuffBandGeo, matBrass));
            cuffBandGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matWood, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });
    }

    shoulderBallGeo.dispose();
    elbowBallGeo.dispose();
    wristBallGeo.dispose();

    const hipBallGeo = makeBallGeo(L.rHipBall);
    const kneeBallGeo = makeBallGeo(L.rKneeBall);
    const kneeCapGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.088 * S, 0.084 * S, 0.016 * S, 3.2 / Math.max(0.05, 0.088 * S), 2.2 / Math.max(0.05, 0.084 * S), { oval: 0.78 }), 0.10);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matWood, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const hBall = markNamedPart(makeMesh(`hip_ball_${side}`, hipBallGeo, matJointWood));
        hBall.position.set(0, 0, 0);
        leg.upperAttachFrame.add(hBall);

        const kBall = markNamedPart(makeMesh(`knee_ball_${side}`, kneeBallGeo, matJointWood));
        kBall.position.set(0, 0, 0);
        leg.lowerAttachFrame.add(kBall);

        const thighCuffGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.16, yEndFrac: 0.82, clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        leg.upperAttachFrame.add(makeMesh(`thigh_turned_shell_${side}`, thighCuffGeo, matWood));
        thighCuffGeo.dispose();

        const shinCuffGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.80, clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.005 * S });
        leg.lowerAttachFrame.add(makeMesh(`shin_turned_shell_${side}`, shinCuffGeo, matWood));
        shinCuffGeo.dispose();

        if (jointDetailTier >= 2) {
            const kPin = makeMesh(`knee_pin_${side}`, pinGeo, matBrass);
            kPin.position.set(0, 0, 0);
            leg.lowerAttachFrame.add(kPin);

            const kCap = makeMesh(`kneecap_shell_${side}`, kneeCapGeo, matBrass);
            kCap.position.set(0, 0.004 * S, L.rKneeBall + 0.010 * S);
            leg.lowerAttachFrame.add(kCap);
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matWood, sole: matJointWood, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: jointDetailTier >= 3 });
    }

    hipBallGeo.dispose();
    kneeBallGeo.dispose();
    kneeCapGeo.dispose();
    pinGeo.dispose();

    // Hero Asymmetry: diagonal artist proportion strap + right-hip leather plumb-bob pouch
    if (hasStudioHarness) {
        const strapGeo = makeTorsoConformedStrap(
            torsoSpec,
            [L.torsoW * 0.34, L.torsoH * 0.92, 0.018 * S],
            [-L.torsoW * 0.44, 0.08 * S, 0.018 * S],
            { mode: 'cross_chest', clearance: 0.016 * S, strapWidth: 0.036 * S, strapThick: 0.008 * S, inBackMountSpace: false }
        );
        trunk.torsoPivot.add(markNamedPart(makeMesh('studio_proportion_strap', strapGeo, matCanvas)));
        strapGeo.dispose();

        const strapClaspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.82, 0.56, 0.014 * S);
        const strapClaspGeo = makeRoundedBox(0.044 * S, 0.028 * S, 0.018 * S, 0.005 * S, 2, 2.4);
        const strapClasp = makeMesh('strap_brass_clasp', strapClaspGeo, matBrass);
        strapClasp.position.set(strapClaspPos[0], strapClaspPos[1], strapClaspPos[2]);
        strapClasp.rotation.set(0, 0.52, -0.45);
        trunk.torsoPivot.add(strapClasp);
        strapClaspGeo.dispose();

        const pouchX = -(pelvisW * 0.5 + 0.022 * S);
        const pouchGeo = makeRoundedBox(0.068 * S, 0.095 * S, 0.088 * S, 0.014 * S, 2, 2.4);
        const pouch = markNamedPart(makeMesh('hip_tool_pouch', pouchGeo, matLeather));
        pouch.position.set(pouchX, 0.015 * S, 0.015 * S);
        pouch.rotation.z = -0.14;
        trunk.hipsPivot.add(pouch);
        pouchGeo.dispose();

        const flapGeo = makeRoundedBox(0.072 * S, 0.034 * S, 0.094 * S, 0.010 * S, 2, 2.4);
        const flap = makeMesh('hip_pouch_flap', flapGeo, matJointWood);
        flap.position.set(pouchX - 0.004 * S, 0.056 * S, 0.015 * S);
        flap.rotation.z = -0.14;
        trunk.hipsPivot.add(flap);
        flapGeo.dispose();

        const plumbGeo = makeLatheProfile([
            [0, -0.054 * S], [0.020 * S, -0.016 * S], [0.022 * S, 0.008 * S], [0.010 * S, 0.024 * S], [0, 0.028 * S]
        ], 12);
        const plumbBob = markNamedPart(makeMesh('brass_plumb_bob', plumbGeo, matBrass));
        plumbBob.position.set(pouchX - 0.016 * S, -0.062 * S, 0.036 * S);
        trunk.hipsPivot.add(plumbBob);
        plumbGeo.dispose();

        const plumbGemGeo = makeLatheProfile([
            [0, -0.012 * S], [0.012 * S, 0], [0, 0.012 * S]
        ], 10);
        const plumbGem = makeMesh('plumb_core_gem', plumbGemGeo, matAccent, false);
        plumbGem.position.set(pouchX - 0.016 * S, -0.056 * S, 0.052 * S);
        trunk.hipsPivot.add(plumbGem);
        plumbGemGeo.dispose();
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.06 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.56], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: jointDetailTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_pouch_r', trunk.hipsPivot, [-(pelvisW * 0.5 + 0.04 * S), 0.02 * S, 0.02 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['prop_small', 'tool']
    });

    addAutoCollider(animGroup, { name: 'col_manikin_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}