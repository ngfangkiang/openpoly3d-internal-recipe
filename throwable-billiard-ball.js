// Asset: throwable_billiard_ball | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// Archetype: projectile_ammo | Rig: projectile_flight | Pivot: center (locked, +Z flight)
export const meta = {
    id: 'throwable_billiard_ball',
    name: 'Trick-Shot Throwable Billiard Ball',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core'],
    sceneTags: ['projectile', 'billiard', 'throwable', 'arcade', 'trick_shot', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        ballStyle: { type: 'select', group: 'style', default: 'eight_ball', options: ['eight_ball', 'nine_ball', 'crimson_three', 'cue_ivory'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ballRadius: { type: 'number', group: 'proportion', default: 0.145, min: 0.12, max: 0.17, step: 0.005 },
        finCount: { type: 'number', group: 'structure', default: 3, min: 3, max: 4, step: 1 },
        hasGyroRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: '8-Ball Trick Shot', values: { ballStyle: 'eight_ball', accentColor: '', ballRadius: 0.145, finCount: 3, hasGyroRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Cue Dart', values: { ballStyle: 'cue_ivory', accentColor: '', ballRadius: 0.12, finCount: 3, hasGyroRing: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy 9-Ball Breaker', values: { ballStyle: 'nine_ball', accentColor: '', ballRadius: 0.17, finCount: 4, hasGyroRing: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Neon Break 8-Ball', values: { ballStyle: 'eight_ball', accentColor: '#00E5FF', ballRadius: 0.15, finCount: 3, hasGyroRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Quad-Fin Crimson 3', values: { ballStyle: 'crimson_three', accentColor: '#FF9E2C', ballRadius: 0.14, finCount: 4, hasGyroRing: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['billiard_chalk_grenade', 'brass_cue_spear', 'pocket_rack_mine', 'neon_break_shockwave'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeLatheProfile, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const ballStyle = pick(options.ballStyle, ['eight_ball', 'nine_ball', 'crimson_three', 'cue_ivory'], 'eight_ball');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ballRadius = clamp(options.ballRadius, 0.12, 0.17, 0.145);
    const finCount = clampInt(options.finCount, 3, 4, 3);
    const hasGyroRing = options.hasGyroRing !== undefined ? Boolean(options.hasGyroRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ ballStyle, accentColor, ballRadius, finCount, hasGyroRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'epic'
    });

    const PALETTES = {
        eight_ball: { ball: '#242933', brass: '#D4A24C', steel: '#4A5260', strap: '#5A3A22', fin: '#2E7D4B', glow: '#00E5FF', num: '8', numInk: '#1A1F28', isCue: false },
        nine_ball: { ball: '#E8B638', brass: '#C9933B', steel: '#3E4652', strap: '#6E4726', fin: '#2F6FD6', glow: '#FF9E2C', num: '9', numInk: '#1A1F28', isCue: false },
        crimson_three: { ball: '#C93B4B', brass: '#DFB05A', steel: '#3A414A', strap: '#4D3020', fin: '#2E6F40', glow: '#FF3B6B', num: '3', numInk: '#1A1F28', isCue: false },
        cue_ivory: { ball: '#FFF6E5', brass: '#D4A24C', steel: '#525964', strap: '#7A4F2B', fin: '#C93B4B', glow: '#00E5FF', num: '', numInk: '#C93B4B', isCue: true }
    };
    const pal = PALETTES[ballStyle] || PALETTES.eight_ball;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBall = ballRadius * S;
    const L = strictLayout({
        S,
        rBall,
        rCollarFront: rBall * 0.64,
        rCollarRear: rBall * 0.58,
        rStriker: rBall * 0.28,
        rGyro: rBall * 0.86,
        rPullRing: 0.030 * S,
        rRivet: 0.009 * S,
        noseCollarStartZ: rBall * 0.60,
        noseCollarEndZ: rBall + 0.044 * S,
        noseTipZ: rBall + 0.072 * S,
        rearCollarStartZ: -rBall * 0.60,
        rearCollarEndZ: -rBall - 0.056 * S,
        finLen: 0.115 * S,
        finHeight: 0.072 * S,
        tailTipZ: -rBall - 0.125 * S
    });

    const matBall = makeMat('mat_billiard_ball', 'primary_surface', {
        color: pal.ball, roughness: 0.14, metalness: 0.06,
        hdrClearcoat: 0.92, hdrClearcoatRoughness: 0.08, aoAxis: 'uniform'
    });
    const matBrass = makeMat('mat_billiard_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matSteel = makeMat('mat_billiard_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matStrap = makeMat('mat_billiard_strap', 'secondary_trim', {
        color: pal.strap, roughness: 0.78, metalness: 0.04, microKind: 'leather', aoAxis: 'uniform'
    });
    const matFin = makeMat('mat_billiard_felt_fin', 'cloth_accent', {
        color: pal.fin, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', aoAxis: 'uniform'
    });
    const matGlow = makeMat('mat_billiard_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.ballStyle] || PALETTES.eight_ball;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_billiard_ball) matByName.mat_billiard_ball.color.set(p.ball);
        if (matByName.mat_billiard_brass) matByName.mat_billiard_brass.color.set(p.brass);
        if (matByName.mat_billiard_steel) matByName.mat_billiard_steel.color.set(p.steel);
        if (matByName.mat_billiard_strap) matByName.mat_billiard_strap.color.set(p.strap);
        if (matByName.mat_billiard_felt_fin) matByName.mat_billiard_felt_fin.color.set(p.fin);
        if (matByName.mat_billiard_core) {
            matByName.mat_billiard_core.color.set(g);
            setDayEmissive(matByName.mat_billiard_core, g, 0.35);
            setNightEmissive(matByName.mat_billiard_core, g, 1.55);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: roleProfile.idleMotion
    }));

    // 1. Primary Glossy Phenolic Billiard Sphere (closed watertight lathe, rotation-invariant AO)
    const ballPts = [];
    const latSteps = 18;
    for (let i = 0; i <= latSteps; i++) {
        const phi = -Math.PI * 0.5 + (i / latSteps) * Math.PI;
        const rx = i === 0 || i === latSteps ? 0 : Math.cos(phi) * L.rBall;
        const ry = Math.sin(phi) * L.rBall;
        ballPts.push([rx, ry]);
    }
    const ballGeo = makeLatheProfile(ballPts, 28);
    ballGeo.rotateX(Math.PI * 0.5);
    const ballMesh = markNamedPart(makeMesh('billiard_ball_core', ballGeo, matBall));
    spinPivot.add(ballMesh);
    ballGeo.dispose();

    // Crisp Numbered Medallion Decals on +Y (top), +X (left), -X (right) — unobstructed between diagonal straps
    const matMedallion = makeCanvasDecal('mat_billiard_number', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
        ctx2d.stroke();
        if (pal.isCue) {
            ctx2d.fillStyle = pal.numInk;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rOuter * 0.34, 0, Math.PI * 2);
            ctx2d.fill();
        } else {
            ctx2d.fillStyle = pal.numInk;
            ctx2d.font = `900 ${Math.round(w * 0.54)}px sans-serif`;
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText(pal.num, cx, cy + h * 0.03, w * 0.60);
        }
    }, { width: 256, height: 256, roughness: 0.16, metalness: 0.04, clipCircle: true });

    const dMedallion = L.rBall * 0.82;
    mountSurfaceDecal('billiard_num_decal_top', ballMesh, matMedallion, [dMedallion, dMedallion], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
    });
    mountSurfaceDecal('billiard_num_decal_l', ballMesh, matMedallion, [dMedallion, dMedallion], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
    });
    mountSurfaceDecal('billiard_num_decal_r', ballMesh, matMedallion, [dMedallion, dMedallion], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
    });

    // 2. Stage 1 — Forward Impact Striker Cap (+Z Warhead)
    const noseCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.noseCollarStartZ],
        [L.rCollarFront * 1.16, L.noseCollarStartZ],
        [L.rCollarFront * 1.18, L.noseCollarStartZ + 0.022 * S],
        [L.rCollarFront * 0.94, L.rBall + 0.014 * S],
        [L.rCollarFront * 0.72, L.noseCollarEndZ],
        [0, L.noseCollarEndZ]
    ], 18));
    noseCollarGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('billiard_nose_collar', noseCollarGeo, matBrass)));
    noseCollarGeo.dispose();

    const strikerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.noseCollarEndZ - 0.010 * S],
        [L.rStriker * 1.38, L.noseCollarEndZ - 0.010 * S],
        [L.rStriker * 1.32, L.noseCollarEndZ + 0.012 * S],
        [L.rStriker * 0.85, L.noseTipZ],
        [0, L.noseTipZ]
    ], 14));
    strikerGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('billiard_nose_striker', strikerGeo, matSteel)));
    strikerGeo.dispose();

    const noseRecessGeo = makeRecessedPanel(L.rStriker * 1.55, L.rStriker * 1.55, 0.018 * S, 0.008 * S, 0.010 * S, 0.003 * S);
    const noseRecess = markNamedPart(makeMesh('billiard_nose_recess', noseRecessGeo, matBrass));
    noseRecess.position.set(0, 0, L.noseTipZ - 0.006 * S);
    spinPivot.add(noseRecess);
    noseRecessGeo.dispose();

    const noseCoreGeo = makeFaceted(new THREE.OctahedronGeometry(L.rStriker * 0.42, 0));
    const noseCore = markNamedPart(makeMesh('billiard_nose_core_stud', noseCoreGeo, matGlow, false));
    noseCore.position.set(0, 0, L.noseTipZ - 0.001 * S);
    spinPivot.add(noseCore);
    noseCoreGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, 0.036 * S, 0.005 * S, 1, 2.3));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const lug = makeMesh(`billiard_nose_lug_${i + 1}`, lugGeo, matSteel);
        const rLug = L.rCollarFront * 0.94;
        lug.position.set(Math.cos(ang) * rLug, Math.sin(ang) * rLug, L.rBall + 0.010 * S);
        lug.rotation.z = ang;
        spinPivot.add(lug);
    }
    lugGeo.dispose();

    // 3. Stage 2 & 3 — Diagonal Leather Throw-Harness Straps & Brass Rivets (leaves ±X/+Y decals clear)
    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet * 1.15, 0.014 * S, 8);
    rivetGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const strapPts = [];
        const arcSteps = 12;
        for (let k = 0; k <= arcSteps; k++) {
            const t = k / arcSteps;
            const theta = -0.86 + t * 1.72;
            const rSurf = L.rBall + 0.004 * S;
            const radXY = Math.cos(theta) * rSurf;
            const zPt = Math.sin(theta) * rSurf;
            strapPts.push([ca * radXY, sa * radXY, zPt]);
        }
        const strapGeo = makeTaperedTube(strapPts, 0.011 * S, 14, 6, {
            profile: 'strap', aspect: 0.42, normalHint: [ca, sa, 0]
        });
        spinPivot.add(markNamedPart(makeMesh(`billiard_harness_strap_${i + 1}`, strapGeo, matStrap)));
        strapGeo.dispose();

        const rRivPos = L.rCollarFront * 1.14;
        const rivF = makeMesh(`billiard_harness_rivet_f${i + 1}`, rivetGeo, matBrass);
        rivF.position.set(ca * rRivPos, sa * rRivPos, L.noseCollarStartZ + 0.014 * S);
        rivF.lookAt(ca * (rRivPos + 1), sa * (rRivPos + 1), L.noseCollarStartZ + 0.014 * S);
        spinPivot.add(rivF);

        const rRivRear = L.rCollarRear * 1.12;
        const rivR = makeMesh(`billiard_harness_rivet_r${i + 1}`, rivetGeo, matBrass);
        rivR.position.set(ca * rRivRear, sa * rRivRear, L.rearCollarStartZ - 0.014 * S);
        rivR.lookAt(ca * (rRivRear + 1), sa * (rRivRear + 1), L.rearCollarStartZ - 0.014 * S);
        spinPivot.add(rivR);
    }
    rivetGeo.dispose();

    // 4. Stage 4 — Rear Ferrule Collar, Recessed Nozzle, Pull-Ring & Helical Felt Stabilizer Fins (-Z)
    const rearCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.rearCollarEndZ],
        [L.rCollarRear * 0.68, L.rearCollarEndZ],
        [L.rCollarRear * 0.96, -L.rBall - 0.012 * S],
        [L.rCollarRear * 1.16, L.rearCollarStartZ - 0.020 * S],
        [L.rCollarRear * 1.14, L.rearCollarStartZ],
        [0, L.rearCollarStartZ]
    ], 18));
    rearCollarGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('billiard_rear_collar', rearCollarGeo, matBrass)));
    rearCollarGeo.dispose();

    const nozzleGeo = makeRecessedPanel(L.rCollarRear * 1.15, L.rCollarRear * 1.15, 0.036 * S, 0.012 * S, 0.020 * S, 0.004 * S);
    const nozzle = markNamedPart(makeMesh('billiard_rear_nozzle', nozzleGeo, matSteel));
    nozzle.rotation.y = Math.PI;
    nozzle.position.set(0, 0, L.rearCollarEndZ - 0.010 * S);
    spinPivot.add(nozzle);
    nozzleGeo.dispose();

    const rearCoreGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCollarRear * 0.30, 0));
    const rearCore = markNamedPart(makeMesh('billiard_rear_fuse_core', rearCoreGeo, matGlow, false));
    rearCore.position.set(0, 0, L.rearCollarEndZ - 0.016 * S);
    spinPivot.add(rearCore);
    rearCoreGeo.dispose();

    // Chunky Throw Pull-Ring Assembly on Rear-Top Collar
    const pullLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.032 * S, 0.028 * S, 0.005 * S, 1, 2.3));
    const pullLug = markNamedPart(makeMesh('billiard_pull_lug', pullLugGeo, matSteel));
    pullLug.position.set(0, L.rCollarRear * 0.86, L.rearCollarEndZ + 0.018 * S);
    spinPivot.add(pullLug);
    pullLugGeo.dispose();

    const pullRingGeo = new THREE.TorusGeometry(L.rPullRing, 0.0065 * S, 8, 16);
    const pullRing = markNamedPart(makeMesh('billiard_pull_ring', pullRingGeo, matBrass));
    pullRing.rotation.y = Math.PI * 0.5;
    pullRing.position.set(0, L.rCollarRear * 0.86 + L.rPullRing * 0.85, L.rearCollarEndZ + 0.018 * S);
    spinPivot.add(pullRing);
    pullRingGeo.dispose();

    // Helical Canted Felt Stabilizer Fins (3 or 4)
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0],
        [L.finLen * 0.78, 0],
        [L.finLen, L.finHeight * 0.72],
        [L.finLen * 0.58, L.finHeight],
        [L.finLen * 0.36, L.finHeight * 0.70],
        [L.finLen * 0.16, L.finHeight * 0.84],
        [0.010 * S, 0.018 * S]
    ], 0.009 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.004 * S }));

    const finTrimGeo = makeRoundedBox(0.016 * S, 0.016 * S, L.finLen * 0.64, 0.004 * S, 1, 2.3);
    const zFinStart = L.rearCollarEndZ - L.finLen * 0.62;
    const rFinRoot = L.rCollarRear * 0.64;

    for (let i = 0; i < finCount; i++) {
        const ang = (i / finCount) * Math.PI * 2 + Math.PI / finCount;
        const fin = markNamedPart(makeMesh(`billiard_stabilizer_fin_${i + 1}`, finGeo, matFin));
        fin.rotation.order = 'ZYX';
        fin.rotation.set(0, 0.075, ang);
        fin.position.set(-Math.sin(ang) * rFinRoot, Math.cos(ang) * rFinRoot, zFinStart);
        spinPivot.add(fin);

        const trim = makeMesh(`billiard_fin_trim_${i + 1}`, finTrimGeo, matBrass);
        trim.rotation.z = ang;
        trim.position.set(-Math.sin(ang) * (rFinRoot + 0.005 * S), Math.cos(ang) * (rFinRoot + 0.005 * S), zFinStart + L.finLen * 0.38);
        spinPivot.add(trim);
    }
    finGeo.dispose();
    finTrimGeo.dispose();

    // Optional Orbiting Gyro-Spin Energy Ring (core_pivot)
    if (hasGyroRing) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.rearCollarStartZ - 0.022 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: -42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const gyroGeo = new THREE.TorusGeometry(L.rGyro, 0.0075 * S, 8, 22);
        const gyroMesh = markNamedPart(makeMesh('billiard_gyro_ring', gyroGeo, matGlow, false));
        gyroMesh.userData.allowFloat = true;
        corePivot.add(gyroMesh);
        gyroGeo.dispose();

        const nodeGeo = makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            const node = makeMesh(`billiard_gyro_node_${i + 1}`, nodeGeo, matBrass, false);
            node.position.set(Math.cos(a) * L.rGyro, Math.sin(a) * L.rGyro, 0);
            node.userData.allowFloat = true;
            corePivot.add(node);
        }
        nodeGeo.dispose();
    }

    addSocket('nose_hit', animGroup, [0, 0, L.noseTipZ], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, L.tailTipZ], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_projectile_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}