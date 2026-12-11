// Asset: humpback_whale | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2C aquatic_flyer) | Rig: aquatic_flyer | Pivot: center
// Style: vinyl_chibi stylized humpback whale with articulated fins, horizontal flukes, barnacles & blowhole spout

export const meta = {
    id: 'humpback_whale',
    name: 'Humpback Whale',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'aquatic_mount', 'bioluminescent_markings'],
    sceneTags: ['whale', 'humpback', 'aquatic', 'marine', 'underwater', 'creature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'deep_ocean', options: ['deep_ocean', 'arctic_orca', 'astral_whale'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.75, min: 1.45, max: 2.10, step: 0.05 },
        finSpan: { type: 'number', group: 'proportion', default: 0.72, min: 0.52, max: 0.94, step: 0.04 },
        whaleFeature: { type: 'select', group: 'structure', default: 'both', options: ['both', 'barnacles', 'spout_plume', 'sleek'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ocean Humpback', values: { colorway: 'deep_ocean', accentColor: '', bodyLength: 1.75, finSpan: 0.72, whaleFeature: 'both', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Arctic Calf', values: { colorway: 'arctic_orca', accentColor: '', bodyLength: 1.45, finSpan: 0.54, whaleFeature: 'sleek', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Leviathan', values: { colorway: 'deep_ocean', accentColor: '', bodyLength: 2.10, finSpan: 0.92, whaleFeature: 'barnacles', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Astral Bioluminescence', values: { colorway: 'astral_whale', accentColor: '#00E5FF', bodyLength: 1.80, finSpan: 0.76, whaleFeature: 'both', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Breaching Spout', values: { colorway: 'arctic_orca', accentColor: '#FF9E2C', bodyLength: 1.65, finSpan: 0.84, whaleFeature: 'spout_plume', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['coral_reef_arch', 'sea_turtle_glider', 'bioluminescent_jellyfish', 'sunken_brass_anchor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureFin, buildCreatureTail, makeTaperedTube, makeCurvedPatch, makeLoftSurface,
        makeLatheProfile, makeBeveledExtrude, makeSmoothBlob, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['deep_ocean', 'arctic_orca', 'astral_whale'], 'deep_ocean');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.45, 2.10, 1.75);
    const finSpan = clamp(options.finSpan, 0.52, 0.94, 0.72);
    const whaleFeature = pick(options.whaleFeature, ['both', 'barnacles', 'spout_plume', 'sleek'], 'both');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, finSpan, whaleFeature, nightMode, scale: S });

    const PALETTES = {
        deep_ocean: { body: '#234B6E', belly: '#E6ECEF', fin: '#1B3A57', barnacle: '#D8C7A8', star: '#E86A4A', glow: '#00E5FF', spout: '#BCE9FA' },
        arctic_orca: { body: '#222831', belly: '#F4F8FB', fin: '#1A1F26', barnacle: '#C9D3DC', star: '#FF9E2C', glow: '#4DE8FF', spout: '#D6F3FF' },
        astral_whale: { body: '#282654', belly: '#9EA8D8', fin: '#1E1B42', barnacle: '#D4B78F', star: '#FF5D8F', glow: '#00E5FF', spout: '#9ADFFF' }
    };
    const pal = PALETTES[colorway] || PALETTES.deep_ocean;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasBarnacles = whaleFeature === 'both' || whaleFeature === 'barnacles';
    const hasSpout = whaleFeature === 'both' || whaleFeature === 'spout_plume';

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.34 * S,
        chestRy: 0.36 * S,
        headLen: 0.64 * S,
        finSpan: finSpan * S,
        tailLen: 0.82 * S,
        flukeHalfW: finSpan * 0.68 * S
    });

    const matBody = makeMat('mat_whale_body', 'organic_skin', { color: pal.body, roughness: 0.40, metalness: 0.05, microKind: 'hide_wrinkle' });
    const matBelly = makeMat('mat_whale_belly', 'organic_skin', { color: pal.belly, roughness: 0.48, metalness: 0.02 });
    const matFin = makeMat('mat_whale_fin', 'secondary_trim', { color: pal.fin, roughness: 0.44, metalness: 0.04, microKind: 'hide_wrinkle' });
    const matBarnacle = makeMat('mat_whale_barnacle', 'stone_mineral', { color: pal.barnacle, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matBaleen = makeMat('mat_whale_baleen', 'secondary_trim', { color: '#39404A', roughness: 0.72, metalness: 0.03, microKind: 'horn_bone' });
    const matStar = makeMat('mat_whale_star', 'cloth_accent', { color: pal.star, roughness: 0.56, metalness: 0.02 });
    const matSpout = makeMat('mat_whale_spout', 'glass_clear', { color: pal.spout, roughness: 0.12, metalness: 0.08, transparent: true, opacity: 0.72, depthWrite: false });
    const matGlow = makeMat('mat_whale_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matBackDecal = makeCanvasDecal('mat_whale_constellation', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.42)';
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.35);
        ctx.quadraticCurveTo(w * 0.50, h * 0.18, w * 0.78, h * 0.35);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.28, h * 0.62);
        ctx.quadraticCurveTo(w * 0.50, h * 0.48, w * 0.72, h * 0.62);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        const pts = [[0.50, 0.24, 9], [0.32, 0.34, 6], [0.68, 0.34, 6], [0.50, 0.53, 8], [0.38, 0.60, 5], [0.62, 0.60, 5]];
        for (const [px, py, r] of pts) {
            ctx.beginPath();
            ctx.arc(w * px, h * py, r, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, roughness: 0.32, transparent: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.deep_ocean;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_whale_body) matByName.mat_whale_body.color.set(p.body);
        if (matByName.mat_whale_belly) matByName.mat_whale_belly.color.set(p.belly);
        if (matByName.mat_whale_fin) matByName.mat_whale_fin.color.set(p.fin);
        if (matByName.mat_whale_barnacle) matByName.mat_whale_barnacle.color.set(p.barnacle);
        if (matByName.mat_whale_star) matByName.mat_whale_star.color.set(p.star);
        if (matByName.mat_whale_spout) matByName.mat_whale_spout.color.set(p.spout);
        if (matByName.mat_whale_glow) {
            matByName.mat_whale_glow.color.set(g);
            setDayEmissive(matByName.mat_whale_glow, g, 0.35);
            setNightEmissive(matByName.mat_whale_glow, g, 1.55);
        }
        if (matByName.mat_whale_constellation) {
            setDayEmissive(matByName.mat_whale_constellation, g, 0.18);
            setNightEmissive(matByName.mat_whale_constellation, g, 1.15);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-22, 22] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.80, 0.56, 0.045 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.12, bellyFlat: 0.18
    });
    const torsoMesh = markNamedPart(makeMesh('whale_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 22, radialSeg: 16 }), matBody));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0.06 * S);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.48, L.len * 0.64, 0.014 * S, 1 / (sMid.rx * 1.06), 0, { oval: 0.88 });
    const bellyMesh = makeMesh('whale_belly_plate', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, 0.06 * S);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    const pleatAnglesDeg = [-46, -30, -15, 0, 15, 30, 46];
    for (let i = 0; i < pleatAnglesDeg.length; i++) {
        const angRad = (180 + pleatAnglesDeg[i]) * Math.PI / 180;
        const pts = [];
        for (let k = 0; k < 5; k++) {
            const z = L.halfL * (0.76 - k * 0.30);
            pts.push(torsoSpec.evalSurfaceAt(z, angRad, 0.003 * S));
        }
        const pleatGeo = makeTaperedTube(pts, [0.008 * S, 0.015 * S, 0.017 * S, 0.013 * S, 0.006 * S], 12, 6, { profile: 'd_trim', normalHint: [0, -1, 0] });
        bodyPivot.add(makeMesh(`whale_throat_pleat_${i}`, pleatGeo, matBelly));
        pleatGeo.dispose();
    }

    const humpPts = [
        torsoSpec.evalSurfaceAt(0.08 * S, 0, -0.02 * S),
        torsoSpec.evalSurfaceAt(-0.12 * S, 0, 0.032 * S),
        torsoSpec.evalSurfaceAt(-0.34 * S, 0, 0.018 * S),
        torsoSpec.evalSurfaceAt(-0.52 * S, 0, -0.02 * S)
    ];
    const humpGeo = makeTaperedTube(humpPts, [0.045 * S, 0.072 * S, 0.062 * S, 0.030 * S], 10, 8, { profile: 'd_trim', normalHint: [0, 1, 0] });
    bodyPivot.add(makeMesh('whale_dorsal_hump', humpGeo, matFin));
    humpGeo.dispose();

    buildCreatureFin('whale_dorsal_fin', torsoSpec, matFin, {
        scale: S, placement: 'dorsal', zStart: -0.06 * S, zEnd: -0.38 * S,
        finSpan: L.finSpan * 0.32, sweepBack: 0.22 * S, thickness: 0.036 * S, rayMat: matBody, parent: bodyPivot
    });

    mountSurfaceDecal('whale_dorsal_decal', torsoMesh, matBackDecal, [L.chestRx * 0.95, L.len * 0.32], {
        face: '+y', surfaceOffset: 0.005 * S, offsetUV: [0, -0.14 * S], conformToSurface: 'auto', parent: bodyPivot
    });

    const blowPt = torsoSpec.evalSurfaceAt(L.halfL * 0.62, 0, -0.015 * S);
    const blowMoundGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, scaleX: 1.25, scaleY: 0.48, scaleZ: 1.35, amp: 0.04 });
    const blowMound = makeMesh('whale_blowhole_mound', blowMoundGeo, matFin);
    blowMound.position.set(blowPt[0], blowPt[1] + 0.01 * S, blowPt[2]);
    bodyPivot.add(blowMound);
    blowMoundGeo.dispose();

    for (const sgn of [-1, 1]) {
        const nostrilGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, scaleX: 0.75, scaleY: 0.45, scaleZ: 1.45, amp: 0.02 });
        const nostril = makeMesh(`whale_blowhole_${sgn > 0 ? 'l' : 'r'}`, nostrilGeo, matBaleen);
        nostril.position.set(blowPt[0] + sgn * 0.028 * S, blowPt[1] + 0.034 * S, blowPt[2]);
        nostril.rotation.y = sgn * 0.24;
        bodyPivot.add(nostril);
        nostrilGeo.dispose();
    }

    if (hasSpout) {
        for (const sgn of [-1, 1]) {
            const jetGeo = makeTaperedTube([
                [blowPt[0] + sgn * 0.022 * S, blowPt[1] + 0.015 * S, blowPt[2]],
                [blowPt[0] + sgn * 0.055 * S, blowPt[1] + 0.20 * S, blowPt[2] - 0.02 * S],
                [blowPt[0] + sgn * 0.14 * S, blowPt[1] + 0.34 * S, blowPt[2] - 0.06 * S],
                [blowPt[0] + sgn * 0.21 * S, blowPt[1] + 0.31 * S, blowPt[2] - 0.09 * S]
            ], [0.014 * S, 0.020 * S, 0.032 * S, 0.024 * S], 10, 6);
            bodyPivot.add(makeMesh(`whale_spout_jet_${sgn > 0 ? 'l' : 'r'}`, jetGeo, matSpout, false));
            jetGeo.dispose();
        }
        const puffSpecs = [
            [0, blowPt[1] + 0.35 * S, blowPt[2] - 0.05 * S, 0.078 * S],
            [0.16 * S, blowPt[1] + 0.33 * S, blowPt[2] - 0.08 * S, 0.068 * S],
            [-0.16 * S, blowPt[1] + 0.33 * S, blowPt[2] - 0.08 * S, 0.068 * S]
        ];
        for (let i = 0; i < puffSpecs.length; i++) {
            const [px, py, pz, rPuff] = puffSpecs[i];
            const puffGeo = makeSmoothBlob(rPuff, { wSeg: 10, hSeg: 8, scaleX: 1.18, scaleY: 0.88, scaleZ: 1.05, amp: 0.12, seed: 31 + i * 7 });
            const puff = makeMesh(`whale_spout_puff_${i}`, puffGeo, matSpout, false);
            puff.position.set(px, py, pz);
            bodyPivot.add(puff);
            puffGeo.dispose();
        }
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.02 * S, L.halfL - 0.04 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-28, 28], z: [-14, 14] }
    }));
    const headSpec = {
        headProfile: 'abyssal_predator', headLen: L.headLen,
        craniumW: L.chestRx * 1.62, craniumH: L.chestRy * 1.18,
        snoutW: L.chestRx * 1.12, snoutH: L.chestRy * 0.56, snoutDrop: 0.02 * S, browRidge: 0.05
    };
    const headMesh = markNamedPart(makeMesh('whale_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matBody, trim: matFin, gum: matBaleen }, {
        archetypeRole: 'abyssal_predator', irisColor: glowHex, pupilShape: 'round',
        hasArticulatedJaw: true, jawOpenRatio: 0.08, fangPairs: 0, skipNose: true
    });

    for (const sgn of [-1, 1]) {
        const baleenGeo = makeTaperedTube([
            [sgn * L.chestRx * 0.56, -0.05 * S, L.headLen * 0.18],
            [sgn * L.chestRx * 0.50, -0.055 * S, L.headLen * 0.44],
            [sgn * L.chestRx * 0.30, -0.048 * S, L.headLen * 0.68]
        ], [0.016 * S, 0.022 * S, 0.012 * S], 10, 6, { profile: 'ribbon', aspect: 1.75, normalHint: [0, 1, 0] });
        headPivot.add(makeMesh(`whale_baleen_${sgn > 0 ? 'l' : 'r'}`, baleenGeo, matBaleen));
        baleenGeo.dispose();
    }

    const tubercleNodes = [
        [0.42, 22], [0.42, -22], [0.64, 34], [0.64, -34], [0.80, 18], [0.80, -18]
    ];
    for (let i = 0; i < tubercleNodes.length; i++) {
        const [u, thetaDeg] = tubercleNodes[i];
        const pt = evalCreatureHeadPoint(headSpec, u, thetaDeg, -0.004 * S);
        const knobGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, scaleX: 1.1, scaleY: 0.68, scaleZ: 1.25, amp: 0.05, seed: 11 + i });
        const knob = makeMesh(`whale_rostrum_tubercle_${i}`, knobGeo, matFin);
        knob.position.set(pt[0], pt[1], pt[2]);
        headPivot.add(knob);
        knobGeo.dispose();
    }

    const finPivots = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pPt = torsoSpec.evalSurfaceAt(L.halfL * 0.36, sgn * (114 * Math.PI / 180), -0.028 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, pPt, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-28, 28], z: [-32, 24] }
        }));
        finPivots[side] = finPivot;
        buildCreatureFin(`whale_pectoral_${side}`, null, matFin, {
            scale: S, placement: `pectoral_${side}`, zStart: 0.16 * S, zEnd: -0.16 * S,
            finSpan: L.finSpan, sweepBack: 0.30 * S, thickness: 0.044 * S, rayMat: matBelly, parent: finPivot
        });
        for (let k = 0; k < 3; k++) {
            const frac = 0.28 + k * 0.24;
            const rKnob = (0.026 - k * 0.004) * S;
            const knobGeo = makeSmoothBlob(rKnob, { wSeg: 8, hSeg: 6, scaleX: 1.1, scaleY: 0.75, scaleZ: 1.2, amp: 0.04, seed: 50 + k });
            const knob = makeMesh(`whale_fin_knob_${side}_${k}`, knobGeo, matBelly);
            knob.position.set(sgn * (L.finSpan * frac), -0.006 * S, 0.13 * S - frac * 0.24 * S);
            finPivot.add(knob);
            knobGeo.dispose();
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'aquatic_propulsion', name: 'whale_tail',
        length: L.tailLen, rMid: 0.105 * S, rTip: 0.048 * S, boneCount: 3, bonePrefix: 'tail',
        limitsDeg: { x: [-34, 34], y: [-24, 24] }
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-34, 34], y: [-24, 24] } });
    }

    const flukeHubGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, scaleX: 1.45, scaleY: 0.65, scaleZ: 1.35, amp: 0.03 });
    const flukeHub = makeMesh('whale_fluke_hub', flukeHubGeo, matFin);
    flukeHub.position.set(0, 0, 0.015 * S);
    tailRes.tipBone.add(flukeHub);
    flukeHubGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const flukeGeo = makeLoftSurface([
            [sgn * 0.01 * S, 0, 0.04 * S],
            [sgn * L.flukeHalfW * 0.42, 0.012 * S, -0.05 * S],
            [sgn * L.flukeHalfW * 0.80, 0.008 * S, -0.17 * S],
            [sgn * L.flukeHalfW, -0.010 * S, -0.27 * S]
        ], [
            { t: 0.0, profile: 'airfoil', thickness: 0.058 * S, chord: 0.26 * S },
            { t: 0.40, profile: 'airfoil', thickness: 0.042 * S, chord: 0.30 * S },
            { t: 0.78, profile: 'airfoil', thickness: 0.024 * S, chord: 0.19 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.010 * S, chord: 0.06 * S }
        ], { tubularSeg: 14, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side });
        tailRes.tipBone.add(markNamedPart(makeMesh(`whale_caudal_fluke_${side}`, flukeGeo, matFin)));
        flukeGeo.dispose();
    }

    const bioZFracs = [0.50, 0.22, -0.08, -0.38];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (let i = 0; i < bioZFracs.length; i++) {
            const pt = torsoSpec.evalSurfaceAt(L.halfL * bioZFracs[i], sgn * (84 * Math.PI / 180), 0.002 * S);
            const rDot = (0.022 - i * 0.0025) * S;
            const dotGeo = makeSmoothBlob(rDot, { wSeg: 8, hSeg: 6, scaleX: 0.45, scaleY: 0.95, scaleZ: 1.45, amp: 0.02 });
            const dot = makeMesh(`whale_bio_mark_${side}_${i}`, dotGeo, matGlow, false);
            dot.position.set(pt[0], pt[1], pt[2]);
            bodyPivot.add(dot);
            dotGeo.dispose();
        }
    }

    const starPts = [];
    for (let i = 0; i < 10; i++) {
        const ang = (i * Math.PI) / 5;
        const rStar = (i % 2 === 0 ? 0.085 : 0.036) * S;
        starPts.push([Math.cos(ang) * rStar, Math.sin(ang) * rStar]);
    }
    const starGeo = makeBeveledExtrude(starPts, 0.024 * S, 0.008 * S, { bevelSegments: 2 });
    const starFrame = torsoSpec.evalSurfaceFrameAt(L.halfL * 0.24, -(48 * Math.PI / 180), -0.004 * S);
    const starMesh = makeMesh('whale_seastar_buddy', starGeo, matStar);
    starMesh.position.set(starFrame.pos[0], starFrame.pos[1], starFrame.pos[2]);
    starMesh.lookAt(
        starFrame.pos[0] + starFrame.normal[0],
        starFrame.pos[1] + starFrame.normal[1],
        starFrame.pos[2] + starFrame.normal[2]
    );
    starMesh.rotateZ(0.35);
    bodyPivot.add(starMesh);
    starGeo.dispose();

    if (hasBarnacles) {
        const barnacleSpecs = [
            { z: L.halfL * 0.46, angDeg: 42, rBase: 0.044 * S, h: 0.030 * S },
            { z: L.halfL * 0.36, angDeg: 54, rBase: 0.034 * S, h: 0.024 * S },
            { z: L.halfL * 0.54, angDeg: 32, rBase: 0.028 * S, h: 0.020 * S },
            { z: L.halfL * 0.40, angDeg: 36, rBase: 0.024 * S, h: 0.018 * S },
            { z: -L.halfL * 0.32, angDeg: -58, rBase: 0.036 * S, h: 0.025 * S },
            { z: -L.halfL * 0.40, angDeg: -48, rBase: 0.026 * S, h: 0.019 * S }
        ];
        for (let i = 0; i < barnacleSpecs.length; i++) {
            const b = barnacleSpecs[i];
            const frame = torsoSpec.evalSurfaceFrameAt(b.z, (b.angDeg * Math.PI) / 180, -0.008 * S);
            const barnGeo = makeLatheProfile([
                [0, 0], [b.rBase, 0], [b.rBase * 0.92, b.h * 0.35],
                [b.rBase * 0.62, b.h], [b.rBase * 0.36, b.h * 0.92], [0, b.h * 0.62]
            ], 9);
            const barn = makeMesh(`whale_barnacle_${i}`, barnGeo, matBarnacle);
            barn.position.set(frame.pos[0], frame.pos[1], frame.pos[2]);
            barn.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(frame.normal[0], frame.normal[1], frame.normal[2]).normalize());
            bodyPivot.add(barn);
            barnGeo.dispose();
        }
    }

    const saddleSlice = torsoSpec.evalAtZ(0.08 * S);
    addSocket('head_top', headPivot, [0, L.chestRy * 0.62, L.headLen * 0.25], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.04 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('saddle_mount', bodyPivot, [0, saddleSlice.topY, 0.08 * S], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider(torsoMesh, { name: 'col_whale_body', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(finPivots.l, { name: 'col_whale_fin_l', type: 'box', parentNode: finPivots.l, layer: 'creature' });
    addAutoCollider(finPivots.r, { name: 'col_whale_fin_r', type: 'box', parentNode: finPivots.r, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {
            tailLength: Number(L.tailLen.toFixed(4)),
            finSpan: Number(L.finSpan.toFixed(4))
        }
    });
}