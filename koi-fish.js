// Asset: koi_fish | Pack: underwater | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-Chibi Japanese Nishikigoi (Koi) with asymmetric Hi/Sumi markings,
// embedded twin barbels, articulated pectoral/pelvic fins, skinned propulsion tail & optional butterfly veil.

export const meta = {
    id: 'koi_fish',
    name: 'Koi Fish',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'ornamental_pond_fish', 'spirit_pearl_accent'],
    sceneTags: ['aquatic', 'koi', 'fish', 'pond', 'nishikigoi', 'underwater', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'kohaku_red', options: ['kohaku_red', 'sanke_tricolor', 'yamabuki_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.62, max: 0.96, step: 0.06 },
        finStyle: { type: 'select', group: 'structure', default: 'butterfly_veil', options: ['standard', 'butterfly_veil'] },
        hasCrownPearl: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Kohaku Imperial Koi',
            values: { colorway: 'kohaku_red', accentColor: '', bodyLength: 0.78, finStyle: 'butterfly_veil', hasCrownPearl: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pond Fingerling',
            values: { colorway: 'sanke_tricolor', accentColor: '', bodyLength: 0.62, finStyle: 'standard', hasCrownPearl: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Ogon Sovereign',
            values: { colorway: 'yamabuki_gold', accentColor: '', bodyLength: 0.96, finStyle: 'butterfly_veil', hasCrownPearl: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Moonlit Lantern Koi',
            values: { colorway: 'kohaku_red', accentColor: '#00E5FF', bodyLength: 0.82, finStyle: 'butterfly_veil', hasCrownPearl: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Taisho Sanke Swimmer',
            values: { colorway: 'sanke_tricolor', accentColor: '#FF9E2C', bodyLength: 0.84, finStyle: 'standard', hasCrownPearl: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['koi_pond_lantern', 'lotus_lily_pad_cluster', 'wooden_garden_bridge', 'jade_pond_turtle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureFin, buildCreatureTail, makeTaperedTube, makeCurvedPatch, makeSmoothBlob, makeLoftSurface,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['kohaku_red', 'sanke_tricolor', 'yamabuki_gold'], 'kohaku_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.62, 0.96, 0.78);
    const finStyle = pick(options.finStyle, ['standard', 'butterfly_veil'], 'butterfly_veil');
    const hasCrownPearl = options.hasCrownPearl !== undefined ? Boolean(options.hasCrownPearl) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);
    const isVeil = finStyle === 'butterfly_veil';

    setAppliedOptions({ colorway, accentColor, bodyLength, finStyle, hasCrownPearl, nightMode, scale: S });

    const PALETTES = {
        kohaku_red: {
            body: '#FBF5EC', belly: '#FFF9F0', pattern: '#D93B2B', spot: '#B8291E',
            fin: '#FFF3E0', finRay: '#E57A5C', gold: '#D8A84E', glow: '#FF9E2C', iris: '#1E2A38'
        },
        sanke_tricolor: {
            body: '#F7F4EE', belly: '#FFFDF8', pattern: '#D63D2A', spot: '#242830',
            fin: '#F2EDE4', finRay: '#3B404A', gold: '#CFA049', glow: '#FF9E2C', iris: '#1B2430'
        },
        yamabuki_gold: {
            body: '#F0B93A', belly: '#FCE4A6', pattern: '#D9851E', spot: '#B56312',
            fin: '#FDE8B0', finRay: '#D48C28', gold: '#E5C068', glow: '#00E5FF', iris: '#2B1F14'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.kohaku_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.165 * S,
        chestRy: 0.185 * S,
        headLen: 0.285 * S,
        craniumW: 0.215 * S,
        craniumH: 0.195 * S,
        snoutW: 0.155 * S,
        snoutH: 0.125 * S,
        dorsalSpan: (isVeil ? 0.21 : 0.155) * S,
        pecSpan: (isVeil ? 0.34 : 0.25) * S,
        pelvicSpan: (isVeil ? 0.17 : 0.125) * S,
        tailLen: 0.38 * S,
        caudalSpan: (isVeil ? 0.34 : 0.25) * S,
        caudalSweep: (isVeil ? 0.24 : 0.16) * S
    });

    const matBody = makeMat('mat_koi_body', 'organic_skin', { color: pal.body, roughness: 0.36, metalness: 0.06, microKind: 'scales' });
    const matBelly = makeMat('mat_koi_belly', 'organic_skin', { color: pal.belly, roughness: 0.48, metalness: 0.02 });
    const matPattern = makeMat('mat_koi_pattern', 'organic_skin', { color: pal.pattern, roughness: 0.34, metalness: 0.05, microKind: 'scales' });
    const matSpot = makeMat('mat_koi_spot', 'organic_skin', { color: pal.spot, roughness: 0.56, metalness: 0.02 });
    const matFin = makeMat('mat_koi_fin', 'secondary_trim', { color: pal.fin, roughness: 0.44, metalness: 0.04 });
    const matFinRay = makeMat('mat_koi_fin_ray', 'secondary_trim', { color: pal.finRay, roughness: 0.58, metalness: 0.04 });
    const matGold = makeMat('mat_koi_gold', 'metal_hardware', { color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_koi_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const tanchoDecalMat = makeCanvasDecal('mat_koi_tancho_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        const grad = ctx.createRadialGradient(cx - rOuter * 0.15, cy - rOuter * 0.15, rOuter * 0.08, cx, cy, rOuter);
        grad.addColorStop(0, '#F0533C');
        grad.addColorStop(0.75, pal.pattern);
        grad.addColorStop(1, '#9E2018');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.kohaku_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_koi_body) matByName.mat_koi_body.color.set(p.body);
        if (matByName.mat_koi_belly) matByName.mat_koi_belly.color.set(p.belly);
        if (matByName.mat_koi_pattern) matByName.mat_koi_pattern.color.set(p.pattern);
        if (matByName.mat_koi_spot) matByName.mat_koi_spot.color.set(p.spot);
        if (matByName.mat_koi_fin) matByName.mat_koi_fin.color.set(p.fin);
        if (matByName.mat_koi_fin_ray) matByName.mat_koi_fin_ray.color.set(p.finRay);
        if (matByName.mat_koi_gold) matByName.mat_koi_gold.color.set(p.gold);
        if (matByName.mat_koi_glow) {
            matByName.mat_koi_glow.color.set(g);
            setDayEmissive(matByName.mat_koi_glow, g, 0.38);
            setNightEmissive(matByName.mat_koi_glow, g, 1.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-25, 25] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.84, 0.56, 0.024 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.12, bellyFlat: 0.08
    });
    const torsoMesh = markNamedPart(makeMesh('koi_torso', torsoSpec.makeTorsoGeo(), matBody));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.34);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.44);

    // Ventral pearl belly plastron
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.24, L.len * 0.58, 0.008 * S, 1 / (sMid.rx * 1.04), 0, { oval: 0.86 });
    const bellyMesh = makeMesh('koi_belly_plastron', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.003 * S, 0.02 * S);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    // Asymmetric sculpted Koi Hi (vermilion/gold) dorsal & flank saddle markings
    const dorsalPatch1Geo = makeCurvedPatch(sFront.rx * 1.32, L.len * 0.34, 0.009 * S, 1 / (sFront.rx * 1.02), 0.35 / S, { oval: 0.88 });
    const dorsalPatch1 = makeMesh('koi_marking_dorsal_fwd', dorsalPatch1Geo, matPattern);
    dorsalPatch1.rotation.set(-Math.PI * 0.5, 0, 0.14);
    dorsalPatch1.position.set(0.018 * S, sFront.topY - 0.002 * S, L.halfL * 0.30);
    bodyPivot.add(dorsalPatch1);
    dorsalPatch1Geo.dispose();

    const dorsalPatch2Geo = makeCurvedPatch(sRear.rx * 1.38, L.len * 0.28, 0.009 * S, 1 / (sRear.rx * 0.98), 0.3 / S, { oval: 0.84 });
    const dorsalPatch2 = makeMesh('koi_marking_croup', dorsalPatch2Geo, matPattern);
    dorsalPatch2.rotation.set(-Math.PI * 0.5, 0, -0.18);
    dorsalPatch2.position.set(-0.014 * S, sRear.topY - 0.002 * S, -L.halfL * 0.38);
    bodyPivot.add(dorsalPatch2);
    dorsalPatch2Geo.dispose();

    const flankLPos = torsoSpec.evalSurfaceAt(L.halfL * 0.06, 72 * Math.PI / 180, -0.003 * S);
    const flankLGeo = makeCurvedPatch(L.len * 0.26, sMid.ry * 0.82, 0.008 * S, 0.45 / S, 1 / (sMid.ry * 1.05), { oval: 0.85 });
    const flankLMesh = makeMesh('koi_marking_flank_l', flankLGeo, matPattern);
    flankLMesh.rotation.set(0, Math.PI * 0.5, 0.18);
    flankLMesh.position.set(flankLPos[0], flankLPos[1], flankLPos[2]);
    bodyPivot.add(flankLMesh);
    flankLGeo.dispose();

    const flankRPos = torsoSpec.evalSurfaceAt(-L.halfL * 0.16, -78 * Math.PI / 180, -0.003 * S);
    const flankRGeo = makeCurvedPatch(L.len * 0.22, sMid.ry * 0.70, 0.008 * S, 0.45 / S, 1 / (sMid.ry * 1.05), { oval: 0.86 });
    const flankRMesh = makeMesh('koi_marking_flank_r', flankRGeo, matPattern);
    flankRMesh.rotation.set(0, -Math.PI * 0.5, -0.15);
    flankRMesh.position.set(flankRPos[0], flankRPos[1], flankRPos[2]);
    bodyPivot.add(flankRMesh);
    flankRGeo.dispose();

    // Asymmetric Sumi / accent scale spots (front-left shoulder, mid-right flank, rear-left croup)
    const sumiSpecs = [
        { name: 'koi_sumi_spot_1', z: L.halfL * 0.44, ang: 48 * Math.PI / 180, rx: 0.036 * S, ry: 0.016 * S, rz: 0.044 * S },
        { name: 'koi_sumi_spot_2', z: L.halfL * 0.04, ang: -64 * Math.PI / 180, rx: 0.018 * S, ry: 0.034 * S, rz: 0.048 * S },
        { name: 'koi_sumi_spot_3', z: -L.halfL * 0.28, ang: 56 * Math.PI / 180, rx: 0.022 * S, ry: 0.026 * S, rz: 0.038 * S }
    ];
    for (let i = 0; i < sumiSpecs.length; i++) {
        const sp = sumiSpecs[i];
        const pt = torsoSpec.evalSurfaceAt(sp.z, sp.ang, -0.005 * S);
        const spotGeo = makeSmoothBlob(1.0, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: sp.rx, scaleY: sp.ry, scaleZ: sp.rz, seed: 31 + i * 7 });
        const spot = makeMesh(sp.name, spotGeo, matSpot);
        spot.position.set(pt[0], pt[1], pt[2]);
        bodyPivot.add(spot);
        spotGeo.dispose();
    }

    // Flush curved gill covers (operculum outer + inner crease) & shimmering lateral line ridges
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const gillOuterPt = torsoSpec.evalSurfaceAt(L.halfL * 0.54, sgn * (94 * Math.PI / 180), 0.003 * S);
        const gillOuterGeo = makeTaperedTube(
            [[0, 0.068 * S, 0.024 * S], [sgn * 0.010 * S, 0.005 * S, 0], [0, -0.064 * S, 0.022 * S]],
            [0.008 * S, 0.014 * S, 0.008 * S], 10, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] }
        );
        const gillOuter = makeMesh(`koi_gill_outer_${side}`, gillOuterGeo, matBelly);
        gillOuter.position.set(gillOuterPt[0], gillOuterPt[1], gillOuterPt[2]);
        bodyPivot.add(gillOuter);
        gillOuterGeo.dispose();

        const gillInnerPt = torsoSpec.evalSurfaceAt(L.halfL * 0.46, sgn * (96 * Math.PI / 180), 0.002 * S);
        const gillInnerGeo = makeTaperedTube(
            [[0, 0.054 * S, 0.018 * S], [sgn * 0.008 * S, 0, 0], [0, -0.052 * S, 0.016 * S]],
            [0.006 * S, 0.010 * S, 0.006 * S], 8, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] }
        );
        const gillInner = makeMesh(`koi_gill_inner_${side}`, gillInnerGeo, matGold);
        gillInner.position.set(gillInnerPt[0], gillInnerPt[1], gillInnerPt[2]);
        bodyPivot.add(gillInner);
        gillInnerGeo.dispose();

        const latPts = [];
        for (let k = 0; k <= 5; k++) {
            const z = L.halfL * (0.38 - k * 0.18);
            latPts.push(torsoSpec.evalSurfaceAt(z, sgn * (88 * Math.PI / 180), 0.002 * S));
        }
        const latGeo = makeTaperedTube(latPts, [0.004 * S, 0.006 * S, 0.006 * S, 0.005 * S, 0.004 * S, 0.003 * S], 12, 6, {
            profile: 'd_trim', normalHint: [sgn, 0, 0]
        });
        bodyPivot.add(makeMesh(`koi_lateral_ridge_${side}`, latGeo, matGold));
        latGeo.dispose();
    }

    // Head Pivot, Cranium, Friendly Koi Face, Lips, Nares & Deeply Embedded Twin Barbels
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.012 * S, L.halfL - 0.04 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const headSpec = {
        headProfile: 'abyssal_predator',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.022 * S,
        browRidge: 0.012 * S
    };
    const headMesh = markNamedPart(makeMesh('koi_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matBody, trim: matBelly }, {
        archetypeRole: 'abyssal_predator',
        irisColor: pal.iris,
        pupilShape: 'round',
        fangPairs: 0,
        jawOpenRatio: 0.08
    });

    // Conformed forehead Tancho circular crest decal
    mountSurfaceDecal('koi_tancho_decal', headMesh, tanchoDecalMat, [0.085 * S, 0.085 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, -0.02 * S]
    });

    // Plump Koi upper lip cushion embedded around snout front
    const lipGeo = makeTaperedTube(
        [[-0.056 * S, -0.022 * S, L.headLen * 0.64], [0, -0.014 * S, L.headLen * 0.78], [0.056 * S, -0.022 * S, L.headLen * 0.64]],
        [0.016 * S, 0.020 * S, 0.016 * S], 10, 8
    );
    headPivot.add(makeMesh('koi_upper_lip', lipGeo, matBelly));
    lipGeo.dispose();

    // Twin pairs of Koi barbels (embedded >= 0.025*S inside cheek/mandible) + nasal rosettes + cheek studs
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const mainBarbelGeo = makeTaperedTube([
            [sgn * 0.042 * S, -0.022 * S, L.headLen * 0.56],
            [sgn * 0.086 * S, -0.032 * S, L.headLen * 0.58],
            [sgn * 0.145 * S, -0.068 * S, L.headLen * 0.44],
            [sgn * 0.175 * S, -0.102 * S, L.headLen * 0.24]
        ], [0.011 * S, 0.009 * S, 0.006 * S, 0.003 * S], 14, 6);
        headPivot.add(makeMesh(`koi_barbel_main_${side}`, mainBarbelGeo, matPattern));
        mainBarbelGeo.dispose();

        const shortBarbelGeo = makeTaperedTube([
            [sgn * 0.034 * S, -0.028 * S, L.headLen * 0.64],
            [sgn * 0.068 * S, -0.044 * S, L.headLen * 0.66],
            [sgn * 0.095 * S, -0.066 * S, L.headLen * 0.58]
        ], [0.008 * S, 0.006 * S, 0.003 * S], 10, 6);
        headPivot.add(makeMesh(`koi_barbel_short_${side}`, shortBarbelGeo, matBelly));
        shortBarbelGeo.dispose();

        const narePt = evalCreatureHeadPoint(headSpec, 0.72, sgn * 34, -0.002 * S);
        const rNare = 0.011 * S;
        const nareGeo = makeSmoothBlob(rNare, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.0, scaleY: 0.7, scaleZ: 1.3, seed: sgn > 0 ? 11 : 17 });
        const nare = makeMesh(`koi_nare_${side}`, nareGeo, matGold);
        nare.position.set(narePt[0], narePt[1], narePt[2]);
        headPivot.add(nare);
        nareGeo.dispose();

        const cheekPt = evalCreatureHeadPoint(headSpec, 0.34, sgn * 82, -0.003 * S);
        const cheekGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.7, scaleY: 1.1, scaleZ: 1.2, seed: sgn > 0 ? 23 : 29 });
        const cheek = makeMesh(`koi_cheek_stud_${side}`, cheekGeo, matPattern);
        cheek.position.set(cheekPt[0], cheekPt[1], cheekPt[2]);
        headPivot.add(cheek);
        cheekGeo.dispose();
    }

    // Optional Lotus Crown & Spirit Pearl Ornament (Structure Knob: hasCrownPearl)
    if (hasCrownPearl) {
        const crownPts = [
            evalCreatureHeadPoint(headSpec, 0.44, -46, 0.002 * S),
            evalCreatureHeadPoint(headSpec, 0.56, -22, 0.005 * S),
            evalCreatureHeadPoint(headSpec, 0.60, 0, 0.007 * S),
            evalCreatureHeadPoint(headSpec, 0.56, 22, 0.005 * S),
            evalCreatureHeadPoint(headSpec, 0.44, 46, 0.002 * S)
        ];
        const crownBandGeo = makeTaperedTube(crownPts, [0.007 * S, 0.010 * S, 0.012 * S, 0.010 * S, 0.007 * S], 14, 6, {
            profile: 'd_trim', normalHint: [0, 1, 0]
        });
        headPivot.add(makeMesh('koi_crown_band', crownBandGeo, matGold));
        crownBandGeo.dispose();

        const pearlAnchor = evalCreatureHeadPoint(headSpec, 0.52, 0, 0.015 * S);
        const rPearl = 0.024 * S;
        const pearlGeo = makeSmoothBlob(rPearl, { wSeg: 12, hSeg: 10, amp: 0.02, seed: 41 });
        const pearlMesh = makeMesh('koi_spirit_pearl', pearlGeo, matGlow, false);
        pearlMesh.position.set(pearlAnchor[0], pearlAnchor[1], pearlAnchor[2]);
        headPivot.add(pearlMesh);
        pearlGeo.dispose();

        const petalOffsets = [
            { name: 'koi_crown_petal_c', dx: 0, dz: -0.022 * S, rz: 0, rx: -0.35 },
            { name: 'koi_crown_petal_l', dx: 0.026 * S, dz: -0.012 * S, rz: -0.52, rx: -0.22 },
            { name: 'koi_crown_petal_r', dx: -0.026 * S, dz: -0.012 * S, rz: 0.52, rx: -0.22 }
        ];
        for (let i = 0; i < petalOffsets.length; i++) {
            const p = petalOffsets[i];
            const petalGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 0.65, scaleY: 1.45, scaleZ: 0.45, seed: 51 + i });
            const petal = makeMesh(p.name, petalGeo, matGold);
            petal.position.set(pearlAnchor[0] + p.dx, pearlAnchor[1] + 0.004 * S, pearlAnchor[2] + p.dz);
            petal.rotation.set(p.rx, 0, p.rz);
            headPivot.add(petal);
            petalGeo.dispose();
        }

        // Embedded luminous spirit pearls along the dorsal fin base
        const dorsalZList = [L.halfL * 0.22, 0, -L.halfL * 0.24];
        for (let i = 0; i < dorsalZList.length; i++) {
            const dPt = torsoSpec.evalSurfaceAt(dorsalZList[i], 0, 0.002 * S);
            const studGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0.02, seed: 61 + i });
            const stud = makeMesh(`koi_dorsal_pearl_${i + 1}`, studGeo, matGlow, false);
            stud.position.set(dPt[0], dPt[1], dPt[2]);
            bodyPivot.add(stud);
            studGeo.dispose();
        }
    }

    // Flowing Dorsal Fin + Optional Butterfly Dorsal Veil Streamer
    buildCreatureFin('koi_dorsal_fin', torsoSpec, matFin, {
        scale: S, placement: 'dorsal',
        zStart: L.halfL * 0.36, zEnd: -L.halfL * 0.46,
        finSpan: L.dorsalSpan, sweepBack: (isVeil ? 0.24 : 0.14) * S,
        rayCount: isVeil ? 7 : 5, rayMat: matFinRay, parent: bodyPivot
    });

    if (isVeil) {
        const dTailStart = torsoSpec.evalSurfaceAt(-L.halfL * 0.34, 0, 0.018 * S);
        const dorsalVeilGeo = makeTaperedTube([
            [0, dTailStart[1] + 0.04 * S, dTailStart[2] + 0.03 * S],
            [0.012 * S, dTailStart[1] + 0.11 * S, dTailStart[2] - 0.10 * S],
            [-0.010 * S, dTailStart[1] + 0.08 * S, dTailStart[2] - 0.24 * S]
        ], [0.024 * S, 0.028 * S, 0.006 * S], 12, 6, { profile: 'ribbon', aspect: 1.85, normalHint: [0, 1, 0] });
        bodyPivot.add(makeMesh('koi_dorsal_veil', dorsalVeilGeo, matFin));
        dorsalVeilGeo.dispose();
    }

    // Articulated Pectoral Fins + Embedded Shoulder Collars + Optional Veil Tips
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pPt = torsoSpec.evalSurfaceAt(L.halfL * 0.36, sgn * (114 * Math.PI / 180), -0.018 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, pPt, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-30, 30], z: [-28, 28] }
        }));
        const finOffset = makeOffsetGroup(finPivot, `fin_${side}_offset`, { rot: [0.08, 0, -sgn * 0.14] });

        const collarGeo = makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.85, scaleY: 0.65, scaleZ: 1.55, seed: sgn > 0 ? 71 : 73 });
        finOffset.add(makeMesh(`koi_pectoral_collar_${side}`, collarGeo, matPattern));
        collarGeo.dispose();

        buildCreatureFin(`koi_pectoral_${side}`, null, matFin, {
            scale: S, placement: `pectoral_${side}`,
            zStart: 0.085 * S, zEnd: -0.085 * S,
            finSpan: L.pecSpan, sweepBack: (isVeil ? 0.16 : 0.10) * S,
            rayCount: isVeil ? 5 : 4, rayMat: matFinRay, parent: finOffset
        });

        if (isVeil) {
            const pecVeilGeo = makeTaperedTube([
                [sgn * L.pecSpan * 0.55, 0, -0.06 * S],
                [sgn * L.pecSpan * 0.92, -0.025 * S, -0.15 * S],
                [sgn * L.pecSpan * 1.08, -0.055 * S, -0.25 * S]
            ], [0.022 * S, 0.018 * S, 0.005 * S], 10, 6, { profile: 'ribbon', aspect: 0.45, normalHint: [0, 1, 0] });
            finOffset.add(makeMesh(`koi_pectoral_veil_${side}`, pecVeilGeo, matFin));
            pecVeilGeo.dispose();
        }
    }

    // Articulated Ventral Pelvic Fins
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pelPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.06, sgn * (138 * Math.PI / 180), -0.016 * S);
        const pelPivot = markNamedPart(mountPivotAtLocal(`pelvic_${side}_pivot`, bodyPivot, pelPt, {
            role: 'pelvic_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-22, 22], z: [-22, 22] }
        }));
        const pelOffset = makeOffsetGroup(pelPivot, `pelvic_${side}_offset`, { rot: [0.12, 0, -sgn * 0.42] });
        buildCreatureFin(`koi_pelvic_${side}`, null, matFin, {
            scale: S, placement: `pectoral_${side}`,
            zStart: 0.052 * S, zEnd: -0.052 * S,
            finSpan: L.pelvicSpan, sweepBack: (isVeil ? 0.10 : 0.06) * S,
            rayCount: 3, rayMat: matFinRay, parent: pelOffset
        });
    }

    // Ventral Anal Fin (sculpted airfoil + leading spine)
    const analPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.52, Math.PI, -0.014 * S);
    const analSpan = (isVeil ? 0.135 : 0.095) * S;
    const analGeo = makeLoftSurface(
        [[0, 0.015 * S, 0], [0, -analSpan * 0.5, -0.04 * S], [0, -analSpan, -0.10 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.018 * S, chord: 0.11 * S },
            { t: 0.55, profile: 'airfoil', thickness: 0.012 * S, chord: 0.085 * S },
            { t: 1, profile: 'airfoil', thickness: 0.005 * S, chord: 0.032 * S }
        ],
        { tubularSeg: 8, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const analFin = makeMesh('koi_anal_fin', analGeo, matFin);
    analFin.position.set(analPt[0], analPt[1], analPt[2]);
    bodyPivot.add(analFin);
    analGeo.dispose();

    const analRayGeo = makeTaperedTube(
        [[0, 0.015 * S, 0.032 * S], [0, -analSpan * 0.52, -0.015 * S], [0, -analSpan * 0.92, -0.072 * S]],
        [0.008 * S, 0.006 * S, 0.003 * S], 8, 6
    );
    const analRay = makeMesh('koi_anal_ray', analRayGeo, matFinRay);
    analRay.position.set(analPt[0], analPt[1], analPt[2]);
    bodyPivot.add(analRay);
    analRayGeo.dispose();

    // Skinned Propulsion Tail & Flowing Caudal Fluke + Optional Butterfly Tail Streamers
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'aquatic_propulsion', name: 'koi_tail',
        length: L.tailLen, rMid: 0.072 * S, rTip: 0.028 * S, boneCount: 3, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] } });
    }

    // Pattern saddle band wrapping tail base bone
    const tailBandGeo = makeSmoothBlob(0.062 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.02, scaleY: 1.15, scaleZ: 1.35, seed: 89 });
    const tailBand = makeMesh('koi_tail_stripe', tailBandGeo, matPattern);
    tailBand.position.set(0, 0.012 * S, -0.04 * S);
    tailRes.bones[0].add(tailBand);
    tailBandGeo.dispose();

    buildCreatureFin('koi_caudal_fluke', null, matFin, {
        scale: S, placement: 'caudal',
        zStart: 0.095 * S, zEnd: -0.095 * S,
        finSpan: L.caudalSpan, sweepBack: L.caudalSweep,
        embed: 0.028 * S, rayCount: isVeil ? 6 : 4, rayMat: matFinRay, parent: tailRes.tipBone
    });

    if (isVeil) {
        for (const sgnY of [-1, 1]) {
            const tag = sgnY > 0 ? 'upper' : 'lower';
            const veilGeo = makeTaperedTube([
                [0, sgnY * 0.018 * S, 0.026 * S],
                [sgnY * 0.014 * S, sgnY * 0.115 * S, -0.14 * S],
                [-sgnY * 0.012 * S, sgnY * 0.165 * S, -0.32 * S],
                [sgnY * 0.010 * S, sgnY * 0.145 * S, -0.44 * S]
            ], [0.018 * S, 0.024 * S, 0.016 * S, 0.005 * S], 14, 6, {
                profile: 'ribbon', aspect: 1.75, normalHint: [0, 1, 0]
            });
            tailRes.tipBone.add(makeMesh(`koi_caudal_veil_${tag}`, veilGeo, matFin));
            veilGeo.dispose();
        }
    }

    // Standard Sockets & Analytical Colliders
    addSocket('head_top', headPivot, [0, L.craniumH * 0.56, L.headLen * 0.25], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.02 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_koi_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'creature' });
    addAutoCollider(tailRes.tailPivot, { name: 'col_koi_tail', type: 'capsule', axis: 'z', parentNode: tailRes.tailPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: { tailLength: Number(L.tailLen.toFixed(4)) }
    });
}