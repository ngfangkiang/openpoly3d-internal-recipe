// Asset: cautious_garden_slug | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Ground-hugging vinyl_chibi garden slug with retractable eyestalks, asymmetric pneumostome, and optional leaf parasol.

export const meta = {
    id: 'cautious_garden_slug',
    name: 'Cautious Garden Slug',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.38, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'retractable_eyestalks', 'bioluminescent_dew'],
    sceneTags: ['slug', 'gastropod', 'garden', 'micro_creature', 'cautious', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'garden_amber', options: ['garden_amber', 'banana_gold', 'moss_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.42, min: 0.34, max: 0.50, step: 0.02 },
        stalkExtension: { type: 'number', group: 'proportion', default: 0.85, min: 0.45, max: 1.0, step: 0.05 },
        hasLeafShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cautious Garden Slug', values: { colorway: 'garden_amber', accentColor: '', bodyLength: 0.42, stalkExtension: 0.85, hasLeafShield: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Shy Tucked Slug', values: { colorway: 'moss_slate', accentColor: '', bodyLength: 0.34, stalkExtension: 0.48, hasLeafShield: true, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Giant Banana Slug', values: { colorway: 'banana_gold', accentColor: '', bodyLength: 0.50, stalkExtension: 1.0, hasLeafShield: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Moondew Glow Slug', values: { colorway: 'moss_slate', accentColor: '#00E5FF', bodyLength: 0.44, stalkExtension: 0.90, hasLeafShield: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Meadow Slug', values: { colorway: 'banana_gold', accentColor: '#FF9E2C', bodyLength: 0.46, stalkExtension: 0.75, hasLeafShield: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mossy_garden_snail', 'garden_fern_cluster', 'dewy_mushroom_cap', 'wooden_garden_fence'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        makeConformedSaddlePad, buildCreatureTail, makeTaperedTube, makeCurvedPatch,
        makeSmoothBlob, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['garden_amber', 'banana_gold', 'moss_slate'], 'garden_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.34, 0.50, 0.42);
    const stalkExtension = clamp(options.stalkExtension, 0.45, 1.0, 0.85);
    const hasLeafShield = options.hasLeafShield !== undefined ? Boolean(options.hasLeafShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, stalkExtension, hasLeafShield, nightMode, scale: S });

    const PALETTES = {
        garden_amber: { body: '#C88D55', mantle: '#9C6438', foot: '#F5E8CE', spot: '#6E4224', leaf: '#56A846', vein: '#3B7A33', glow: '#FF9E2C' },
        banana_gold: { body: '#E6C23E', mantle: '#CCA028', foot: '#FFF6D8', spot: '#6B4E1E', leaf: '#4E9E44', vein: '#2E6F40', glow: '#FF9E2C' },
        moss_slate: { body: '#73857B', mantle: '#52635B', foot: '#E4EDE6', spot: '#3A4640', leaf: '#3B8C5A', vein: '#255B3A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.garden_amber;
    const dewHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.088 * S,
        chestRy: 0.076 * S,
        bodyY: 0.070 * S,
        headLen: 0.135 * S,
        craniumW: 0.118 * S,
        craniumH: 0.098 * S,
        stalkLen: (0.045 + 0.075 * stalkExtension) * S,
        tentacleLen: (0.028 + 0.022 * stalkExtension) * S,
        tailLen: bodyLength * 0.44 * S,
        rBulb: 0.018 * S,
        rEye: 0.0125 * S,
        rDew: 0.013 * S
    });

    const matBody = makeMat('mat_slug_body', 'organic_skin', { color: pal.body, roughness: 0.36, metalness: 0.03, aoShadowTint: 'warm_peach', airbrushGradient: 0.08, microKind: 'hide_wrinkle' });
    const matMantle = makeMat('mat_slug_mantle', 'organic_skin', { color: pal.mantle, roughness: 0.44, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06, microKind: 'hide_wrinkle' });
    const matFoot = makeMat('mat_slug_foot', 'secondary_trim', { color: pal.foot, roughness: 0.56, metalness: 0.02, aoShadowTint: 'warm_peach' });
    const matSpot = makeMat('mat_slug_spot', 'secondary_trim', { color: pal.spot, roughness: 0.48, metalness: 0.02 });
    const matLeaf = makeMat('mat_slug_leaf', 'cloth_accent', { color: pal.leaf, roughness: 0.64, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeafVein = makeMat('mat_slug_leaf_vein', 'wood_natural', { color: pal.vein, roughness: 0.74, metalness: 0.02 });
    const matEye = makeMat('mat_slug_eye', 'glass_clear', { color: '#181C24', roughness: 0.08, metalness: 0.10 });
    const matCatchlight = makeMat('mat_slug_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.60 });
    const matBlush = makeMat('mat_slug_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.52, metalness: 0.0 });
    const matDew = makeMat('mat_slug_dew', 'emissive_core', {
        color: '#D8F6FF', roughness: 0.10, metalness: 0.12,
        emissive: dewHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
        dayEmissive: dewHex, dayEmissiveIntensity: 0.12, nightEmissive: dewHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.garden_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_slug_body) matByName.mat_slug_body.color.set(p.body);
        if (matByName.mat_slug_mantle) matByName.mat_slug_mantle.color.set(p.mantle);
        if (matByName.mat_slug_foot) matByName.mat_slug_foot.color.set(p.foot);
        if (matByName.mat_slug_spot) matByName.mat_slug_spot.color.set(p.spot);
        if (matByName.mat_slug_leaf) matByName.mat_slug_leaf.color.set(p.leaf);
        if (matByName.mat_slug_leaf_vein) matByName.mat_slug_leaf_vein.color.set(p.vein);
        if (matByName.mat_slug_dew) {
            setDayEmissive(matByName.mat_slug_dew, g, 0.12);
            setNightEmissive(matByName.mat_slug_dew, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.bodyY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 12], y: [-25, 25], z: [-12, 12] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 0.84, 0.018 * S, {
        dorsalRidge: 0.04, sternalKeel: 0, bellyFlat: 0.22
    });
    const torsoGeo = torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 14 });
    bodyPivot.add(markNamedPart(makeMesh('slug_torso', torsoGeo, matBody)));
    torsoGeo.dispose();

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.82);

    const footY = sMid.botY + 0.008 * S;
    const footPts = [
        [0, footY, -L.halfL * 1.06],
        [0, footY - 0.002 * S, -L.halfL * 0.45],
        [0, footY - 0.002 * S, L.halfL * 0.35],
        [0, footY, L.halfL * 1.02]
    ];
    const footRadii = [L.chestRx * 0.62, L.chestRx * 1.08, L.chestRx * 1.12, L.chestRx * 0.78];
    const footGeo = makeTaperedTube(footPts, footRadii, 16, 10, { profile: 'd_trim', dFlat: 0.15, normalHint: [0, 1, 0], aspect: 0.34 });
    bodyPivot.add(markNamedPart(makeMesh('slug_foot_sole', footGeo, matFoot)));
    footGeo.dispose();

    const fringeGeo = makeSmoothBlob(0.017 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 1.15, scaleY: 0.56, scaleZ: 1.55 });
    const fringeZFracs = [-0.62, -0.22, 0.18, 0.58];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (let i = 0; i < fringeZFracs.length; i++) {
            const zPos = L.halfL * fringeZFracs[i];
            const sl = torsoSpec.evalAtZ(zPos);
            const lobe = makeMesh(`slug_foot_fringe_${side}_${i}`, fringeGeo, matFoot);
            lobe.position.set(sgn * (sl.rx * 0.96), sl.botY + 0.008 * S, zPos);
            lobe.rotation.y = sgn * (0.06 * (i - 1.5));
            bodyPivot.add(lobe);
        }
    }
    fringeGeo.dispose();

    const mantleGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.14, L.halfL * 0.72, {
        segZ: 12, segA: 14, spanAngleDeg: 148, thickness: 0.011 * S, clearance: 0.0015 * S
    });
    bodyPivot.add(markNamedPart(makeMesh('slug_mantle', mantleGeo, matMantle)));
    mantleGeo.dispose();

    const rimPts = [];
    for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        const ang = (-72 + t * 144) * Math.PI / 180;
        rimPts.push(torsoSpec.evalSurfaceAt(-L.halfL * 0.14, ang, 0.009 * S));
    }
    const rimGeo = makeTaperedTube(rimPts, 0.007 * S, 12, 6);
    bodyPivot.add(makeMesh('slug_mantle_rim', rimGeo, matSpot));
    rimGeo.dispose();

    const poreFrame = torsoSpec.evalSurfaceFrameAt(L.halfL * 0.16, -64 * Math.PI / 180, 0.009 * S);
    const poreRingGeo = new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 8, 12);
    const poreRing = makeMesh('slug_pneumostome_ring', poreRingGeo, matFoot);
    poreRing.position.set(poreFrame.pos[0], poreFrame.pos[1], poreFrame.pos[2]);
    poreRing.lookAt(poreFrame.pos[0] + poreFrame.normal[0], poreFrame.pos[1] + poreFrame.normal[1], poreFrame.pos[2] + poreFrame.normal[2]);
    bodyPivot.add(poreRing);
    poreRingGeo.dispose();

    const poreCoreGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    poreCoreGeo.scale(1.0, 1.0, 0.42);
    const poreCore = makeMesh('slug_pneumostome_core', poreCoreGeo, matSpot, false);
    poreCore.position.set(poreFrame.pos[0], poreFrame.pos[1], poreFrame.pos[2]);
    poreCore.lookAt(poreFrame.pos[0] + poreFrame.normal[0], poreFrame.pos[1] + poreFrame.normal[1], poreFrame.pos[2] + poreFrame.normal[2]);
    bodyPivot.add(poreCore);
    poreCoreGeo.dispose();

    const spotDefs = [
        [0.44, 24, 1.05], [0.28, -32, 0.90], [0.02, 42, 0.95],
        [-0.28, -26, 1.10], [-0.46, 30, 0.88], [-0.66, -18, 0.78]
    ];
    const spotGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.05, scaleY: 0.34, scaleZ: 1.35 });
    for (let i = 0; i < spotDefs.length; i++) {
        const [zFrac, deg, sc] = spotDefs[i];
        const off = zFrac > -0.14 ? 0.0095 * S : 0.001 * S;
        const sf = torsoSpec.evalSurfaceFrameAt(L.halfL * zFrac, deg * Math.PI / 180, off);
        const spot = makeMesh(`slug_spot_${i}`, spotGeo, matSpot, false);
        spot.position.set(sf.pos[0], sf.pos[1], sf.pos[2]);
        spot.lookAt(sf.pos[0] + sf.normal[0], sf.pos[1] + sf.normal[1], sf.pos[2] + sf.normal[2]);
        spot.rotateX(Math.PI * 0.5);
        spot.scale.setScalar(sc);
        bodyPivot.add(spot);
    }
    spotGeo.dispose();

    const keelGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.65, scaleY: 0.65, scaleZ: 1.95 });
    for (let i = 0; i < 3; i++) {
        const zPos = -L.halfL * (0.28 + i * 0.24);
        const sl = torsoSpec.evalAtZ(zPos);
        const keel = makeMesh(`slug_keel_ridge_${i}`, keelGeo, matSpot);
        keel.position.set(0, sl.topY - 0.003 * S, zPos);
        keel.scale.setScalar(1.0 - i * 0.14);
        bodyPivot.add(keel);
    }
    keelGeo.dispose();

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, sFront.cy - 0.006 * S, L.halfL * 0.84], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-35, 35], z: [-15, 15] }
    }));

    const headSpec = {
        headProfile: 'gastropod_soft',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.craniumW * 0.78,
        snoutH: L.craniumH * 0.72,
        snoutDrop: 0.012 * S
    };
    const headGeo = makeCreatureHeadLoft(headSpec);
    const headMesh = markNamedPart(makeMesh('slug_head', headGeo, matBody));
    headPivot.add(headMesh);
    headGeo.dispose();

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matBody, trim: matFoot }, {
        archetypeRole: 'gastropod_soft', skipEyes: true, skipNose: true, hasArticulatedJaw: false
    });

    const oralGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.55, scaleY: 0.55, scaleZ: 0.85 });
    const oralHood = makeMesh('slug_oral_hood', oralGeo, matFoot);
    oralHood.position.set(0, -L.craniumH * 0.28, L.headLen * 0.62);
    headPivot.add(oralHood);
    oralGeo.dispose();

    const blushGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.70, scaleZ: 0.35 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`slug_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        bl.position.set(sgn * L.craniumW * 0.40, -L.craniumH * 0.10, L.headLen * 0.46);
        bl.rotation.y = sgn * 0.72;
        headPivot.add(bl);
    }
    blushGeo.dispose();

    const collarGeo = new THREE.TorusGeometry(0.014 * S, 0.005 * S, 8, 10);
    const bulbGeo = makeSmoothBlob(L.rBulb, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 0.96, scaleY: 1.04, scaleZ: 1.02 });
    const eyeGeo = new THREE.SphereGeometry(L.rEye, 10, 8);
    eyeGeo.scale(0.95, 1.05, 0.58);
    const clBigGeo = new THREE.SphereGeometry(L.rEye * 0.26, 6, 6);
    const clSmallGeo = new THREE.SphereGeometry(L.rEye * 0.13, 6, 6);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stalkPivot = markNamedPart(makeBonePivot(`eyestalk_${side}_pivot`, headPivot, [sgn * L.craniumW * 0.24, L.craniumH * 0.24, L.headLen * 0.36], {
            role: 'eyestalk_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-35, 35], y: [-30, 30], z: [-25, 25] }
        }));
        const rotX = side === 'l' ? 0.28 : 0.40;
        const rotZ = side === 'l' ? -0.34 : 0.22;
        const stalkOff = makeBoneOffset(stalkPivot, `eyestalk_${side}_off`, [rotX, sgn * 0.08, rotZ], [0, 0, 0], { isPreview: false });

        const collar = makeMesh(`slug_eyestalk_collar_${side}`, collarGeo, matMantle);
        collar.rotation.x = Math.PI * 0.5;
        collar.position.set(0, -0.003 * S, 0);
        stalkOff.add(collar);

        const shaftPts = [
            [0, -0.015 * S, 0],
            [0, L.stalkLen * 0.52, 0.006 * S],
            [0, L.stalkLen, 0.012 * S]
        ];
        const shaftGeo = makeTaperedTube(shaftPts, [0.012 * S, 0.0085 * S, 0.0095 * S], 10, 8);
        stalkOff.add(makeMesh(`slug_eyestalk_shaft_${side}`, shaftGeo, matBody));
        shaftGeo.dispose();

        const bulb = makeMesh(`slug_eyestalk_bulb_${side}`, bulbGeo, matBody);
        bulb.position.set(0, L.stalkLen, 0.012 * S);
        stalkOff.add(bulb);

        const eyeM = makeMesh(`slug_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        eyeM.position.set(0, L.stalkLen + 0.002 * S, 0.012 * S + L.rBulb * 0.62);
        const clA = makeMesh(`slug_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-L.rEye * 0.24, L.rEye * 0.26, L.rEye * 0.44);
        const clB = makeMesh(`slug_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(L.rEye * 0.24, -L.rEye * 0.22, L.rEye * 0.44);
        eyeM.add(clA, clB);
        stalkOff.add(eyeM);
    }
    collarGeo.dispose(); bulbGeo.dispose(); eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const tentTipGeo = makeSmoothBlob(0.0085 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.0, scaleY: 0.9, scaleZ: 1.15 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tentPivot = markNamedPart(makeBonePivot(`tentacle_${side}_pivot`, headPivot, [sgn * L.craniumW * 0.28, -L.craniumH * 0.14, L.headLen * 0.50], {
            role: 'tentacle_feel', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-25, 25], y: [-25, 25] }
        }));
        const tentOff = makeBoneOffset(tentPivot, `tentacle_${side}_off`, [0.24, sgn * 0.30, 0], [0, 0, 0], { isPreview: false });
        const tentGeo = makeTaperedTube([[0, 0, -0.012 * S], [0, -0.008 * S, L.tentacleLen * 0.55], [0, -0.015 * S, L.tentacleLen]], [0.0085 * S, 0.0065 * S, 0.0055 * S], 8, 6);
        tentOff.add(makeMesh(`slug_tentacle_${side}`, tentGeo, matBody));
        tentGeo.dispose();
        const tTip = makeMesh(`slug_tentacle_tip_${side}`, tentTipGeo, matFoot);
        tTip.position.set(0, -0.015 * S, L.tentacleLen);
        tentOff.add(tTip);
    }
    tentTipGeo.dispose();

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'terrestrial', name: 'slug_tail',
        length: L.tailLen, rMid: 0.044 * S, rTip: 0.015 * S,
        yOffset: -0.012 * S, droopY: -0.012 * S, boneCount: 3, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_crawl', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-15, 20], y: [-35, 35] } });
    }

    const dewGeo = makeSmoothBlob(L.rDew, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.05, scaleY: 0.78, scaleZ: 1.10 });
    const dewDefs = [
        [-0.36, 22, 0.92],
        [-0.64, -26, 0.78],
        [0.48, -34, 0.85]
    ];
    for (let i = 0; i < dewDefs.length; i++) {
        const [zFrac, deg, sc] = dewDefs[i];
        const off = zFrac > -0.14 ? 0.011 * S : 0.004 * S;
        const sf = torsoSpec.evalSurfaceFrameAt(L.halfL * zFrac, deg * Math.PI / 180, off);
        const dew = makeMesh(`slug_dewdrop_${i}`, dewGeo, matDew, false);
        dew.position.set(sf.pos[0], sf.pos[1], sf.pos[2]);
        dew.scale.setScalar(sc);
        bodyPivot.add(dew);
    }

    if (hasLeafShield) {
        const sMantle = torsoSpec.evalAtZ(L.halfL * 0.22);
        const leafGroup = makeBoneOffset(bodyPivot, 'leaf_shield_off', [0.05, -0.12, 0.14], [0.006 * S, sMantle.topY + 0.014 * S, L.halfL * 0.20], { isPreview: false });

        const leafW = L.chestRx * 2.40;
        const leafL = L.torsoLen * 0.56;
        const leafGeo = makeCurvedPatch(leafW, leafL, 0.008 * S, 1 / (L.chestRx * 1.48), 1 / (L.torsoLen * 1.90), { segX: 12, segY: 12, oval: 0.92 });
        const leafBlade = markNamedPart(makeMesh('slug_leaf_blade', leafGeo, matLeaf));
        leafBlade.rotation.x = -Math.PI * 0.5;
        leafGroup.add(leafBlade);
        leafGeo.dispose();

        const midribGeo = makeTaperedTube([[0, 0.003 * S, -leafL * 0.48], [0, 0.007 * S, 0], [0, 0.002 * S, leafL * 0.44]], [0.006 * S, 0.005 * S, 0.0025 * S], 10, 6);
        leafGroup.add(makeMesh('slug_leaf_midrib', midribGeo, matLeafVein));
        midribGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            for (let i = 0; i < 2; i++) {
                const zBase = (-0.16 + i * 0.28) * leafL;
                const vGeo = makeTaperedTube([
                    [0, 0.006 * S, zBase],
                    [sgn * leafW * 0.20, 0.002 * S, zBase + 0.030 * S],
                    [sgn * leafW * 0.36, -0.010 * S, zBase + 0.052 * S]
                ], [0.0038 * S, 0.0030 * S, 0.0018 * S], 8, 5);
                leafGroup.add(makeMesh(`slug_leaf_vein_${side}_${i}`, vGeo, matLeafVein));
                vGeo.dispose();
            }
        }

        const stemGeo = makeTaperedTube([
            [0, 0.002 * S, -leafL * 0.46],
            [-0.008 * S, -0.014 * S, -leafL * 0.58],
            [-0.010 * S, -0.028 * S, -leafL * 0.48]
        ], [0.0065 * S, 0.0055 * S, 0.0050 * S], 8, 6);
        leafGroup.add(makeMesh('slug_leaf_stem', stemGeo, matLeafVein));
        stemGeo.dispose();

        const leafDew = makeMesh('slug_leaf_dewdrop', dewGeo, matDew, false);
        leafDew.position.set(leafW * 0.22, 0.004 * S, leafL * 0.16);
        leafDew.scale.setScalar(1.12);
        leafGroup.add(leafDew);
    }
    dewGeo.dispose();

    addSocket('head_top', headPivot, [0, L.craniumH * 0.56, L.headLen * 0.28], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -L.craniumH * 0.22, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_slug_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: { tailLength: Number(L.tailLen.toFixed(4)) }
    });
}