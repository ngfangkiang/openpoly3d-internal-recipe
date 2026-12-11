// Asset: praying_mantis | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi praying mantis with erect prothorax, raptorial forelegs, 4 walking legs, and spreadable veined wings.

export const meta = {
    id: 'praying_mantis',
    name: 'Emerald Praying Mantis',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.44, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['insect_creature', 'raptorial_strike', 'articulated_wings'],
    sceneTags: ['mantis', 'praying_mantis', 'insect', 'arthropod', 'insects_micro', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_leaf', options: ['emerald_leaf', 'orchid_blossom', 'amber_bark'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.44, min: 0.38, max: 0.52, step: 0.02 },
        wingSpread: { type: 'number', group: 'structure', default: 0.25, min: 0.0, max: 1.0, step: 0.05 },
        hasFlowerCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Mantis', values: { colorway: 'emerald_leaf', accentColor: '', bodyLength: 0.44, wingSpread: 0.25, hasFlowerCrest: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Nymph Scout', values: { colorway: 'emerald_leaf', accentColor: '', bodyLength: 0.38, wingSpread: 0.0, hasFlowerCrest: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Orchid Empress', values: { colorway: 'orchid_blossom', accentColor: '', bodyLength: 0.52, wingSpread: 0.85, hasFlowerCrest: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Moonlit Stalker', values: { colorway: 'emerald_leaf', accentColor: '#00E5FF', bodyLength: 0.44, wingSpread: 0.65, hasFlowerCrest: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Dead-Leaf Bark', values: { colorway: 'amber_bark', accentColor: '#FF9E2C', bodyLength: 0.48, wingSpread: 0.15, hasFlowerCrest: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['stag_beetle_hero', 'monarch_butterfly_companion', 'mossy_twig_perch', 'dewdrops_leaf_platform'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeConformedSaddlePad, makeCurvedPatch,
        buildCreatureNeck, makeCreatureHeadLoft, makeSkinnedTube,
        makeTaperedTube, makeBeveledExtrude, makeRoundedBox, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_leaf', 'orchid_blossom', 'amber_bark'], 'emerald_leaf');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.38, 0.52, 0.44);
    const wingSpread = clamp(options.wingSpread, 0.0, 1.0, 0.25);
    const hasFlowerCrest = options.hasFlowerCrest !== undefined ? Boolean(options.hasFlowerCrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, wingSpread, hasFlowerCrest, nightMode, scale: S });

    const PALETTES = {
        emerald_leaf: {
            chitin: '#49A34E', trim: '#2E6F40', belly: '#B8DE7E',
            spine: '#D4A24C', eye: '#1F3A26', wing: '#7AD16D', wingInner: '#FF9E2C',
            crest: '#78C850', glow: '#9EFF3B'
        },
        orchid_blossom: {
            chitin: '#F5E4EC', trim: '#D67EA8', belly: '#FFF6FA',
            spine: '#C95A8B', eye: '#3B2038', wing: '#F7C6DF', wingInner: '#FF3B6B',
            crest: '#F29CC6', glow: '#FF6EC7'
        },
        amber_bark: {
            chitin: '#9C6B3F', trim: '#5E3C20', belly: '#D8B584',
            spine: '#D4A24C', eye: '#261A12', wing: '#B5854E', wingInner: '#FF7A29',
            crest: '#B87E45', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_leaf;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.072 * S,
        chestRy: 0.068 * S,
        hipY: 0.195 * S,
        neckH: 0.215 * S,
        neckFwd: 0.115 * S,
        headLen: 0.112 * S,
        craniumW: 0.152 * S,
        craniumH: 0.118 * S,
        midLegZ: bodyLength * 0.18 * S,
        hindLegZ: -bodyLength * 0.24 * S,
        rFoot: 0.014 * S,
        wingLen: bodyLength * 0.86 * S,
        wingW: 0.115 * S,
        wingSpread,
        hasFlowerCrest
    });

    const matChitin = makeMat('mat_mantis_chitin', 'primary_surface', {
        color: pal.chitin, roughness: 0.36, metalness: 0.06,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.08, microKind: 'scales'
    });
    const matTrim = makeMat('mat_mantis_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.04, microKind: 'horn_bone'
    });
    const matBelly = makeMat('mat_mantis_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.54, metalness: 0.02,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matSpine = makeMat('mat_mantis_spine', 'metal_hardware', {
        color: pal.spine, roughness: 0.28, metalness: 0.42
    });
    const matCrest = makeMat('mat_mantis_crest', 'cloth_accent', {
        color: pal.crest, roughness: 0.44, metalness: 0.03,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matEye = makeMat('mat_mantis_eye', 'glass_clear', {
        color: pal.eye, roughness: 0.08, metalness: 0.14
    });
    const matPupil = makeMat('mat_mantis_pupil', 'glass_clear', {
        color: '#10141A', roughness: 0.06, metalness: 0.18
    });
    const matCatchlight = makeMat('mat_mantis_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matWing = makeMat('mat_mantis_wing', 'glass_clear', {
        color: pal.wing, roughness: 0.18, metalness: 0.06,
        transparent: true, opacity: 0.80, side: THREE.FrontSide, depthWrite: false
    });
    const matWingInner = makeMat('mat_mantis_wing_inner', 'glass_clear', {
        color: pal.wingInner, roughness: 0.16, metalness: 0.06,
        transparent: true, opacity: 0.76, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_mantis_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const wingVeinDecal = makeCanvasDecal('dec_mantis_wing_vein', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(255, 255, 240, 0.55)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.06);
        ctx.quadraticCurveTo(w * 0.46, h * 0.50, w * 0.50, h * 0.94);
        ctx.stroke();
        ctx.lineWidth = 2.5;
        for (let i = 1; i <= 7; i++) {
            const y = h * (0.12 + i * 0.105);
            const span = Math.sin((i / 8) * Math.PI) * w * 0.38;
            ctx.beginPath();
            ctx.moveTo(w * 0.5, y);
            ctx.quadraticCurveTo(w * 0.5 - span * 0.55, y + h * 0.03, w * 0.5 - span, y + h * 0.07);
            ctx.moveTo(w * 0.5, y);
            ctx.quadraticCurveTo(w * 0.5 + span * 0.55, y + h * 0.03, w * 0.5 + span, y + h * 0.07);
            ctx.stroke();
        }
    }, { size: 256, roughness: 0.25, metalness: 0.02, transparent: true, alphaTest: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_leaf;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mantis_chitin) matByName.mat_mantis_chitin.color.set(p.chitin);
        if (matByName.mat_mantis_trim) matByName.mat_mantis_trim.color.set(p.trim);
        if (matByName.mat_mantis_belly) matByName.mat_mantis_belly.color.set(p.belly);
        if (matByName.mat_mantis_spine) matByName.mat_mantis_spine.color.set(p.spine);
        if (matByName.mat_mantis_crest) matByName.mat_mantis_crest.color.set(p.crest);
        if (matByName.mat_mantis_eye) matByName.mat_mantis_eye.color.set(p.eye);
        if (matByName.mat_mantis_wing) matByName.mat_mantis_wing.color.set(p.wing);
        if (matByName.mat_mantis_wing_inner) matByName.mat_mantis_wing_inner.color.set(p.wingInner);
        if (matByName.mat_mantis_glow) {
            matByName.mat_mantis_glow.color.set(g);
            setDayEmissive(matByName.mat_mantis_glow, g, 0.18);
            setNightEmissive(matByName.mat_mantis_glow, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-28, 28], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(
        L.torsoLen, L.chestRx, L.chestRy, 0.74, 1.18, 0.026 * S,
        { dorsalRidge: 0.010 * S, sternalKeel: 0.008 * S, bellyFlat: 0.07 }
    );
    const torsoMesh = markNamedPart(makeMesh('mantis_abdomen_thorax', torsoSpec.makeTorsoGeo(), matChitin));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(-L.halfL * 0.12);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.torsoLen * 0.66, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { segX: 6, segY: 4, oval: 0.84 });
    const bellyMesh = makeMesh('mantis_ventral_sternites', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.002 * S, -L.halfL * 0.10);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    const tergiteZones = [
        [-L.halfL * 0.66, -L.halfL * 0.44],
        [-L.halfL * 0.36, -L.halfL * 0.14],
        [-L.halfL * 0.06, L.halfL * 0.16]
    ];
    for (const [idx, [z0, z1]] of tergiteZones.entries()) {
        const bandGeo = makeConformedSaddlePad(torsoSpec, z0, z1, {
            segZ: 5, segA: 10, spanAngleDeg: 104, thickness: 0.004 * S, clearance: 0.003 * S
        });
        bodyPivot.add(makeMesh(`mantis_tergite_${idx + 1}`, bandGeo, matTrim));
        bandGeo.dispose();
    }

    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.84);
    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.012 * S, -L.halfL * 0.82], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 30], y: [-30, 30] }
    }));
    const tailRes = makeSkinnedTube(
        'mantis_abdomen_tip',
        [[0, 0, 0.025 * S], [0, 0.022 * S, -0.036 * S], [0, 0.056 * S, -0.072 * S]],
        [0.034 * S, 0.026 * S, 0.010 * S],
        matChitin,
        { boneCount: 2, bonePrefix: 'tail', parent: tailPivot, normalHint: [0, 1, 0] }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 28], y: [-28, 28] } });
    }

    const cercusGeo = makeTaperedTube([[0, 0, 0], [0, 0.022 * S, -0.034 * S]], [0.006 * S, 0.002 * S], 6, 6);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cercus = makeMesh(`mantis_cercus_${side}`, cercusGeo, matTrim);
        cercus.position.set(sgn * 0.010 * S, 0.0, 0.004 * S);
        cercus.rotation.y = sgn * 0.32;
        tailRes.tipBone.add(cercus);
    }
    cercusGeo.dispose();

    const neck = buildCreatureNeck(torsoSpec, bodyPivot, matChitin, {
        scale: S,
        zNeck: L.halfL * 0.80,
        embedChest: 0.028 * S,
        embedHead: 0.016 * S,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.042 * S,
        rMid: 0.031 * S,
        rTip: 0.028 * S,
        aspect: 1.08,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        boneCount: 3,
        name: 'mantis_prothorax',
        pivotName: 'neck_pivot',
        bonePrefix: 'neck',
        limitsDeg: { x: [-24, 24], y: [-45, 45], z: [-22, 22] }
    });
    markNamedPart(neck.neckPivot);

    const dorsalCarinaGeo = makeRoundedBox(0.018 * S, 0.016 * S, 0.044 * S, 0.006 * S, 2, 2.3);
    for (const [idx, uVal] of [0.28, 0.55, 0.78].entries()) {
        const info = neck.evalNeckAt(uVal, 0.004 * S);
        const plate = makeMesh(`mantis_pronotum_plate_${idx + 1}`, dorsalCarinaGeo, matTrim);
        plate.position.set(info.localPos[0], info.localPos[1], info.localPos[2]);
        plate.rotation.x = -0.58;
        info.bone.add(plate);
    }
    dorsalCarinaGeo.dispose();

    const keelGeo = makeRoundedBox(0.024 * S, 0.012 * S, 0.038 * S, 0.005 * S, 2, 2.2);
    for (const [idx, uVal] of [0.32, 0.62].entries()) {
        const vInfo = neck.evalNeckSurfaceAt(uVal, Math.PI, 0.002 * S);
        const keel = makeMesh(`mantis_prothorax_keel_${idx + 1}`, keelGeo, matBelly);
        keel.position.set(vInfo.localPos[0], vInfo.localPos[1], vInfo.localPos[2]);
        keel.rotation.x = vInfo.rotX;
        vInfo.bone.add(keel);
    }
    keelGeo.dispose();

    if (hasFlowerCrest) {
        const petalGeo = makeBeveledExtrude(
            [[0, 0], [0.044 * S, 0.014 * S], [0.056 * S, 0.052 * S], [0.024 * S, 0.088 * S], [-0.008 * S, 0.064 * S]],
            0.010 * S, 0.0035 * S, { axis: 'z', cornerRadius: 0.010 * S }
        );
        const pInfo = neck.evalNeckAt(0.62, -0.004 * S);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const lobe = makeMesh(`mantis_pronotum_lobe_${side}`, petalGeo, matCrest);
            lobe.position.set(sgn * 0.020 * S, pInfo.localPos[1] - 0.018 * S, pInfo.localPos[2] - 0.008 * S);
            lobe.rotation.set(-0.35, sgn * 0.25, sgn * -0.18);
            if (sgn < 0) lobe.rotation.y += Math.PI;
            pInfo.bone.add(lobe);
        }
        petalGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neck.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-35, 35], y: [-80, 80], z: [-30, 30] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_off', [0.22, 0, 0], [0, 0, 0], { isPreview: false });

    const headSpec = {
        headProfile: 'arthropod_insect',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.craniumW * 0.34,
        snoutH: L.craniumH * 0.38,
        snoutDrop: -0.028 * S,
        browRidge: 0.008 * S,
        cheekboneFlare: 0.012 * S
    };
    const headGeo = makeCreatureHeadLoft(headSpec);
    const headMesh = markNamedPart(makeMesh('mantis_head', headGeo, matChitin));
    headOffset.add(headMesh);
    headGeo.dispose();

    const rEye = 0.036 * S;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(1.02, 1.16, 0.88);
    const pupilGeo = new THREE.SphereGeometry(rEye * 0.32, 8, 6);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.22, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.11, 6, 6);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`mantis_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const pupil = makeMesh(`mantis_pseudopupil_${side}`, pupilGeo, matPupil, false);
        pupil.position.set(0, 0.002 * S, rEye * 0.72);
        const cl1 = makeMesh(`mantis_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        cl1.position.set(-rEye * 0.28, rEye * 0.34, rEye * 0.74);
        const cl2 = makeMesh(`mantis_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        cl2.position.set(rEye * 0.22, -rEye * 0.24, rEye * 0.74);
        eyeM.add(pupil, cl1, cl2);
        snapToSurface(eyeM, headMesh, {
            parent: headOffset, azimuthDeg: sgn * 52, elevationDeg: 16, normalOffset: -rEye * 0.24
        });
    }
    eyeGeo.dispose(); pupilGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const ocellusGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const [idx, [az, el]] of [[0, 32], [-14, 20], [14, 20]].entries()) {
        const ocellus = makeMesh(`mantis_ocellus_${idx + 1}`, ocellusGeo, matGlow, false);
        ocellus.userData.aoOccluder = false;
        snapToSurface(ocellus, headMesh, { parent: headOffset, azimuthDeg: az, elevationDeg: el, normalOffset: 0.001 * S });
    }
    ocellusGeo.dispose();

    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headOffset, [0, -L.craniumH * 0.36, L.headLen * 0.44], {
        role: 'jaw_chomp', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 34] }
    }));
    const mandGeo = makeTaperedTube([[0, 0, 0], [0, -0.014 * S, 0.018 * S], [0, -0.022 * S, 0.006 * S]], [0.008 * S, 0.006 * S, 0.0025 * S], 8, 6);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const mand = makeMesh(`mantis_mandible_${side}`, mandGeo, matSpine);
        mand.position.set(sgn * 0.012 * S, 0, 0);
        mand.rotation.y = sgn * -0.28;
        jawPivot.add(mand);
    }
    mandGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const antPivot = makeBonePivot(`antenna_${side}_pivot`, headOffset, [sgn * 0.020 * S, L.craniumH * 0.34, L.headLen * 0.36], {
            role: 'antenna_sway', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 25], y: [-30, 30], z: [-25, 25] }
        });
        const asymLift = side === 'l' ? 0.026 * S : 0.004 * S;
        const antPts = [
            [0, -0.008 * S, -0.006 * S],
            [sgn * 0.036 * S, 0.068 * S + asymLift * 0.5, 0.048 * S],
            [sgn * 0.095 * S, 0.118 * S + asymLift, 0.088 * S],
            [sgn * 0.145 * S, 0.096 * S + asymLift, 0.124 * S]
        ];
        const antGeo = makeTaperedTube(antPts, [0.006 * S, 0.0045 * S, 0.003 * S, 0.0018 * S], 12, 6);
        antPivot.add(makeMesh(`mantis_antenna_${side}`, antGeo, matTrim));
        antGeo.dispose();
    }

    if (hasFlowerCrest) {
        const crownGeo = makeBeveledExtrude(
            [[-0.028 * S, 0], [0.028 * S, 0], [0.014 * S, 0.056 * S], [0, 0.072 * S], [-0.014 * S, 0.056 * S]],
            0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.007 * S }
        );
        const crown = makeMesh('mantis_head_crest', crownGeo, matCrest);
        crown.position.set(0, L.craniumH * 0.38, L.headLen * 0.10);
        crown.rotation.x = -0.26;
        headOffset.add(crown);
        crownGeo.dispose();
    }

    const rFemurSpineGeo = makeTaperedTube([[0, 0, 0], [0, -0.018 * S, 0.004 * S]], [0.0045 * S, 0.0015 * S], 5, 6);
    const raptorialAttach = neck.evalNeckAt(0.56, -0.016 * S);
    const raptorialLobeGeo = hasFlowerCrest
        ? makeBeveledExtrude([[0, 0], [0.018 * S, 0.024 * S], [0.042 * S, 0.068 * S], [0.016 * S, 0.112 * S], [-0.006 * S, 0.082 * S]], 0.009 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.008 * S })
        : null;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const coxaPivot = markNamedPart(makeBonePivot(`leg_${side}1_pivot`, raptorialAttach.bone, [sgn * 0.032 * S, raptorialAttach.localPos[1] - 0.012 * S, raptorialAttach.localPos[2] + 0.018 * S], {
            role: 'raptorial_shoulder', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-45, 35], y: [-30, 30], z: [-25, 25] }
        }));
        const coxaEnd = [sgn * 0.018 * S, -0.095 * S, 0.052 * S];
        const coxaGeo = makeTaperedTube([[0, 0.012 * S, -0.008 * S], coxaEnd], [0.018 * S, 0.014 * S], 8, 8);
        coxaPivot.add(makeMesh(`mantis_raptorial_coxa_${side}`, coxaGeo, matChitin));
        coxaGeo.dispose();

        const femurPivot = makeBonePivot(`femur_${side}1_pivot`, coxaPivot, coxaEnd, {
            role: 'raptorial_femur', kind: 'skinned_bone', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-55, 65] }
        });
        const femurEnd = [sgn * 0.012 * S, 0.082 * S, 0.098 * S];
        const femurGeo = makeTaperedTube(
            [[0, -0.008 * S, -0.008 * S], [sgn * 0.010 * S, 0.046 * S, 0.048 * S], femurEnd],
            [0.016 * S, 0.025 * S, 0.016 * S],
            10, 8, { profile: 'ribbon', aspect: 1.35, normalHint: [0, 1, 0] }
        );
        femurPivot.add(makeMesh(`mantis_raptorial_femur_${side}`, femurGeo, matChitin));
        femurGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const t = 0.26 + i * 0.18;
            const sp = makeMesh(`mantis_femur_spine_${side}_${i + 1}`, rFemurSpineGeo, matSpine);
            sp.position.set(femurEnd[0] * t, femurEnd[1] * t - 0.014 * S, femurEnd[2] * t);
            sp.rotation.x = 0.25;
            femurPivot.add(sp);
        }

        if (raptorialLobeGeo) {
            const lobe = makeMesh(`mantis_raptorial_crest_${side}`, raptorialLobeGeo, matCrest);
            lobe.position.set(sgn * 0.016 * S, 0.010 * S, 0.014 * S);
            lobe.rotation.set(0.32, sgn * 0.14, sgn * -0.16);
            femurPivot.add(lobe);
        }

        const tibiaPivot = makeBonePivot(`shin_${side}1_pivot`, femurPivot, femurEnd, {
            role: 'raptorial_scythe', kind: 'skinned_bone', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-85, 25] }
        });
        const tibiaGeo = makeTaperedTube(
            [[0, 0.006 * S, 0], [sgn * -0.004 * S, -0.056 * S, 0.024 * S], [sgn * -0.008 * S, -0.096 * S, -0.012 * S]],
            [0.013 * S, 0.010 * S, 0.003 * S],
            10, 8
        );
        tibiaPivot.add(makeMesh(`mantis_raptorial_tibia_${side}`, tibiaGeo, matTrim));
        tibiaGeo.dispose();

        const clawGeo = makeTaperedTube(
            [[sgn * -0.008 * S, -0.090 * S, -0.008 * S], [sgn * -0.010 * S, -0.106 * S, -0.030 * S]],
            [0.0045 * S, 0.0014 * S], 6, 6
        );
        tibiaPivot.add(makeMesh(`mantis_raptorial_claw_${side}`, clawGeo, matSpine));
        clawGeo.dispose();
    }
    rFemurSpineGeo.dispose();
    if (raptorialLobeGeo) raptorialLobeGeo.dispose();

    const walkConfigs = [
        { idx: 2, zPos: L.midLegZ, femurOut: 0.118 * S, femurLift: 0.044 * S, femurFwd: 0.045 * S, tibiaOut: 0.072 * S, tibiaFwd: 0.055 * S },
        { idx: 3, zPos: L.hindLegZ, femurOut: 0.132 * S, femurLift: 0.058 * S, femurFwd: -0.075 * S, tibiaOut: 0.088 * S, tibiaFwd: -0.095 * S }
    ];
    const kneeCapGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    const tarsusGeo = makeRoundedBox(0.026 * S, L.rFoot * 2.0, 0.044 * S, 0.007 * S, 2, 2.2);
    const legLeafGeo = hasFlowerCrest
        ? makeBeveledExtrude([[-0.018 * S, 0], [0.022 * S, 0.006 * S], [0.032 * S, 0.030 * S], [0.006 * S, 0.042 * S], [-0.016 * S, 0.024 * S]], 0.007 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.006 * S })
        : null;

    const legPairLens = { mid: 0.20 * S, hind: 0.24 * S };
    for (const cfg of walkConfigs) {
        const sLeg = torsoSpec.evalAtZ(cfg.zPos);
        const coxaY = sLeg.cy - sLeg.ry * 0.24;
        const localFloorY = -L.hipY;
        const footDropY = localFloorY - (coxaY + cfg.femurLift) + L.rFoot;
        const femurLen = Math.hypot(cfg.femurOut, cfg.femurLift, cfg.femurFwd);
        const tibiaLen = Math.hypot(cfg.tibiaOut, footDropY, cfg.tibiaFwd);
        if (cfg.idx === 2) legPairLens.mid = femurLen + tibiaLen;
        else legPairLens.hind = femurLen + tibiaLen;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const coxaPos = [sgn * (sLeg.rx * 0.78), coxaY, cfg.zPos];
            const legPivot = markNamedPart(makeBonePivot(`leg_${side}${cfg.idx}_pivot`, bodyPivot, coxaPos, {
                role: 'walk_leg_hip', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
                limitsDeg: { x: [-28, 28], y: [-24, 24], z: [-22, 22] }
            }));
            const kneeRel = [sgn * cfg.femurOut, cfg.femurLift, cfg.femurFwd];
            const femurGeo = makeTaperedTube(
                [[sgn * -0.014 * S, 0.004 * S, 0], [kneeRel[0] * 0.52, kneeRel[1] * 0.56, kneeRel[2] * 0.52], kneeRel],
                [0.018 * S, 0.016 * S, 0.013 * S], 8, 8
            );
            legPivot.add(makeMesh(`mantis_walk_femur_${side}${cfg.idx}`, femurGeo, matChitin));
            femurGeo.dispose();

            if (legLeafGeo) {
                const leafLobe = makeMesh(`mantis_leg_leaf_${side}${cfg.idx}`, legLeafGeo, matCrest);
                leafLobe.position.set(kneeRel[0] * 0.58, kneeRel[1] * 0.58 - 0.012 * S, kneeRel[2] * 0.58);
                leafLobe.rotation.set(0.18, sgn * 0.35, sgn * -0.25);
                legPivot.add(leafLobe);
            }

            const shinPivot = makeBonePivot(`shin_${side}${cfg.idx}_pivot`, legPivot, kneeRel, {
                role: 'walk_leg_knee', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-20, 40], z: [-25, 25] }
            });
            shinPivot.add(makeMesh(`mantis_knee_cap_${side}${cfg.idx}`, kneeCapGeo, matTrim));

            const footRel = [sgn * cfg.tibiaOut, footDropY, cfg.tibiaFwd];
            const tibiaGeo = makeTaperedTube(
                [[0, 0.006 * S, 0], [footRel[0] * 0.55, footRel[1] * 0.52, footRel[2] * 0.55], footRel],
                [0.012 * S, 0.009 * S, 0.007 * S], 8, 8
            );
            shinPivot.add(makeMesh(`mantis_walk_tibia_${side}${cfg.idx}`, tibiaGeo, matTrim));
            tibiaGeo.dispose();

            const foot = makeMesh(`mantis_tarsus_${side}${cfg.idx}`, tarsusGeo, matSpine);
            foot.position.set(footRel[0], footRel[1], footRel[2] + (cfg.idx === 2 ? 0.008 * S : -0.008 * S));
            foot.rotation.y = sgn * (cfg.idx === 2 ? 0.32 : -0.35);
            shinPivot.add(foot);
        }
    }
    kneeCapGeo.dispose();
    tarsusGeo.dispose();
    if (legLeafGeo) legLeafGeo.dispose();

    const sWingRoot = torsoSpec.evalAtZ(L.halfL * 0.42);
    const forewingGeo = makeBeveledExtrude(
        [
            [0, 0],
            [L.wingW * 0.56, -L.wingLen * 0.14],
            [L.wingW * 0.72, -L.wingLen * 0.56],
            [L.wingW * 0.36, -L.wingLen * 0.94],
            [-L.wingW * 0.06, -L.wingLen],
            [-L.wingW * 0.24, -L.wingLen * 0.52],
            [-L.wingW * 0.16, -L.wingLen * 0.10]
        ],
        0.007 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.012 * S }
    );
    const hindwingGeo = wingSpread > 0.15
        ? makeBeveledExtrude(
            [
                [0, 0],
                [L.wingW * 0.96, -L.wingLen * 0.18],
                [L.wingW * 1.15, -L.wingLen * 0.58],
                [L.wingW * 0.65, -L.wingLen * 0.88],
                [0, -L.wingLen * 0.84],
                [-L.wingW * 0.14, -L.wingLen * 0.38]
            ],
            0.005 * S, 0.0015 * S, { axis: 'y', cornerRadius: 0.014 * S }
        )
        : null;

    const spreadYaw = wingSpread * 0.92;
    const spreadLift = wingSpread * 0.42;
    const wingSpotGeo = wingSpread > 0.15 ? makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.2, scaleY: 0.22, scaleZ: 1.35 }) : null;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingPivot = markNamedPart(makeBonePivot(`wing_${side}_pivot`, bodyPivot, [sgn * 0.022 * S, sWingRoot.topY - 0.004 * S, L.halfL * 0.40], {
            role: 'wing_flap', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-15, 40], y: sgn > 0 ? [-10, 68] : [-68, 10], z: sgn > 0 ? [-15, 48] : [-48, 15] }
        }));
        const wingOff = makeBoneOffset(
            wingPivot, `wing_${side}_off`,
            [0.08 + spreadLift * 0.65, sgn * (0.06 + spreadYaw), sgn * (-0.10 + spreadLift)],
            [0, 0, 0], { isPreview: false }
        );
        const fWing = makeMesh(`mantis_forewing_${side}`, forewingGeo, matWing);
        fWing.position.set(0, 0.006 * S, 0);
        if (sgn < 0) fWing.rotation.z = Math.PI;
        wingOff.add(fWing);

        if (sgn > 0) {
            mountSurfaceDecal(`dec_wing_vein_${side}`, fWing, wingVeinDecal, [L.wingW * 0.74, L.wingLen * 0.78], {
                face: '+y', surfaceOffset: 0.0035, offsetUV: [L.wingW * 0.18, L.wingLen * 0.48], parent: wingOff
            });
        }

        if (hindwingGeo) {
            const hWing = makeMesh(`mantis_hindwing_${side}`, hindwingGeo, matWingInner);
            hWing.position.set(sgn * 0.008 * S, -0.008 * S, -0.012 * S);
            hWing.rotation.y = sgn * (0.18 + wingSpread * 0.34);
            if (sgn < 0) hWing.rotation.z = Math.PI;
            wingOff.add(hWing);

            if (wingSpotGeo) {
                const spot = makeMesh(`mantis_wing_spot_${side}`, wingSpotGeo, matGlow, false);
                spot.userData.aoOccluder = false;
                spot.position.set(sgn * L.wingW * 0.56, 0.004 * S, -L.wingLen * 0.50);
                wingOff.add(spot);
            }
        }
    }
    forewingGeo.dispose();
    if (hindwingGeo) hindwingGeo.dispose();
    if (wingSpotGeo) wingSpotGeo.dispose();

    addSocket('head_top', headOffset, [0, L.craniumH * 0.50, L.headLen * 0.12], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, -0.012 * S, 0.024 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('back_mount', bodyPivot, [0, sMid.topY + 0.012 * S, 0], [0, Math.PI, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(torsoMesh, { name: 'col_mantis_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(neck.bones[1], { name: 'col_mantis_prothorax', type: 'capsule', parentNode: neck.bones[1], layer: 'creature', axis: 'y' });
    addAutoCollider(headMesh, { name: 'col_mantis_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

    const avgWalkLen = (legPairLens.mid + legPairLens.hind) * 0.5;
    const activeWingSpan = 2 * (0.022 * S + L.wingLen * Math.sin(0.08 + spreadYaw) + L.wingW * 0.65);

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(avgWalkLen.toFixed(4)),
            frontLegLength: Number(legPairLens.mid.toFixed(4)),
            rearLegLength: Number(legPairLens.hind.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.midLegZ - L.hindLegZ).toFixed(4)),
            wingSpan: Number(activeWingSpan.toFixed(4))
        }
    });
}