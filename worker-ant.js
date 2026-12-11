// Asset: worker_ant | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Multiped vinyl-chibi ant with 6 articulated legs, elbowed antennae, serrated mandibles, and forager load.
// Rig: quadruped_creature (body_pivot -> leg_l1..3/r1..3, neck_pivot -> head_pivot -> jaw_pivot, gaster_pivot)

export const meta = {
    id: 'worker_ant',
    name: 'Worker Ant',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.44, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['multiped_insect', 'articulated_mandibles', 'forager_load'],
    sceneTags: ['ant', 'insect', 'arthropod', 'micro', 'forager', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fire_red', options: ['fire_red', 'carpenter_obsidian', 'honey_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        abdomenScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        foragerLoad: { type: 'select', group: 'structure', default: 'leaf_cut', options: ['none', 'leaf_cut', 'dew_crystal'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Leafcutter Ant', values: { colorway: 'fire_red', accentColor: '', abdomenScale: 1.0, foragerLoad: 'leaf_cut', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Worker', values: { colorway: 'carpenter_obsidian', accentColor: '', abdomenScale: 0.85, foragerLoad: 'none', nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Honeypot Forager', values: { colorway: 'honey_amber', accentColor: '', abdomenScale: 1.25, foragerLoad: 'dew_crystal', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Bioluminescent Ant', values: { colorway: 'carpenter_obsidian', accentColor: '#00E5FF', abdomenScale: 1.05, foragerLoad: 'dew_crystal', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Soldier Ant', values: { colorway: 'fire_red', accentColor: '#FF9E2C', abdomenScale: 1.15, foragerLoad: 'none', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['stag_beetle', 'leaf_cutter_mound', 'giant_mushroom_cap', 'dewdrop_clover_clump'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeConformedSaddlePad,
        makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
        makeSmoothBlob, makeRoundedBox, makeStrutBetween, buildMechanicalLeg,
        evalCreatureHeadPoint, snapToSurface, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fire_red', 'carpenter_obsidian', 'honey_amber'], 'fire_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const abdomenScale = clamp(options.abdomenScale, 0.85, 1.25, 1.0);
    const foragerLoad = pick(options.foragerLoad, ['none', 'leaf_cut', 'dew_crystal'], 'leaf_cut');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, abdomenScale, foragerLoad, nightMode, scale: S });

    const PALETTES = {
        fire_red: { chitin: '#B93E2C', dark: '#541D18', ventral: '#D88263', mandible: '#421E18', leaf: '#52A447', glow: '#FF9E2C' },
        carpenter_obsidian: { chitin: '#363C47', dark: '#1D2129', ventral: '#6A707C', mandible: '#2A2F38', leaf: '#4B9B54', glow: '#00E5FF' },
        honey_amber: { chitin: '#C97B2B', dark: '#5C3414', ventral: '#E8B872', mandible: '#4E2A12', leaf: '#5CB04A', glow: '#FFBE3B' }
    };
    const pal = PALETTES[colorway] || PALETTES.fire_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        abdomenScale,
        hipY: 0.165 * S,
        thoraxLen: 0.22 * S,
        halfThorax: 0.11 * S,
        thoraxRx: 0.068 * S,
        thoraxRy: 0.066 * S,
        headLen: 0.155 * S,
        headW: 0.152 * S,
        headH: 0.132 * S,
        gasterLen: 0.255 * S * abdomenScale,
        rGaster: 0.098 * S * abdomenScale,
        petioleZ: -0.128 * S,
        gasterZ: -0.172 * S,
        legZ1: 0.064 * S,
        legZ2: -0.002 * S,
        legZ3: -0.064 * S,
        rCoxa: 0.020 * S,
        rFemur: 0.014 * S,
        rTibia: 0.010 * S,
        footPadH: 0.016 * S
    });

    const matChitin = makeMat('mat_ant_chitin', 'primary_surface', {
        color: pal.chitin, roughness: 0.34, metalness: 0.08,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matDark = makeMat('mat_ant_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.44, metalness: 0.14,
        microKind: 'scales', normalScale: 0.35
    });
    const matVentral = makeMat('mat_ant_ventral', 'organic_skin', {
        color: pal.ventral, roughness: 0.62, metalness: 0.02,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matMandible = makeMat('mat_ant_mandible', 'metal_hardware', {
        color: pal.mandible, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.72
    });
    const matEye = makeMat('mat_ant_eye', 'glass_clear', {
        color: '#171A21', roughness: 0.08, metalness: 0.18
    });
    const matCatchlight = makeMat('mat_ant_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.70
    });
    const matLeaf = makeMat('mat_ant_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeafVein = makeMat('mat_ant_leaf_vein', 'wood_natural', {
        color: '#7CC95B', roughness: 0.68, metalness: 0.02
    });
    const matDewGlass = makeMat('mat_ant_dew_glass', 'glass_clear', {
        color: '#A8EEFF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_ant_glow', 'emissive_core', {
        color: glowHex, roughness: 0.22, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matPronotumDecal = makeCanvasDecal('mat_ant_pronotum_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = 'rgba(255, 240, 215, 0.55)';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.moveTo(cx, h * 0.16);
        ctx.lineTo(cx, h * 0.84);
        ctx.stroke();
        ctx.fillStyle = 'rgba(255, 224, 175, 0.42)';
        for (const side of [-1, 1]) {
            ctx.beginPath();
            ctx.ellipse(cx + side * w * 0.19, cy - h * 0.04, w * 0.11, h * 0.24, side * 0.22, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fire_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ant_chitin) matByName.mat_ant_chitin.color.set(p.chitin);
        if (matByName.mat_ant_dark) matByName.mat_ant_dark.color.set(p.dark);
        if (matByName.mat_ant_ventral) matByName.mat_ant_ventral.color.set(p.ventral);
        if (matByName.mat_ant_mandible) matByName.mat_ant_mandible.color.set(p.mandible);
        if (matByName.mat_ant_leaf) matByName.mat_ant_leaf.color.set(p.leaf);
        if (matByName.mat_ant_glow) {
            matByName.mat_ant_glow.color.set(g);
            setDayEmissive(matByName.mat_ant_glow, g, 0.18);
            setNightEmissive(matByName.mat_ant_glow, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(mountPivotAtLocal('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-28, 28], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.thoraxLen, L.thoraxRx, L.thoraxRy, 0.84, 0.88, 0.018 * S, {
        dorsalRidge: 0.008 * S, sternalKeel: 0.004 * S, bellyFlat: 0.06
    });
    const thoraxGeo = torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 });
    const thoraxMesh = markNamedPart(makeMesh('ant_thorax', thoraxGeo, matChitin));
    bodyPivot.add(thoraxMesh);
    thoraxGeo.dispose();

    const sFront = torsoSpec.evalAtZ(L.halfThorax * 0.72);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfThorax * 0.72);

    const dorsalBands = [
        ['pronotum_plate', L.halfThorax * 0.18, L.halfThorax * 0.82, 0.009 * S, 0.005 * S, 122, matChitin],
        ['mesonotum_plate', -L.halfThorax * 0.34, L.halfThorax * 0.16, 0.008 * S, 0.004 * S, 112, matDark],
        ['propodeum_plate', -L.halfThorax * 0.84, -L.halfThorax * 0.36, 0.008 * S, 0.004 * S, 108, matChitin]
    ];
    let pronotumMesh = null;
    for (const [bName, z0, z1, thick, clear, spanDeg, mat] of dorsalBands) {
        const pGeo = makeConformedSaddlePad(torsoSpec, z0, z1, { segZ: 6, segA: 10, spanAngleDeg: spanDeg, thickness: thick, clearance: clear });
        const pMesh = makeMesh(`ant_${bName}`, pGeo, mat);
        bodyPivot.add(pMesh);
        if (bName === 'pronotum_plate') pronotumMesh = pMesh;
        pGeo.dispose();
    }
    if (pronotumMesh) {
        mountSurfaceDecal('ant_pronotum_crest', pronotumMesh, matPronotumDecal, [0.062 * S, 0.056 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: bodyPivot
        });
    }

    const sternumGeo = makeCurvedPatch(sMid.rx * 1.24, L.thoraxLen * 0.68, 0.007 * S, 1 / (sMid.rx * 1.06), 0, { segX: 6, segY: 4, oval: 0.82 });
    const sternumMesh = makeMesh('ant_sternum', sternumGeo, matVentral);
    sternumMesh.rotation.x = Math.PI * 0.5;
    sternumMesh.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(sternumMesh);
    sternumGeo.dispose();

    const shoulderNickGeo = makeRoundedBox(0.016 * S, 0.010 * S, 0.022 * S, 0.003 * S, 2, 2.2);
    const shoulderNick = makeMesh('ant_pronotum_scar_l', shoulderNickGeo, matDark);
    shoulderNick.position.set(sFront.rx * 0.64, sFront.cy + sFront.ry * 0.68, L.halfThorax * 0.44);
    shoulderNick.rotation.set(0.18, 0.24, -0.45);
    bodyPivot.add(shoulderNick);
    shoulderNickGeo.dispose();

    const petioleGeo = makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.92, scaleY: 1.18, scaleZ: 1.05 });
    const petiole1 = makeMesh('ant_petiole_node', petioleGeo, matDark);
    petiole1.position.set(0, sRear.cy + 0.004 * S, L.petioleZ);
    bodyPivot.add(petiole1);
    const petiole2 = makeMesh('ant_postpetiole_node', petioleGeo, matChitin);
    petiole2.scale.set(1.12, 1.02, 0.92);
    petiole2.position.set(0, sRear.cy + 0.002 * S, L.petioleZ - 0.030 * S);
    bodyPivot.add(petiole2);
    petioleGeo.dispose();

    const gasterPivot = markNamedPart(mountPivotAtLocal('gaster_pivot', bodyPivot, [0, sRear.cy + 0.002 * S, L.gasterZ], {
        role: 'tail_root', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-22, 18], y: [-28, 28] }
    }));
    const gasterOff = makeOffsetGroup(gasterPivot, 'gaster_off', { rot: [0.16, 0, 0], pos: [0, 0, 0] });

    const gLen = L.gasterLen;
    const rG = L.rGaster;
    const gasterPairs = [
        [0, 0.012 * S],
        [rG * 0.34, 0.002 * S],
        [rG * 0.78, -gLen * 0.16],
        [rG * 1.00, -gLen * 0.42],
        [rG * 0.94, -gLen * 0.66],
        [rG * 0.62, -gLen * 0.86],
        [rG * 0.22, -gLen * 0.96],
        [0, -gLen]
    ];
    const gasterGeo = makeLatheProfile(gasterPairs.map(([r, y]) => [r, -y]), 18, [1.0, 1.0, 0.92]);
    const gasterMesh = markNamedPart(makeMesh('ant_gaster_core', gasterGeo, matChitin));
    gasterMesh.rotation.x = -Math.PI * 0.5;
    gasterOff.add(gasterMesh);
    gasterGeo.dispose();

    const tergiteSpecs = [
        [0.24, rG * 0.89, 0.030 * S, matDark],
        [0.44, rG * 1.02, 0.034 * S, matChitin],
        [0.64, rG * 0.95, 0.030 * S, matDark],
        [0.81, rG * 0.72, 0.024 * S, matChitin]
    ];
    for (let i = 0; i < tergiteSpecs.length; i++) {
        const [u, rad, bandW, mat] = tergiteSpecs[i];
        const ringGeo = makeLatheProfile([
            [0, -bandW * 0.5],
            [rad + 0.005 * S, -bandW * 0.48],
            [rad + 0.008 * S, 0],
            [rad + 0.004 * S, bandW * 0.48],
            [0, bandW * 0.5]
        ], 16, [1.0, 1.0, 0.92]);
        const ring = makeMesh(`ant_gaster_tergite_${i + 1}`, ringGeo, mat);
        ring.rotation.x = -Math.PI * 0.5;
        ring.position.set(0, 0, -gLen * u);
        gasterOff.add(ring);
        ringGeo.dispose();
    }

    const glowBandSpecs = [[0.34, rG * 0.97], [0.54, rG * 0.99], [0.73, rG * 0.84]];
    for (let i = 0; i < glowBandSpecs.length; i++) {
        const [u, rad] = glowBandSpecs[i];
        const pts = [];
        for (let k = 0; k <= 10; k++) {
            const ang = -Math.PI * 0.42 + (k / 10) * Math.PI * 0.84;
            pts.push([Math.sin(ang) * (rad + 0.004 * S), Math.cos(ang) * (rad * 0.92 + 0.004 * S), -gLen * u]);
        }
        const stripGeo = makeTaperedTube(pts, 0.0055 * S, 10, 6, { profile: 'd_trim' });
        gasterOff.add(makeMesh(`ant_gaster_glow_${i + 1}`, stripGeo, matGlow, false));
        stripGeo.dispose();
    }

    const stingerGeo = makeLatheProfile([[0, 0], [0.016 * S, 0.004 * S], [0.007 * S, 0.022 * S], [0, 0.036 * S]], 10);
    const stinger = makeMesh('ant_acidopore_tip', stingerGeo, matMandible);
    stinger.rotation.x = -Math.PI * 0.5;
    stinger.position.set(0, -0.002 * S, -gLen + 0.010 * S);
    gasterOff.add(stinger);
    stingerGeo.dispose();

    const neckPivot = mountPivotAtLocal('neck_pivot', bodyPivot, [0, sFront.cy + 0.016 * S, L.halfThorax * 0.84], {
        role: 'neck_joint', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 22], y: [-35, 35], z: [-18, 18] }
    });
    const neckCollarGeo = makeLatheProfile([[0, 0], [0.026 * S, 0.002 * S], [0.022 * S, 0.032 * S], [0, 0.036 * S]], 10);
    const neckCollar = makeMesh('ant_neck_collar', neckCollarGeo, matDark);
    neckCollar.rotation.x = Math.PI * 0.5;
    neckCollar.position.set(0, 0, -0.008 * S);
    neckPivot.add(neckCollar);
    neckCollarGeo.dispose();

    const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', neckPivot, [0, 0.014 * S, 0.034 * S], {
        role: 'head_look', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 28], y: [-45, 45], z: [-22, 22] }
    }));
    const headOff = makeOffsetGroup(headPivot, 'head_off', { rot: [0.22, 0, 0], pos: [0, 0, 0] });

    const headSpec = {
        headProfile: 'arthropod_insect',
        headLen: L.headLen,
        craniumW: L.headW,
        craniumH: L.headH,
        snoutW: L.headW * 0.56,
        snoutH: L.headH * 0.52,
        snoutDrop: 0.018 * S,
        browRidge: 0.010 * S
    };
    const headGeo = makeCreatureHeadLoft(headSpec);
    const headMesh = markNamedPart(makeMesh('ant_head', headGeo, matChitin));
    headOff.add(headMesh);
    headGeo.dispose();

    const rEye = 0.032 * S;
    const eyeGeo = new THREE.SphereGeometry(rEye, 14, 10);
    eyeGeo.scale(0.86, 1.12, 0.68);
    const rimGeo = new THREE.SphereGeometry(rEye * 1.08, 12, 8);
    rimGeo.scale(0.88, 1.14, 0.56);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.25, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeRim = makeMesh(`ant_eye_rim_${side}`, rimGeo, matDark);
        snapToSurface(eyeRim, headMesh, { parent: headOff, azimuthDeg: sgn * 48, elevationDeg: 10, normalOffset: -rEye * 0.36 });
        const eyeM = makeMesh(`ant_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`ant_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.20, rEye * 0.28, rEye * 0.52);
        const clB = makeMesh(`ant_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.22, -rEye * 0.20, rEye * 0.52);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headOff, azimuthDeg: sgn * 48, elevationDeg: 10, normalOffset: -rEye * 0.22 });
    }
    eyeGeo.dispose(); rimGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const ocellusGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const [oName, az, el] of [['c', 0, 56], ['l', 15, 48], ['r', -15, 48]]) {
        const oc = makeMesh(`ant_ocellus_${oName}`, ocellusGeo, matEye, false);
        oc.userData.aoOccluder = false;
        snapToSurface(oc, headMesh, { parent: headOff, azimuthDeg: az, elevationDeg: el, normalOffset: -0.002 * S });
    }
    ocellusGeo.dispose();

    const clypeusGeo = makeRoundedBox(L.headW * 0.42, 0.024 * S, 0.026 * S, 0.006 * S, 2, 2.2);
    const clypeus = makeMesh('ant_clypeus', clypeusGeo, matDark);
    snapToSurface(clypeus, headMesh, { parent: headOff, azimuthDeg: 0, elevationDeg: -20, normalOffset: -0.004 * S });
    clypeusGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const antRoot = evalCreatureHeadPoint(headSpec, 0.56, sgn * 24, -0.008 * S);
        const antPivot = mountPivotAtLocal(`antenna_${side}_pivot`, headOff, antRoot, {
            role: 'antenna_twitch', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-30, 30], y: [-35, 35], z: [-20, 20] }
        });
        const asymRotX = side === 'l' ? -0.22 : 0.04;
        const asymRotY = side === 'l' ? 0.14 : -0.24;
        const antOff = makeOffsetGroup(antPivot, `antenna_${side}_off`, { rot: [asymRotX, asymRotY, 0], pos: [0, 0, 0] });
        const scapePts = [
            [0, 0, 0],
            [sgn * 0.028 * S, 0.042 * S, 0.042 * S],
            [sgn * 0.056 * S, 0.074 * S, 0.072 * S]
        ];
        const scapeGeo = makeTaperedTube(scapePts, [0.010 * S, 0.008 * S, 0.009 * S], 10, 8);
        antOff.add(makeMesh(`ant_antenna_scape_${side}`, scapeGeo, matDark));
        scapeGeo.dispose();

        const funicPts = [
            [sgn * 0.052 * S, 0.072 * S, 0.068 * S],
            [sgn * 0.078 * S, 0.058 * S, 0.118 * S],
            [sgn * 0.094 * S, 0.036 * S, 0.168 * S],
            [sgn * 0.102 * S, 0.022 * S, 0.194 * S]
        ];
        const funicGeo = makeTaperedTube(funicPts, [0.008 * S, 0.0075 * S, 0.0095 * S, 0.006 * S], 12, 8);
        antOff.add(makeMesh(`ant_antenna_tip_${side}`, funicGeo, matChitin));
        funicGeo.dispose();
    }

    const jawPivot = markNamedPart(mountPivotAtLocal('jaw_pivot', headOff, [0, -0.028 * S, L.headLen * 0.64], {
        role: 'jaw_open', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 28] }
    }));

    const mandPts = [
        [0, 0],
        [0.022 * S, 0.014 * S],
        [0.026 * S, 0.058 * S],
        [0.010 * S, 0.096 * S],
        [-0.008 * S, 0.104 * S],
        [-0.005 * S, 0.082 * S],
        [0.004 * S, 0.074 * S],
        [-0.006 * S, 0.060 * S],
        [0.004 * S, 0.050 * S],
        [-0.004 * S, 0.034 * S],
        [0.002 * S, 0.014 * S]
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const mPivot = mountPivotAtLocal(`mandible_${side}_pivot`, jawPivot, [sgn * 0.034 * S, -0.006 * S, 0.008 * S], {
            role: 'mandible_pinch', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: side === 'l' ? { y: [-24, 10] } : { y: [-10, 24] }
        });
        const mOff = makeOffsetGroup(mPivot, `mandible_${side}_off`, { rot: [0.12, sgn * -0.14, 0], pos: [0, 0, 0] });
        const ptsSide = side === 'l' ? mandPts : mandPts.map(([x, z]) => [-x, z]).reverse();
        const mGeo = makeBeveledExtrude(ptsSide, 0.018 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.003 * S });
        const mMesh = makeMesh(`ant_mandible_${side}`, mGeo, matMandible);
        mMesh.position.set(0, 0, -0.008 * S);
        mOff.add(mMesh);
        mGeo.dispose();
    }

    if (foragerLoad === 'leaf_cut') {
        const leafHolder = makeOffsetGroup(jawPivot, 'ant_leaf_load_off', { rot: [-0.26, 0.18, 0.28], pos: [0.008 * S, 0.004 * S, 0.078 * S] });
        const stemGeo = makeTaperedTube([[0, -0.010 * S, -0.022 * S], [0, 0.042 * S, 0.014 * S], [0, 0.115 * S, 0.022 * S]], [0.007 * S, 0.006 * S, 0.004 * S], 8, 6);
        leafHolder.add(makeMesh('ant_leaf_stem', stemGeo, matLeafVein));
        stemGeo.dispose();

        const leafShape = [
            [0, 0.020 * S],
            [0.068 * S, 0.042 * S],
            [0.102 * S, 0.108 * S],
            [0.088 * S, 0.185 * S],
            [0.062 * S, 0.205 * S],
            [0.048 * S, 0.182 * S],
            [0.036 * S, 0.238 * S],
            [0, 0.275 * S],
            [-0.076 * S, 0.215 * S],
            [-0.106 * S, 0.132 * S],
            [-0.074 * S, 0.048 * S]
        ];
        const leafGeo = makeBeveledExtrude(leafShape, 0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.010 * S });
        const leafMesh = markNamedPart(makeMesh('ant_carried_leaf', leafGeo, matLeaf));
        leafMesh.position.set(0, 0.010 * S, 0.016 * S);
        leafHolder.add(leafMesh);
        leafGeo.dispose();

        for (const [vIdx, xEnd, yStart, yEnd] of [[1, 0.064 * S, 0.085 * S, 0.125 * S], [2, -0.068 * S, 0.105 * S, 0.155 * S], [3, 0.048 * S, 0.150 * S, 0.195 * S]]) {
            const vGeo = makeStrutBetween(`ant_leaf_vein_${vIdx}`, [0, yStart, 0.023 * S], [xEnd, yEnd, 0.023 * S], [0.004 * S, 0.0025 * S], matLeafVein, { embed: 0.003 * S, radialSeg: 6, parent: leafHolder });
            if (vGeo) vGeo.castShadow = false;
        }
    } else if (foragerLoad === 'dew_crystal') {
        const harnessOff = makeOffsetGroup(bodyPivot, 'ant_dew_harness_off', { rot: [0.06, 0.14, -0.10], pos: [0.010 * S, sMid.topY + 0.048 * S, -0.012 * S] });
        const strapPts = [];
        for (let k = 0; k < 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            strapPts.push([Math.sin(a) * (sMid.rx + 0.008 * S), Math.cos(a) * (sMid.ry + 0.008 * S) - 0.048 * S, Math.sin(a) * 0.012 * S]);
        }
        const strapGeo = makeTaperedTube(strapPts, 0.008 * S, 16, 6, { closed: true, profile: 'strap' });
        harnessOff.add(makeMesh('ant_dew_strap', strapGeo, matDark));
        strapGeo.dispose();

        const dewCoreGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.05, scaleY: 0.88, scaleZ: 1.18 });
        harnessOff.add(makeMesh('ant_dew_core', dewCoreGeo, matGlow, false));
        dewCoreGeo.dispose();

        const dewShellGeo = makeSmoothBlob(0.056 * S, { wSeg: 12, hSeg: 10, amp: 0.04, scaleX: 1.06, scaleY: 0.90, scaleZ: 1.20 });
        harnessOff.add(markNamedPart(makeMesh('ant_dew_crystal', dewShellGeo, matDewGlass, false)));
        dewShellGeo.dispose();

        const miniDewGeo = makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.04 });
        const miniDew = makeMesh('ant_mandible_dew', miniDewGeo, matGlow, false);
        miniDew.position.set(0.012 * S, 0.004 * S, 0.062 * S);
        jawPivot.add(miniDew);
        miniDewGeo.dispose();
    }

    const coxaGeo = makeSmoothBlob(L.rCoxa, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.15, scaleY: 0.95, scaleZ: 1.05 });
    const kneeGeo = new THREE.SphereGeometry(L.rFemur * 1.12, 8, 6);
    const tarsusGeo = makeRoundedBox(0.022 * S, L.footPadH, 0.036 * S, 0.006 * S, 2, 2.2);

    const legPairConfigs = [
        { idx: 1, z: L.legZ1, slice: torsoSpec.evalAtZ(L.legZ1), kneeX: 0.142 * S, kneeY: 0.044 * S, kneeZ: L.legZ1 + 0.088 * S, footX: 0.184 * S, footZ: L.legZ1 + 0.148 * S },
        { idx: 2, z: L.legZ2, slice: torsoSpec.evalAtZ(L.legZ2), kneeX: 0.164 * S, kneeY: 0.048 * S, kneeZ: L.legZ2 - 0.010 * S, footX: 0.214 * S, footZ: L.legZ2 - 0.020 * S },
        { idx: 3, z: L.legZ3, slice: torsoSpec.evalAtZ(L.legZ3), kneeX: 0.154 * S, kneeY: 0.056 * S, kneeZ: L.legZ3 - 0.094 * S, footX: 0.196 * S, footZ: L.legZ3 - 0.172 * S }
    ];

    const legLengths = [];
    let frontLegLength = 0;
    let rearLegLength = 0;

    for (const cfg of legPairConfigs) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const prefix = `leg_${side}${cfg.idx}`;
            const coxaPos = [sgn * (cfg.slice.rx * 0.72), cfg.slice.cy - cfg.slice.ry * 0.34, cfg.z];
            const kneePos = [sgn * cfg.kneeX, cfg.kneeY, cfg.kneeZ];
            const footPos = [sgn * cfg.footX, -L.hipY + L.footPadH * 0.5, cfg.footZ];

            const leg = buildMechanicalLeg(prefix, bodyPivot, {
                coxaPos, kneePos, footPos,
                includeFemurPivot: true,
                includeAnklePivot: false,
                coxaAxes: ['y'],
                coxaLimitsDeg: { y: [-24, 24] },
                femurLimitsDeg: { x: [-35, 35] },
                kneeLimitsDeg: { x: [-40, 45] }
            });

            if (side === 'l') {
                legLengths.push(leg.legLength);
                if (cfg.idx === 1) frontLegLength = leg.legLength;
                if (cfg.idx === 3) rearLegLength = leg.legLength;
            }

            const coxaMesh = makeMesh(`ant_${prefix}_coxa`, coxaGeo, matDark);
            leg.coxaPivot.add(coxaMesh);

            makeStrutBetween(`ant_${prefix}_femur`, [0, 0, 0], leg.femurEndLocal, [L.rFemur * 1.05, L.rFemur * 0.88], matChitin, {
                embed: 0.008 * S, radialSeg: 8, parent: leg.femurHost
            });

            const kneeBall = makeMesh(`ant_${prefix}_knee`, kneeGeo, matDark);
            leg.kneePivot.add(kneeBall);

            makeStrutBetween(`ant_${prefix}_tibia`, [0, 0, 0], leg.footEndLocal, [L.rTibia * 1.15, L.rTibia * 0.72], matDark, {
                embedA: 0.008 * S, embedB: 0.006 * S, radialSeg: 8, parent: leg.kneePivot
            });

            const footPad = makeMesh(`ant_${prefix}_tarsus`, tarsusGeo, matMandible);
            footPad.position.set(leg.footEndLocal[0], leg.footEndLocal[1], leg.footEndLocal[2]);
            leg.kneePivot.add(footPad);
        }
    }
    coxaGeo.dispose(); kneeGeo.dispose(); tarsusGeo.dispose();

    addSocket('head_top', headOff, [0, L.headH * 0.50, L.headLen * 0.24], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, -0.004 * S, 0.088 * S], [0, 0, 0], { accepts: ['vfx_breath', 'pickup'] });
    addSocket('rider_seat', bodyPivot, [0, sMid.topY + 0.012 * S, -0.005 * S], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider(animGroup, { name: 'col_ant_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(gasterPivot, { name: 'col_ant_gaster', type: 'sphere', parentNode: gasterPivot, layer: 'creature' });

    const avgLegLength = legLengths.reduce((a, b) => a + b, 0) / Math.max(1, legLengths.length);

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(avgLegLength.toFixed(4)),
            frontLegLength: Number(frontLegLength.toFixed(4)),
            rearLegLength: Number(rearLegLength.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.legZ1 - L.legZ3).toFixed(4)),
            stridePhaseCount: 6
        }
    });
}