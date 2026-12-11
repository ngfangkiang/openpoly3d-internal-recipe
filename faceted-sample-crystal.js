// Asset: faceted_sample_crystal | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Faceted laboratory mineral specimen on a G2 clinical plinth with caliper clamps, inner emissive core & optional calibration scanner ring.
export const meta = {
    id: 'faceted_sample_crystal',
    name: 'Faceted Sample Crystal',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'science_specimen', 'orbital_icon'],
    sceneTags: ['crystal', 'mineral', 'sample', 'specimen', 'science', 'lab', 'geology', 'faceted', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        mineralType: { type: 'select', group: 'style', default: 'quartz_cyan', options: ['quartz_cyan', 'amethyst_violet', 'citrine_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crystalHeight: { type: 'number', group: 'proportion', default: 0.62, min: 0.44, max: 0.80, step: 0.06 },
        clusterCount: { type: 'integer', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasScannerRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cyan Quartz Specimen', values: { mineralType: 'quartz_cyan', accentColor: '', crystalHeight: 0.62, clusterCount: 4, hasScannerRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Lab Sample', values: { mineralType: 'quartz_cyan', accentColor: '', crystalHeight: 0.44, clusterCount: 2, hasScannerRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Amethyst Cluster', values: { mineralType: 'amethyst_violet', accentColor: '', crystalHeight: 0.80, clusterCount: 6, hasScannerRing: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'UV Fluorescence Scan', values: { mineralType: 'quartz_cyan', accentColor: '#00E5FF', crystalHeight: 0.68, clusterCount: 5, hasScannerRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Raw Citrine Geode', values: { mineralType: 'citrine_amber', accentColor: '#FF9E2C', crystalHeight: 0.56, clusterCount: 6, hasScannerRing: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['lab_specimen_pedestal', 'optical_microscope_rig', 'geology_core_analyzer', 'periodic_lattice_cube'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const mineralType = pick(options.mineralType, ['quartz_cyan', 'amethyst_violet', 'citrine_amber'], 'quartz_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crystalHeight = clamp(options.crystalHeight, 0.44, 0.80, 0.62);
    const clusterCount = clampInt(options.clusterCount, 2, 6, 4);
    const hasScannerRing = options.hasScannerRing !== undefined ? Boolean(options.hasScannerRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ mineralType, accentColor, crystalHeight, clusterCount, hasScannerRing, nightMode, scale: S });

    const PALETTES = {
        quartz_cyan: {
            crystal: '#B8F2FF', shard: '#4CC9E8', core: '#00E5FF',
            enamel: '#E6EDF3', metal: '#B8C4D0', brass: '#D4A24C', plinth: '#262C36', matrix: '#525964',
            code: 'SiO2-042', mohs: 'MOHS 7.0'
        },
        amethyst_violet: {
            crystal: '#E2C6FF', shard: '#8F5CE6', core: '#C74BFF',
            enamel: '#ECE7F2', metal: '#B0BAC8', brass: '#D8A94E', plinth: '#292434', matrix: '#4D4A5C',
            code: 'Fe3+-108', mohs: 'MOHS 7.0'
        },
        citrine_amber: {
            crystal: '#FFE8B0', shard: '#E69A2E', core: '#FF9E2C',
            enamel: '#F2ECE2', metal: '#BCC2C8', brass: '#D49A3A', plinth: '#2D2722', matrix: '#5E554B',
            code: 'SiO2-079', mohs: 'MOHS 7.0'
        }
    };
    const pal = PALETTES[mineralType] || PALETTES.quartz_cyan;
    const glowHex = resolveHex(accentColor, pal.core);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway: mineralType
    });

    const L = strictLayout({
        S,
        footH: 0.032 * S,
        plinthW: 0.66 * S,
        plinthH: 0.14 * S,
        plinthD: 0.56 * S,
        stageW: 0.52 * S,
        stageH: 0.082 * S,
        stageD: 0.46 * S,
        crystalH: crystalHeight * S,
        rCrystal: 0.112 * S,
        rMatrix: 0.185 * S,
        matrixH: 0.105 * S,
        rRing: 0.345 * S,
        clusterCount
    });

    const yPlinthBot = L.footH - 0.010 * S;
    const yPlinthMid = yPlinthBot + L.plinthH * 0.5;
    const yPlinthTop = yPlinthBot + L.plinthH;
    const yStageBot = yPlinthTop - 0.012 * S;
    const yStageTop = yStageBot + L.stageH;
    const yCavity = yStageTop - 0.012 * S;
    const yCrystalBase = yCavity + 0.016 * S;

    const matPlinth = makeMat('mat_sample_plinth', 'secondary_trim', { color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber' });
    const matEnamel = makeMat('mat_sample_enamel', 'primary_surface', { color: pal.enamel, roughness: 0.36, metalness: 0.08, hdrClearcoat: 0.65 });
    const matMetal = makeMat('mat_sample_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_sample_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matMatrix = makeMat('mat_sample_matrix', 'stone_mineral', { color: pal.matrix, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matShard = makeMat('mat_sample_shard', 'stone_mineral', {
        color: pal.shard, roughness: 0.14, metalness: 0.16, hdrClearcoat: 0.85,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.22 : 0.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.05, nightEmissive: glowHex, nightEmissiveIntensity: 0.22, nightUseAccent: true
    });
    const matCrystalOuter = makeMat('mat_sample_crystal_outer', 'glass_clear', {
        color: pal.crystal, roughness: 0.09, metalness: 0.14,
        transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false
    });
    const matCore = makeMat('mat_sample_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matLed = makeMat('mat_sample_led', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.mineralType] || PALETTES.quartz_cyan;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_sample_plinth) matByName.mat_sample_plinth.color.set(p.plinth);
        if (matByName.mat_sample_enamel) matByName.mat_sample_enamel.color.set(p.enamel);
        if (matByName.mat_sample_metal) matByName.mat_sample_metal.color.set(p.metal);
        if (matByName.mat_sample_brass) matByName.mat_sample_brass.color.set(p.brass);
        if (matByName.mat_sample_matrix) matByName.mat_sample_matrix.color.set(p.matrix);
        if (matByName.mat_sample_crystal_outer) matByName.mat_sample_crystal_outer.color.set(p.crystal);
        if (matByName.mat_sample_shard) {
            matByName.mat_sample_shard.color.set(p.shard);
            setDayEmissive(matByName.mat_sample_shard, g, 0.05);
            setNightEmissive(matByName.mat_sample_shard, g, 0.22);
        }
        if (matByName.mat_sample_core) {
            matByName.mat_sample_core.color.set(g);
            setDayEmissive(matByName.mat_sample_core, g, 0.38);
            setNightEmissive(matByName.mat_sample_core, g, 1.45);
        }
        if (matByName.mat_sample_led) {
            matByName.mat_sample_led.color.set(g);
            setDayEmissive(matByName.mat_sample_led, g, 0.45);
            setNightEmissive(matByName.mat_sample_led, g, 1.50);
        }
    });

    const plinth = markNamedPart(makeMesh('sample_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness), matPlinth));
    plinth.position.set(0, yPlinthMid, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.105 * S, L.footH, 0.105 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`sample_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.39), L.footH * 0.5, sz * (L.plinthD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const stageCollar = markNamedPart(makeMesh('sample_stage_collar', makeRoundedBox(L.stageW, L.stageH, L.stageD, 0.026 * S, 3, roleProfile.smoothness), matEnamel));
    stageCollar.position.set(0, yStageBot + L.stageH * 0.5, 0);
    animGroup.add(stageCollar);

    const stageRecessGeo = makeRecessedPanel(L.stageW * 0.80, 0.036 * S, L.stageD * 0.80, 0.028 * S, 0.022 * S, 0.006 * S, { upAxis: '+y' });
    const stageRecess = markNamedPart(makeMesh('sample_stage_recess', stageRecessGeo, matPlinth));
    stageRecess.position.set(0, yStageTop - 0.008 * S, 0);
    animGroup.add(stageRecess);
    stageRecessGeo.dispose();

    const studGeo = new THREE.CylinderGeometry(0.012 * S, 0.014 * S, 0.014 * S, 8);
    for (const [si, sx, sz] of [
        [1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]
    ]) {
        const stud = makeMesh(`sample_stage_stud_${si}`, studGeo, matBrass);
        stud.position.set(sx * (L.stageW * 0.43), yStageTop + 0.004 * S, sz * (L.stageD * 0.42));
        animGroup.add(stud);
    }
    studGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh('sample_plaque_bezel', makeRoundedBox(0.32 * S, 0.088 * S, 0.040 * S, 0.010 * S, 2, roleProfile.smoothness), matMetal));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
    const matPlaque = makeCanvasDecal('mat_sample_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#11161F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.strokeStyle = '#6E8299';
        ctx2d.lineWidth = 3;
        ctx2d.beginPath();
        ctx2d.moveTo(58, 34);
        ctx2d.lineTo(86, 56);
        ctx2d.lineTo(86, 104);
        ctx2d.lineTo(58, 126);
        ctx2d.lineTo(30, 104);
        ctx2d.lineTo(30, 56);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(58, 80, 10, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText(pal.code, 114, 72, 230);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText(pal.mohs, 114, 118, 200);
        ctx2d.fillStyle = '#303A4A';
        ctx2d.fillRect(360, 44, 116, 18);
        ctx2d.fillRect(360, 76, 116, 18);
        ctx2d.fillRect(360, 108, 116, 18);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(360, 44, 92, 18);
        ctx2d.fillRect(360, 76, 74, 18);
        ctx2d.fillRect(360, 108, 104, 18);
    }, { width: 512, height: 160, dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true });
    mountSurfaceDecal('sample_plaque_face', plaqueHousing, matPlaque, [0.275 * S, 0.066 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const rearBayGeo = makeRecessedPanel(L.plinthW * 0.54, L.plinthH * 0.58, 0.036 * S, 0.022 * S, 0.018 * S, 0.005 * S);
    const rearBay = markNamedPart(makeMesh('sample_rear_bay', rearBayGeo, matMetal));
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, yPlinthMid, -L.plinthD * 0.5 - 0.004 * S);
    animGroup.add(rearBay);
    rearBayGeo.dispose();

    const rearPort = makeMesh('sample_rear_port', makeRoundedBox(0.11 * S, 0.036 * S, 0.026 * S, 0.006 * S, 2, 2.4), matBrass);
    rearPort.position.set(0, yPlinthMid, -L.plinthD * 0.5 - 0.010 * S);
    animGroup.add(rearPort);

    const ledGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const led = makeMesh(`sample_rear_led_${sx > 0 ? 'l' : 'r'}`, ledGeo, matLed, false);
        led.position.set(sx * (L.plinthW * 0.34), yPlinthMid, -L.plinthD * 0.5 - 0.004 * S);
        animGroup.add(led);
    }
    ledGeo.dispose();

    const matrixRaw = makeSmoothBlob(L.rMatrix, { wSeg: 10, hSeg: 7, amp: 0.14, freq: 2.2, scaleX: 1.06, scaleY: 0.54, scaleZ: 0.94, seed: 17 });
    const matrixGeo = bakeConvexEdgeHighlight(makeFaceted(matrixRaw), 0.16);
    const matrixRock = markNamedPart(makeMesh('sample_matrix_rock', matrixGeo, matMatrix));
    matrixRock.position.set(0, yCavity + L.matrixH * 0.36, 0);
    animGroup.add(matrixRock);
    matrixGeo.dispose();

    const collarRaw = makeLatheProfile([
        [0, 0], [L.rCrystal * 1.18, 0], [L.rCrystal * 1.24, 0.026 * S],
        [L.rCrystal * 1.02, 0.038 * S], [0, 0.032 * S]
    ], 6);
    const collarGeo = bakeConvexEdgeHighlight(makeFaceted(collarRaw), 0.18);
    const crystalCollar = markNamedPart(makeMesh('sample_crystal_collar', collarGeo, matBrass));
    crystalCollar.position.set(0, yCavity + L.matrixH * 0.58, 0);
    animGroup.add(crystalCollar);
    collarGeo.dispose();

    const padGeo = makeRoundedBox(0.034 * S, 0.026 * S, 0.024 * S, 0.006 * S, 2, 2.4);
    for (let i = 0; i < 3; i++) {
        const ang = (i * 120 + 30) * (Math.PI / 180);
        const c = Math.cos(ang), s = Math.sin(ang);
        const rBase = L.rMatrix * 1.12;
        const rMid = L.rMatrix * 1.16;
        const rTip = L.rMatrix * 0.88;
        const yGrip = yCavity + L.matrixH * 0.64;
        const armGeo = makeTaperedTube([
            [c * rBase, yStageTop - 0.012 * S, s * rBase],
            [c * rMid, yStageTop + 0.036 * S, s * rMid],
            [c * rTip, yGrip, s * rTip]
        ], [0.014 * S, 0.011 * S, 0.009 * S], 8, 6, { profile: 'strap', widthHint: [0, 1, 0] });
        animGroup.add(makeMesh(`sample_clamp_arm_${i + 1}`, armGeo, matMetal));
        armGeo.dispose();

        const pad = makeMesh(`sample_clamp_pad_${i + 1}`, padGeo, matBrass);
        pad.position.set(c * rTip, yGrip, s * rTip);
        pad.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(pad);
    }
    padGeo.dispose();

    const spireRaw = makeLatheProfile([
        [0, 0],
        [L.rCrystal * 0.86, 0.018 * S],
        [L.rCrystal, L.crystalH * 0.22],
        [L.rCrystal * 0.96, L.crystalH * 0.68],
        [L.rCrystal * 0.60, L.crystalH * 0.84],
        [0, L.crystalH]
    ], 6);
    const spireGeo = bakeConvexEdgeHighlight(makeFaceted(spireRaw), 0.24);
    const crystalOuter = markNamedPart(makeMesh('sample_crystal_outer', spireGeo, matCrystalOuter, false));
    crystalOuter.position.set(0, yCrystalBase, 0);
    animGroup.add(crystalOuter);
    spireGeo.dispose();

    const coreH = L.crystalH * 0.54;
    const rCore = L.rCrystal * 0.52;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, yCrystalBase + L.crystalH * 0.45, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.75 }
    }));
    const coreRaw = makeLatheProfile([
        [0, -coreH * 0.5],
        [rCore, -coreH * 0.14],
        [rCore * 0.96, coreH * 0.16],
        [0, coreH * 0.5]
    ], 6);
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(coreRaw), 0.22);
    corePivot.add(markNamedPart(makeMesh('sample_crystal_core', coreGeo, matCore, false)));
    coreGeo.dispose();

    const shardSpecs = [
        { azDeg: 22, tiltDeg: 22, hFrac: 0.52, rFrac: 0.48, distFrac: 0.96 },
        { azDeg: 145, tiltDeg: 25, hFrac: 0.46, rFrac: 0.44, distFrac: 1.00 },
        { azDeg: 252, tiltDeg: 20, hFrac: 0.56, rFrac: 0.46, distFrac: 0.94 },
        { azDeg: 82, tiltDeg: 27, hFrac: 0.38, rFrac: 0.38, distFrac: 1.06 },
        { azDeg: 202, tiltDeg: 24, hFrac: 0.42, rFrac: 0.40, distFrac: 1.04 },
        { azDeg: 315, tiltDeg: 26, hFrac: 0.36, rFrac: 0.36, distFrac: 1.08 }
    ];
    for (let i = 0; i < L.clusterCount; i++) {
        const sp = shardSpecs[i];
        const az = (sp.azDeg + (rand() - 0.5) * 6) * (Math.PI / 180);
        const tilt = (sp.tiltDeg + (rand() - 0.5) * 4) * (Math.PI / 180);
        const shardH = L.crystalH * sp.hFrac;
        const rShard = L.rCrystal * sp.rFrac;
        const shardRaw = makeLatheProfile([
            [0, 0],
            [rShard * 0.88, 0.012 * S],
            [rShard, shardH * 0.70],
            [0, shardH]
        ], 6);
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(shardRaw), 0.20);
        const shardMesh = makeMesh(`sample_shard_${i + 1}`, shardGeo, matShard);
        const dist = L.rCrystal * sp.distFrac;
        shardMesh.position.set(Math.cos(az) * dist, yCrystalBase + 0.010 * S, Math.sin(az) * dist);
        shardMesh.rotation.order = 'YXZ';
        shardMesh.rotation.set(tilt, -az + Math.PI * 0.5, 0);
        animGroup.add(shardMesh);
        shardGeo.dispose();
    }

    if (hasScannerRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, yCrystalBase + L.crystalH * 0.48, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringTiltGroup = makeMesh('sample_scanner_ring', new THREE.TorusGeometry(L.rRing, 0.013 * S, 8, 28), matMetal);
        ringTiltGroup.rotation.set(Math.PI * 0.5 + 0.26, 0, 0.14);
        ringPivot.add(ringTiltGroup);

        const podGeo = makeRoundedBox(0.044 * S, 0.032 * S, 0.056 * S, 0.008 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            const pod = makeMesh(`sample_scanner_pod_${sx > 0 ? 'l' : 'r'}`, podGeo, matBrass);
            pod.position.set(sx * L.rRing, 0, 0);
            ringTiltGroup.add(pod);
        }
        podGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, yCrystalBase + L.crystalH + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_sample_crystal_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}