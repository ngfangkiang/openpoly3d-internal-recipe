// Asset: stone_guardian_fox | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2A pet_companion) | Rig: quadruped_creature
// Vinyl-chibi temple guardian fox with carved granite body, shrine bib, moss, and spirit tails.

export const meta = {
    id: 'stone_guardian_fox',
    name: 'Stone Guardian Fox',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'fox', 'kitsune', 'guardian', 'stone', 'shrine', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_granite', options: ['mossy_granite', 'inari_sandstone', 'obsidian_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.26, min: 0.23, max: 0.30, step: 0.02 },
        tailStyle: { type: 'select', group: 'structure', default: 'triple_kitsune', options: ['single_plush', 'triple_kitsune'] },
        hasShrineBib: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Shrine Guardian',
            values: { colorway: 'mossy_granite', accentColor: '', bodyLength: 0.26, tailStyle: 'triple_kitsune', hasShrineBib: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Weathered Cub',
            values: { colorway: 'inari_sandstone', accentColor: '', bodyLength: 0.23, tailStyle: 'single_plush', hasShrineBib: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Elder Kitsune',
            values: { colorway: 'mossy_granite', accentColor: '', bodyLength: 0.30, tailStyle: 'triple_kitsune', hasShrineBib: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Spirit Awakened',
            values: { colorway: 'obsidian_jade', accentColor: '#00E5FF', bodyLength: 0.26, tailStyle: 'triple_kitsune', hasShrineBib: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Sandstone Sentinel',
            values: { colorway: 'inari_sandstone', accentColor: '#FF9E2C', bodyLength: 0.28, tailStyle: 'single_plush', hasShrineBib: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['torii_shrine_gate', 'stone_garden_lantern', 'shrine_offering_box', 'mossy_stepping_stones'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        makeConformedSaddlePad, makeSkinnedLimb, makeSkinnedTube,
        makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeRoundedBox,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_granite', 'inari_sandstone', 'obsidian_jade'], 'mossy_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.23, 0.30, 0.26);
    const tailStyle = pick(options.tailStyle, ['single_plush', 'triple_kitsune'], 'triple_kitsune');
    const hasShrineBib = options.hasShrineBib !== undefined ? Boolean(options.hasShrineBib) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, tailStyle, hasShrineBib, nightMode, scale: S });

    const PALETTES = {
        mossy_granite: {
            stone: '#7E8690', pale: '#D8D6CE', stripe: '#59616B',
            bib: '#C93B4B', rope: '#C8A977', brass: '#D4A24C',
            moss: '#4D8A46', eye: '#181C22', glow: '#00E5FF'
        },
        inari_sandstone: {
            stone: '#C6A984', pale: '#F2E7D3', stripe: '#9A7C58',
            bib: '#B8323E', rope: '#E6D6B8', brass: '#E0AE48',
            moss: '#638C45', eye: '#1E1A18', glow: '#FF9E2C'
        },
        obsidian_jade: {
            stone: '#3D444E', pale: '#9EB3AE', stripe: '#262B33',
            bib: '#2E7D6B', rope: '#B8B09C', brass: '#C9A452',
            moss: '#3A7D5C', eye: '#0E1216', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.20 * S,
        headLen: 0.21 * S,
        craniumW: 0.232 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.094 * S,
        chestRy: 0.091 * S,
        legLen: 0.104 * S,
        hipY: 0.146 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        pawDrop: 0.024 * S
    });

    const matStone = makeMat('mat_fox_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle', aoShadowTint: 'plum_vinyl'
    });
    const matPale = makeMat('mat_fox_pale', 'organic_skin', {
        color: pal.pale, roughness: 0.48, metalness: 0.02,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matStripe = makeMat('mat_fox_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.84, metalness: 0.03, microKind: 'stone'
    });
    const matBib = makeMat('mat_shrine_bib', 'cloth_accent', {
        color: pal.bib, roughness: 0.74, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matRope = makeMat('mat_shimenawa_rope', 'wood_natural', {
        color: pal.rope, roughness: 0.78, metalness: 0.02, microKind: 'woven_basket'
    });
    const matBrass = makeMat('mat_temple_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88
    });
    const matMoss = makeMat('mat_temple_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.90, metalness: 0.0
    });
    const matPaper = makeMat('mat_shide_paper', 'cloth_accent', {
        color: '#FFF6E5', roughness: 0.72, metalness: 0.0
    });
    const matEye = makeMat('mat_fox_eye', 'glass_clear', {
        color: pal.eye, roughness: 0.08, metalness: 0.14
    });
    const matBlush = makeMat('mat_fox_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.50, metalness: 0.0
    });
    const matCatchlight = makeMat('mat_fox_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, metalness: 0.0,
        emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matRuneGlow = makeMat('mat_spirit_rune', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matBibCrest = makeCanvasDecal('mat_bib_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.52;
        ctx2d.strokeStyle = '#F2C96B';
        ctx2d.lineWidth = w * 0.055;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.fillStyle = '#FFE29A';
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - h * 0.24);
        ctx2d.quadraticCurveTo(cx + w * 0.22, cy - h * 0.02, cx, cy + h * 0.20);
        ctx2d.quadraticCurveTo(cx - w * 0.22, cy - h * 0.02, cx, cy - h * 0.24);
        ctx2d.closePath();
        ctx2d.fill();

        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = w * 0.032;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy + h * 0.02, w * 0.08, 0, Math.PI * 2);
        ctx2d.stroke();
    }, { size: 256, clipCircle: true, transparent: true, roughness: 0.36, metalness: 0.32 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fox_stone) matByName.mat_fox_stone.color.set(p.stone);
        if (matByName.mat_fox_pale) matByName.mat_fox_pale.color.set(p.pale);
        if (matByName.mat_fox_stripe) matByName.mat_fox_stripe.color.set(p.stripe);
        if (matByName.mat_shrine_bib) matByName.mat_shrine_bib.color.set(p.bib);
        if (matByName.mat_shimenawa_rope) matByName.mat_shimenawa_rope.color.set(p.rope);
        if (matByName.mat_temple_brass) matByName.mat_temple_brass.color.set(p.brass);
        if (matByName.mat_temple_moss) matByName.mat_temple_moss.color.set(p.moss);
        if (matByName.mat_fox_eye) matByName.mat_fox_eye.color.set(p.eye);
        if (matByName.mat_spirit_rune) {
            matByName.mat_spirit_rune.color.set(g);
            setDayEmissive(matByName.mat_spirit_rune, g, 0.24);
            setNightEmissive(matByName.mat_spirit_rune, g, 1.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.95, 0.98, 0.014 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoMesh = markNamedPart(makeMesh('fox_torso', torsoSpec.makeTorsoGeo(), matStone));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.torsoLen * 0.62, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.85 });
    const bellyPatch = makeMesh('fox_belly_patch', bellyGeo, matPale);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const dorsalGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.58, L.halfL * 0.50, {
        spanAngleDeg: 52, thickness: 0.0026 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('fox_dorsal_stripe', dorsalGeo, matStripe));
    dorsalGeo.dispose();

    const ruffGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.15, scaleY: 1.05, scaleZ: 0.72, seed: 11 });
    for (const [tag, xOff, yOff, zOff, sc] of [
        ['c', 0, -0.012 * S, 0.012 * S, 1.05],
        ['l', 0.038 * S, -0.004 * S, -0.004 * S, 0.84],
        ['r', -0.038 * S, -0.004 * S, -0.004 * S, 0.84]
    ]) {
        const ruff = makeMesh(`fox_chest_ruff_${tag}`, ruffGeo, matPale);
        ruff.position.set(xOff, sFront.cy + yOff, L.halfL * 0.78 + zOff);
        ruff.scale.setScalar(sc);
        bodyPivot.add(ruff);
    }
    ruffGeo.dispose();

    const flankGemGeo = makeBeveledExtrude([[0, 0.018 * S], [0.011 * S, 0], [0, -0.018 * S], [-0.011 * S, 0]], 0.008 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.002 * S });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const f = torsoSpec.evalSurfaceFrameAt(-L.halfL * 0.20, sgn * Math.PI * 0.46, -0.002 * S);
        const gem = makeMesh(`fox_flank_rune_${side}`, flankGemGeo, matRuneGlow, false);
        gem.position.set(f.pos[0], f.pos[1], f.pos[2]);
        gem.rotation.set(0, sgn * Math.PI * 0.5, 0);
        bodyPivot.add(gem);
    }
    flankGemGeo.dispose();

    const mossGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.48, scaleZ: 1.1, seed: 37 });
    for (const [tag, zM, angM, sc] of [
        ['shoulder', L.halfL * 0.34, 0.62, 1.0],
        ['haunch', -L.halfL * 0.46, -0.78, 1.12],
        ['back', -L.halfL * 0.08, 0.28, 0.82]
    ]) {
        const f = torsoSpec.evalSurfaceFrameAt(zM, angM, -0.004 * S);
        const moss = makeMesh(`fox_moss_${tag}`, mossGeo, matMoss);
        moss.position.set(f.pos[0], f.pos[1], f.pos[2]);
        moss.rotation.set((rand() - 0.5) * 0.12, angM, -angM * 0.6);
        moss.scale.setScalar(sc);
        bodyPivot.add(moss);
    }
    mossGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.46, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.060 * S, 0.028 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.11, snoutProtrude: 0.13, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('fox_head', headGeo, matStone));
    headPivot.add(headMesh);
    headGeo.dispose();

    const rEye = 0.14 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.25, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`fox_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`fox_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`fox_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.25, scaleY: 0.85, scaleZ: 0.78 });
    const noseMesh = makeMesh('fox_nose', noseGeo, matEye, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.019 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.15, scaleY: 0.88, scaleZ: 0.78 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`fox_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matPale);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`fox_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 40, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const browGemGeo = makeBeveledExtrude([[0, 0.014 * S], [0.009 * S, 0], [0, -0.014 * S], [-0.009 * S, 0]], 0.007 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.002 * S });
    const browGem = makeMesh('fox_brow_gem', browGemGeo, matRuneGlow, false);
    snapToSurface(browGem, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: 25, normalOffset: -0.001 * S });
    browGemGeo.dispose();

    const cheekTuftGeo = makeBeveledExtrude([[-0.018 * S, -0.016 * S], [0.024 * S, -0.004 * S], [-0.012 * S, 0.018 * S]], 0.014 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tuft = makeMesh(`fox_cheek_tuft_${side}`, cheekTuftGeo, matPale);
        snapToSurface(tuft, headMesh, { parent: headPivot, azimuthDeg: sgn * 68, elevationDeg: -16, normalOffset: -0.006 * S, rollDeg: sgn * -12 });
    }
    cheekTuftGeo.dispose();

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH, isPet: true,
        syncMeshes: [
            { mesh: eyeMeshes.l, partRole: 'eye_iris' },
            { mesh: eyeMeshes.r, partRole: 'eye_iris' },
            { mesh: noseMesh, partRole: 'nose' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' }
        ]
    });

    const earGeo = makeBeveledExtrude([[-0.036 * S, 0], [0.036 * S, 0], [0, 0.112 * S]], 0.024 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.015 * S });
    const earInnerGeo = makeBeveledExtrude([[-0.021 * S, 0.006 * S], [0.021 * S, 0.006 * S], [0, 0.076 * S]], 0.010 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S });
    const earRingGeo = new THREE.TorusGeometry(0.011 * S, 0.003 * S, 6, 12);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.068 * S, 0.068 * S, 0.008 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 20], z: [-25, 25] }
        }));
        const tiltZ = side === 'l' ? 0.34 : -0.16;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.08, 0, tiltZ], [0, 0, 0], { isPreview: false });
        const earMesh = makeMesh(`fox_ear_${side}`, earGeo, matStone);
        earMesh.position.set(0, -0.014 * S, 0);
        earOff.add(earMesh);

        const innerMesh = makeMesh(`fox_ear_inner_${side}`, earInnerGeo, matPale);
        innerMesh.position.set(0, -0.006 * S, 0.011 * S);
        earOff.add(innerMesh);

        if (side === 'l') {
            const earRing = makeMesh('fox_ear_ring_l', earRingGeo, matBrass);
            earRing.position.set(0.024 * S, 0.038 * S, 0.004 * S);
            earRing.rotation.set(0, Math.PI * 0.45, 0.25);
            earOff.add(earRing);
        }
    }
    earGeo.dispose(); earInnerGeo.dispose(); earRingGeo.dispose();

    if (hasShrineBib) {
        const collarPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            collarPts.push([
                Math.sin(a) * 0.086 * S,
                0.044 * S - Math.cos(a) * 0.022 * S,
                L.halfL * 0.66 + Math.cos(a) * 0.076 * S
            ]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.015 * S, 18, 8, { closed: true, profile: 'round' });
        bodyPivot.add(markNamedPart(makeMesh('fox_shimenawa_collar', collarGeo, matRope)));
        collarGeo.dispose();

        const bibGeo = makeBeveledExtrude([
            [-0.048 * S, 0.032 * S], [0.048 * S, 0.032 * S],
            [0.038 * S, -0.018 * S], [0, -0.042 * S], [-0.038 * S, -0.018 * S]
        ], 0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.009 * S });
        const bibMesh = markNamedPart(makeMesh('fox_shrine_bib', bibGeo, matBib));
        bibMesh.position.set(0, -0.016 * S, L.halfL * 0.66 + 0.076 * S);
        bibMesh.rotation.x = 0.22;
        bodyPivot.add(bibMesh);
        bibGeo.dispose();

        mountSurfaceDecal('fox_bib_crest', bibMesh, matBibCrest, [0.044 * S, 0.044 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.002 * S]
        });

        const rBell = 0.020 * S;
        const bellMesh = makeMesh('fox_collar_bell', new THREE.SphereGeometry(rBell, 10, 8), matBrass);
        bellMesh.position.set(0.022 * S, 0.014 * S, L.halfL * 0.66 + 0.086 * S);
        bodyPivot.add(bellMesh);

        const bellCore = makeMesh('fox_bell_glow', new THREE.SphereGeometry(rBell * 0.42, 8, 6), matRuneGlow, false);
        bellCore.position.set(0.022 * S, 0.002 * S, L.halfL * 0.66 + 0.098 * S);
        bodyPivot.add(bellCore);

        const shideGeo = makeBeveledExtrude([
            [-0.010 * S, 0.024 * S], [0.008 * S, 0.024 * S], [0.012 * S, 0.006 * S],
            [0.002 * S, 0.004 * S], [0.010 * S, -0.016 * S], [-0.006 * S, -0.024 * S],
            [-0.012 * S, -0.004 * S], [-0.004 * S, 0.002 * S]
        ], 0.004 * S, 0.001 * S, { axis: 'z', cornerRadius: 0.0015 * S });
        const shideMesh = makeMesh('fox_shide_talisman', shideGeo, matPaper);
        shideMesh.position.set(-0.048 * S, 0.004 * S, L.halfL * 0.66 + 0.068 * S);
        shideMesh.rotation.set(0.14, -0.45, 0.16);
        bodyPivot.add(shideMesh);
        shideGeo.dispose();
    }

    const pawGeo = makeRoundedBox(0.056 * S, 0.032 * S, 0.064 * S, 0.014 * S, 2, 2.25);
    const ankletGeo = new THREE.TorusGeometry(0.028 * S, 0.0055 * S, 6, 12);
    ankletGeo.rotateX(Math.PI * 0.5);
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - L.pawDrop);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matStone, {
                upperLen: pairLegLen * 0.55, lowerLen: pairLegLen * 0.45,
                rTop: 0.034 * S, rJoint: 0.028 * S, rEnd: 0.024 * S, chubbyFlare: 0.20, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`fox_paw_${prefix}${side}`, pawGeo, matPale);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.010 * S);
            leg.lowerBone.add(paw);

            const anklet = makeMesh(`fox_anklet_${prefix}${side}`, ankletGeo, matStripe);
            anklet.position.set(leg.endLocalPos[0], leg.endLocalPos[1] + 0.010 * S, leg.endLocalPos[2]);
            leg.lowerBone.add(anklet);
        }
    }
    pawGeo.dispose(); ankletGeo.dispose();

    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.028 * S, -L.halfL * 0.84], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    }));
    const mainTailPts = [
        [0, 0, 0.024 * S],
        [0, 0.045 * S, -0.055 * S],
        [0, 0.115 * S, -0.078 * S],
        [0, 0.165 * S, -0.038 * S]
    ];
    const mainTailRadii = [0.028 * S, 0.044 * S, 0.038 * S, 0.016 * S];
    const tailRes = makeSkinnedTube('fox_tail_main', mainTailPts, mainTailRadii, matStone, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 14, radialSeg: 10
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }

    const tailTipGeo = makeSmoothBlob(0.025 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.85, scaleY: 1.25, scaleZ: 0.85, seed: 23 });
    const mainTip = makeMesh('fox_tail_tip_c', tailTipGeo, matPale);
    mainTip.position.set(tailRes.tipLocalPos[0], tailRes.tipLocalPos[1] + 0.008 * S, tailRes.tipLocalPos[2] + 0.004 * S);
    tailRes.tipBone.add(mainTip);

    if (tailStyle === 'triple_kitsune') {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const sidePts = [
                [sgn * 0.014 * S, 0.004 * S, 0.018 * S],
                [sgn * 0.068 * S, 0.042 * S, -0.048 * S],
                [sgn * 0.105 * S, 0.098 * S, -0.064 * S],
                [sgn * 0.092 * S, 0.138 * S, -0.032 * S]
            ];
            const sideGeo = makeTaperedTube(sidePts, [0.022 * S, 0.034 * S, 0.029 * S, 0.013 * S], 12, 8);
            tailRes.bones[0].add(markNamedPart(makeMesh(`fox_tail_side_${side}`, sideGeo, matStone)));
            sideGeo.dispose();

            const sideTip = makeMesh(`fox_tail_tip_${side}`, tailTipGeo, matPale);
            sideTip.position.set(sgn * 0.092 * S, 0.140 * S, -0.030 * S);
            sideTip.scale.setScalar(0.84);
            tailRes.bones[0].add(sideTip);
        }
    }
    tailTipGeo.dispose();

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -0.035 * S, L.headLen * 0.54], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_fox_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((legPairLens.f + legPairLens.r) * 0.5).toFixed(4)),
            frontLegLength: Number(legPairLens.f.toFixed(4)),
            rearLegLength: Number(legPairLens.r.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4))
        }
    });
}