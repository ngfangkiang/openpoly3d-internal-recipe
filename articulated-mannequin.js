// Asset: articulated_mannequin | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi articulated artist & atelier mannequin with BJD brass joints,
// asymmetric tailor's measuring tape, wrist pincushion, and full biped_humanoid rig.

export const meta = {
    id: 'articulated_mannequin',
    name: 'Articulated Atelier Mannequin',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'mannequin', 'atelier', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'beech_atelier', options: ['beech_atelier', 'walnut_studio', 'ivory_boutique'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        atelierGearTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'bare_seam', options: ['bare_seam', 'beret', 'headband_loupe'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Atelier Beechwood', values: { colorway: 'beech_atelier', accentColor: '', buildWidth: 1.0, atelierGearTier: 2, headgearStyle: 'bare_seam', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Lay Figure', values: { colorway: 'beech_atelier', accentColor: '', buildWidth: 0.88, atelierGearTier: 1, headgearStyle: 'bare_seam', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Master Tailor Form', values: { colorway: 'walnut_studio', accentColor: '', buildWidth: 1.18, atelierGearTier: 3, headgearStyle: 'beret', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Midnight Showcase', values: { colorway: 'ivory_boutique', accentColor: '#00E5FF', buildWidth: 1.0, atelierGearTier: 2, headgearStyle: 'headband_loupe', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Boutique Loupe', values: { colorway: 'ivory_boutique', accentColor: '#FF9E2C', buildWidth: 0.94, atelierGearTier: 3, headgearStyle: 'headband_loupe', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tailor_cutting_table', 'boutique_garment_rack', 'atelier_measuring_kit', 'vintage_sewing_machine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, mountPivotAtLocal,
        makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['beech_atelier', 'walnut_studio', 'ivory_boutique'], 'beech_atelier');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const atelierGearTier = clampInt(options.atelierGearTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['bare_seam', 'beret', 'headband_loupe'], 'bare_seam');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, atelierGearTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        beech_atelier: {
            wood: '#CFA376', joint: '#8D5F38', fabric: '#B83B4A', leather: '#5A3A22',
            brass: '#D4A24C', tape: '#F2D16B', core: '#FF9E2C', eye: '#4A3628'
        },
        walnut_studio: {
            wood: '#7A502F', joint: '#4B2F1B', fabric: '#2B6E6E', leather: '#3A2518',
            brass: '#E2B659', tape: '#EFE2B8', core: '#3FB950', eye: '#2C241E'
        },
        ivory_boutique: {
            wood: '#EFE8DC', joint: '#4E5563', fabric: '#323B4E', leather: '#2E333B',
            brass: '#D4A282', tape: '#F5DF98', core: '#00E5FF', eye: '#3B4252'
        }
    };

    inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.beech_atelier;
    const coreHex = resolveHex(accentColor, pal.core);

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
        neckLocalY: 0.455 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rNeck: 0.056 * S,
        rShoulderBall: 0.060 * S,
        rElbowBall: 0.049 * S,
        rHipBall: 0.070 * S,
        rKneeBall: 0.058 * S,
        rEye: 0.056 * 0.42 * S
    });

    const isIvory = colorway === 'ivory_boutique';
    const matWood = makeMat('mat_mannequin_wood', 'wood_natural', {
        color: pal.wood, roughness: isIvory ? 0.46 : 0.64, metalness: 0.03,
        microKind: isIvory ? 'cloth' : 'wood'
    });
    const matJoint = makeMat('mat_mannequin_joint', 'secondary_trim', {
        color: pal.joint, roughness: 0.72, metalness: 0.04, microKind: 'wood'
    });
    const matFabric = makeMat('mat_mannequin_fabric', 'cloth_accent', {
        color: pal.fabric, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_mannequin_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_mannequin_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matTape = makeMat('mat_mannequin_tape', 'primary_surface', {
        color: pal.tape, roughness: 0.78, metalness: 0.02, microKind: 'cloth'
    });
    const matGlass = makeMat('mat_mannequin_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.48, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_mannequin_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.12,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.25,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matStampDecal = makeCanvasDecal('mat_atelier_stamp', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B241D';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#F2D16B';
        ctx.lineWidth = w * 0.014;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.18);
        ctx.lineTo(w * 0.5, h * 0.82);
        ctx.moveTo(w * 0.20, h * 0.5);
        ctx.lineTo(w * 0.80, h * 0.5);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER', w * 0.5, h * 0.36, w * 0.62);
        ctx.font = `bold ${Math.round(w * 0.12)}px sans-serif`;
        ctx.fillText('NO. 01', w * 0.5, h * 0.66, w * 0.56);
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.28 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.beech_atelier;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_mannequin_wood) matByName.mat_mannequin_wood.color.set(p.wood);
        if (matByName.mat_mannequin_joint) matByName.mat_mannequin_joint.color.set(p.joint);
        if (matByName.mat_mannequin_fabric) matByName.mat_mannequin_fabric.color.set(p.fabric);
        if (matByName.mat_mannequin_leather) matByName.mat_mannequin_leather.color.set(p.leather);
        if (matByName.mat_mannequin_brass) matByName.mat_mannequin_brass.color.set(p.brass);
        if (matByName.mat_mannequin_tape) matByName.mat_mannequin_tape.color.set(p.tape);
        if (matByName.mat_mannequin_core) {
            matByName.mat_mannequin_core.color.set(c);
            setDayEmissive(matByName.mat_mannequin_core, c, 0.25);
            setNightEmissive(matByName.mat_mannequin_core, c, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);

    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matWood));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const hipRingGeo = makeLatheProfile([
        [0, -0.012 * S], [hipSlice.rx * 0.98, -0.012 * S], [hipSlice.rx * 1.03, 0],
        [hipSlice.rx * 0.98, 0.012 * S], [0, 0.012 * S]
    ], 20, [1, 1, hipSlice.rz / Math.max(0.05, hipSlice.rx)]);
    const hipRing = makeMesh('pelvis_brass_ring', hipRingGeo, matBrass);
    hipRing.position.set(0, 0.075 * S, 0);
    trunk.hipsPivot.add(hipRing);
    hipRingGeo.dispose();

    const waistBallGeo = new THREE.SphereGeometry(Math.min(hipSlice.rx, hipSlice.rz) * 0.84, 16, 12);
    const waistBall = makeMesh('waist_joint_ball', waistBallGeo, matJoint);
    waistBall.position.set(0, 0.085 * S, 0);
    trunk.hipsPivot.add(waistBall);
    waistBallGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('mannequin_torso', torsoSpec.makeTorsoGeo(), matWood));
    trunk.torsoPivot.add(torsoMesh);

    const seamPts = [];
    for (let i = 0; i <= 5; i++) {
        const y = (0.08 + i * 0.155) * L.torsoH;
        seamPts.push(torsoSpec.evalSurfaceAt(y, 0, 0.004 * S));
    }
    const seamGeo = makeTaperedTube(seamPts, 0.0055 * S, 10, 6, { profile: 'd_trim', normalHint: [0, 0, 1] });
    trunk.torsoPivot.add(makeMesh('torso_front_seam', seamGeo, matJoint, false));
    seamGeo.dispose();

    if (atelierGearTier >= 2) {
        const vestGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, L.torsoH * 0.92, {
            clearance: 0.014 * S, thickness: 0.015 * S, openFrontDeg: 34,
            lapelFlare: 0.014 * S, hemFlare: 0.020 * S
        });
        trunk.torsoPivot.add(markNamedPart(makeMesh('atelier_waistcoat', vestGeo, matFabric)));
        vestGeo.dispose();

        const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, {
            overOuterGarment: true, thickness: 0.015 * S
        });
        trunk.torsoPivot.add(markNamedPart(makeMesh('atelier_belt', beltGeo, matLeather)));
        beltGeo.dispose();

        const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.003 * S);
        const buckleGeo = makeRoundedBox(0.056 * S, 0.048 * S, 0.020 * S, 0.008 * S, 2, 2.5);
        const buckle = makeMesh('belt_brass_buckle', buckleGeo, matBrass, false);
        buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
        trunk.torsoPivot.add(buckle);
        buckleGeo.dispose();

        const tapeStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.62, 0.008 * S);
        const tapeEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.52, 0.008 * S);
        const tapeGeo = makeTorsoConformedStrap(torsoSpec, tapeStart, tapeEnd, {
            mode: 'cross_chest', clearance: 0.022 * S, strapWidth: 0.026 * S, strapThick: 0.006 * S,
            inBackMountSpace: false
        });
        trunk.torsoPivot.add(markNamedPart(makeMesh('tailor_measuring_tape', tapeGeo, matTape)));
        tapeGeo.dispose();

        const tipGeo = makeRoundedBox(0.028 * S, 0.022 * S, 0.010 * S, 0.003 * S, 2, 2.4);
        const tipMesh = makeMesh('measuring_tape_tip', tipGeo, matBrass, false);
        tipMesh.position.set(tapeEnd[0], tapeEnd[1], tapeEnd[2] + 0.006 * S);
        trunk.torsoPivot.add(tipMesh);
        tipGeo.dispose();
    }

    if (atelierGearTier >= 3) {
        const pouchGeo = makeRoundedBox(0.068 * S, 0.095 * S, 0.052 * S, 0.014 * S, 2, 2.4);
        const pouch = markNamedPart(makeMesh('tailor_hip_pouch_r', pouchGeo, matLeather));
        pouch.position.set(-(pelvisW * 0.5 + 0.022 * S), 0.03 * S, 0.02 * S);
        pouch.rotation.z = -0.10;
        trunk.hipsPivot.add(pouch);
        pouchGeo.dispose();

        const claspGeo = makeRoundedBox(0.022 * S, 0.020 * S, 0.014 * S, 0.004 * S, 2, 2.5);
        const clasp = makeMesh('hip_pouch_clasp', claspGeo, matBrass, false);
        clasp.position.set(-(pelvisW * 0.5 + 0.052 * S), 0.05 * S, 0.02 * S);
        trunk.hipsPivot.add(clasp);
        claspGeo.dispose();
    }

    const chestCenterPt = torsoSpec.evalSurfaceAt(L.torsoH * 0.68, 0, 0.008 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [
        chestCenterPt[0], trunk.toUpperTorsoY(chestCenterPt[1]), chestCenterPt[2]
    ], { role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] } });

    const bezelGeo = new THREE.CylinderGeometry(0.032 * S, 0.036 * S, 0.014 * S, 16);
    bezelGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('chest_medallion_bezel', bezelGeo, matBrass, false));
    bezelGeo.dispose();

    const coreGemGeo = new THREE.OctahedronGeometry(0.018 * S, 1);
    coreGemGeo.scale(1, 1, 0.55);
    const coreGem = makeMesh('chest_calibration_core', coreGemGeo, matCore, false);
    coreGem.position.set(0, 0, 0.008 * S);
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    const backPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, Math.PI, 0.004 * S);
    const backPlateGeo = makeRoundedBox(0.14 * S, 0.18 * S, 0.024 * S, 0.012 * S, 2, 2.4);
    const backPlate = markNamedPart(makeMesh('spine_plate_back', backPlateGeo, matBrass));
    backPlate.position.set(0, trunk.toUpperTorsoY(backPt[1]), backPt[2] - 0.008 * S);
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();

    mountSurfaceDecal('atelier_stamp_decal', backPlate, matStampDecal, [0.105 * S, 0.105 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045
    });

    const wingnutHubGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.026 * S, 12);
    wingnutHubGeo.rotateX(Math.PI * 0.5);
    const wingnutHub = makeMesh('spine_wingnut_hub', wingnutHubGeo, matJoint, false);
    wingnutHub.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.34), backPt[2] - 0.014 * S);
    trunk.upperTorsoHost.add(wingnutHub);
    wingnutHubGeo.dispose();

    const wingnutEarGeo = makeRoundedBox(0.072 * S, 0.018 * S, 0.014 * S, 0.006 * S, 2, 2.4);
    const wingnutEar = makeMesh('spine_wingnut_ear', wingnutEarGeo, matBrass, false);
    wingnutEar.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.34), backPt[2] - 0.024 * S);
    trunk.upperTorsoHost.add(wingnutEar);
    wingnutEarGeo.dispose();

    const neckGeo = new THREE.CylinderGeometry(L.rNeck * 0.94, L.rNeck * 1.06, 0.115 * S, 14);
    const neckMesh = makeMesh('neck_column', neckGeo, matJoint);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const neckCollarGeo = makeLatheProfile([
        [0, 0], [L.rNeck * 1.38, 0], [L.rNeck * 1.44, 0.014 * S],
        [L.rNeck * 1.30, 0.032 * S], [0, 0.032 * S]
    ], 18);
    const neckCollar = makeMesh('neck_brass_collar', neckCollarGeo, matBrass);
    neckCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.016 * S), 0);
    trunk.upperTorsoHost.add(neckCollar);
    neckCollarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('mannequin_head', makeVinylHead(L.headH, 20), matWood));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: L.rEye, irisColor: pal.eye, highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.wood, skinMat: matWood
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22
        });

        const earPt = evalVinylHeadPoint(L.headH, sgn * 90, -2, -0.004 * S);
        const earGeo = new THREE.CylinderGeometry(0.032 * S, 0.036 * S, 0.018 * S, 14);
        earGeo.rotateZ(Math.PI * 0.5);
        const earDisc = makeMesh(`ear_joint_disc_${tag}`, earGeo, matBrass, false);
        earDisc.position.set(earPt[0], earPt[1] + L.headH * 0.46, earPt[2]);
        trunk.headPivot.add(earDisc);
        earGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matWood, nose: matWood, lip: matJoint
    }, { headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line' });

    if (headgearStyle === 'bare_seam') {
        const crestPts = [];
        for (let i = 0; i <= 5; i++) {
            const el = 52 + i * 24;
            const az = el <= 90 ? 0 : 180;
            const normEl = el <= 90 ? el : 180 - el;
            const pt = evalVinylHeadPoint(L.headH, az, normEl, 0.003 * S);
            crestPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const crestGeo = makeTaperedTube(crestPts, 0.006 * S, 12, 6, { profile: 'd_trim', widthHint: [1, 0, 0] });
        trunk.headPivot.add(makeMesh('head_crown_seam', crestGeo, matJoint, false));
        crestGeo.dispose();

        const finialGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.022 * S, 0.012 * S],
            [0.010 * S, 0.022 * S], [0.016 * S, 0.038 * S], [0, 0.048 * S]
        ], 14);
        const finial = markNamedPart(makeMesh('head_crown_finial', finialGeo, matBrass));
        finial.position.set(0, L.headH * 0.92, 0);
        trunk.headPivot.add(finial);
        finialGeo.dispose();
    } else if (headgearStyle === 'beret') {
        const beretGroup = new THREE.Group();
        beretGroup.name = 'atelier_beret_group';
        beretGroup.position.set(0.018 * S, L.headH * 0.84, -0.012 * S);
        beretGroup.rotation.set(-0.14, 0.16, 0.22);
        trunk.headPivot.add(beretGroup);

        const beretGeo = makeLatheProfile([
            [0, -0.018 * S], [0.175 * S, -0.018 * S], [0.235 * S, 0.022 * S],
            [0.242 * S, 0.064 * S], [0.165 * S, 0.104 * S], [0.055 * S, 0.112 * S], [0, 0.110 * S]
        ], 22, [1.06, 1.0, 1.02]);
        beretGroup.add(markNamedPart(makeMesh('atelier_beret_cap', beretGeo, matFabric)));
        beretGeo.dispose();

        const stemGeo = makeTaperedTube([
            [0, 0.102 * S, 0], [0.008 * S, 0.132 * S, -0.006 * S], [0.016 * S, 0.148 * S, -0.012 * S]
        ], [0.012 * S, 0.009 * S, 0.006 * S], 8, 8);
        beretGroup.add(makeMesh('atelier_beret_stem', stemGeo, matJoint, false));
        stemGeo.dispose();
    } else if (headgearStyle === 'headband_loupe') {
        const bandPts = [];
        for (let i = 0; i <= 8; i++) {
            const az = -110 + i * 27.5;
            const pt = evalVinylHeadPoint(L.headH, az, 26, 0.010 * S);
            bandPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.013 * S, 16, 8, { profile: 'strap', normalHint: [0, 1, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('loupe_headband', bandGeo, matBrass)));
        bandGeo.dispose();

        const browAnchor = evalVinylHeadPoint(L.headH, -22, 24, 0.014 * S);
        const loupePivot = mountPivotAtLocal('loupe_pivot', trunk.headPivot, [
            browAnchor[0], browAnchor[1] + L.headH * 0.46, browAnchor[2]
        ], { role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-60, 15] } });

        const armGeo = makeRoundedBox(0.014 * S, 0.056 * S, 0.012 * S, 0.004 * S, 2, 2.4);
        const armMesh = makeMesh('loupe_arm', armGeo, matBrass, false);
        armMesh.position.set(0, -0.026 * S, 0.012 * S);
        loupePivot.add(armMesh);
        armGeo.dispose();

        const ringGeo = new THREE.CylinderGeometry(0.044 * S, 0.046 * S, 0.024 * S, 16);
        ringGeo.rotateX(Math.PI * 0.5);
        const ringMesh = markNamedPart(makeMesh('loupe_housing', ringGeo, matBrass));
        ringMesh.position.set(0, -0.068 * S, 0.024 * S);
        loupePivot.add(ringMesh);
        ringGeo.dispose();

        const lensGeo = new THREE.CylinderGeometry(0.036 * S, 0.036 * S, 0.008 * S, 16);
        lensGeo.rotateX(Math.PI * 0.5);
        const lensMesh = makeMesh('loupe_lens_glass', lensGeo, matGlass, false);
        lensMesh.position.set(0, -0.068 * S, 0.032 * S);
        loupePivot.add(lensMesh);
        lensGeo.dispose();

        const ledGeo = new THREE.SphereGeometry(0.009 * S, 10, 8);
        const ledMesh = makeMesh('loupe_indicator_led', ledGeo, matCore, false);
        ledMesh.position.set(-0.044 * S, -0.068 * S, 0.026 * S);
        loupePivot.add(ledMesh);
        ledGeo.dispose();
    }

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

        const sBallGeo = new THREE.SphereGeometry(L.rShoulderBall, 14, 10);
        arm.upperAttachFrame.add(makeMesh(`shoulder_ball_${side}`, sBallGeo, matJoint));
        sBallGeo.dispose();

        const eBallGeo = new THREE.SphereGeometry(L.rElbowBall, 14, 10);
        arm.lowerAttachFrame.add(makeMesh(`elbow_ball_${side}`, eBallGeo, matJoint));
        eBallGeo.dispose();

        const elbowCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.04, yEndFrac: 0.22,
            clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.004 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`elbow_ferrule_${side}`, elbowCuffGeo, matBrass));
        elbowCuffGeo.dispose();

        const wristCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.78, yEndFrac: 0.96,
            clearance: 0.012 * S, flareTop: 0.005 * S, flareBot: 0.005 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`wrist_ferrule_${side}`, wristCuffGeo, matBrass));
        wristCuffGeo.dispose();

        if (side === 'l' && atelierGearTier >= 2) {
            const pcBandGeo = makeConformedLimbCuff(arm, {
                segment: 'lower', yStartFrac: 0.44, yEndFrac: 0.64,
                clearance: 0.014 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
            });
            arm.lowerAttachFrame.add(makeMesh('pincushion_strap_l', pcBandGeo, matLeather));
            pcBandGeo.dispose();

            const pcDomeGeo = new THREE.SphereGeometry(0.032 * S, 12, 10);
            pcDomeGeo.scale(1.1, 0.72, 1.1);
            const pcDome = markNamedPart(makeMesh('wrist_pincushion_l', pcDomeGeo, matFabric));
            pcDome.position.set(0.044 * S, -L.lowerArmLen * 0.54, 0.012 * S);
            arm.lowerAttachFrame.add(pcDome);
            pcDomeGeo.dispose();

            for (let p = 0; p < 3; p++) {
                const ang = (p - 1) * 0.55;
                const pinHeadGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
                const pinHead = makeMesh(`pincushion_pin_${p}`, pinHeadGeo, matBrass, false);
                pinHead.position.set(
                    0.068 * S + Math.cos(ang) * 0.010 * S,
                    -L.lowerArmLen * 0.54 + Math.sin(ang) * 0.018 * S,
                    0.016 * S + (p - 1) * 0.008 * S
                );
                arm.lowerAttachFrame.add(pinHead);
                pinHeadGeo.dispose();
            }
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matWood, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (atelierGearTier >= 3) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.13 * S;
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, 0.13 * S, 0.020 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.13 * S), { oval: 0.74 }),
                0.12
            );
            const pMesh = makeMesh(`shoulder_cap_${side}`, pGeo, matBrass);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.020 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matWood, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const hBallGeo = new THREE.SphereGeometry(L.rHipBall, 14, 10);
        leg.upperAttachFrame.add(makeMesh(`hip_ball_${side}`, hBallGeo, matJoint));
        hBallGeo.dispose();

        const kBallGeo = new THREE.SphereGeometry(L.rKneeBall, 14, 10);
        leg.lowerAttachFrame.add(makeMesh(`knee_ball_${side}`, kBallGeo, matJoint));
        kBallGeo.dispose();

        const kneeCuffGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.04, yEndFrac: 0.22,
            clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.004 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`knee_ferrule_${side}`, kneeCuffGeo, matBrass));
        kneeCuffGeo.dispose();

        const ankleCuffGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.72, yEndFrac: 0.88,
            clearance: 0.012 * S, flareTop: 0.005 * S, flareBot: 0.005 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`ankle_ferrule_${side}`, ankleCuffGeo, matBrass));
        ankleCuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matJoint, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.08 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: atelierGearTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.54, 0.03 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome', 'tool']
    });

    addAutoCollider(animGroup, { name: 'col_mannequin_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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