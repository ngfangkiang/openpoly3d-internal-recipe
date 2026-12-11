// Asset: abyssal_kraken | Pack: underwater | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Abyssal Kraken — Articulated Mantle Fins, Skinned Whip Tentacles, Parrot Beak & Sunken Trophy Asymmetry

export const meta = {
    id: 'abyssal_kraken',
    name: 'Abyssal Kraken',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'bioluminescent_lure', 'tentacle_grapple'],
    sceneTags: ['aquatic', 'kraken', 'cephalopod', 'leviathan', 'underwater', 'abyssal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_crimson', options: ['abyssal_crimson', 'deep_indigo', 'coral_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mantleLength: { type: 'number', group: 'proportion', default: 1.15, min: 0.95, max: 1.40, step: 0.15 },
        tentacleSpan: { type: 'number', group: 'proportion', default: 1.10, min: 0.85, max: 1.35, step: 0.10 },
        hasCrownAndBarnacles: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Abyssal Kraken', values: { colorway: 'abyssal_crimson', accentColor: '', mantleLength: 1.15, tentacleSpan: 1.10, hasCrownAndBarnacles: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Reef Squidling', values: { colorway: 'coral_teal', accentColor: '', mantleLength: 0.95, tentacleSpan: 0.85, hasCrownAndBarnacles: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Trench Monarch', values: { colorway: 'deep_indigo', accentColor: '', mantleLength: 1.40, tentacleSpan: 1.35, hasCrownAndBarnacles: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Bioluminescent Surge', values: { colorway: 'deep_indigo', accentColor: '#00E5FF', mantleLength: 1.20, tentacleSpan: 1.15, hasCrownAndBarnacles: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Pelagic Hunter', values: { colorway: 'coral_teal', accentColor: '#FF9E2C', mantleLength: 1.30, tentacleSpan: 1.00, hasCrownAndBarnacles: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['abyssal_angler_leviathan', 'sunken_galleon_wreck', 'coral_reef_arch', 'deep_sea_diver'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeStrutBetween,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildCreatureFin, buildCreatureTail, makeSkinnedTube, makeTaperedTube,
        makeLatheProfile, makeCurvedPatch, makeFaceted, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_crimson', 'deep_indigo', 'coral_teal'], 'abyssal_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mantleLength = clamp(options.mantleLength, 0.95, 1.40, 1.15);
    const tentacleSpan = clamp(options.tentacleSpan, 0.85, 1.35, 1.10);
    const hasCrownAndBarnacles = options.hasCrownAndBarnacles !== undefined ? Boolean(options.hasCrownAndBarnacles) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, mantleLength, tentacleSpan, hasCrownAndBarnacles, nightMode, scale: S });

    const PALETTES = {
        abyssal_crimson: { body: '#8C2338', belly: '#E6B8A2', fin: '#B83B54', chitin: '#2E2936', glow: '#00E5FF' },
        deep_indigo: { body: '#2B244D', belly: '#8A7EB3', fin: '#4E3B7A', chitin: '#222633', glow: '#FF3B6B' },
        coral_teal: { body: '#1E5B6B', belly: '#A8D4DC', fin: '#2E8B9E', chitin: '#333A42', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: mantleLength * S,
        halfL: mantleLength * 0.5 * S,
        chestRx: 0.30 * S,
        chestRy: 0.34 * S,
        headLen: 0.44 * S,
        finSpan: 0.52 * S,
        tailLen: 0.58 * S,
        tentacleSpan: tentacleSpan * S,
        rSucker: 0.022 * S,
        rPhotophore: 0.026 * S,
        rPearl: 0.044 * S,
        rBarnacle: 0.036 * S
    });

    const matBody = makeMat('mat_kraken_body', 'organic_skin', {
        color: pal.body, roughness: 0.42, metalness: 0.05, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_kraken_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02, aoMode: 'warm'
    });
    const matFin = makeMat('mat_kraken_fin', 'secondary_trim', {
        color: pal.fin, roughness: 0.46, metalness: 0.04, microKind: 'scales'
    });
    const matChitin = makeMat('mat_kraken_chitin', 'stone_mineral', {
        color: pal.chitin, roughness: 0.86, metalness: 0.02, microKind: 'horn_bone'
    });
    const matBarnacle = makeMat('mat_kraken_barnacle', 'stone_mineral', {
        color: '#8C929C', roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matBrass = makeMat('mat_kraken_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_kraken_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.84
    });
    const matGlow = makeMat('mat_kraken_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matMarkings = makeCanvasDecal('mat_kraken_markings', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.fillStyle = glowHex;
        ctx.lineWidth = w * 0.045;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.14);
        ctx.lineTo(w * 0.5, h * 0.86);
        ctx.stroke();
        for (let i = 0; i < 3; i++) {
            const cy = h * (0.28 + i * 0.22);
            const span = w * (0.28 - i * 0.05);
            ctx.beginPath();
            ctx.moveTo(w * 0.5 - span, cy - h * 0.06);
            ctx.quadraticCurveTo(w * 0.5, cy + h * 0.08, w * 0.5 + span, cy - h * 0.06);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(w * 0.5 - span * 0.9, cy - h * 0.06, w * 0.045, 0, Math.PI * 2);
            ctx.arc(w * 0.5 + span * 0.9, cy - h * 0.06, w * 0.045, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        width: 256, height: 256, roughness: 0.24, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_kraken_body) matByName.mat_kraken_body.color.set(p.body);
        if (matByName.mat_kraken_belly) matByName.mat_kraken_belly.color.set(p.belly);
        if (matByName.mat_kraken_fin) matByName.mat_kraken_fin.color.set(p.fin);
        if (matByName.mat_kraken_chitin) matByName.mat_kraken_chitin.color.set(p.chitin);
        if (matByName.mat_kraken_glow) {
            matByName.mat_kraken_glow.color.set(g);
            setDayEmissive(matByName.mat_kraken_glow, g, 0.42);
            setNightEmissive(matByName.mat_kraken_glow, g, 1.65);
        }
        if (matByName.mat_kraken_markings) {
            setDayEmissive(matByName.mat_kraken_markings, g, 0.30);
            setNightEmissive(matByName.mat_kraken_markings, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-25, 25] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.88, 0.58, 0.04 * S, {
        dorsalRidge: 0.14, sternalKeel: 0.08, bellyFlat: 0.12
    });
    const mantleMesh = markNamedPart(makeMesh('kraken_mantle', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matBody));
    bodyPivot.add(mantleMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.24, L.len * 0.52, 0.012 * S, 1 / (sMid.rx * 1.04), 0, { oval: 0.86 });
    const bellyMesh = makeMesh('kraken_ventral_pad', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, 0.04 * S);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    const collarZ = L.halfL * 0.72;
    const sCollar = torsoSpec.evalAtZ(collarZ);
    const collarPts = [];
    const collarSegs = 12;
    for (let i = 0; i <= collarSegs; i++) {
        const ang = (i / collarSegs) * Math.PI * 2;
        const p = torsoSpec.evalSurfaceAt(collarZ, ang, 0.008 * S);
        collarPts.push([p[0], p[1], p[2]]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.036 * S, 18, 7, { closed: true });
    bodyPivot.add(makeMesh('kraken_mantle_collar', collarGeo, matFin));
    collarGeo.dispose();

    const siphonGeo = makeTaperedTube(
        [[0, sCollar.botY + 0.05 * S, collarZ - 0.08 * S], [0, sCollar.botY - 0.04 * S, collarZ + 0.08 * S], [0, sCollar.botY - 0.07 * S, collarZ + 0.22 * S]],
        [0.068 * S, 0.054 * S, 0.036 * S], 10, 8
    );
    bodyPivot.add(makeMesh('kraken_siphon_funnel', siphonGeo, matBelly));
    siphonGeo.dispose();

    for (const sgn of [-1, 1]) {
        const ridgePts = [];
        for (let i = 0; i < 4; i++) {
            const zPos = L.halfL * (0.42 - i * 0.34);
            ridgePts.push(torsoSpec.evalSurfaceAt(zPos, sgn * (46 * Math.PI / 180), 0.006 * S));
        }
        const ridgeGeo = makeTaperedTube(ridgePts, [0.018 * S, 0.026 * S, 0.022 * S, 0.010 * S], 12, 6, { profile: 'd_trim', normalHint: [sgn, 0.5, 0] });
        bodyPivot.add(makeMesh(`kraken_dorsal_ridge_${sgn > 0 ? 'l' : 'r'}`, ridgeGeo, matFin));
        ridgeGeo.dispose();

        for (let i = 0; i < 3; i++) {
            const zSpot = L.halfL * (0.34 - i * 0.34);
            const spotPt = torsoSpec.evalSurfaceAt(zSpot, sgn * (82 * Math.PI / 180), 0.002 * S);
            const spotGeo = makeFaceted(new THREE.OctahedronGeometry(L.rPhotophore * (1.0 - i * 0.14), 0));
            const spot = makeMesh(`kraken_photophore_${sgn > 0 ? 'l' : 'r'}_${i + 1}`, spotGeo, matGlow, false);
            spot.position.set(spotPt[0], spotPt[1], spotPt[2]);
            spot.scale.set(0.55, 0.90, 1.35);
            bodyPivot.add(spot);
        }
    }

    mountSurfaceDecal('kraken_dorsal_markings', mantleMesh, matMarkings, [L.chestRx * 1.1, L.len * 0.44], {
        face: '+y', surfaceOffset: 0.005 * S, conformToSurface: 'auto', offsetUV: [0, 0.04 * S]
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const finAnchor = torsoSpec.evalSurfaceAt(-L.halfL * 0.38, sgn * (74 * Math.PI / 180), -0.024 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, finAnchor, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-28, 28], z: [-28, 28] }
        }));
        buildCreatureFin(`kraken_mantle_fin_${side}`, null, matFin, {
            scale: S, placement: `pectoral_${side}`, zStart: 0.24 * S, zEnd: -0.22 * S,
            finSpan: L.finSpan, sweepBack: 0.26 * S, rayMat: matGlow, rayCount: 3, parent: finPivot
        });
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'aquatic_propulsion', name: 'kraken_mantle_tail',
        length: L.tailLen, rMid: 0.085 * S, rTip: 0.028 * S, boneCount: 3, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] } });
    }
    buildCreatureFin('kraken_caudal_spear', null, matFin, {
        scale: S, placement: 'caudal', zStart: 0.14 * S, zEnd: -0.14 * S,
        finSpan: L.finSpan * 0.62, sweepBack: 0.24 * S, embed: 0.025 * S, rayMat: matGlow, parent: tailRes.tipBone
    });

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, -0.02 * S, L.halfL - 0.04 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));
    const headSpec = {
        headProfile: 'abyssal_predator', headLen: L.headLen,
        craniumW: 0.36 * S, craniumH: 0.30 * S,
        snoutW: 0.24 * S, snoutH: 0.18 * S, snoutDrop: 0.04 * S, browRidge: 0.04 * S
    };
    const headMesh = markNamedPart(makeMesh('kraken_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matBody, trim: matFin, horn: matChitin, teeth: matChitin
    }, {
        archetypeRole: 'abyssal_predator', irisColor: glowHex, pupilShape: 'horizontal', fangPairs: 2
    });

    for (const sgn of [-1, 1]) {
        const browGeo = makeTaperedTube(
            [[sgn * 0.09 * S, 0.11 * S, 0.06 * S], [sgn * 0.17 * S, 0.14 * S, 0.14 * S], [sgn * 0.19 * S, 0.10 * S, 0.24 * S]],
            [0.022 * S, 0.030 * S, 0.014 * S], 8, 6
        );
        headPivot.add(makeMesh(`kraken_brow_crest_${sgn > 0 ? 'l' : 'r'}`, browGeo, matFin));
        browGeo.dispose();
    }

    const beakHost = face?.jawHost || face?.jawPivot || headPivot;
    const beakPts = [[0, 0.03 * S], [0.09 * S, 0.01 * S], [0.12 * S, -0.05 * S], [0.04 * S, -0.09 * S], [0, -0.04 * S]];
    const beakGeo = makeBeveledExtrude(beakPts, 0.055 * S, 0.010 * S, { axis: 'x', bevelSegments: 2 });
    const beakMesh = makeMesh('kraken_parrot_beak', beakGeo, matChitin);
    beakMesh.position.set(0, -0.04 * S, L.headLen * 0.56);
    beakHost.add(beakMesh);
    beakGeo.dispose();

    const suckerGeo = makeLatheProfile([
        [0, 0], [L.rSucker * 0.72, 0], [L.rSucker, L.rSucker * 0.35],
        [L.rSucker * 0.85, L.rSucker * 0.65], [L.rSucker * 0.45, L.rSucker * 0.48], [0, L.rSucker * 0.42]
    ], 7);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tPivot = markNamedPart(makeBonePivot(`tentacle_${side}_pivot`, headPivot, [sgn * 0.14 * S, -0.04 * S, L.headLen * 0.42], {
            role: 'tentacle_whip', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-35, 35], y: [-45, 45], z: [-30, 30] }
        }));
        const span = L.tentacleSpan;
        const whipPts = [
            [0, 0, -0.04 * S],
            [sgn * 0.20 * span, -0.06 * span, 0.28 * span],
            [sgn * 0.42 * span, 0.06 * span, 0.62 * span],
            [sgn * 0.54 * span, 0.24 * span, 0.92 * span],
            [sgn * 0.36 * span, 0.32 * span, 1.08 * span]
        ];
        const whipRadii = [0.072 * S, 0.056 * S, 0.042 * S, 0.054 * S, 0.016 * S];
        const whipRes = makeSkinnedTube(`kraken_whip_tentacle_${side}`, whipPts, whipRadii, matBody, {
            boneCount: 3, bonePrefix: `tentacle_${side}`, parent: tPivot, tubularSeg: 14, radialSeg: 8
        });
        for (const b of whipRes.bones) {
            registerJoint(b, { role: 'tentacle_curl', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-35, 35], y: [-40, 40] } });
        }

        const clubGeo = makeBeveledExtrude(
            [[0, 0], [0.065 * S, 0.07 * S], [0.042 * S, 0.18 * S], [0, 0.24 * S], [-0.042 * S, 0.18 * S], [-0.065 * S, 0.07 * S]],
            0.026 * S, 0.008 * S, { axis: 'y', bevelSegments: 2 }
        );
        const clubMesh = makeMesh(`kraken_tentacle_club_${side}`, clubGeo, matFin);
        clubMesh.position.set(0, -0.02 * S, -0.02 * S);
        clubMesh.rotation.set(Math.PI * 0.42, 0, sgn * -0.25);
        whipRes.tipBone.add(clubMesh);
        clubGeo.dispose();

        for (let k = 0; k < 3; k++) {
            const boneHost = whipRes.bones[Math.min(k, whipRes.bones.length - 1)];
            const cup = makeMesh(`kraken_whip_sucker_${side}_${k + 1}`, suckerGeo, matBelly, false);
            cup.position.set(sgn * 0.015 * S, -0.036 * S, 0.08 * S);
            cup.rotation.x = Math.PI;
            boneHost.add(cup);
        }
    }

    const armConfigs = [
        { tag: 'fl', sgn: 1, angY: 0.46, yOff: -0.09, curlY: -0.18, lenMul: 0.78 },
        { tag: 'fr', sgn: -1, angY: -0.46, yOff: -0.09, curlY: -0.18, lenMul: 0.78 },
        { tag: 'ml', sgn: 1, angY: 0.96, yOff: -0.11, curlY: -0.12, lenMul: 0.72 },
        { tag: 'mr', sgn: -1, angY: -0.96, yOff: -0.11, curlY: -0.12, lenMul: 0.72 },
        { tag: 'rl', sgn: 1, angY: 1.48, yOff: -0.13, curlY: -0.06, lenMul: 0.64 },
        { tag: 'rr', sgn: -1, angY: -1.48, yOff: -0.13, curlY: -0.06, lenMul: 0.64 }
    ];
    for (const cfg of armConfigs) {
        const aLen = L.tentacleSpan * cfg.lenMul;
        const cA = Math.cos(cfg.angY);
        const sA = Math.sin(cfg.angY);
        const baseZ = L.headLen * 0.34;
        const p0 = [cfg.sgn * 0.11 * S, cfg.yOff * S, baseZ - 0.04 * S];
        const p1 = [p0[0] + sA * 0.30 * aLen, (cfg.yOff - 0.10) * S, baseZ + cA * 0.30 * aLen];
        const p2 = [p0[0] + sA * 0.62 * aLen, (cfg.yOff + cfg.curlY) * S, baseZ + cA * 0.58 * aLen];
        const p3 = [p0[0] + sA * 0.80 * aLen, (cfg.yOff + cfg.curlY + 0.14) * S, baseZ + cA * 0.76 * aLen];
        const armGeo = makeTaperedTube([p0, p1, p2, p3], [0.064 * S, 0.048 * S, 0.032 * S, 0.012 * S], 12, 7);
        headPivot.add(makeMesh(`kraken_arm_${cfg.tag}`, armGeo, matBody));
        armGeo.dispose();

        for (const frac of [0.38, 0.66]) {
            const sx = p1[0] + (p2[0] - p1[0]) * frac;
            const sy = p1[1] + (p2[1] - p1[1]) * frac - 0.030 * S;
            const sz = p1[2] + (p2[2] - p1[2]) * frac;
            const cup = makeMesh(`kraken_arm_sucker_${cfg.tag}_${frac > 0.5 ? 2 : 1}`, suckerGeo, matBelly, false);
            cup.position.set(sx, sy, sz);
            cup.rotation.set(Math.PI, cfg.angY, 0);
            cup.scale.setScalar(1.0 - frac * 0.25);
            headPivot.add(cup);
        }
    }
    suckerGeo.dispose();

    if (hasCrownAndBarnacles) {
        const crownZ = L.halfL * 0.26;
        const sCrown = torsoSpec.evalAtZ(crownZ);
        const rCrown = sCrown.rx * 0.62;
        const crownGroup = markNamedPart(mountPivotAtLocal('kraken_crown_anchor', bodyPivot, [0, sCrown.topY - 0.03 * S, crownZ]));
        crownGroup.rotation.set(-0.22, 0.08, 0.14);

        const bandPts = [];
        for (let i = 0; i <= 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            bandPts.push([Math.cos(a) * rCrown, 0, Math.sin(a) * rCrown * 0.92]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.024 * S, 16, 6, { closed: true });
        crownGroup.add(makeMesh('kraken_sunken_crown_band', bandGeo, matBrass));
        bandGeo.dispose();

        for (let i = 0; i < 5; i++) {
            const a = (i / 5) * Math.PI * 2 + Math.PI * 0.5;
            const px = Math.cos(a) * rCrown;
            const pz = Math.sin(a) * rCrown * 0.92;
            const spikeH = (i === 0 ? 0.14 : 0.095) * S;
            const spikeGeo = makeLatheProfile([[0, 0], [0.024 * S, 0.01 * S], [0.014 * S, spikeH * 0.65], [0, spikeH]], 6);
            const spike = makeMesh(`kraken_crown_spire_${i + 1}`, spikeGeo, matBrass);
            spike.position.set(px, 0.012 * S, pz);
            crownGroup.add(spike);
            spikeGeo.dispose();
        }
        const pearl = makeMesh('kraken_crown_pearl', makeFaceted(new THREE.OctahedronGeometry(L.rPearl, 1)), matGlow, false);
        pearl.position.set(0, 0.068 * S, rCrown * 0.96);
        crownGroup.add(pearl);

        const harpoonBase = torsoSpec.evalSurfaceAt(L.halfL * 0.08, 54 * Math.PI / 180, -0.04 * S);
        const harpoonTip = [harpoonBase[0] + 0.24 * S, harpoonBase[1] + 0.30 * S, harpoonBase[2] - 0.16 * S];
        const shaft = makeStrutBetween('kraken_harpoon_trophy', harpoonBase, harpoonTip, [0.018 * S, 0.014 * S], matIron, {
            embedA: 0.03 * S, embedB: 0, radialSeg: 7, parent: bodyPivot
        });
        markNamedPart(shaft);

        const ringGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.038 * S, 0.024 * S], [0, 0.024 * S]], 8);
        const ring = makeMesh('kraken_harpoon_pommel', ringGeo, matBrass);
        ring.position.set(harpoonTip[0], harpoonTip[1], harpoonTip[2]);
        ring.rotation.set(-0.4, 0.2, -0.6);
        bodyPivot.add(ring);
        ringGeo.dispose();

        const barnacleGeo = makeLatheProfile([
            [0, 0], [L.rBarnacle, 0], [L.rBarnacle * 0.78, L.rBarnacle * 0.75],
            [L.rBarnacle * 0.56, L.rBarnacle * 1.15], [L.rBarnacle * 0.28, L.rBarnacle * 0.85], [0, L.rBarnacle * 0.70]
        ], 6);
        const barnacleSpots = [
            { z: -L.halfL * 0.12, ang: -56, sc: 1.15 },
            { z: -L.halfL * 0.24, ang: -42, sc: 0.82 },
            { z: L.halfL * 0.16, ang: -74, sc: 0.94 },
            { z: -L.halfL * 0.05, ang: 68, sc: 0.88 },
            { z: L.halfL * 0.34, ang: -32, sc: 0.76 }
        ];
        for (const [idx, bSpot] of barnacleSpots.entries()) {
            const frame = torsoSpec.evalSurfaceFrameAt(bSpot.z, bSpot.ang * Math.PI / 180, -0.010 * S);
            const barnacle = makeMesh(`kraken_barnacle_${idx + 1}`, barnacleGeo, matBarnacle);
            barnacle.position.set(frame.pos[0], frame.pos[1], frame.pos[2]);
            const upV = new THREE.Vector3(0, 1, 0);
            const nV = new THREE.Vector3(frame.normal[0], frame.normal[1], frame.normal[2]).normalize();
            barnacle.quaternion.setFromUnitVectors(upV, nV);
            barnacle.rotateY((rand() - 0.5) * 0.8);
            barnacle.scale.setScalar(bSpot.sc);
            bodyPivot.add(barnacle);
        }
        barnacleGeo.dispose();
    }

    addSocket('head_top', headPivot, [0, 0.18 * S, 0.08 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.06 * S, L.headLen * 0.74], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('back_mount', bodyPivot, [0, sMid.topY + 0.02 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_kraken_mantle', type: 'capsule', axis: 'z', parentNode: bodyPivot,
        center: [0, 0, -0.05 * S], radius: L.chestRy * 0.96, height: L.len * 1.05, layer: 'creature'
    });
    addCollider({
        name: 'col_kraken_head', type: 'sphere', parentNode: headPivot,
        center: [0, 0, L.headLen * 0.35], radius: 0.24 * S, layer: 'creature'
    });
    addCollider({
        name: 'col_kraken_tentacles', type: 'box', parentNode: bodyPivot,
        center: [0, -0.06 * S, L.halfL + L.tentacleSpan * 0.48],
        halfExtents: [L.tentacleSpan * 0.56, 0.28 * S, L.tentacleSpan * 0.52], layer: 'creature'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {
            tailLength: Number(L.tailLen.toFixed(4)),
            tentacleSpan: Number(L.tentacleSpan.toFixed(4))
        }
    });
}