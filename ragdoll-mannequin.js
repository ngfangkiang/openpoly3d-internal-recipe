// Asset: ragdoll_mannequin | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Shading: hybrid
// Stylized vinyl crash-test & artist ragdoll mannequin with articulated BJD joints and telemetry rig.

export const meta = {
    id: 'ragdoll_mannequin',
    name: 'Ragdoll Mannequin',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'mannequin', 'ragdoll', 'crash_test', 'wooden_dummy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crash_test_yellow', options: ['crash_test_yellow', 'artist_birch_wood', 'cyber_proto_gray'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'test_sensor_band', options: ['bare_dummy', 'test_sensor_band', 'impact_helmet'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crash Test Hero',
            values: { colorway: 'crash_test_yellow', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'test_sensor_band', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Artist Wood Dummy',
            values: { colorway: 'artist_birch_wood', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'bare_dummy', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Impact Rig',
            values: { colorway: 'crash_test_yellow', accentColor: '#FF5722', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'impact_helmet', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Telemetry Night Run',
            values: { colorway: 'cyber_proto_gray', accentColor: '#00E5FF', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'test_sensor_band', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Prototype',
            values: { colorway: 'cyber_proto_gray', accentColor: '#FF9E2C', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'impact_helmet', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['crash_test_barrier', 'physics_spring_catapult', 'telemetry_control_console', 'wooden_target_dummy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crash_test_yellow', 'artist_birch_wood', 'cyber_proto_gray'], 'crash_test_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['bare_dummy', 'test_sensor_band', 'impact_helmet'], 'test_sensor_band');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crash_test_yellow: {
            body: '#E8B838', joint: '#353B45', pad: '#525964', strap: '#464E5A',
            metal: '#C2CCD6', visor: '#2B3A4A', led: '#FF9E2C', iris: '#2E333B'
        },
        artist_birch_wood: {
            body: '#D6A972', joint: '#6E4726', pad: '#8C6848', strap: '#5A3A22',
            metal: '#D4A24C', visor: '#4A3525', led: '#FF9E2C', iris: '#4A3525'
        },
        cyber_proto_gray: {
            body: '#C8D1DC', joint: '#2E343E', pad: '#4A5260', strap: '#3A414A',
            metal: '#B8C4D0', visor: '#1E2E3E', led: '#00E5FF', iris: '#00B8D4'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crash_test_yellow;
    const ledHex = resolveHex(accentColor, pal.led);
    const isWood = colorway === 'artist_birch_wood';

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
        rEye: 0.062 * 0.42 * S,
        rShoulderBall: 0.056 * S,
        rElbowBall: 0.048 * S,
        rKneeBall: 0.056 * S,
        rTempleDisc: 0.036 * S
    });

    const matBody = makeMat('mat_mannequin_body', isWood ? 'wood_natural' : 'organic_skin', {
        color: pal.body,
        roughness: isWood ? 0.68 : 0.44,
        metalness: 0.03,
        microKind: isWood ? 'wood' : 'panel_lines'
    });
    const matJoint = makeMat('mat_mannequin_joint', 'primary_surface', {
        color: pal.joint,
        roughness: isWood ? 0.72 : 0.36,
        metalness: isWood ? 0.04 : 0.42,
        hdrMetalness: isWood ? 0.06 : 0.68,
        aoBottom: 0.70
    });
    const matPad = makeMat('mat_mannequin_pad', 'cloth_accent', {
        color: pal.pad,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matStrap = makeMat('mat_mannequin_strap', 'secondary_trim', {
        color: pal.strap,
        roughness: 0.72,
        metalness: 0.04,
        microKind: isWood ? 'leather' : 'rubber'
    });
    const matMetal = makeMat('mat_mannequin_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        hdrClearcoat: 0.35
    });
    const matVisor = makeMat('mat_mannequin_visor', 'glass_clear', {
        color: pal.visor,
        roughness: 0.12,
        metalness: 0.35,
        hdrMetalness: 0.55,
        clearcoat: 0.8,
        clearcoatRoughness: 0.1
    });
    const matLed = makeMat('mat_mannequin_led', 'emissive_core', {
        color: ledHex,
        roughness: 0.14,
        metalness: 0.10,
        emissive: ledHex,
        emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: ledHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: ledHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matFiducial = makeCanvasDecal('decal_fiducial_target', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = Math.min(w, h) * 0.46;
        ctx.fillStyle = '#F6C945';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1E2228';
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, r, 0, Math.PI * 0.5);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, r, Math.PI, Math.PI * 1.5);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#1E2228';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.94, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.12, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.04 });

    const matSerial = makeCanvasDecal('decal_spine_serial', (ctx, w, h) => {
        ctx.fillStyle = '#242930';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#F6C945';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F6C945';
        ctx.fillRect(24, 24, w - 48, 34);
        ctx.fillStyle = '#1E2228';
        ctx.font = 'bold 22px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TEST RIG // 01', w * 0.5, 42, w - 56);
        ctx.fillStyle = '#E6EDF5';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('RD-77B', w * 0.5, h * 0.62, w - 48);
        ctx.fillStyle = '#9AA5B4';
        ctx.font = '18px monospace';
        ctx.fillText('11-DOF TELEMETRY', w * 0.5, h * 0.84, w - 48);
    }, { width: 256, height: 192, transparent: false, roughness: 0.38, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crash_test_yellow;
        const g = rHex(applied.accentColor, p.led);
        if (matByName.mat_mannequin_body) matByName.mat_mannequin_body.color.set(p.body);
        if (matByName.mat_mannequin_joint) matByName.mat_mannequin_joint.color.set(p.joint);
        if (matByName.mat_mannequin_pad) matByName.mat_mannequin_pad.color.set(p.pad);
        if (matByName.mat_mannequin_strap) matByName.mat_mannequin_strap.color.set(p.strap);
        if (matByName.mat_mannequin_metal) matByName.mat_mannequin_metal.color.set(p.metal);
        if (matByName.mat_mannequin_visor) matByName.mat_mannequin_visor.color.set(p.visor);
        if (matByName.mat_mannequin_led) {
            matByName.mat_mannequin_led.color.set(g);
            setDayEmissive(matByName.mat_mannequin_led, g, 0.25);
            setNightEmissive(matByName.mat_mannequin_led, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth,
        chestRx: L.torsoW * 0.5,
        chestRz: L.torsoD * 0.5
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matBody));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const waistRingGeo = makeLatheProfile([
        [0, 0],
        [hipSlice.rx * 0.88, 0],
        [hipSlice.rx * 0.94, 0.018 * S],
        [hipSlice.rx * 0.86, 0.048 * S],
        [hipSlice.rx * 0.92, 0.068 * S],
        [0, 0.068 * S]
    ], 18, [1.0, 1.0, hipSlice.rz / Math.max(0.05, hipSlice.rx)]);
    const waistRing = makeMesh('waist_joint_ring', waistRingGeo, matJoint);
    waistRing.position.set(0, 0.068 * S, 0);
    trunk.hipsPivot.add(waistRing);
    waistRingGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hipRing = makeMesh(`hip_socket_ring_${side}`, new THREE.CylinderGeometry(0.064 * S, 0.068 * S, 0.045 * S, 12), matJoint);
        hipRing.position.set(sgn * L.hipSpreadX, -0.015 * S, 0);
        trunk.hipsPivot.add(hipRing);
    }

    const torsoMesh = markNamedPart(makeMesh('mannequin_torso', torsoSpec.makeTorsoGeo(), matBody));
    trunk.torsoPivot.add(torsoMesh);

    const chestPadGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.92, {
        isArmorPlate: true,
        clearance: 0.010 * S,
        thickness: 0.016 * S
    });
    const chestPad = markNamedPart(makeMesh('chest_impact_plate', chestPadGeo, matPad));
    chestPad.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestPad);
    chestPadGeo.dispose();

    mountSurfaceDecal('chest_fiducial_decal', chestPad, matFiducial, [0.105 * S, 0.105 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        offsetUV: [0, 0.012 * S],
        parent: trunk.upperTorsoHost
    });

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.06 * S, 0.14 * S, {
        overOuterGarment: true,
        thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('mannequin_belt', beltGeo, matStrap)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.002 * S);
    const buckle = makeMesh('mannequin_belt_buckle', makeRoundedBox(0.062 * S, 0.052 * S, 0.024 * S, 0.008 * S, 2, 2.5), matMetal, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);

    const buckleLed = makeMesh('belt_buckle_led', makeRoundedBox(0.026 * S, 0.014 * S, 0.008 * S, 0.003 * S, 2, 2.2), matLed, false);
    buckleLed.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(buckleLed);

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.55, 0.004 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.10 * S, -1.15, 0.004 * S);
    const harnessStrapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest',
        clearance: 0.008 * S,
        strapWidth: 0.038 * S,
        strapThick: 0.012 * S,
        inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('diagonal_harness_strap', harnessStrapGeo, matStrap)));
    harnessStrapGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.10 * S, Math.PI * 0.48, 0.018 * S);
    const pouchBody = markNamedPart(makeMesh('telemetry_pouch_l', makeRoundedBox(0.048 * S, 0.076 * S, 0.064 * S, 0.010 * S, 2, 2.4), matStrap));
    pouchBody.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    trunk.torsoPivot.add(pouchBody);

    const pouchLatch = makeMesh('telemetry_pouch_latch', makeRoundedBox(0.014 * S, 0.022 * S, 0.022 * S, 0.004 * S, 2, 2.2), matMetal, false);
    pouchLatch.position.set(pouchPos[0] + 0.024 * S, pouchPos[1] + 0.008 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchLatch);

    const pouchLed = makeMesh('telemetry_pouch_led', makeRoundedBox(0.010 * S, 0.012 * S, 0.012 * S, 0.003 * S, 2, 2.0), matLed, false);
    pouchLed.position.set(pouchPos[0] + 0.023 * S, pouchPos[1] + 0.024 * S, pouchPos[2] + 0.014 * S);
    trunk.torsoPivot.add(pouchLed);

    const backPodZ = -(L.torsoD * 0.50 + 0.026 * S);
    const backPodY = trunk.toUpperTorsoY(L.torsoH * 0.64);
    const backPodGeo = makeRecessedPanel(0.165 * S, 0.175 * S, 0.068 * S, 0.018 * S, 0.014 * S, 0.010 * S, { upAxis: '-z' });
    const backPod = markNamedPart(makeMesh('spine_telemetry_pod', backPodGeo, matJoint));
    backPod.position.set(0, backPodY, backPodZ);
    trunk.upperTorsoHost.add(backPod);
    backPodGeo.dispose();

    mountSurfaceDecal('spine_serial_decal', backPod, matSerial, [0.118 * S, 0.092 * S], {
        face: '-z',
        shape: 'rect',
        insideRecess: true,
        recessDepth: 0.014 * S,
        surfaceOffset: 0.0045,
        offsetUV: [0, -0.006 * S],
        parent: trunk.upperTorsoHost
    });

    for (const sgn of [-1, 1]) {
        const rib = makeMesh(`spine_rib_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.022 * S, 0.12 * S, 0.030 * S, 0.006 * S, 2, 2.3), matMetal, false);
        rib.position.set(sgn * 0.092 * S, backPodY, backPodZ + 0.012 * S);
        trunk.upperTorsoHost.add(rib);

        const backLed = makeMesh(`spine_led_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, 0.014 * S, 0.012 * S, 0.004 * S, 2, 2.2), matLed, false);
        backLed.position.set(sgn * 0.044 * S, backPodY + 0.062 * S, backPodZ - 0.032 * S);
        trunk.upperTorsoHost.add(backLed);
    }

    const backHandle = makeMesh('spine_grab_handle', makeTaperedTube([
        [-0.056 * S, backPodY + 0.080 * S, backPodZ + 0.004 * S],
        [-0.044 * S, backPodY + 0.118 * S, backPodZ - 0.010 * S],
        [0.044 * S, backPodY + 0.118 * S, backPodZ - 0.010 * S],
        [0.056 * S, backPodY + 0.080 * S, backPodZ + 0.004 * S]
    ], 0.010 * S, 12, 8), matMetal);
    trunk.upperTorsoHost.add(backHandle);

    const neckGeo = makeLatheProfile([
        [0, 0],
        [0.062 * S, 0],
        [0.062 * S, 0.024 * S],
        [0.050 * S, 0.042 * S],
        [0.060 * S, 0.058 * S],
        [0.050 * S, 0.076 * S],
        [0.058 * S, 0.096 * S],
        [0.056 * S, 0.115 * S],
        [0, 0.115 * S]
    ], 16);
    const neckMesh = markNamedPart(makeMesh('neck_column', neckGeo, matJoint));
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.035 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const neckCollarGeo = makeLatheProfile([
        [0, 0],
        [0.076 * S, 0],
        [0.078 * S, 0.018 * S],
        [0.070 * S, 0.032 * S],
        [0, 0.032 * S]
    ], 16);
    const neckCollar = makeMesh('neck_collar_ring', neckCollarGeo, matMetal);
    neckCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(neckCollar);
    neckCollarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('mannequin_head', makeVinylHead(L.headH, 20), matBody));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye,
            irisColor: pal.iris,
            pupilShape: 'round',
            highlightStyle: 'single',
            showLash: false,
            showEyelid: true,
            eyelidColor: pal.body,
            skinMat: matBody
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot,
            azimuthDeg: sgn * 22,
            elevationDeg: -4,
            normalOffset: -L.rEye * 0.22
        });
    }

    buildHumanoidFacialFeatures(
        headMesh,
        trunk.headPivot,
        { skin: matBody, nose: matBody, lip: matJoint },
        { headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'stoic_line' }
    );

    const templeDiscGeo = makeLatheProfile([
        [0, 0],
        [L.rTempleDisc, 0],
        [L.rTempleDisc, 0.014 * S],
        [L.rTempleDisc * 0.90, 0.018 * S],
        [0, 0.018 * S]
    ], 16);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tPt = evalVinylHeadPoint(L.headH, sgn * 88, -2, -0.004 * S);
        const disc = makeMesh(`temple_marker_${side}`, templeDiscGeo, matMetal);
        disc.position.set(tPt[0], L.headH * 0.46 + tPt[1], tPt[2]);
        disc.rotation.set(0, 0, -sgn * Math.PI * 0.5);
        trunk.headPivot.add(disc);
        mountSurfaceDecal(`temple_fiducial_${side}`, disc, matFiducial, [L.rTempleDisc * 1.65, L.rTempleDisc * 1.65], {
            face: sgn > 0 ? '+x' : '-x',
            shape: 'circle',
            surfaceOffset: 0.0045,
            parent: trunk.headPivot
        });
    }
    templeDiscGeo.dispose();

    if (headgearStyle === 'bare_dummy') {
        const crownPt = evalVinylHeadPoint(L.headH, 0, 88, -0.006 * S);
        const crownCapGeo = makeLatheProfile([
            [0, 0],
            [0.056 * S, 0],
            [0.052 * S, 0.014 * S],
            [0.022 * S, 0.020 * S],
            [0, 0.020 * S]
        ], 16);
        const crownCap = markNamedPart(makeMesh('crown_bolt_cap', crownCapGeo, matMetal));
        crownCap.position.set(crownPt[0], L.headH * 0.46 + crownPt[1], crownPt[2]);
        trunk.headPivot.add(crownCap);
        crownCapGeo.dispose();

        const crownStripePts = [48, 72, 90, 112, 138].map((el) => {
            const p = evalVinylHeadPoint(L.headH, el <= 90 ? 0 : 180, el <= 90 ? el : 180 - el, 0.004 * S);
            return [p[0], L.headH * 0.46 + p[1], p[2]];
        });
        trunk.headPivot.add(makeMesh('crown_align_stripe', makeTaperedTube(crownStripePts, 0.012 * S, 12, 6, { profile: 'strap', widthHint: [1, 0, 0] }), matJoint));
    } else if (headgearStyle === 'test_sensor_band') {
        const bandPts = [];
        for (let i = 0; i < 16; i++) {
            const az = (i / 16) * 360 - 180;
            const p = evalVinylHeadPoint(L.headH, az, 26, 0.008 * S);
            bandPts.push([p[0], L.headH * 0.46 + p[1], p[2]]);
        }
        const sensorBand = markNamedPart(makeMesh('telemetry_headband', makeTaperedTube(bandPts, 0.016 * S, 24, 8, { closed: true, profile: 'strap', normalHint: [0, 1, 0] }), matStrap));
        trunk.headPivot.add(sensorBand);

        const browPt = evalVinylHeadPoint(L.headH, 0, 26, 0.016 * S);
        const browPod = markNamedPart(makeMesh('brow_sensor_pod', makeRoundedBox(0.088 * S, 0.040 * S, 0.036 * S, 0.009 * S, 2, 2.4), matJoint));
        browPod.position.set(browPt[0], L.headH * 0.46 + browPt[1], browPt[2]);
        trunk.headPivot.add(browPod);

        const browLed = makeMesh('brow_sensor_led', makeRoundedBox(0.052 * S, 0.014 * S, 0.010 * S, 0.004 * S, 2, 2.2), matLed, false);
        browLed.position.set(browPt[0], L.headH * 0.46 + browPt[1], browPt[2] + 0.018 * S);
        trunk.headPivot.add(browLed);

        const antBase = evalVinylHeadPoint(L.headH, -68, 36, 0.006 * S);
        const antMount = makeMesh('telemetry_antenna_base', makeRoundedBox(0.028 * S, 0.038 * S, 0.032 * S, 0.007 * S, 2, 2.2), matMetal);
        antMount.position.set(antBase[0], L.headH * 0.46 + antBase[1], antBase[2]);
        trunk.headPivot.add(antMount);

        const antRod = makeMesh('telemetry_antenna_rod', makeTaperedTube([
            [antBase[0], L.headH * 0.46 + antBase[1] + 0.010 * S, antBase[2]],
            [antBase[0] - 0.016 * S, L.headH * 0.46 + antBase[1] + 0.135 * S, antBase[2] - 0.014 * S]
        ], [0.008 * S, 0.0045 * S], 8, 8), matMetal);
        trunk.headPivot.add(antRod);

        const antTip = makeMesh('telemetry_antenna_tip', new THREE.SphereGeometry(0.014 * S, 10, 8), matLed, false);
        antTip.position.set(antBase[0] - 0.016 * S, L.headH * 0.46 + antBase[1] + 0.142 * S, antBase[2] - 0.014 * S);
        trunk.headPivot.add(antTip);
    } else if (headgearStyle === 'impact_helmet') {
        const helmCfg = {
            style: 'combat_helm',
            expand: 1.07,
            wallThick: 0.020 * S,
            faceOpenHalfWDeg: 56,
            faceTopElevDeg: 26,
            faceBotElevDeg: -14,
            chinGuard: false,
            crownRidge: 0.016 * S
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('impact_test_helmet', helmGeo, matJoint));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle' });
        const visorMesh = markNamedPart(makeMesh('impact_helmet_visor', visorGeo, matVisor));
        visorMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();

        const crestPt = evalVinylHeadPoint(L.headH, 0, 86, 0.022 * S);
        const crestLed = makeMesh('helmet_crest_beacon', makeRoundedBox(0.030 * S, 0.018 * S, 0.072 * S, 0.005 * S, 2, 2.2), matLed, false);
        crestLed.position.set(crestPt[0], L.headH * 0.46 + crestPt[1], crestPt[2]);
        trunk.headPivot.add(crestLed);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const earPt = evalVinylHeadPoint(L.headH, sgn * 90, 2, 0.020 * S);
            const earPod = makeMesh(`helmet_ear_pod_${side}`, makeRoundedBox(0.026 * S, 0.068 * S, 0.068 * S, 0.010 * S, 2, 2.4), matMetal);
            earPod.position.set(earPt[0], L.headH * 0.46 + earPt[1], earPt[2]);
            trunk.headPivot.add(earPod);
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matBody, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: 0.056 * S,
            rJoint: 0.046 * S,
            rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20,
            lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`,
            lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const shoulderBall = makeMesh(`shoulder_ball_${side}`, new THREE.SphereGeometry(L.rShoulderBall, 12, 10), matJoint);
        arm.upperAttachFrame.add(shoulderBall);

        const upperBandGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.34, yEndFrac: 0.68, clearance: 0.012 * S, flareTop: 0.005 * S, flareBot: 0.005 * S });
        arm.upperAttachFrame.add(makeMesh(`upper_arm_band_${side}`, upperBandGeo, matPad));
        upperBandGeo.dispose();

        const elbowBall = makeMesh(`elbow_ball_${side}`, new THREE.SphereGeometry(L.rElbowBall, 12, 10), matJoint);
        arm.lowerAttachFrame.add(elbowBall);

        const bracerGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.25, yEndFrac: 0.84, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.005 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`forearm_guard_${side}`, bracerGeo, matStrap)));
        bracerGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matJoint, {
            lowerArmLen: L.lowerArmLen,
            endRestRot: arm.endRestRot,
            scale: S
        });

        const wristRing = makeMesh(`wrist_ring_${side}`, new THREE.CylinderGeometry(0.038 * S, 0.040 * S, 0.022 * S, 10), matMetal);
        wristRing.position.set(mitten.gripLocalPos[0], mitten.gripLocalPos[1] + 0.036 * S, mitten.gripLocalPos[2]);
        mitten.host.add(wristRing);

        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                {
                    role: 'pauldron_hinge',
                    order: 'XYZ',
                    axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.11);
            const pH = 0.132 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_bumper_${side}`, pGeo, matPad));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            for (const zOff of [-0.032 * S, 0.032 * S]) {
                const bolt = makeMesh(`pauldron_bolt_${side}_${zOff > 0 ? 'f' : 'b'}`, new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.014 * S, 8), matMetal, false);
                bolt.position.set(sgn * (pW * 0.22), 0.034 * S, zOff);
                pPivot.add(bolt);
            }

            if (pauldronsTier >= 3) {
                const rollBar = makeMesh(`pauldron_rollbar_${side}`, makeTaperedTube([
                    [sgn * 0.012 * S, 0.044 * S, -0.042 * S],
                    [sgn * (pW * 0.52), 0.030 * S, -0.038 * S],
                    [sgn * (pW * 0.52), 0.030 * S, 0.038 * S],
                    [sgn * 0.012 * S, 0.044 * S, 0.042 * S]
                ], 0.011 * S, 12, 8), matMetal);
                pPivot.add(rollBar);

                const flange = makeMesh(`pauldron_flange_${side}`, makeRoundedBox(0.024 * S, 0.058 * S, 0.104 * S, 0.006 * S, 2, 2.3), matJoint);
                flange.position.set(sgn * (pW * 0.68), -0.012 * S, 0);
                flange.rotation.set(0, 0, -sgn * 0.36);
                pPivot.add(flange);
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matBody, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: 0.068 * S,
            rJoint: 0.056 * S,
            rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0],
            isLeg: true,
            profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const thighBandGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.36, yEndFrac: 0.66, clearance: 0.012 * S, flareTop: 0.005 * S, flareBot: 0.005 * S });
        leg.upperAttachFrame.add(makeMesh(`thigh_band_${side}`, thighBandGeo, matPad));
        thighBandGeo.dispose();

        const kneeBall = makeMesh(`knee_ball_${side}`, new THREE.SphereGeometry(L.rKneeBall, 12, 10), matJoint);
        leg.lowerAttachFrame.add(kneeBall);

        const kneeCap = markNamedPart(makeMesh(`knee_bumper_${side}`, makeRoundedBox(0.072 * S, 0.076 * S, 0.036 * S, 0.014 * S, 2, 2.5), matStrap));
        kneeCap.position.set(0, -0.006 * S, 0.046 * S);
        leg.lowerAttachFrame.add(kneeCap);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matStrap,
            sole: matJoint,
            hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), -(L.torsoD * 0.50 + 0.062 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.54, 0.06 * S, 0], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_mannequin_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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