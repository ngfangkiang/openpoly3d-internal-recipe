// Asset: garden_mochi_turtle | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Kawaii vinyl garden turtle companion with domed hexagonal carapace, stubby limbs, and optional sprout lantern.

export const meta = {
    id: 'garden_mochi_turtle',
    name: 'Garden Mochi Turtle',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'turtle', 'tortoise', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moss_jade', options: ['moss_jade', 'amber_desert', 'sakura_pond'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shellDomeHeight: { type: 'number', group: 'proportion', default: 0.14, min: 0.11, max: 0.18, step: 0.01 },
        bodyLength: { type: 'number', group: 'proportion', default: 0.28, min: 0.24, max: 0.32, step: 0.02 },
        hasBackSprout: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Garden Moss Turtle', values: { colorway: 'moss_jade', accentColor: '', shellDomeHeight: 0.14, bodyLength: 0.28, hasBackSprout: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pebble Hatchling', values: { colorway: 'moss_jade', accentColor: '', shellDomeHeight: 0.11, bodyLength: 0.24, hasBackSprout: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Chonky Tortoise', values: { colorway: 'amber_desert', accentColor: '', shellDomeHeight: 0.18, bodyLength: 0.32, hasBackSprout: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Dewdrop Lantern', values: { colorway: 'sakura_pond', accentColor: '#00E5FF', shellDomeHeight: 0.15, bodyLength: 0.28, hasBackSprout: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunlit Dune Shell', values: { colorway: 'amber_desert', accentColor: '#FF9E2C', shellDomeHeight: 0.16, bodyLength: 0.30, hasBackSprout: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_mochi_shiba', 'cozy_pet_bed', 'wooden_garden_fence', 'lily_pad_pond'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeCanvasDecal, mountSurfaceDecal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        makeSkinnedLimb, makeSkinnedTube, makeBeveledExtrude, makeTaperedTube,
        makeSmoothBlob, makeRoundedBox, makeLatheProfile, snapToSurface,
        attachFacialMorphTargets, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moss_jade', 'amber_desert', 'sakura_pond'], 'moss_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shellDomeHeight = clamp(options.shellDomeHeight, 0.11, 0.18, 0.14);
    const bodyLength = clamp(options.bodyLength, 0.24, 0.32, 0.28);
    const hasBackSprout = options.hasBackSprout !== undefined ? Boolean(options.hasBackSprout) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, shellDomeHeight, bodyLength, hasBackSprout, nightMode, scale: S });

    const PALETTES = {
        moss_jade: {
            skin: '#7BB661', belly: '#F5E6B8', shell: '#3E6B48', scute: '#588B56',
            rim: '#C8A96B', bandana: '#C93B4B', leaf: '#56A846', glow: '#FF9E2C'
        },
        amber_desert: {
            skin: '#C49A6C', belly: '#FFF2D6', shell: '#7E5233', scute: '#A87443',
            rim: '#D8B782', bandana: '#2F6FD6', leaf: '#6FA352', glow: '#FF9E2C'
        },
        sakura_pond: {
            skin: '#88C4B8', belly: '#FFF6E8', shell: '#5D6C94', scute: '#7D90B8',
            rim: '#E6C9B8', bandana: '#E06B88', leaf: '#75C682', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.moss_jade;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.185 * S,
        headLen: 0.195 * S,
        craniumW: 0.215 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.118 * S,
        chestRy: 0.072 * S,
        shellDomeH: shellDomeHeight * S,
        shellRx: 0.142 * S,
        shellRz: bodyLength * 0.56 * S,
        shellBaseY: 0.012 * S,
        legLen: 0.092 * S,
        hipY: 0.125 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S
    });

    const matSkin = makeMat('mat_turtle_skin', 'organic_skin', { color: pal.skin, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matBelly = makeMat('mat_turtle_belly', 'organic_skin', { color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matShell = makeMat('mat_turtle_shell', 'primary_surface', { color: pal.shell, roughness: 0.38, metalness: 0.04, microKind: 'scales' });
    const matScute = makeMat('mat_turtle_scute', 'secondary_trim', { color: pal.scute, roughness: 0.58, metalness: 0.04, microKind: 'horn_bone' });
    const matRim = makeMat('mat_turtle_rim', 'wood_natural', { color: pal.rim, roughness: 0.66, metalness: 0.03, microKind: 'horn_bone' });
    const matClaw = makeMat('mat_turtle_claw', 'stone_mineral', { color: '#EFE3C8', roughness: 0.54, metalness: 0.02 });
    const matEye = makeMat('mat_turtle_eye', 'glass_clear', { color: '#1A1D24', roughness: 0.07, metalness: 0.10 });
    const matCatchlight = makeMat('mat_turtle_catchlight', 'emissive_core', { color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65 });
    const matBlush = makeMat('mat_turtle_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matBandana = makeMat('mat_turtle_bandana', 'cloth_accent', { color: pal.bandana, roughness: 0.74, metalness: 0.03, microKind: 'cloth_fold' });
    const matLeaf = makeMat('mat_turtle_leaf', 'organic_skin', { color: pal.leaf, roughness: 0.44, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matBrass = makeMat('mat_turtle_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.54 });
    const matGlow = makeMat('mat_turtle_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.20,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
        nightUseAccent: true
    });

    const matEmblem = makeCanvasDecal('mat_scute_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.strokeStyle = '#E8CA7E';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * rOuter;
            const py = cy + Math.sin(a) * rOuter;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = 'rgba(232, 202, 126, 0.28)';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * w * 0.14, cy + Math.sin(a) * w * 0.14, w * 0.032, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, clipCircle: true, roughness: 0.44, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moss_jade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turtle_skin) matByName.mat_turtle_skin.color.set(p.skin);
        if (matByName.mat_turtle_belly) matByName.mat_turtle_belly.color.set(p.belly);
        if (matByName.mat_turtle_shell) matByName.mat_turtle_shell.color.set(p.shell);
        if (matByName.mat_turtle_scute) matByName.mat_turtle_scute.color.set(p.scute);
        if (matByName.mat_turtle_rim) matByName.mat_turtle_rim.color.set(p.rim);
        if (matByName.mat_turtle_bandana) matByName.mat_turtle_bandana.color.set(p.bandana);
        if (matByName.mat_turtle_leaf) matByName.mat_turtle_leaf.color.set(p.leaf);
        if (matByName.mat_turtle_glow) {
            matByName.mat_turtle_glow.color.set(g);
            setDayEmissive(matByName.mat_turtle_glow, g, 0.18);
            setNightEmissive(matByName.mat_turtle_glow, g, 1.40);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 15], y: [-28, 28], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 0.98, 0.010 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.14
    });
    const bodyMesh = markNamedPart(makeMesh('turtle_body', torsoSpec.makeTorsoGeo(), matSkin));
    bodyPivot.add(bodyMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);

    const plastronGeo = makeCurvedPatch(sMid.rx * 1.62, L.torsoLen * 0.84, 0.012 * S, 1 / (sMid.rx * 1.15), 0, { oval: 0.88 });
    const plastronMesh = markNamedPart(makeMesh('turtle_plastron', plastronGeo, matBelly));
    plastronMesh.rotation.x = Math.PI * 0.5;
    plastronMesh.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(plastronMesh);
    plastronGeo.dispose();

    const pBarGeo = makeRoundedBox(sMid.rx * 1.15, 0.006 * S, 0.009 * S, 0.002 * S, 2, 2.2);
    for (const [idx, bz] of [[-0.048 * S, 'r'], [0.048 * S, 'f']].entries()) {
        const bar = makeMesh(`turtle_plastron_bar_${bz[1]}`, pBarGeo, matRim);
        bar.position.set(0, sMid.botY - 0.002 * S, bz[0]);
        bodyPivot.add(bar);
    }
    pBarGeo.dispose();

    const domePairs = [
        [0, 0],
        [0.92, 0.02],
        [1.00, 0.14],
        [0.96, 0.36],
        [0.82, 0.62],
        [0.56, 0.84],
        [0.24, 0.97],
        [0, 1.00]
    ];
    const shellDomeGeo = makeLatheProfile(domePairs, 24, [L.shellRx, L.shellDomeH, L.shellRz], 45);
    const shellDome = markNamedPart(makeMesh('turtle_shell_dome', shellDomeGeo, matShell));
    shellDome.position.set(0, L.shellBaseY, -0.006 * S);
    bodyPivot.add(shellDome);
    shellDomeGeo.dispose();

    const rimPts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        const rx = L.shellRx * 1.03;
        const rz = L.shellRz * 1.03;
        const liftY = Math.cos(a) > 0.72 ? 0.012 * S * ((Math.cos(a) - 0.72) / 0.28) : 0;
        rimPts.push([Math.sin(a) * rx, L.shellBaseY + 0.016 * S + liftY, -0.006 * S + Math.cos(a) * rz]);
    }
    const rimGeo = makeTaperedTube(rimPts, 0.018 * S, 28, 8, { closed: true, profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0] });
    const shellRim = markNamedPart(makeMesh('turtle_shell_rim', rimGeo, matRim));
    bodyPivot.add(shellRim);
    rimGeo.dispose();

    const hexPts = [];
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        hexPts.push([Math.cos(a) * 0.044 * S, Math.sin(a) * 0.038 * S]);
    }
    const vertScuteGeo = makeBeveledExtrude(hexPts, 0.016 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.009 * S });
    const vertConfigs = [
        { tag: 'v1', z: 0.068 * S, yFrac: 0.84, pitch: 0.34, scale: [0.92, 1.0, 0.88] },
        { tag: 'v2', z: -0.006 * S, yFrac: 0.96, pitch: 0.0, scale: [1.08, 1.0, 1.06] },
        { tag: 'v3', z: -0.080 * S, yFrac: 0.82, pitch: -0.36, scale: [0.90, 1.0, 0.88] }
    ];
    let centerScuteMesh = null;
    for (const vc of vertConfigs) {
        const sm = makeMesh(`turtle_scute_${vc.tag}`, vertScuteGeo, matScute);
        sm.scale.set(vc.scale[0], vc.scale[1], vc.scale[2]);
        sm.position.set(0, L.shellBaseY + L.shellDomeH * vc.yFrac - 0.006 * S, vc.z);
        sm.rotation.x = vc.pitch;
        bodyPivot.add(sm);
        if (vc.tag === 'v2') centerScuteMesh = sm;
    }
    vertScuteGeo.dispose();

    if (centerScuteMesh) {
        mountSurfaceDecal('turtle_scute_decal', centerScuteMesh, matEmblem, [0.056 * S, 0.056 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: bodyPivot
        });
    }

    const costPts = [];
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        costPts.push([Math.cos(a) * 0.036 * S, Math.sin(a) * 0.034 * S]);
    }
    const costScuteGeo = makeBeveledExtrude(costPts, 0.014 * S, 0.0045 * S, { axis: 'y', cornerRadius: 0.008 * S });
    const costalRows = [
        { idx: 1, z: 0.052 * S, xFrac: 0.62, yFrac: 0.64, pitch: 0.22, roll: 0.62 },
        { idx: 2, z: -0.010 * S, xFrac: 0.69, yFrac: 0.68, pitch: 0.0, roll: 0.66 },
        { idx: 3, z: -0.072 * S, xFrac: 0.60, yFrac: 0.62, pitch: -0.24, roll: 0.62 }
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (const row of costalRows) {
            const cm = makeMesh(`turtle_scute_c${side}${row.idx}`, costScuteGeo, matScute);
            cm.position.set(sgn * L.shellRx * row.xFrac, L.shellBaseY + L.shellDomeH * row.yFrac - 0.005 * S, row.z);
            cm.rotation.set(row.pitch, 0, -sgn * row.roll);
            bodyPivot.add(cm);
        }
    }
    costScuteGeo.dispose();

    const endPlateGeo = makeRoundedBox(0.058 * S, 0.014 * S, 0.034 * S, 0.006 * S, 2, 2.2);
    const nuchalPlate = makeMesh('turtle_scute_nuchal', endPlateGeo, matRim);
    nuchalPlate.position.set(0, L.shellBaseY + L.shellDomeH * 0.44, L.shellRz * 0.84 - 0.006 * S);
    nuchalPlate.rotation.x = 0.72;
    bodyPivot.add(nuchalPlate);
    const pygalPlate = makeMesh('turtle_scute_pygal', endPlateGeo, matRim);
    pygalPlate.position.set(0, L.shellBaseY + L.shellDomeH * 0.40, -L.shellRz * 0.84 - 0.006 * S);
    pygalPlate.rotation.x = -0.74;
    bodyPivot.add(pygalPlate);
    endPlateGeo.dispose();

    const mossGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.35, scaleY: 0.55, scaleZ: 1.15, seed: 41 });
    const mossAccent = makeMesh('turtle_shell_moss_patch', mossGeo, matLeaf);
    mossAccent.position.set(-L.shellRx * 0.44, L.shellBaseY + L.shellDomeH * 0.78, -0.048 * S);
    mossAccent.rotation.set(-0.22, 0.35, 0.42);
    bodyPivot.add(mossAccent);
    mossGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.24, L.halfL * 0.74], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 24], y: [-35, 35], z: [-16, 16] }
    });
    const neckBridgeGeo = makeSmoothBlob(0.048 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.25 });
    const neckBridge = makeMesh('turtle_neck_bridge', neckBridgeGeo, matSkin);
    neckBridge.position.set(0, 0.016 * S, 0.022 * S);
    neckPivot.add(neckBridge);
    neckBridgeGeo.dispose();

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.048 * S, 0.058 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));
    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.11, snoutProtrude: 0.10, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('turtle_head', headGeo, matSkin));
    headPivot.add(headMesh);
    headGeo.dispose();

    const rEye = 0.14 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.26, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`turtle_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`turtle_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`turtle_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 29, elevationDeg: -2, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.30, scaleY: 0.72, scaleZ: 0.75 });
    const noseMesh = makeMesh('turtle_nose', noseGeo, matShell, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.18, scaleY: 0.85, scaleZ: 0.78 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`turtle_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const browGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.45, scaleY: 0.55, scaleZ: 0.55 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const brow = makeMesh(`turtle_brow_${side}`, browGeo, matScute, false);
        snapToSurface(brow, headMesh, { parent: headPivot, azimuthDeg: sgn * 26, elevationDeg: 15, normalOffset: -0.002 * S });
    }
    browGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`turtle_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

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

    if (hasBackSprout) {
        const bandanaPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            bandanaPts.push([Math.sin(a) * 0.056 * S, 0.018 * S - Math.cos(a) * 0.012 * S, 0.018 * S + Math.cos(a) * 0.052 * S]);
        }
        const bandanaGeo = makeTaperedTube(bandanaPts, 0.013 * S, 16, 8, { closed: true, profile: 'strap' });
        neckPivot.add(makeMesh('turtle_bandana_ring', bandanaGeo, matBandana));
        bandanaGeo.dispose();

        const bibGeo = makeBeveledExtrude([[-0.036 * S, 0], [0.036 * S, 0], [0.008 * S, -0.052 * S]], 0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.008 * S });
        const bibMesh = makeMesh('turtle_bandana_bib', bibGeo, matBandana);
        bibMesh.position.set(-0.012 * S, 0.008 * S, 0.062 * S);
        bibMesh.rotation.set(0.35, -0.22, 0.14);
        neckPivot.add(bibMesh);
        bibGeo.dispose();

        const charmRing = makeMesh('turtle_charm_ring', new THREE.TorusGeometry(0.010 * S, 0.003 * S, 6, 12), matBrass, false);
        charmRing.position.set(-0.014 * S, -0.004 * S, 0.070 * S);
        neckPivot.add(charmRing);

        const stemBaseY = L.shellBaseY + L.shellDomeH * 0.90;
        const stemPts = [
            [0.032 * S, stemBaseY - 0.012 * S, -0.012 * S],
            [0.038 * S, stemBaseY + 0.038 * S, -0.018 * S],
            [0.052 * S, stemBaseY + 0.082 * S, -0.010 * S]
        ];
        const stemGeo = makeTaperedTube(stemPts, [0.010 * S, 0.008 * S, 0.006 * S], 12, 8);
        bodyPivot.add(makeMesh('turtle_sprout_stem', stemGeo, matLeaf));
        stemGeo.dispose();

        const leafPts = [[0, 0], [-0.022 * S, 0.024 * S], [-0.016 * S, 0.056 * S], [0, 0.072 * S], [0.016 * S, 0.056 * S], [0.022 * S, 0.024 * S]];
        const leafGeo = makeBeveledExtrude(leafPts, 0.008 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.006 * S });
        const leafL = makeMesh('turtle_sprout_leaf_l', leafGeo, matLeaf);
        leafL.position.set(0.048 * S, stemBaseY + 0.074 * S, -0.012 * S);
        leafL.rotation.set(0.32, 0.25, 0.95);
        bodyPivot.add(leafL);

        const leafR = makeMesh('turtle_sprout_leaf_r', leafGeo, matLeaf);
        leafR.scale.set(0.78, 0.78, 0.78);
        leafR.position.set(0.046 * S, stemBaseY + 0.068 * S, -0.010 * S);
        leafR.rotation.set(-0.28, -0.35, -0.82);
        bodyPivot.add(leafR);
        leafGeo.dispose();

        const rDew = 0.019 * S;
        const dewCup = makeMesh('turtle_dew_cap', new THREE.CylinderGeometry(rDew * 0.52, rDew * 0.72, 0.009 * S, 8), matBrass, false);
        dewCup.position.set(0.053 * S, stemBaseY + 0.085 * S, -0.009 * S);
        bodyPivot.add(dewCup);
        const dewOrb = makeMesh('turtle_dew_lantern', new THREE.SphereGeometry(rDew, 10, 8), matGlow, false);
        dewOrb.position.set(0.055 * S, stemBaseY + 0.098 * S, -0.008 * S);
        bodyPivot.add(dewOrb);
    }

    const pawGeo = makeRoundedBox(0.062 * S, 0.032 * S, 0.068 * S, 0.014 * S, 2, 2.25);
    const rClaw = 0.0085 * S;
    const clawGeo = new THREE.SphereGeometry(rClaw, 8, 6);
    clawGeo.scale(0.85, 0.72, 1.25);
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.32;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.024 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matSkin, {
                upperLen: pairLegLen * 0.54, lowerLen: pairLegLen * 0.46,
                rTop: 0.038 * S, rJoint: 0.033 * S, rEnd: 0.029 * S, chubbyFlare: 0.22, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.78), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            const paw = makeMesh(`turtle_paw_${prefix}${side}`, pawGeo, matSkin);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.010 * S);
            leg.lowerBone.add(paw);
            for (const [ci, cxOff] of [-0.018 * S, 0, 0.018 * S].entries()) {
                const claw = makeMesh(`turtle_claw_${prefix}${side}_${ci}`, clawGeo, matClaw, false);
                claw.position.set(cxOff, -0.006 * S, 0.030 * S);
                paw.add(claw);
            }
        }
    }
    pawGeo.dispose();
    clawGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy - 0.005 * S, -L.halfL * 0.86], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-20, 25], y: [-40, 40] }
    });
    const tailRes = makeSkinnedTube(
        'turtle_tail',
        [[0, 0, 0.015 * S], [0, -0.006 * S, -0.032 * S], [0, 0.004 * S, -0.068 * S]],
        [0.024 * S, 0.018 * S, 0.007 * S],
        matSkin,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 25], y: [-38, 38] } });
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -0.032 * S, L.headLen * 0.52], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('rider_seat', bodyPivot, [0, L.shellBaseY + L.shellDomeH + 0.008 * S, -0.006 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addAutoCollider(animGroup, { name: 'col_turtle_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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