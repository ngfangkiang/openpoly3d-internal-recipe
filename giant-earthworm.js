// Asset: giant_earthworm | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Segmented vinyl-chibi giant earthworm with clitellum saddle, articulated mouth, 4-bone skinned tail, and optional moss/soil accents.
// Rig: aquatic_flyer (body_pivot -> head_pivot -> jaw_pivot, tail_pivot -> tail_1..4_bone) | Pivot: bottom-center

export const meta = {
    id: 'giant_earthworm',
    name: 'Giant Earthworm',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'ground', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['burrowing_creature', 'segmented_slither', 'bioluminescent_pores'],
    sceneTags: ['earthworm', 'worm', 'invertebrate', 'soil', 'burrower', 'insects_micro', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'garden_rose', options: ['garden_rose', 'gippsland_slate', 'cavern_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.45, min: 1.15, max: 1.85, step: 0.1 },
        crestStyle: { type: 'select', group: 'structure', default: 'biolum_pores', options: ['biolum_pores', 'moss_cap', 'smooth'] },
        hasSoilClods: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Garden Giant', values: { colorway: 'garden_rose', accentColor: '', bodyLength: 1.45, crestStyle: 'biolum_pores', hasSoilClods: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Dew Worm', values: { colorway: 'garden_rose', accentColor: '', bodyLength: 1.15, crestStyle: 'smooth', hasSoilClods: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Gippsland', values: { colorway: 'gippsland_slate', accentColor: '', bodyLength: 1.85, crestStyle: 'moss_cap', hasSoilClods: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Cavern Glowworm', values: { colorway: 'cavern_amber', accentColor: '#00E5FF', bodyLength: 1.50, crestStyle: 'biolum_pores', hasSoilClods: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Mossback Burrower', values: { colorway: 'gippsland_slate', accentColor: '#FF9E2C', bodyLength: 1.65, crestStyle: 'moss_cap', hasSoilClods: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mossy_forest_snail', 'giant_stag_beetle', 'cave_glow_centipede', 'humus_burrow_mound'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeCanvasDecal, mountSurfaceDecal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureTail,
        makeLoftSurface, makeTaperedTube, makeCurvedPatch, makeSmoothBlob, makeLatheProfile, makeFaceted,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['garden_rose', 'gippsland_slate', 'cavern_amber'], 'garden_rose');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.15, 1.85, 1.45);
    const crestStyle = pick(options.crestStyle, ['biolum_pores', 'moss_cap', 'smooth'], 'biolum_pores');
    const hasSoilClods = options.hasSoilClods !== undefined ? Boolean(options.hasSoilClods) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, crestStyle, hasSoilClods, nightMode, scale: S });

    const PALETTES = {
        garden_rose: { body: '#C96A5B', clitellum: '#EBC2A6', belly: '#DDA08E', ring: '#A84E43', soil: '#5A4030', stone: '#7A828E', moss: '#56A846', cap: '#D95D48', oral: '#6B2B2B', glow: '#FF9E2C' },
        gippsland_slate: { body: '#5B7285', clitellum: '#C7CFD9', belly: '#95A6B5', ring: '#425566', soil: '#463E3A', stone: '#68707A', moss: '#3B8C5A', cap: '#4B8FB5', oral: '#4E2C38', glow: '#00E5FF' },
        cavern_amber: { body: '#C4833B', clitellum: '#F2D8A7', belly: '#DFB172', ring: '#9A6024', soil: '#4A4038', stone: '#6B6560', moss: '#6C8C3B', cap: '#C93B6B', oral: '#5E2A22', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.garden_rose;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.23 * S,
        chestRy: 0.21 * S,
        headLen: 0.42 * S,
        tailLen: 0.86 * S,
        rEye: 0.022 * S,
        rPore: 0.019 * S,
        rSeta: 0.015 * S,
        zClitRear: bodyLength * 0.14 * S,
        zClitFront: bodyLength * 0.34 * S
    });

    const matBody = makeMat('mat_worm_body', 'organic_skin', { color: pal.body, roughness: 0.38, metalness: 0.04, microKind: 'hide_wrinkle' });
    const matClitellum = makeMat('mat_worm_clitellum', 'secondary_trim', { color: pal.clitellum, roughness: 0.44, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matBelly = makeMat('mat_worm_belly', 'organic_skin', { color: pal.belly, roughness: 0.50, metalness: 0.02 });
    const matRing = makeMat('mat_worm_ring', 'primary_surface', { color: pal.ring, roughness: 0.46, metalness: 0.03, microKind: 'hide_wrinkle' });
    const matOral = makeMat('mat_worm_oral', 'organic_skin', { color: pal.oral, roughness: 0.56, metalness: 0.02 });
    const matEye = makeMat('mat_worm_eye', 'glass_clear', { color: '#1B1E24', roughness: 0.10, metalness: 0.18 });
    const matCatchlight = makeMat('mat_worm_catchlight', 'glass_clear', { color: '#FFF6E5', roughness: 0.08, metalness: 0.10 });
    const matSoil = makeMat('mat_worm_soil', 'stone_mineral', { color: pal.soil, roughness: 0.90, metalness: 0.02 });
    const matPebble = makeMat('mat_worm_pebble', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.04 });
    const matMoss = makeMat('mat_worm_moss', 'cloth_accent', { color: pal.moss, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold' });
    const matCap = makeMat('mat_worm_cap', 'cloth_accent', { color: pal.cap, roughness: 0.48, metalness: 0.04 });
    const matGlow = makeMat('mat_worm_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matClitDecal = makeCanvasDecal('mat_worm_clit_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(130, 62, 48, 0.34)';
        ctx.lineWidth = Math.max(4, h * 0.032);
        for (let i = 1; i <= 4; i++) {
            const y = (h * i) / 5;
            ctx.beginPath();
            ctx.moveTo(w * 0.08, y);
            ctx.quadraticCurveTo(w * 0.5, y + h * 0.03, w * 0.92, y);
            ctx.stroke();
        }
        ctx.fillStyle = 'rgba(255, 246, 229, 0.48)';
        for (let i = 0; i < 10; i++) {
            const px = w * (0.14 + (i % 5) * 0.18);
            const py = h * (i < 5 ? 0.32 : 0.68);
            ctx.beginPath();
            ctx.arc(px, py, Math.max(4, w * 0.022), 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, roughness: 0.44, metalness: 0.02, transparent: true, alphaTest: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.garden_rose;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_worm_body) matByName.mat_worm_body.color.set(p.body);
        if (matByName.mat_worm_clitellum) matByName.mat_worm_clitellum.color.set(p.clitellum);
        if (matByName.mat_worm_belly) matByName.mat_worm_belly.color.set(p.belly);
        if (matByName.mat_worm_ring) matByName.mat_worm_ring.color.set(p.ring);
        if (matByName.mat_worm_oral) matByName.mat_worm_oral.color.set(p.oral);
        if (matByName.mat_worm_soil) matByName.mat_worm_soil.color.set(p.soil);
        if (matByName.mat_worm_pebble) matByName.mat_worm_pebble.color.set(p.stone);
        if (matByName.mat_worm_moss) matByName.mat_worm_moss.color.set(p.moss);
        if (matByName.mat_worm_cap) matByName.mat_worm_cap.color.set(p.cap);
        if (matByName.mat_worm_glow) {
            matByName.mat_worm_glow.color.set(g);
            setDayEmissive(matByName.mat_worm_glow, g, 0.35);
            setNightEmissive(matByName.mat_worm_glow, g, 1.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.chestRy * 0.88, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-35, 35], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.94, 0.86, 0.045 * S, {
        dorsalRidge: 0.04, sternalKeel: 0.02, bellyFlat: 0.24
    });
    const torsoMesh = markNamedPart(makeMesh('earthworm_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 28, radialSeg: 18 }), matBody));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.82);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.72);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.18, L.len * 0.74, 0.010 * S, 1 / (sMid.rx * 1.15), 0, { oval: 0.88 });
    const bellyMesh = makeMesh('earthworm_belly', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.004 * S, 0);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    const clitPath = [];
    const clitStations = [];
    const clitSteps = 6;
    for (let i = 0; i <= clitSteps; i++) {
        const t = i / clitSteps;
        const z = L.zClitRear + (L.zClitFront - L.zClitRear) * t;
        const sl = torsoSpec.evalAtZ(z);
        const swell = Math.sin(t * Math.PI);
        const extra = (0.008 + 0.024 * Math.pow(swell, 0.65)) * S;
        clitPath.push([0, sl.cy, z]);
        clitStations.push({ t, profile: 'circle', scaleX: sl.rx + extra, scaleY: sl.ry + extra });
    }
    const clitGeo = makeLoftSurface(clitPath, clitStations, {
        tubularSeg: 14, radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const clitellumMesh = markNamedPart(makeMesh('earthworm_clitellum', clitGeo, matClitellum));
    bodyPivot.add(clitellumMesh);
    clitGeo.dispose();

    mountSurfaceDecal('earthworm_clitellum_decal', clitellumMesh, matClitDecal, [L.chestRx * 1.12, (L.zClitFront - L.zClitRear) * 0.72], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: bodyPivot
    });

    for (const [idx, zCollar] of [L.zClitRear, L.zClitFront].entries()) {
        const sl = torsoSpec.evalAtZ(zCollar);
        const halfD = 0.016 * S;
        const cGeo = makeLoftSurface(
            [[0, sl.cy, zCollar - halfD], [0, sl.cy, zCollar], [0, sl.cy, zCollar + halfD]],
            [
                { t: 0, profile: 'circle', scaleX: sl.rx + 0.002 * S, scaleY: sl.ry + 0.002 * S },
                { t: 0.5, profile: 'circle', scaleX: sl.rx + 0.015 * S, scaleY: sl.ry + 0.015 * S },
                { t: 1, profile: 'circle', scaleX: sl.rx + 0.002 * S, scaleY: sl.ry + 0.002 * S }
            ],
            { tubularSeg: 4, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
        );
        bodyPivot.add(makeMesh(`earthworm_clit_collar_${idx}`, cGeo, matRing));
        cGeo.dispose();
    }

    const ringFracs = [-0.74, -0.58, -0.42, -0.26, -0.10, 0.06, 0.44, 0.60, 0.74];
    for (const [i, frac] of ringFracs.entries()) {
        const zR = frac * L.halfL;
        const sl = torsoSpec.evalAtZ(zR);
        const halfW = 0.022 * S;
        const bump = (0.010 + (i % 2) * 0.003) * S;
        const rGeo = makeLoftSurface(
            [[0, sl.cy, zR - halfW], [0, sl.cy, zR], [0, sl.cy, zR + halfW]],
            [
                { t: 0, profile: 'circle', scaleX: sl.rx - 0.002 * S, scaleY: sl.ry - 0.002 * S },
                { t: 0.5, profile: 'circle', scaleX: sl.rx + bump, scaleY: sl.ry + bump },
                { t: 1, profile: 'circle', scaleX: sl.rx - 0.002 * S, scaleY: sl.ry - 0.002 * S }
            ],
            { tubularSeg: 4, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
        );
        bodyPivot.add(makeMesh(`earthworm_ring_${i}`, rGeo, i % 2 === 0 ? matRing : matBody));
        rGeo.dispose();
    }

    const setaeFracs = [-0.58, -0.26, 0.06, 0.44, 0.68];
    const setaGeo = makeSmoothBlob(L.rSeta, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.15, scaleY: 0.75, scaleZ: 1.35, seed: 17 });
    for (const [i, frac] of setaeFracs.entries()) {
        const zS = frac * L.halfL;
        for (const sgn of [-1, 1]) {
            const pt = torsoSpec.evalSurfaceAt(zS, sgn * (128 * Math.PI / 180), -0.005 * S);
            const seta = makeMesh(`earthworm_seta_${i}_${sgn > 0 ? 'l' : 'r'}`, setaGeo, matBelly);
            seta.position.set(pt[0], pt[1], pt[2]);
            bodyPivot.add(seta);
        }
    }
    setaGeo.dispose();

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, sFront.cy + 0.01 * S, L.halfL - 0.05 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 24], y: [-38, 38], z: [-18, 18] }
    }));

    const headSpec = {
        headProfile: 'gastropod_soft',
        headLen: L.headLen,
        craniumW: L.chestRx * 1.82,
        craniumH: L.chestRy * 1.66,
        snoutW: L.chestRx * 1.18,
        snoutH: L.chestRy * 1.02,
        snoutDrop: 0.015 * S
    };
    const headMesh = markNamedPart(makeMesh('earthworm_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);

    const lipGeo = makeTaperedTube(
        [[-0.085 * S, 0.010 * S, L.headLen * 0.68], [0, 0.048 * S, L.headLen * 0.79], [0.085 * S, 0.010 * S, L.headLen * 0.68]],
        [0.022 * S, 0.032 * S, 0.022 * S],
        10, 8, { profile: 'round' }
    );
    headPivot.add(makeMesh('earthworm_prostomium_lip', lipGeo, matClitellum));
    lipGeo.dispose();

    const oralGeo = makeLatheProfile(
        [[0, 0], [0.072 * S, 0.005 * S], [0.082 * S, 0.042 * S], [0.048 * S, 0.068 * S], [0, 0.070 * S]],
        14
    );
    const oralMesh = makeMesh('earthworm_oral_cavity', oralGeo, matOral);
    oralMesh.rotation.x = Math.PI * 0.5;
    oralMesh.position.set(0, -0.018 * S, L.headLen * 0.62);
    headPivot.add(oralMesh);
    oralGeo.dispose();

    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -0.042 * S, L.headLen * 0.44], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-8, 36] }
    }));
    const lowerLipGeo = makeTaperedTube(
        [[-0.074 * S, 0.006 * S, L.headLen * 0.16], [0, -0.018 * S, L.headLen * 0.30], [0.074 * S, 0.006 * S, L.headLen * 0.16]],
        [0.019 * S, 0.028 * S, 0.019 * S],
        10, 8, { profile: 'round' }
    );
    jawPivot.add(makeMesh('earthworm_lower_lip', lowerLipGeo, matBelly));
    lowerLipGeo.dispose();

    for (const sgn of [-1, 1]) {
        const palpGeo = makeTaperedTube(
            [[sgn * 0.056 * S, -0.006 * S, L.headLen * 0.18], [sgn * 0.084 * S, -0.018 * S, L.headLen * 0.28], [sgn * 0.098 * S, -0.008 * S, L.headLen * 0.34]],
            [0.016 * S, 0.012 * S, 0.007 * S],
            8, 6
        );
        jawPivot.add(makeMesh(`earthworm_palp_${sgn > 0 ? 'l' : 'r'}`, palpGeo, matClitellum));
        palpGeo.dispose();

        const eyeGeo = new THREE.SphereGeometry(L.rEye, 12, 10);
        const eye = makeMesh(`earthworm_ocellus_${sgn > 0 ? 'l' : 'r'}`, eyeGeo, matEye);
        eye.position.set(sgn * 0.088 * S, 0.072 * S, L.headLen * 0.48);
        headPivot.add(eye);

        const specGeo = new THREE.SphereGeometry(L.rEye * 0.36, 8, 6);
        const spec = makeMesh(`earthworm_catchlight_${sgn > 0 ? 'l' : 'r'}`, specGeo, matCatchlight, false);
        spec.position.set(sgn * 0.094 * S, 0.080 * S, L.headLen * 0.48 + L.rEye * 0.72);
        headPivot.add(spec);
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'terrestrial', name: 'earthworm_tail',
        length: L.tailLen, rMid: L.chestRx * 0.68, rTip: L.chestRx * 0.26,
        droopY: -0.03 * S, boneCount: 4, bonePrefix: 'tail',
        limitsDeg: { x: [-18, 22], y: [-38, 38] }
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_slither', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-18, 22], y: [-38, 38] } });
    }

    const tailRingRadii = [L.chestRx * 0.74, L.chestRx * 0.58, L.chestRx * 0.42];
    for (let i = 0; i < Math.min(3, tailRes.bones.length); i++) {
        const rT = tailRingRadii[i];
        const tRingGeo = makeLatheProfile(
            [[0, -0.018 * S], [rT * 0.92, -0.018 * S], [rT * 1.07, 0], [rT * 0.92, 0.018 * S], [0, 0.018 * S]],
            14
        );
        const tRing = makeMesh(`earthworm_tail_ring_${i}`, tRingGeo, i % 2 === 0 ? matRing : matClitellum);
        tRing.rotation.x = Math.PI * 0.5;
        tailRes.bones[i].add(tRing);
        tRingGeo.dispose();
    }

    const pygGeo = makeLatheProfile(
        [[0, -0.04 * S], [L.chestRx * 0.28, -0.035 * S], [L.chestRx * 0.24, 0.035 * S], [L.chestRx * 0.12, 0.082 * S], [0, 0.095 * S]],
        12
    );
    const pygMesh = makeMesh('earthworm_pygidium_tip', pygGeo, matClitellum);
    pygMesh.rotation.x = -Math.PI * 0.5;
    tailRes.tipBone.add(pygMesh);
    pygGeo.dispose();

    if (crestStyle === 'biolum_pores') {
        const poreFracs = [-0.66, -0.34, -0.02, 0.52, 0.70];
        const poreGeo = new THREE.SphereGeometry(L.rPore, 10, 8);
        for (const [i, frac] of poreFracs.entries()) {
            const zP = frac * L.halfL;
            for (const sgn of [-1, 1]) {
                const pt = torsoSpec.evalSurfaceAt(zP, sgn * (46 * Math.PI / 180), -0.004 * S);
                const pore = makeMesh(`earthworm_pore_${i}_${sgn > 0 ? 'l' : 'r'}`, poreGeo, matGlow, false);
                pore.position.set(pt[0], pt[1], pt[2]);
                bodyPivot.add(pore);
            }
        }
        poreGeo.dispose();
    } else if (crestStyle === 'moss_cap') {
        const mossSpecs = [
            { z: -0.18 * L.halfL, ang: -24, r: 0.082 * S, hasShroom: true },
            { z: -0.46 * L.halfL, ang: -38, r: 0.070 * S, hasShroom: true },
            { z: 0.48 * L.halfL, ang: 28, r: 0.064 * S, hasShroom: true }
        ];
        const stemGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.011 * S, 0.048 * S], [0.015 * S, 0.065 * S], [0, 0.065 * S]], 10);
        const capGeo = makeLatheProfile([[0, 0], [0.052 * S, 0.004 * S], [0.046 * S, 0.026 * S], [0.022 * S, 0.044 * S], [0, 0.048 * S]], 12);
        const spotGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

        for (const [i, ms] of mossSpecs.entries()) {
            const pt = torsoSpec.evalSurfaceAt(ms.z, ms.ang * Math.PI / 180, -0.018 * S);
            const mGeo = makeSmoothBlob(ms.r, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.48, scaleZ: 1.35, seed: 31 + i * 7 });
            const mossMesh = makeMesh(`earthworm_moss_pad_${i}`, mGeo, matMoss);
            mossMesh.position.set(pt[0], pt[1], pt[2]);
            mossMesh.rotation.z = -ms.ang * 0.008;
            bodyPivot.add(mossMesh);
            mGeo.dispose();

            if (ms.hasShroom) {
                const tiltZ = -ms.ang * 0.010 + (rand() - 0.5) * 0.12;
                const stem = makeMesh(`earthworm_shroom_stem_${i}`, stemGeo, matClitellum);
                stem.position.set(pt[0], pt[1] + ms.r * 0.16, pt[2]);
                stem.rotation.z = tiltZ;
                bodyPivot.add(stem);

                const cap = makeMesh(`earthworm_shroom_cap_${i}`, capGeo, matCap);
                cap.position.set(pt[0] - Math.sin(tiltZ) * 0.052 * S, pt[1] + ms.r * 0.16 + Math.cos(tiltZ) * 0.052 * S, pt[2]);
                cap.rotation.z = tiltZ;
                bodyPivot.add(cap);

                const spot = makeMesh(`earthworm_shroom_glow_${i}`, spotGeo, matGlow, false);
                spot.position.set(cap.position.x + 0.012 * S, cap.position.y + 0.036 * S, cap.position.z + 0.012 * S);
                bodyPivot.add(spot);
            }
        }
        stemGeo.dispose();
        capGeo.dispose();
        spotGeo.dispose();
    } else {
        const vesselPts = [];
        for (let i = 0; i <= 8; i++) {
            const z = -L.halfL * 0.72 + (L.len * 0.72) * (i / 8);
            const pt = torsoSpec.evalSurfaceAt(z, 0, -0.004 * S);
            vesselPts.push(pt);
        }
        const vesselGeo = makeTaperedTube(vesselPts, [0.009 * S, 0.014 * S, 0.015 * S, 0.013 * S, 0.009 * S], 18, 6);
        bodyPivot.add(makeMesh('earthworm_dorsal_vessel', vesselGeo, matRing));
        vesselGeo.dispose();
    }

    if (hasSoilClods) {
        const clodConfigs = [
            { z: 0.02 * L.halfL, ang: 48, r: 0.058 * S },
            { z: -0.34 * L.halfL, ang: 62, r: 0.048 * S },
            { z: 0.56 * L.halfL, ang: -54, r: 0.044 * S }
        ];
        for (const [i, cl] of clodConfigs.entries()) {
            const pt = torsoSpec.evalSurfaceAt(cl.z, cl.ang * Math.PI / 180, -0.016 * S);
            const clGeo = makeSmoothBlob(cl.r, { wSeg: 10, hSeg: 8, amp: 0.18, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.20, seed: 53 + i * 11 });
            const clod = makeMesh(`earthworm_soil_clod_${i}`, clGeo, matSoil);
            clod.position.set(pt[0], pt[1], pt[2]);
            clod.rotation.set((rand() - 0.5) * 0.25, rand() * 0.8, (rand() - 0.5) * 0.25);
            bodyPivot.add(clod);
            clGeo.dispose();

            const pebGeo = makeFaceted(new THREE.DodecahedronGeometry(cl.r * 0.42, 0));
            const peb = makeMesh(`earthworm_pebble_${i}`, pebGeo, matPebble);
            peb.position.set(pt[0] + (cl.ang > 0 ? 0.018 : -0.018) * S, pt[1] + cl.r * 0.26, pt[2] + 0.016 * S);
            peb.rotation.set(0.4 + i * 0.5, 0.3 * i, 0.2);
            bodyPivot.add(peb);
            pebGeo.dispose();
        }

        const sproutPt = torsoSpec.evalSurfaceAt(0.02 * L.halfL, 46 * Math.PI / 180, -0.010 * S);
        const sproutGeo = makeTaperedTube(
            [[0, 0, 0], [0.025 * S, 0.068 * S, 0.012 * S], [0.048 * S, 0.115 * S, 0.018 * S]],
            [0.010 * S, 0.008 * S, 0.005 * S],
            8, 6
        );
        const sproutStem = makeMesh('earthworm_clover_stem', sproutGeo, matMoss);
        sproutStem.position.set(sproutPt[0], sproutPt[1], sproutPt[2]);
        bodyPivot.add(sproutStem);
        sproutGeo.dispose();

        const leafGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.25, scaleY: 0.24, scaleZ: 0.88, seed: 77 });
        for (const [idx, rotY] of [-0.65, 0.72].entries()) {
            const leaf = makeMesh(`earthworm_clover_leaf_${idx}`, leafGeo, matMoss);
            leaf.position.set(sproutPt[0] + 0.046 * S + (idx === 0 ? -0.018 : 0.022) * S, sproutPt[1] + 0.116 * S, sproutPt[2] + 0.018 * S);
            leaf.rotation.set(0.18, rotY, idx === 0 ? 0.28 : -0.32);
            bodyPivot.add(leaf);
        }
        leafGeo.dispose();
    }

    addSocket('head_top', headPivot, [0, L.chestRy * 0.78, L.headLen * 0.28], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0.010 * S, L.headLen * 0.34], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('saddle_seat', bodyPivot, [0, sMid.topY + 0.028 * S, (L.zClitRear + L.zClitFront) * 0.5], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_worm_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'creature' });
    addAutoCollider(headMesh, { name: 'col_worm_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: { tailLength: Number(L.tailLen.toFixed(4)) }
    });
}