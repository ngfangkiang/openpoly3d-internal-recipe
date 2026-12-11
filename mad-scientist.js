// Asset: mad_scientist | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi Mad Scientist with open lab coat, asymmetric brass goggles/loupe,
// dorsal bubbling serum Tesla pack, bandolier vials, wild hair, and unified biped rig.

export const meta = {
    id: 'mad_scientist',
    name: 'Mad Scientist',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'emissive_vials'],
    sceneTags: ['character', 'mad_scientist', 'scientist', 'alchemist', 'steampunk', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_lab', options: ['classic_lab', 'plague_alchemist', 'tesla_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.20, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'brass_goggles', options: ['brass_goggles', 'head_loupe', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Lab', values: { colorway: 'classic_lab', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'brass_goggles', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Field Chemist', values: { colorway: 'classic_lab', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Tesla Overlord', values: { colorway: 'tesla_cobalt', accentColor: '', buildWidth: 1.20, pauldronsTier: 3, headgearStyle: 'brass_goggles', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Midnight Experiment', values: { colorway: 'plague_alchemist', accentColor: '#39FF14', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'head_loupe', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clockwork Optician', values: { colorway: 'tesla_cobalt', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'head_loupe', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tesla_arc_staff', 'bubbling_serum_flask', 'brass_alchemist_goggles', 'vintage_lab_workbench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeVinylHead, evalVinylHeadPoint, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildStylizedEye,
        buildHumanoidFacialFeatures, buildStylizedHairstyle, makeSkinnedLimb,
        makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, bindAutoSkinByAxis,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_lab', 'plague_alchemist', 'tesla_cobalt'], 'classic_lab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.20, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['brass_goggles', 'head_loupe', 'none'], 'brass_goggles');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        classic_lab: {
            coat: '#EFECE4', vest: '#2F5D62', leather: '#4B3222', rubber: '#2E333B',
            brass: '#D4A24C', steel: '#B8C4D0', skin: '#F4C6A8', hair: '#D8DCE4',
            tie: '#C93B4B', serum: '#39FF14', glass: '#A8E6CF'
        },
        plague_alchemist: {
            coat: '#3A4348', vest: '#6E2C3E', leather: '#3A261B', rubber: '#22252A',
            brass: '#C9953E', steel: '#8A94A0', skin: '#E8BCA0', hair: '#C8C4BC',
            tie: '#D4A24C', serum: '#FF3B6B', glass: '#C9B8E8'
        },
        tesla_cobalt: {
            coat: '#DCE4EC', vest: '#284B7A', leather: '#3C3028', rubber: '#252A33',
            brass: '#E0A94A', steel: '#C4D0DC', skin: '#F2C1A0', hair: '#BFC9D6',
            tie: '#FF9E2C', serum: '#00E5FF', glass: '#8FD3F4'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.classic_lab;
    const serumHex = resolveHex(accentColor, pal.serum);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        packW: 0.19 * S, packH: 0.24 * S, packD: 0.11 * S
    });

    const matSkin = makeMat('mat_sci_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_sci_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.01 });
    const matCoat = makeMat('mat_sci_coat', 'cloth_accent', { color: pal.coat, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matVest = makeMat('mat_sci_vest', 'primary_surface', { color: pal.vest, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matTie = makeMat('mat_sci_tie', 'cloth_accent', { color: pal.tie, roughness: 0.72, metalness: 0.03, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_sci_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matRubber = makeMat('mat_sci_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.60, metalness: 0.04, microKind: 'rubber' });
    const matBrass = makeMat('mat_sci_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30 });
    const matSteel = makeMat('mat_sci_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_sci_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.02, aoBottom: 0.72 });
    const matGlass = makeMat('mat_sci_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38,
        depthWrite: false, side: THREE.FrontSide, transparentLayer: 'outer'
    });
    const matSerum = makeMat('mat_sci_serum', 'emissive_core', {
        color: serumHex, roughness: 0.12, metalness: 0.10,
        emissive: serumHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: serumHex, dayEmissiveIntensity: 0.42,
        nightEmissive: serumHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_sci_badge_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F6F0DC';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3A414A';
        ctx.lineWidth = w * 0.07;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        for (let i = 0; i < 3; i++) {
            ctx.save();
            ctx.translate(w * 0.5, h * 0.5);
            ctx.rotate((i * Math.PI) / 3);
            ctx.beginPath();
            ctx.ellipse(0, 0, w * 0.30, h * 0.12, 0, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
        }
        ctx.fillStyle = serumHex;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.09, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.35, metalness: 0.05 });

    const matGaugeDecal = makeCanvasDecal('mat_sci_gauge_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FAF3E0';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2E333B';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx.strokeStyle = i >= 6 ? '#C93B4B' : '#2E333B';
            ctx.lineWidth = w * 0.03;
            ctx.beginPath();
            ctx.moveTo(w * 0.5 + Math.cos(ang) * w * 0.28, h * 0.5 + Math.sin(ang) * h * 0.28);
            ctx.lineTo(w * 0.5 + Math.cos(ang) * w * 0.39, h * 0.5 + Math.sin(ang) * h * 0.39);
            ctx.stroke();
        }
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.5);
        ctx.lineTo(w * 0.74, h * 0.32);
        ctx.stroke();
        ctx.fillStyle = '#2E333B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.08, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('PSI', w * 0.5, h * 0.78, w * 0.5);
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_lab;
        const sHex = rHex(applied.accentColor, p.serum);
        if (matByName.mat_sci_coat) matByName.mat_sci_coat.color.set(p.coat);
        if (matByName.mat_sci_vest) matByName.mat_sci_vest.color.set(p.vest);
        if (matByName.mat_sci_tie) matByName.mat_sci_tie.color.set(p.tie);
        if (matByName.mat_sci_leather) matByName.mat_sci_leather.color.set(p.leather);
        if (matByName.mat_sci_rubber) matByName.mat_sci_rubber.color.set(p.rubber);
        if (matByName.mat_sci_brass) matByName.mat_sci_brass.color.set(p.brass);
        if (matByName.mat_sci_steel) matByName.mat_sci_steel.color.set(p.steel);
        if (matByName.mat_sci_hair) matByName.mat_sci_hair.color.set(p.hair);
        if (matByName.mat_sci_glass) matByName.mat_sci_glass.color.set(p.glass);
        if (matByName.mat_sci_serum) {
            matByName.mat_sci_serum.color.set(sHex);
            setDayEmissive(matByName.mat_sci_serum, sHex, 0.42);
            setNightEmissive(matByName.mat_sci_serum, sHex, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matVest));
    trunk.torsoPivot.add(torsoMesh);

    const coatGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 44, lapelFlare: 0.018 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('lab_coat_shell', coatGeo, matCoat)));
    coatGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.06 * S, 0.13 * S, { overOuterGarment: true, thickness: 0.015 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('utility_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.003 * S);
    const buckleGeo = makeRoundedBox(0.056 * S, 0.048 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckle = makeMesh('belt_buckle', buckleGeo, matBrass, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const coattailGeo = makeSubdividedSheet(pelvisW * 1.08, 0.34 * S, 0.014 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.88, bottomWidthRatio: 1.22,
        curveZ: -0.042 * S, wrapCurvX: 1.25, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const coattailRig = bindAutoSkinByAxis('lab_coattail', coattailGeo, matCoat, {
        boneCount: 2, bonePrefix: 'coattail', axis: 'y', invert: true, parent: trunk.hipsPivot
    });
    coattailRig.group.position.set(0, 0.045 * S, -(pelvisD * 0.5 + 0.014 * S));
    coattailGeo.dispose();
    for (const [idx, b] of coattailRig.bones.entries()) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 32], z: [-14, 14] } });
        if (idx === 0) markNamedPart(b);
    }

    const backCinchPos = torsoSpec.evalOuterSurfaceAt(0.16 * S, Math.PI, 0.002 * S);
    const backCinchGeo = makeRoundedBox(0.14 * S, 0.028 * S, 0.016 * S, 0.005 * S, 2, 2.4);
    const backCinch = makeMesh('coat_back_cinch', backCinchGeo, matCoat, false);
    backCinch.position.set(backCinchPos[0], backCinchPos[1], backCinchPos[2]);
    trunk.torsoPivot.add(backCinch);
    backCinchGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const bPos = torsoSpec.evalOuterSurfaceAt((0.18 + i * 0.075) * S, -0.36, 0.003 * S);
        const btnGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.009 * S, 8);
        const btn = makeMesh(`coat_button_${i}`, btnGeo, matBrass, false);
        btn.rotation.x = Math.PI * 0.5;
        btn.position.set(bPos[0], bPos[1], bPos[2]);
        trunk.torsoPivot.add(btn);
        btnGeo.dispose();
    }

    const pocketPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.65, 0.44, 0.002 * S);
    const pocketGeo = makeRoundedBox(0.064 * S, 0.068 * S, 0.020 * S, 0.007 * S, 2, 2.4);
    const pocketMesh = makeMesh('chest_pocket', pocketGeo, matCoat, false);
    pocketMesh.position.set(pocketPos[0], trunk.toUpperTorsoY(pocketPos[1]), pocketPos[2]);
    pocketMesh.rotation.y = 0.40;
    trunk.upperTorsoHost.add(pocketMesh);
    pocketGeo.dispose();

    for (const [idx, px] of [-0.014, 0.012].entries()) {
        const penGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.042 * S, 6);
        const pen = makeMesh(`pocket_pen_${idx}`, penGeo, idx === 0 ? matTie : matBrass, false);
        pen.position.set(px * S, 0.036 * S, 0.002 * S);
        pen.rotation.z = (idx === 0 ? 0.14 : -0.10);
        pocketMesh.add(pen);
        penGeo.dispose();
    }

    const badgePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, -0.44, 0.005 * S);
    const badgeGeo = makeLatheProfile([[0, -0.006 * S], [0.026 * S, -0.006 * S], [0.026 * S, 0.006 * S], [0, 0.006 * S]], 14);
    const badgeMesh = makeMesh('chest_id_badge', badgeGeo, matBrass, false);
    badgeMesh.rotation.set(Math.PI * 0.5, 0, 0.38);
    badgeMesh.position.set(badgePos[0], trunk.toUpperTorsoY(badgePos[1]), badgePos[2]);
    trunk.upperTorsoHost.add(badgeMesh);
    badgeGeo.dispose();
    mountSurfaceDecal('chest_badge_face', badgeMesh, matBadgeDecal, [0.044 * S, 0.044 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.0045 });

    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.shoulderHalfW * 0.58, L.torsoH * 0.90, 0.02 * S],
        [-L.torsoW * 0.44, 0.11 * S, 0.02 * S],
        { mode: 'cross_chest', clearance: 0.020 * S, strapWidth: 0.034 * S, strapThick: 0.010 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('alchemist_bandolier', strapGeo, matLeather)));
    strapGeo.dispose();

    const rVial = 0.013 * S;
    for (const [idx, vCfg] of [
        { y: L.torsoH * 0.62, ang: 0.16, tilt: -0.58 },
        { y: L.torsoH * 0.44, ang: -0.12, tilt: -0.58 }
    ].entries()) {
        const vPos = torsoSpec.evalOuterSurfaceAt(vCfg.y, vCfg.ang, 0.024 * S);
        const vialGrp = new THREE.Group();
        vialGrp.name = `chest_vial_${idx}`;
        vialGrp.position.set(vPos[0], vPos[1], vPos[2]);
        vialGrp.rotation.set(0.08, vCfg.ang * 0.85, vCfg.tilt);
        const glassGeo = makeLatheProfile([[0, -0.032 * S], [rVial, -0.028 * S], [rVial, 0.026 * S], [rVial * 0.68, 0.034 * S], [0, 0.034 * S]], 10);
        const coreGeo = makeLatheProfile([[0, -0.026 * S], [rVial * 0.72, -0.023 * S], [rVial * 0.72, 0.010 * S], [0, 0.010 * S]], 10);
        const capGeo = new THREE.CylinderGeometry(rVial * 0.78, rVial * 0.72, 0.014 * S, 8);
        vialGrp.add(makeMesh(`chest_vial_core_${idx}`, coreGeo, matSerum, false));
        vialGrp.add(makeMesh(`chest_vial_glass_${idx}`, glassGeo, matGlass, false));
        const cap = makeMesh(`chest_vial_cap_${idx}`, capGeo, matBrass, false);
        cap.position.y = 0.035 * S;
        vialGrp.add(cap);
        trunk.torsoPivot.add(vialGrp);
        glassGeo.dispose(); coreGeo.dispose(); capGeo.dispose();
    }

    const hipVialPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, -Math.PI * 0.52, 0.018 * S);
    const hipHolster = new THREE.Group();
    hipHolster.name = 'hip_vial_holster';
    hipHolster.position.set(hipVialPos[0], hipVialPos[1] - 0.02 * S, hipVialPos[2]);
    hipHolster.rotation.z = -0.14;
    const hStrapGeo = makeRoundedBox(0.044 * S, 0.056 * S, 0.044 * S, 0.010 * S, 2, 2.4);
    hipHolster.add(makeMesh('hip_holster_cradle', hStrapGeo, matLeather, false));
    const hFlaskGeo = makeLatheProfile([[0, -0.044 * S], [0.024 * S, -0.036 * S], [0.026 * S, -0.008 * S], [0.012 * S, 0.016 * S], [0.012 * S, 0.040 * S], [0, 0.040 * S]], 12);
    const hCoreGeo = makeLatheProfile([[0, -0.038 * S], [0.019 * S, -0.031 * S], [0.020 * S, -0.010 * S], [0, -0.010 * S]], 10);
    const hCapGeo = new THREE.CylinderGeometry(0.014 * S, 0.012 * S, 0.016 * S, 8);
    hipHolster.add(makeMesh('hip_flask_core', hCoreGeo, matSerum, false));
    hipHolster.add(makeMesh('hip_flask_glass', hFlaskGeo, matGlass, false));
    const hCap = makeMesh('hip_flask_cork', hCapGeo, matBrass, false);
    hCap.position.y = 0.044 * S;
    hipHolster.add(hCap);
    trunk.torsoPivot.add(hipHolster);
    hStrapGeo.dispose(); hFlaskGeo.dispose(); hCoreGeo.dispose(); hCapGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.060 * S, 0], [0.078 * S, 0.006 * S], [0.082 * S, 0.036 * S],
        [0.072 * S, 0.046 * S], [0.062 * S, 0.038 * S], [0.060 * S, 0]
    ], 16);
    const collarMesh = makeMesh('lab_shirt_collar', collarGeo, matCoat);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const tieY = trunk.toUpperTorsoY(L.torsoH - 0.010 * S);
    const tieZ = 0.076 * S;
    const tieKnotGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.018 * S, 0.007 * S, 2, 2.4);
    const tieKnot = makeMesh('bowtie_knot', tieKnotGeo, matTie, false);
    tieKnot.position.set(0, tieY, tieZ);
    trunk.upperTorsoHost.add(tieKnot);
    tieKnotGeo.dispose();
    for (const sgn of [-1, 1]) {
        const wingGeo = makeRoundedBox(0.040 * S, 0.030 * S, 0.014 * S, 0.006 * S, 2, 2.3, 1.15);
        const wing = makeMesh(`bowtie_wing_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matTie, false);
        wing.position.set(sgn * 0.026 * S, tieY, tieZ - 0.002 * S);
        wing.rotation.set(0, -sgn * 0.22, sgn * 0.14);
        trunk.upperTorsoHost.add(wing);
        wingGeo.dispose();
    }

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: serumHex, highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.044 * S, 0.022 * S, 0.010 * S, 0.008 * S, 2, 2.6);
        const blush = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();

        const browGeo = makeTaperedTube([
            [-0.028 * S, 0, 0], [0, 0.008 * S, 0.004 * S], [0.028 * S, -0.003 * S, 0]
        ], [0.007 * S, 0.011 * S, 0.006 * S], 8, 6);
        const brow = makeMesh(`brow_${sgn > 0 ? 'l' : 'r'}`, browGeo, matHair, false);
        snapToSurface(brow, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 21, elevationDeg: 11, normalOffset: 0.004 * S, rollDeg: sgn * (sgn > 0 ? 12 : -6) });
        browGeo.dispose();
    }

    const stacheMeshes = [];
    for (const sgn of [-1, 1]) {
        const p0 = evalVinylHeadPoint(L.headH, sgn * 4, -20, 0.012 * S);
        const p1 = evalVinylHeadPoint(L.headH, sgn * 18, -22, 0.022 * S);
        const p2 = evalVinylHeadPoint(L.headH, sgn * 32, -19, 0.018 * S);
        const stGeo = makeTaperedTube([
            [p0[0], p0[1] + L.headH * 0.46, p0[2]],
            [p1[0], p1[1] + L.headH * 0.46, p1[2]],
            [p2[0], p2[1] + L.headH * 0.46, p2[2]]
        ], [0.016 * S, 0.018 * S, 0.006 * S], 10, 7);
        const stMesh = makeMesh(`mustache_${sgn > 0 ? 'l' : 'r'}`, stGeo, matHair, false);
        trunk.headPivot.add(stMesh);
        stacheMeshes.push({ mesh: stMesh, partRole: 'beard' });
        stGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: 'broad_veteran',
        mouthStyle: 'sculpted_cavity',
        extraFeatureMeshes: stacheMeshes
    });

    const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, {
        hasAhoge: true, crownExpand: 1.09, sideExpand: 1.14, backExpand: 1.12
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    for (const sgn of [-1, 1]) {
        for (const [idx, elDeg] of [12, 28].entries()) {
            const bPt = evalVinylHeadPoint(L.headH, sgn * (96 + idx * 14), elDeg, 0.008 * S);
            const mPt = evalVinylHeadPoint(L.headH, sgn * (102 + idx * 14), elDeg + 8, 0.056 * S);
            const tPt = evalVinylHeadPoint(L.headH, sgn * (108 + idx * 12), elDeg + 18, 0.088 * S);
            const tuftGeo = makeTaperedTube([
                [bPt[0], bPt[1] + L.headH * 0.46, bPt[2]],
                [mPt[0], mPt[1] + L.headH * 0.46, mPt[2]],
                [tPt[0], tPt[1] + L.headH * 0.46, tPt[2]]
            ], [0.024 * S, 0.018 * S, 0.004 * S], 8, 6, { profile: 'blade_lock', widthHint: [0, 1, 0] });
            trunk.headPivot.add(makeMesh(`wild_tuft_${sgn > 0 ? 'l' : 'r'}_${idx}`, tuftGeo, matHair, false));
            tuftGeo.dispose();
        }
    }

    if (headgearStyle === 'brass_goggles') {
        const gogGrp = markNamedPart(new THREE.Group());
        gogGrp.name = 'brass_goggles_rig';
        const gogY = L.headH * 0.46 + L.headH * 0.24;
        const gogZ = L.headRz * 1.02;
        const strapPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + (i / 16) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 26, 0.026 * S);
            strapPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const gStrapGeo = makeTaperedTube(strapPts, 0.015 * S, 24, 6, { profile: 'strap', aspect: 0.45, closed: true });
        gogGrp.add(makeMesh('goggles_strap', gStrapGeo, matLeather, false));
        gStrapGeo.dispose();

        const rLensL = 0.044 * S;
        const rLensR = 0.054 * S;
        for (const cfg of [
            { tag: 'l', x: 0.058 * S, rad: rLensL, d: 0.036 * S },
            { tag: 'r', x: -0.062 * S, rad: rLensR, d: 0.048 * S }
        ]) {
            const cupGrp = new THREE.Group();
            cupGrp.position.set(cfg.x, gogY, gogZ);
            cupGrp.rotation.set(-0.26, cfg.tag === 'l' ? 0.24 : -0.24, 0);
            const rimGeo = makeLatheProfile([
                [cfg.rad * 0.78, -cfg.d * 0.5], [cfg.rad * 1.12, -cfg.d * 0.5],
                [cfg.rad * 1.16, cfg.d * 0.35], [cfg.rad * 1.02, cfg.d * 0.5],
                [cfg.rad * 0.78, cfg.d * 0.5], [cfg.rad * 0.78, -cfg.d * 0.5]
            ], 16);
            const rim = makeMesh(`goggle_rim_${cfg.tag}`, rimGeo, matBrass, false);
            rim.rotation.x = Math.PI * 0.5;
            cupGrp.add(rim);
            const lensGeo = makeLatheProfile([[0, -0.004 * S], [cfg.rad * 0.84, -0.004 * S], [cfg.rad * 0.84, 0.006 * S], [0, 0.012 * S]], 14);
            const lens = makeMesh(`goggle_lens_${cfg.tag}`, lensGeo, matGlass, false);
            lens.rotation.x = Math.PI * 0.5;
            lens.position.z = cfg.d * 0.36;
            cupGrp.add(lens);
            const glowRingGeo = new THREE.TorusGeometry(cfg.rad * 0.76, 0.004 * S, 6, 16);
            const glowRing = makeMesh(`goggle_glow_${cfg.tag}`, glowRingGeo, matSerum, false);
            glowRing.position.z = cfg.d * 0.32;
            cupGrp.add(glowRing);
            gogGrp.add(cupGrp);
            rimGeo.dispose(); lensGeo.dispose(); glowRingGeo.dispose();
        }
        const bridgeGeo = makeRoundedBox(0.046 * S, 0.016 * S, 0.016 * S, 0.005 * S, 2, 2.4);
        const bridge = makeMesh('goggle_bridge', bridgeGeo, matBrass, false);
        bridge.position.set(0, gogY, gogZ + 0.008 * S);
        gogGrp.add(bridge);
        bridgeGeo.dispose();
        trunk.headPivot.add(gogGrp);
    } else if (headgearStyle === 'head_loupe') {
        const bandPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + (i / 16) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 24, 0.025 * S);
            bandPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.013 * S, 24, 6, { profile: 'strap', aspect: 0.45, closed: true });
        trunk.headPivot.add(makeMesh('loupe_headband', bandGeo, matBrass, false));
        bandGeo.dispose();

        const loupeAnchor = evalVinylHeadPoint(L.headH, -28, 22, 0.032 * S);
        const loupePivot = mountPivotAtLocal('loupe_pivot', trunk.headPivot, [loupeAnchor[0], loupeAnchor[1] + L.headH * 0.46, loupeAnchor[2]], {
            role: 'optic_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 35] }
        });
        const loupeOffset = makeOffsetGroup(loupePivot, 'loupe_offset', { rot: [0.22, -0.14, 0] });
        const armGeo = makeRoundedBox(0.018 * S, 0.056 * S, 0.016 * S, 0.005 * S, 2, 2.4);
        const armMesh = makeMesh('loupe_arm', armGeo, matSteel, false);
        armMesh.position.set(0, -0.028 * S, 0.012 * S);
        loupeOffset.add(armMesh);
        const opticGeo = makeLatheProfile([[0.022 * S, -0.018 * S], [0.038 * S, -0.018 * S], [0.038 * S, 0.020 * S], [0.022 * S, 0.020 * S], [0.022 * S, -0.018 * S]], 14);
        const optic = makeMesh('loupe_barrel', opticGeo, matBrass, false);
        optic.rotation.x = Math.PI * 0.5;
        optic.position.set(0, -0.054 * S, 0.026 * S);
        loupeOffset.add(optic);
        const opticGlassGeo = makeLatheProfile([[0, -0.004 * S], [0.026 * S, -0.004 * S], [0.026 * S, 0.006 * S], [0, 0.010 * S]], 12);
        const opticGlass = makeMesh('loupe_lens', opticGlassGeo, matGlass, false);
        opticGlass.rotation.x = Math.PI * 0.5;
        opticGlass.position.set(0, -0.054 * S, 0.042 * S);
        loupeOffset.add(opticGlass);
        const ledGeo = new THREE.SphereGeometry(0.009 * S, 8, 8);
        const led = makeMesh('loupe_led', ledGeo, matSerum, false);
        led.position.set(-0.034 * S, -0.026 * S, 0.024 * S);
        loupeOffset.add(led);
        armGeo.dispose(); opticGeo.dispose(); opticGlassGeo.dispose(); ledGeo.dispose();
    } else {
        const earPt = evalVinylHeadPoint(L.headH, 92, -4, 0.014 * S);
        const pencilGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.11 * S, 6);
        const pencil = makeMesh('ear_pencil', pencilGeo, matBrass, false);
        pencil.rotation.set(Math.PI * 0.44, 0.12, 0.10);
        pencil.position.set(earPt[0], earPt[1] + L.headH * 0.46, earPt[2]);
        trunk.headPivot.add(pencil);
        pencilGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCoat, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.015 * S, flareTop: 0.014 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(makeMesh(`rubber_gauntlet_${side}`, cuffGeo, matRubber));
        cuffGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.054 * S, 0.007 * S, 6, 14);
        const ring = makeMesh(`gauntlet_ring_${side}`, ringGeo, matBrass, false);
        ring.rotation.x = Math.PI * 0.5;
        ring.position.y = -0.025 * S;
        arm.lowerAttachFrame.add(ring);
        ringGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matRubber, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.12 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.13 * S, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.13 * S), { oval: 0.74 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matRubber);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimGeo = makeRoundedBox(pW * 0.65, 0.016 * S, 0.092 * S, 0.005 * S, 2, 2.4);
            const trim = makeMesh(`pauldron_trim_${side}`, trimGeo, matBrass, false);
            trim.position.set(sgn * (pW * 0.36), 0.036 * S, 0);
            trim.rotation.z = -sgn * 0.35;
            pPivot.add(trim);
            trimGeo.dispose();

            if (pauldronsTier >= 3) {
                const spireGeo = new THREE.CylinderGeometry(0.012 * S, 0.018 * S, 0.075 * S, 8);
                const spire = makeMesh(`pauldron_coil_post_${side}`, spireGeo, matSteel, false);
                spire.position.set(sgn * (pW * 0.42), 0.074 * S, 0);
                spire.rotation.z = -sgn * 0.24;
                pPivot.add(spire);
                const orbGeo = new THREE.SphereGeometry(0.018 * S, 10, 10);
                const orb = makeMesh(`pauldron_coil_orb_${side}`, orbGeo, matSerum, false);
                orb.position.set(sgn * (pW * 0.45), 0.116 * S, 0);
                pPivot.add(orb);
                spireGeo.dispose(); orbGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matRubber, hardware: matBrass }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    const packGroup = markNamedPart(new THREE.Group());
    packGroup.name = 'dorsal_serum_pack';
    const backSurf = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.56, Math.PI, -0.008 * S);
    packGroup.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.56), backSurf[2] - L.packD * 0.42);
    trunk.upperTorsoHost.add(packGroup);

    const frameGeo = makeRoundedBox(L.packW, L.packH, L.packD * 0.55, 0.018 * S, 2, 2.4);
    const frameMesh = makeMesh('pack_chassis', frameGeo, matSteel);
    frameMesh.position.z = L.packD * 0.22;
    packGroup.add(frameMesh);
    frameGeo.dispose();

    const rTank = 0.054 * S;
    const tankH = 0.19 * S;
    const tankGlassGeo = makeLatheProfile([[0, -tankH * 0.5], [rTank, -tankH * 0.5], [rTank, tankH * 0.5], [0, tankH * 0.5]], 16);
    const tankGlass = makeMesh('pack_serum_glass', tankGlassGeo, matGlass, false);
    tankGlass.position.set(0, 0.01 * S, -L.packD * 0.28);
    packGroup.add(tankGlass);
    tankGlassGeo.dispose();

    const corePivot = makeBonePivot('core_pivot', packGroup, [0, 0.01 * S, -L.packD * 0.28], {
        role: 'energy_core', kind: 'skinned_bone', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    });
    const coreGeo = makeLatheProfile([[0, -tankH * 0.42], [rTank * 0.74, -tankH * 0.40], [rTank * 0.76, tankH * 0.24], [0, tankH * 0.26]], 14);
    corePivot.add(makeMesh('pack_serum_core', coreGeo, matSerum, false));
    coreGeo.dispose();

    for (const [idx, by] of [-tankH * 0.5, tankH * 0.5].entries()) {
        const capGeo = makeLatheProfile([[0, -0.014 * S], [rTank * 1.12, -0.014 * S], [rTank * 1.12, 0.014 * S], [0, 0.014 * S]], 16);
        const capMesh = makeMesh(`pack_tank_cap_${idx}`, capGeo, matBrass, false);
        capMesh.position.set(0, 0.01 * S + by, -L.packD * 0.28);
        packGroup.add(capMesh);
        capGeo.dispose();
    }

    const rGauge = 0.032 * S;
    const gaugeGeo = makeLatheProfile([[0, -0.010 * S], [rGauge, -0.010 * S], [rGauge, 0.010 * S], [0, 0.010 * S]], 14);
    const gaugeMesh = makeMesh('pack_pressure_gauge', gaugeGeo, matBrass, false);
    gaugeMesh.rotation.x = -Math.PI * 0.5;
    gaugeMesh.position.set(L.packW * 0.36, -L.packH * 0.26, -L.packD * 0.20);
    packGroup.add(gaugeMesh);
    gaugeGeo.dispose();
    mountSurfaceDecal('pack_gauge_dial', gaugeMesh, matGaugeDecal, [rGauge * 1.72, rGauge * 1.72], { face: '+y', shape: 'circle', surfaceOffset: 0.0045 });

    if (pauldronsTier >= 2) {
        const coilCount = pauldronsTier >= 3 ? 2 : 1;
        const xOffsets = coilCount === 2 ? [-0.072 * S, 0.072 * S] : [-0.068 * S];
        for (const [idx, cx] of xOffsets.entries()) {
            const rodGeo = new THREE.CylinderGeometry(0.010 * S, 0.013 * S, 0.16 * S, 8);
            const rod = makeMesh(`tesla_rod_${idx}`, rodGeo, matSteel, false);
            rod.position.set(cx, L.packH * 0.56, -L.packD * 0.16);
            rod.rotation.z = cx < 0 ? 0.18 : -0.18;
            packGroup.add(rod);
            const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.005 * S, 6, 12);
            const cRing = makeMesh(`tesla_ring_${idx}`, ringGeo, matBrass, false);
            cRing.rotation.x = Math.PI * 0.5;
            cRing.position.set(cx * 1.12, L.packH * 0.68, -L.packD * 0.16);
            packGroup.add(cRing);
            const tipGeo = new THREE.SphereGeometry(0.018 * S, 10, 10);
            const tip = makeMesh(`tesla_orb_${idx}`, tipGeo, matSerum, false);
            tip.position.set(cx * 1.18, L.packH * 0.86, -L.packD * 0.16);
            packGroup.add(tip);
            rodGeo.dispose(); ringGeo.dispose(); tipGeo.dispose();
        }
    }

    const hoseGeo = makeTaperedTube([
        [L.packW * 0.28, 0.04 * S, -L.packD * 0.20],
        [L.packW * 0.44, -0.02 * S, -L.packD * 0.05],
        [L.packW * 0.30, -0.06 * S, L.packD * 0.24]
    ], 0.011 * S, 10, 6);
    packGroup.add(makeMesh('pack_conduit_hose', hoseGeo, matRubber, false));
    hoseGeo.dispose();

    const microTilt = (rand() - 0.5) * 0.04;
    hipHolster.rotation.x = microTilt;

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.52, 0.04 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [L.shoulderHalfW * 0.85, trunk.toUpperTorsoY(L.shoulderLocalY + 0.08 * S), 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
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