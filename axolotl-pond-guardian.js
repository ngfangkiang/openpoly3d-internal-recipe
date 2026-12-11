// Asset: axolotl_pond_guardian | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 2A pet_companion | Rig: quadruped_creature | Style: vinyl_chibi
// Features: 6 frilly gill stalks, webbed paws, vertical ribbon tail, tilted lotus crown, asymmetric pond lantern

export const meta = {
    id: 'axolotl_pond_guardian',
    name: 'Axolotl Amphibian Pond-Guardian',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.38, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs', 'aquatic_guardian'],
    sceneTags: ['axolotl', 'amphibian', 'pond', 'guardian', 'pet', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sakura_leucistic', options: ['sakura_leucistic', 'golden_albino', 'jade_wildtype'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.28, min: 0.24, max: 0.32, step: 0.02 },
        hasLilyCrown: { type: 'boolean', group: 'structure', default: true },
        hasPondLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sakura Guardian',
            values: { colorway: 'sakura_leucistic', accentColor: '', bodyLength: 0.28, hasLilyCrown: true, hasPondLantern: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pond Tadpole',
            values: { colorway: 'sakura_leucistic', accentColor: '', bodyLength: 0.24, hasLilyCrown: false, hasPondLantern: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Golden Elder',
            values: { colorway: 'golden_albino', accentColor: '', bodyLength: 0.32, hasLilyCrown: true, hasPondLantern: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Moonlit Shrine',
            values: { colorway: 'jade_wildtype', accentColor: '#00E5FF', bodyLength: 0.28, hasLilyCrown: true, hasPondLantern: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Lotus Scout',
            values: { colorway: 'jade_wildtype', accentColor: '#FF9E2C', bodyLength: 0.30, hasLilyCrown: true, hasPondLantern: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['koi_pond_shrine', 'lotus_lily_pad_cluster', 'mossy_stone_lantern', 'wooden_pond_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch, makeConformedSaddlePad,
        makeSkinnedLimb, buildCreatureTail, makeBeveledExtrude, makeTaperedTube,
        makeSmoothBlob, makeRoundedBox, makeLatheProfile, makeCanvasDecal, mountSurfaceDecal,
        snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sakura_leucistic', 'golden_albino', 'jade_wildtype'], 'sakura_leucistic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.24, 0.32, 0.28);
    const hasLilyCrown = options.hasLilyCrown !== undefined ? Boolean(options.hasLilyCrown) : true;
    const hasPondLantern = options.hasPondLantern !== undefined ? Boolean(options.hasPondLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hasLilyCrown, hasPondLantern, nightMode, scale: S });

    const PALETTES = {
        sakura_leucistic: {
            skin: '#F9C6D0', belly: '#FFF5F7', gills: '#E8557A', fin: '#F79BB4',
            spot: '#F29AB2', lily: '#4BA052', lotus: '#FFF0F5', strap: '#5C4330',
            brass: '#D8A84E', glow: '#00E5FF'
        },
        golden_albino: {
            skin: '#F7CF6B', belly: '#FFF8DF', gills: '#F27830', fin: '#FBD87F',
            spot: '#E6A93B', lily: '#3F8E4E', lotus: '#FFE1EB', strap: '#6A4428',
            brass: '#DFB152', glow: '#FF9E2C'
        },
        jade_wildtype: {
            skin: '#5DA389', belly: '#DDF2E8', gills: '#D94B72', fin: '#7AC4A8',
            spot: '#3E7360', lily: '#3B7F48', lotus: '#FFF5F8', strap: '#4E3929',
            brass: '#C99B48', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sakura_leucistic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.195 * S,
        headLen: 0.205 * S,
        craniumW: 0.232 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.096 * S,
        chestRy: 0.088 * S,
        legLen: 0.098 * S,
        hipY: 0.138 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        tailLen: 0.28 * S
    });

    const matSkin = makeMat('mat_axolotl_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.44, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matBelly = makeMat('mat_axolotl_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matGills = makeMat('mat_axolotl_gills', 'organic_skin', {
        color: pal.gills, roughness: 0.42, metalness: 0.04, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.06
    });
    const matFin = makeMat('mat_axolotl_fin', 'cloth_accent', {
        color: pal.fin, roughness: 0.36, metalness: 0.04
    });
    const matSpot = makeMat('mat_axolotl_spot', 'organic_skin', {
        color: pal.spot, roughness: 0.46, metalness: 0.02
    });
    const matEye = makeMat('mat_axolotl_eye', 'glass_clear', {
        color: '#171B24', roughness: 0.08, metalness: 0.12
    });
    const matCatchlight = makeMat('mat_axolotl_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matBlush = makeMat('mat_axolotl_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.50, metalness: 0.0
    });
    const matLily = makeMat('mat_pond_lily', 'cloth_accent', {
        color: pal.lily, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLotus = makeMat('mat_lotus_petal', 'cloth_accent', {
        color: pal.lotus, roughness: 0.52, metalness: 0.02
    });
    const matStrap = makeMat('mat_guardian_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.78, metalness: 0.03, microKind: 'woven_basket'
    });
    const matBrass = makeMat('mat_guardian_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56
    });
    const matLanternGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#C8F4FF', roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_pond_glow', 'emissive_core', {
        color: '#FFF9E8', roughness: 0.18, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matTalismanDecal = makeCanvasDecal('mat_pond_talisman_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#2A6B5C';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E8C166';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#9BF2EA';
        ctx.lineWidth = w * 0.035;
        for (let i = 0; i < 3; i++) {
            const rad = rOuter * (0.28 + i * 0.18);
            ctx.beginPath();
            ctx.arc(cx, cy + rOuter * 0.08, rad, Math.PI * 1.15, Math.PI * 1.85);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFE4A3';
        ctx.beginPath();
        ctx.arc(cx, cy - rOuter * 0.22, rOuter * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sakura_leucistic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_axolotl_skin) matByName.mat_axolotl_skin.color.set(p.skin);
        if (matByName.mat_axolotl_belly) matByName.mat_axolotl_belly.color.set(p.belly);
        if (matByName.mat_axolotl_gills) matByName.mat_axolotl_gills.color.set(p.gills);
        if (matByName.mat_axolotl_fin) matByName.mat_axolotl_fin.color.set(p.fin);
        if (matByName.mat_axolotl_spot) matByName.mat_axolotl_spot.color.set(p.spot);
        if (matByName.mat_pond_lily) matByName.mat_pond_lily.color.set(p.lily);
        if (matByName.mat_lotus_petal) matByName.mat_lotus_petal.color.set(p.lotus);
        if (matByName.mat_guardian_strap) matByName.mat_guardian_strap.color.set(p.strap);
        if (matByName.mat_guardian_brass) matByName.mat_guardian_brass.color.set(p.brass);
        if (matByName.mat_pond_glow) {
            setDayEmissive(matByName.mat_pond_glow, g, 0.22);
            setNightEmissive(matByName.mat_pond_glow, g, 1.45);
        }
        if (matByName.mat_pond_talisman_decal) {
            setDayEmissive(matByName.mat_pond_talisman_decal, g, 0.08);
            setNightEmissive(matByName.mat_pond_talisman_decal, g, 0.65);
        }
    });

    // ---- Primary Root & Plump Salamander Torso ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 0.98, 0.014 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoMesh = markNamedPart(makeMesh('axolotl_torso', torsoSpec.makeTorsoGeo(), matSkin));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.80);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.38, L.torsoLen * 0.64, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('axolotl_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const markingGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.52, L.halfL * 0.42, {
        segZ: 10, segA: 12, spanAngleDeg: 68, thickness: 0.0026 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('axolotl_dorsal_marking', markingGeo, matSpot));
    markingGeo.dispose();

    const dorsalFinPts = [
        [-L.halfL * 0.82, 0.0],
        [-L.halfL * 0.62, 0.028 * S],
        [-L.halfL * 0.30, 0.036 * S],
        [0.0, 0.032 * S],
        [L.halfL * 0.32, 0.026 * S],
        [L.halfL * 0.56, 0.010 * S],
        [L.halfL * 0.56, -0.014 * S],
        [-L.halfL * 0.82, -0.014 * S]
    ];
    const dorsalFinGeo = makeBeveledExtrude(dorsalFinPts, 0.012 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S });
    const dorsalFin = markNamedPart(makeMesh('axolotl_dorsal_fin', dorsalFinGeo, matFin));
    dorsalFin.position.set(0, sMid.topY - 0.006 * S, 0);
    bodyPivot.add(dorsalFin);
    dorsalFinGeo.dispose();

    // ---- Embedded Neck & Kawaii Axolotl Head ----
    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.44, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.052 * S, 0.032 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.12, snoutProtrude: 0.08, faceFlatten: 0.12
    });
    const headMesh = markNamedPart(makeMesh('axolotl_head', headGeo, matSkin));
    headPivot.add(headMesh);
    headGeo.dispose();

    // ---- Facial Golden Triangle (snapToSurface) ----
    const rEye = 0.135 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.27, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.13, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`axolotl_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`axolotl_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`axolotl_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 30, elevationDeg: -2, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.008 * S, { wSeg: 6, hSeg: 6, amp: 0, scaleX: 1.2, scaleY: 0.75, scaleZ: 0.65 });
    const noseMesh = makeMesh('axolotl_nose', noseGeo, matSpot, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: -0.001 * S });
    noseGeo.dispose();

    const nostrilGeo = new THREE.SphereGeometry(0.0055 * S, 6, 6);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nostril = makeMesh(`axolotl_nostril_${side}`, nostrilGeo, matEye, false);
        snapToSurface(nostril, headMesh, { parent: headPivot, azimuthDeg: sgn * 9, elevationDeg: -12, normalOffset: -0.001 * S });
    }
    nostrilGeo.dispose();

    const smilePts = [
        [-0.036 * S, 0.006 * S, -0.006 * S],
        [-0.018 * S, -0.003 * S, 0.0],
        [0.0, -0.006 * S, 0.002 * S],
        [0.018 * S, -0.003 * S, 0.0],
        [0.036 * S, 0.006 * S, -0.006 * S]
    ];
    const smileGeo = makeTaperedTube(smilePts, 0.0042 * S, 12, 6);
    const smileMesh = makeMesh('axolotl_smile', smileGeo, matEye, false);
    snapToSurface(smileMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -22, normalOffset: -0.0015 * S });
    smileGeo.dispose();

    const blushGeo = makeSmoothBlob(0.017 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.38, scaleY: 0.70, scaleZ: 0.34 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`axolotl_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -17, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH, isPet: true,
        syncMeshes: [
            { mesh: eyeMeshes.l, partRole: 'eye_iris' },
            { mesh: eyeMeshes.r, partRole: 'eye_iris' },
            { mesh: noseMesh, partRole: 'nose' },
            { mesh: smileMesh, partRole: 'mouth_line' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' }
        ]
    });

    // ---- Signature External Frilly Axolotl Gills (3 Stalks Per Side on ear_l/r_pivot) ----
    const frondGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 0.65, scaleY: 1.35, scaleZ: 0.55 });
    const gillSpecs = [
        { dy: 0.044 * S, len: 0.098 * S, dz: -0.012 * S, lift: 0.042 * S },
        { dy: 0.012 * S, len: 0.112 * S, dz: -0.018 * S, lift: 0.012 * S },
        { dy: -0.020 * S, len: 0.090 * S, dz: -0.012 * S, lift: -0.016 * S }
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const gillPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * (L.craniumW * 0.42), 0.016 * S, -0.016 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-20, 20], z: [-22, 22] }
        }));
        const asymRoll = side === 'l' ? 0.12 : -0.04;
        const gillOff = makeBoneOffset(gillPivot, `gill_${side}_off`, [0, 0, asymRoll], [0, 0, 0], { isPreview: false });

        for (let i = 0; i < gillSpecs.length; i++) {
            const gs = gillSpecs[i];
            const p0 = [-sgn * 0.014 * S, gs.dy * 0.65, 0];
            const p1 = [sgn * gs.len * 0.52, gs.dy + gs.lift * 0.45, gs.dz * 0.5];
            const p2 = [sgn * gs.len, gs.dy + gs.lift, gs.dz];
            const stalkGeo = makeTaperedTube([p0, p1, p2], [0.012 * S, 0.010 * S, 0.0065 * S], 10, 8);
            gillOff.add(makeMesh(`axolotl_gill_stalk_${side}_${i + 1}`, stalkGeo, matGills));
            stalkGeo.dispose();

            for (const frac of [0.55, 0.90]) {
                const fx = p0[0] + (p2[0] - p0[0]) * frac;
                const fy = p0[1] + (p2[1] - p0[1]) * frac;
                const fz = p0[2] + (p2[2] - p0[2]) * frac;
                const frond = makeMesh(`axolotl_gill_frond_${side}_${i + 1}_${frac > 0.7 ? 'b' : 'a'}`, frondGeo, matFin);
                frond.position.set(fx, fy + 0.008 * S, fz);
                frond.rotation.set(0.12, 0, -sgn * (0.35 + i * 0.15));
                gillOff.add(frond);
            }
        }
    }
    frondGeo.dispose();

    // ---- Structure Option 1: Asymmetric Lotus & Lily-Pad Guardian Crown ----
    if (hasLilyCrown) {
        const crownHost = makeBoneOffset(headPivot, 'lily_crown_off', [-0.08, 0.16, -0.18], [-0.018 * S, L.craniumH * 0.44, -0.004 * S], { isPreview: false });

        const lilyPts = [];
        const rLily = 0.082 * S;
        lilyPts.push([0, 0]);
        for (let i = 0; i <= 16; i++) {
            const a = 0.28 + (i / 16) * (Math.PI * 2 - 0.56);
            const ripple = 1.0 + Math.sin(i * 1.4) * 0.035;
            lilyPts.push([Math.cos(a) * rLily * ripple, Math.sin(a) * rLily * ripple]);
        }
        const lilyGeo = makeBeveledExtrude(lilyPts, 0.012 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.005 * S });
        crownHost.add(markNamedPart(makeMesh('guardian_lily_pad', lilyGeo, matLily)));
        lilyGeo.dispose();

        const petalPts = [[0, 0], [0.014 * S, 0.016 * S], [0.011 * S, 0.042 * S], [0, 0.052 * S], [-0.011 * S, 0.042 * S], [-0.014 * S, 0.016 * S]];
        const petalGeo = makeBeveledExtrude(petalPts, 0.006 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.004 * S });
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2;
            const petal = makeMesh(`guardian_lotus_petal_${i + 1}`, petalGeo, matLotus);
            petal.position.set(Math.sin(ang) * 0.016 * S, 0.008 * S, Math.cos(ang) * 0.016 * S);
            petal.rotation.set(0.58, ang, 0);
            crownHost.add(petal);
        }
        petalGeo.dispose();

        const coreGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleY: 0.85 });
        const lotusCore = makeMesh('guardian_lotus_core', coreGeo, matBrass);
        lotusCore.position.set(0, 0.018 * S, 0);
        crownHost.add(lotusCore);
        coreGeo.dispose();

        const dewdrop = makeMesh('guardian_dewdrop_pearl', new THREE.SphereGeometry(0.011 * S, 10, 8), matGlow, false);
        dewdrop.position.set(0.036 * S, 0.016 * S, 0.028 * S);
        crownHost.add(dewdrop);
    }

    // ---- Structure Option 2: Woven Guardian Collar, Crest Talisman & Asymmetric Pond Lantern ----
    if (hasPondLantern) {
        const collarPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            collarPts.push([
                Math.sin(a) * (L.chestRx * 0.96),
                0.034 * S - Math.cos(a) * 0.024 * S,
                L.halfL * 0.62 + Math.cos(a) * 0.072 * S
            ]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.013 * S, 16, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(markNamedPart(makeMesh('guardian_collar_strap', collarGeo, matStrap)));
        collarGeo.dispose();

        const rTalisman = 0.025 * S;
        const talismanPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            talismanPts.push([Math.cos(a) * rTalisman, Math.sin(a) * rTalisman]);
        }
        const talismanGeo = makeBeveledExtrude(talismanPts, 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.002 * S });
        const talismanMesh = markNamedPart(makeMesh('guardian_talisman_medallion', talismanGeo, matBrass));
        talismanMesh.position.set(0, 0.002 * S, L.halfL * 0.62 + 0.078 * S);
        bodyPivot.add(talismanMesh);
        talismanGeo.dispose();

        mountSurfaceDecal('guardian_talisman_crest', talismanMesh, matTalismanDecal, [rTalisman * 1.65, rTalisman * 1.65], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: bodyPivot
        });

        const flankFrame = torsoSpec.evalSurfaceFrameAt(-L.halfL * 0.16, -Math.PI * 0.42, 0.006 * S);
        const lanternHost = makeBoneOffset(bodyPivot, 'pond_lantern_off', [0.06, 0, -0.14], [flankFrame.pos[0] - 0.018 * S, flankFrame.pos[1] + 0.012 * S, flankFrame.pos[2]], { isPreview: false });

        const hookPts = [[0.024 * S, 0.032 * S, 0], [0.008 * S, 0.044 * S, 0], [0, 0.032 * S, 0]];
        const hookGeo = makeTaperedTube(hookPts, 0.006 * S, 8, 6);
        lanternHost.add(makeMesh('pond_lantern_hook', hookGeo, matBrass));
        hookGeo.dispose();

        const rLantern = 0.024 * S;
        const capGeo = makeLatheProfile([
            [0, 0.016 * S], [rLantern * 1.15, 0.016 * S], [rLantern * 0.92, 0.028 * S], [0.008 * S, 0.036 * S], [0, 0.038 * S]
        ], 12);
        lanternHost.add(makeMesh('pond_lantern_cap', capGeo, matBrass));
        capGeo.dispose();

        const baseGeo = makeLatheProfile([
            [0, -0.030 * S], [rLantern * 0.85, -0.028 * S], [rLantern * 1.05, -0.018 * S], [0, -0.018 * S]
        ], 12);
        lanternHost.add(makeMesh('pond_lantern_base', baseGeo, matBrass));
        baseGeo.dispose();

        const glassGeo = makeLatheProfile([
            [0, -0.019 * S], [rLantern * 0.88, -0.018 * S], [rLantern * 0.96, 0], [rLantern * 0.86, 0.017 * S], [0, 0.018 * S]
        ], 12);
        const lanternGlass = makeMesh('pond_lantern_glass', glassGeo, matLanternGlass, false);
        lanternHost.add(lanternGlass);
        glassGeo.dispose();

        const coreOrb = markNamedPart(makeMesh('pond_lantern_firefly', new THREE.SphereGeometry(0.011 * S, 10, 8), matGlow, false));
        coreOrb.position.set(0, -0.002 * S, 0);
        lanternHost.add(coreOrb);
    }

    // ---- 4 Stubby Amphibian Legs + Sculpted Webbed Paws (Flat on y = 0) ----
    const pawGeo = makeRoundedBox(0.054 * S, 0.024 * S, 0.058 * S, 0.011 * S, 2, 2.25);
    const toeGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 0.85, scaleY: 0.68, scaleZ: 1.45 });
    const legPairLens = { f: L.legLen, r: L.legLen };

    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.020 * S);
        legPairLens[prefix] = pairLegLen;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matSkin, {
                upperLen: pairLegLen * 0.54, lowerLen: pairLegLen * 0.46,
                rTop: 0.032 * S, rJoint: 0.026 * S, rEnd: 0.022 * S, chubbyFlare: 0.22, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.66), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`axolotl_paw_${prefix}${side}`, pawGeo, matBelly);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.010 * S);
            leg.lowerBone.add(paw);

            for (const [ti, toeAng] of [-0.42, 0.0, 0.42].entries()) {
                const toe = makeMesh(`axolotl_toe_${prefix}${side}_${ti + 1}`, toeGeo, matSkin);
                toe.position.set(Math.sin(toeAng) * 0.022 * S, -0.002 * S, 0.024 * S + Math.cos(toeAng) * 0.008 * S);
                toe.rotation.y = toeAng;
                paw.add(toe);
            }
        }
    }
    pawGeo.dispose(); toeGeo.dispose();

    // ---- Continuous Vertical Ribbon Amphibian Tail + Translucent Fin Membranes ----
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matSkin, {
        scale: S, style: 'ribbon_vertical', zAttach: -L.halfL * 0.80,
        length: L.tailLen, rBase: 0.042 * S, rMid: 0.032 * S, rTip: 0.014 * S,
        aspect: 1.55, boneCount: 3, bonePrefix: 'tail', pivotName: 'tail_pivot'
    });
    if (tailRes && tailRes.bones.length >= 2) {
        const tailFinTopPts = [
            [0.012 * S, 0], [-0.045 * S, 0.038 * S], [-0.115 * S, 0.046 * S],
            [-0.175 * S, 0.024 * S], [-0.195 * S, -0.008 * S], [0.012 * S, -0.010 * S]
        ];
        const tailFinTopGeo = makeBeveledExtrude(tailFinTopPts, 0.010 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.008 * S });
        const tailFinTop = markNamedPart(makeMesh('axolotl_tail_fin_top', tailFinTopGeo, matFin));
        tailFinTop.position.set(0, 0.022 * S, 0);
        tailRes.bones[1].add(tailFinTop);
        tailFinTopGeo.dispose();

        const tailFinBotPts = [
            [0.008 * S, 0.008 * S], [-0.040 * S, -0.024 * S], [-0.105 * S, -0.030 * S],
            [-0.155 * S, -0.014 * S], [-0.170 * S, 0.006 * S], [0.008 * S, 0.008 * S]
        ];
        const tailFinBotGeo = makeBeveledExtrude(tailFinBotPts, 0.009 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.006 * S });
        const tailFinBot = makeMesh('axolotl_tail_fin_bot', tailFinBotGeo, matFin);
        tailFinBot.position.set(0, -0.018 * S, 0);
        tailRes.bones[1].add(tailFinBot);
        tailFinBotGeo.dispose();
    }

    // ---- Sockets & Analytical Collider ----
    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -0.034 * S, L.headLen * 0.52], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('belt_pouch_l', bodyPivot, [L.chestRx * 0.98, 0.01 * S, -L.halfL * 0.14], [0, Math.PI * 0.5, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_axolotl_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((legPairLens.f + legPairLens.r) * 0.5).toFixed(4)),
            frontLegLength: Number(legPairLens.f.toFixed(4)),
            rearLegLength: Number(legPairLens.r.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4))
        }
    });
}