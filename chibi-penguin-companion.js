// Asset: chibi_penguin_companion | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Archetype: #2A creature_mount (pet_companion) | Rig: quadruped_creature | License: MIT

export const meta = {
    id: 'chibi_penguin_companion',
    name: 'Chibi Penguin Companion',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['pet', 'penguin', 'bird', 'arctic', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emperor_classic', options: ['emperor_classic', 'pastel_berry', 'glacier_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.25, min: 0.22, max: 0.29, step: 0.01 },
        earOrCollarStyle: { type: 'select', group: 'structure', default: 'knitted_scarf', options: ['knitted_scarf', 'bowtie_bell', 'royal_crest'] },
        hasAccessory: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Emperor Chick',
            values: { colorway: 'emperor_classic', accentColor: '', bodyLength: 0.25, earOrCollarStyle: 'knitted_scarf', hasAccessory: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Pebble',
            values: { colorway: 'pastel_berry', accentColor: '', bodyLength: 0.22, earOrCollarStyle: 'bowtie_bell', hasAccessory: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Chonky Captain',
            values: { colorway: 'emperor_classic', accentColor: '', bodyLength: 0.29, earOrCollarStyle: 'royal_crest', hasAccessory: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Aurora Explorer',
            values: { colorway: 'glacier_mint', accentColor: '#00E5FF', bodyLength: 0.26, earOrCollarStyle: 'knitted_scarf', hasAccessory: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Dapper Macaroni',
            values: { colorway: 'pastel_berry', accentColor: '#FF9E2C', bodyLength: 0.27, earOrCollarStyle: 'bowtie_bell', hasAccessory: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['arctic_ice_floe_tile', 'cozy_igloo_shelter', 'frozen_fish_bucket', 'snow_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        makeSkinnedLimb, makeSkinnedTube, makeBeveledExtrude, makeTaperedTube,
        makeSmoothBlob, makeRoundedBox, makeConformedSaddlePad,
        snapToSurface, attachFacialMorphTargets, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emperor_classic', 'pastel_berry', 'glacier_mint'], 'emperor_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.22, 0.29, 0.25);
    const earOrCollarStyle = pick(options.earOrCollarStyle, ['knitted_scarf', 'bowtie_bell', 'royal_crest'], 'knitted_scarf');
    const hasAccessory = options.hasAccessory !== undefined ? Boolean(options.hasAccessory) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, earOrCollarStyle, hasAccessory, nightMode, scale: S });

    const PALETTES = {
        emperor_classic: {
            coat: '#2E3542', belly: '#FFF8EC', beak: '#F49D37', cheek: '#FF8A80',
            collar: '#C93B4B', trim: '#D4A24C', pack: '#3B8C5A', glow: '#FF9E2C'
        },
        pastel_berry: {
            coat: '#5E4B6B', belly: '#FFF5F8', beak: '#F6AE48', cheek: '#FF7B9C',
            collar: '#2F6FD6', trim: '#E6B84C', pack: '#C93B4B', glow: '#FF3B6B'
        },
        glacier_mint: {
            coat: '#2D5A6E', belly: '#F0FAFF', beak: '#FFAA3B', cheek: '#FF8A80',
            collar: '#3B8C5A', trim: '#B8C4D0', pack: '#6E4726', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emperor_classic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bodyLength,
        hasAccessory,
        craniumH: 0.20 * S,
        headLen: 0.205 * S,
        craniumW: 0.228 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.102 * S,
        chestRy: 0.098 * S,
        legLen: 0.098 * S,
        hipY: 0.142 * S,
        frontZ: bodyLength * 0.28 * S,
        rearZ: -bodyLength * 0.28 * S
    });

    const matCoat = makeMat('mat_penguin_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.45, metalness: 0.03, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.08
    });
    const matBelly = makeMat('mat_penguin_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matBeak = makeMat('mat_penguin_beak', 'secondary_trim', {
        color: pal.beak, roughness: 0.36, metalness: 0.04, microKind: 'horn_bone'
    });
    const matEye = makeMat('mat_penguin_eye', 'glass_clear', {
        color: '#161920', roughness: 0.07, metalness: 0.12
    });
    const matCatchlight = makeMat('mat_penguin_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matBlush = makeMat('mat_penguin_blush', 'organic_skin', {
        color: pal.cheek, roughness: 0.50, metalness: 0.0
    });
    const matCollar = makeMat('mat_penguin_collar', 'cloth_accent', {
        color: pal.collar, roughness: 0.76, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matPack = makeMat('mat_penguin_pack', 'wood_natural', {
        color: pal.pack, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matHardware = makeMat('mat_penguin_hardware', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.85
    });
    const matGlow = makeMat('mat_penguin_glow', 'emissive_core', {
        color: pal.trim, roughness: 0.20, metalness: 0.48,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const badgeDecalMat = makeCanvasDecal('mat_penguin_badge_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E2631';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F4C668';
        ctx.lineWidth = w * 0.06;
        ctx.stroke();
        ctx.strokeStyle = '#8FD3F4';
        ctx.lineWidth = w * 0.05;
        for (let i = 0; i < 3; i++) {
            const a = (i * Math.PI) / 3;
            ctx.beginPath();
            ctx.moveTo(w * 0.5 - Math.cos(a) * w * 0.28, h * 0.5 - Math.sin(a) * h * 0.28);
            ctx.lineTo(w * 0.5 + Math.cos(a) * w * 0.28, h * 0.5 + Math.sin(a) * h * 0.28);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(w * 0.16)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARC', w * 0.5, h * 0.78, w * 0.45);
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emperor_classic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_penguin_coat) matByName.mat_penguin_coat.color.set(p.coat);
        if (matByName.mat_penguin_belly) matByName.mat_penguin_belly.color.set(p.belly);
        if (matByName.mat_penguin_beak) matByName.mat_penguin_beak.color.set(p.beak);
        if (matByName.mat_penguin_blush) matByName.mat_penguin_blush.color.set(p.cheek);
        if (matByName.mat_penguin_collar) matByName.mat_penguin_collar.color.set(p.collar);
        if (matByName.mat_penguin_pack) matByName.mat_penguin_pack.color.set(p.pack);
        if (matByName.mat_penguin_hardware) matByName.mat_penguin_hardware.color.set(p.trim);
        if (matByName.mat_penguin_glow) {
            matByName.mat_penguin_glow.color.set(p.trim);
            setDayEmissive(matByName.mat_penguin_glow, g, 0.18);
            setNightEmissive(matByName.mat_penguin_glow, g, 1.45);
        }
    });

    // 1. Plump Chibi Torso & Countershaded Belly
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 0.99, 0.014 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoMesh = markNamedPart(makeMesh('penguin_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.85);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.88);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.40, L.torsoLen * 0.66, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.88 });
    const bellyPatch = makeMesh('penguin_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0.004 * S);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const chestBibGeo = makeCurvedPatch(sFront.rx * 1.25, L.chestRy * 1.18, 0.007 * S, 1 / (sFront.rx * 1.10), 0, { oval: 0.86 });
    const chestBib = makeMesh('penguin_chest_bib', chestBibGeo, matBelly);
    chestBib.rotation.x = Math.PI * 0.18;
    chestBib.position.set(0, sFront.cy - 0.006 * S, L.halfL * 0.86);
    bodyPivot.add(chestBib);
    chestBibGeo.dispose();

    // Flush dorsal tuxedo cape stripe (strictly <= 0.0028 * S thickness)
    const dorsalStripeGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.52, L.halfL * 0.44, {
        spanAngleDeg: 95, thickness: 0.0026 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('penguin_dorsal_cape_marking', dorsalStripeGeo, matCoat));
    dorsalStripeGeo.dispose();

    // Side winglet flipper accents tucked cleanly against upper flanks
    const wingletGeo = makeBeveledExtrude([
        [-0.022 * S, 0], [0.024 * S, 0.012 * S], [0.006 * S, -0.078 * S], [-0.020 * S, -0.052 * S]
    ], 0.016 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wMesh = makeMesh(`penguin_winglet_${side}`, wingletGeo, matCoat);
        wMesh.position.set(sgn * (sMid.rx * 0.92), sMid.cy + 0.022 * S, 0.012 * S);
        wMesh.rotation.set(0.20, sgn * 0.14, -sgn * 0.22);
        bodyPivot.add(wMesh);
    }
    wingletGeo.dispose();

    // 2. Embedded Neck & Kawaii Chibi Head
    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.46, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.058 * S, 0.028 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.11, snoutProtrude: 0.07, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('penguin_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    // 3. Kawaii Facial Golden Triangle (snapToSurface + Synchronized Morphs)
    const rEye = 0.14 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.26, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`penguin_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`penguin_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`penguin_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, {
            parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -rEye * 0.18
        });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose();
    clBigGeo.dispose();
    clSmallGeo.dispose();

    // Plump golden-amber penguin upper beak (acts as the synchronized nose morph anchor)
    const noseGeo = makeSmoothBlob(0.021 * S, { wSeg: 10, hSeg: 8, amp: 0.015, scaleX: 1.32, scaleY: 0.78, scaleZ: 1.08 });
    const noseMesh = markNamedPart(makeMesh('penguin_beak_upper', noseGeo, matBeak, false));
    snapToSurface(noseMesh, headMesh, {
        parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.002 * S
    });
    noseGeo.dispose();

    // Articulated lower beak jaw pivot
    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -0.032 * S, L.headLen * 0.42], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
    }));
    const lowerBeakGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.16, scaleY: 0.58, scaleZ: 0.95 });
    const lowerBeakMesh = makeMesh('penguin_beak_lower', lowerBeakGeo, matBeak, false);
    lowerBeakMesh.position.set(0, -0.002 * S, 0.012 * S);
    jawPivot.add(lowerBeakMesh);
    lowerBeakGeo.dispose();

    // Twin chubby cheek puffs flanking the beak
    const puffGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.15, scaleY: 0.88, scaleZ: 0.76 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`penguin_cheek_puff_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, {
            parent: headPivot, azimuthDeg: sgn * 12, elevationDeg: -19, normalOffset: -0.006 * S
        });
    }
    puffGeo.dispose();

    // Coral vinyl cheek blushes
    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`penguin_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, {
            parent: headPivot, azimuthDeg: sgn * 40, elevationDeg: -18, normalOffset: -0.001 * S
        });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH,
        isPet: true,
        syncMeshes: [
            { mesh: eyeMeshes.l, partRole: 'eye_iris' },
            { mesh: eyeMeshes.r, partRole: 'eye_iris' },
            { mesh: noseMesh, partRole: 'nose' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' }
        ]
    });

    // 4. Asymmetrical Head Tuft Ears (`ear_l/r_pivot` with 10° heroic asymmetry tilt)
    const earTuftGeo = makeBeveledExtrude([
        [-0.034 * S, 0], [0.034 * S, 0], [0.014 * S, 0.088 * S], [-0.018 * S, 0.076 * S]
    ], 0.022 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.015 * S });
    const crestStripeGeo = makeRoundedBox(0.022 * S, 0.052 * S, 0.026 * S, 0.008 * S, 2, 2.2);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.068 * S, 0.066 * S, 0.008 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 20], z: [-25, 25] }
        });
        const tiltZ = side === 'l' ? 0.38 : -0.19;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.08, 0, tiltZ], [0, 0, 0], { isPreview: false });
        const earMat = earOrCollarStyle === 'royal_crest' ? matBeak : matCoat;
        const earMesh = makeMesh(`penguin_head_tuft_${side}`, earTuftGeo, earMat);
        earMesh.position.set(0, -0.014 * S, 0);
        earOff.add(earMesh);

        if (earOrCollarStyle === 'royal_crest') {
            const plume = makeMesh(`penguin_crest_plume_${side}`, crestStripeGeo, matGlow, false);
            plume.position.set(sgn * 0.010 * S, 0.032 * S, 0.004 * S);
            earOff.add(plume);
        }
    }
    earTuftGeo.dispose();
    crestStripeGeo.dispose();

    //Asymmetric jaunty crown ahoge feather
    const crownFeatherGeo = makeRoundedBox(0.024 * S, 0.046 * S, 0.028 * S, 0.010 * S, 2, 2.3);
    const crownFeather = makeMesh('penguin_crown_feather', crownFeatherGeo, matCoat);
    crownFeather.position.set(0.016 * S, L.craniumH * 0.44, 0.008 * S);
    crownFeather.rotation.set(-0.18, 0, -0.26);
    headPivot.add(crownFeather);
    crownFeatherGeo.dispose();

    // 5. Neck Collar / Scarf / Bowtie & Off-Center Jingle Bell
    const collarPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        collarPts.push([
            Math.sin(a) * 0.086 * S,
            0.038 * S - Math.cos(a) * 0.020 * S,
            L.halfL * 0.64 + Math.cos(a) * 0.074 * S
        ]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.015 * S, 16, 8, { closed: true, profile: 'strap' });
    bodyPivot.add(makeMesh('penguin_neck_collar', collarGeo, matCollar));
    collarGeo.dispose();

    const bellMesh = makeMesh('penguin_collar_bell', new THREE.SphereGeometry(0.021 * S, 10, 8), matGlow, false);
    bellMesh.position.set(0.018 * S, 0.004 * S, L.halfL * 0.64 + 0.084 * S);
    bodyPivot.add(bellMesh);

    if (earOrCollarStyle === 'knitted_scarf') {
        const scarfTailGeo = makeRoundedBox(0.034 * S, 0.078 * S, 0.018 * S, 0.007 * S, 2, 2.2);
        const scarfTail = makeMesh('penguin_scarf_tail', scarfTailGeo, matCollar);
        scarfTail.position.set(-0.038 * S, -0.012 * S, L.halfL * 0.64 + 0.076 * S);
        scarfTail.rotation.set(0.14, 0.18, 0.22);
        bodyPivot.add(scarfTail);
        scarfTailGeo.dispose();
    } else if (earOrCollarStyle === 'bowtie_bell') {
        const bowWingGeo = makeRoundedBox(0.032 * S, 0.024 * S, 0.016 * S, 0.006 * S, 2, 2.2);
        for (const sgn of [-1, 1]) {
            const wing = makeMesh(`penguin_bowtie_${sgn > 0 ? 'l' : 'r'}`, bowWingGeo, matCollar);
            wing.position.set(sgn * 0.022 * S, 0.016 * S, L.halfL * 0.64 + 0.082 * S);
            wing.rotation.z = -sgn * 0.18;
            bodyPivot.add(wing);
        }
        bowWingGeo.dispose();
    }

    // 6. Optional Explorer Fish-Satchel & Asymmetrical Earphone Earmuffs (`hasAccessory` structure knob)
    if (L.hasAccessory) {
        const packBodyGeo = makeRoundedBox(0.096 * S, 0.068 * S, 0.086 * S, 0.018 * S, 2, 2.3);
        const packMesh = markNamedPart(makeMesh('penguin_explorer_pack', packBodyGeo, matPack));
        packMesh.position.set(0, sMid.topY + 0.016 * S, -0.018 * S);
        bodyPivot.add(packMesh);
        packBodyGeo.dispose();

        const flapGeo = makeRoundedBox(0.088 * S, 0.022 * S, 0.078 * S, 0.008 * S, 2, 2.2);
        const flapMesh = makeMesh('penguin_pack_flap', flapGeo, matCollar);
        flapMesh.position.set(0, 0.028 * S, 0.004 * S);
        packMesh.add(flapMesh);
        flapGeo.dispose();

        const buckleGeo = makeRoundedBox(0.022 * S, 0.020 * S, 0.012 * S, 0.004 * S, 2, 2.1);
        const buckleMesh = makeMesh('penguin_pack_buckle', buckleGeo, matHardware);
        buckleMesh.position.set(0, 0.012 * S, -0.042 * S);
        packMesh.add(buckleMesh);
        buckleGeo.dispose();

        // Asymmetrical golden fish snack peeking from the right side pocket
        const fishSnackGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 0.65, scaleY: 1.45, scaleZ: 0.82 });
        const fishSnack = makeMesh('penguin_pack_fish_charm', fishSnackGeo, matGlow, false);
        fishSnack.position.set(-0.052 * S, 0.010 * S, -0.006 * S);
        fishSnack.rotation.z = 0.32;
        packMesh.add(fishSnack);
        fishSnackGeo.dispose();

        mountSurfaceDecal('penguin_pack_badge', packMesh, badgeDecalMat, [0.044 * S, 0.044 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // 7. Four Stubby Waddling Flipper-Feet & Paws (`quadruped_creature` contract)
    const pawGeo = makeRoundedBox(0.058 * S, 0.030 * S, 0.068 * S, 0.014 * S, 2, 2.25);
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.023 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                upperLen: pairLegLen * 0.55,
                lowerLen: pairLegLen * 0.45,
                rTop: 0.035 * S,
                rJoint: 0.029 * S,
                rEnd: 0.025 * S,
                chubbyFlare: 0.22,
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`penguin_webbed_paw_${prefix}${side}`, pawGeo, matBeak);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.011 * S);
            leg.lowerBone.add(paw);
        }
    }
    pawGeo.dispose();

    // 8. Plush Skinned Tail (`tail_pivot -> tail_1..3_bone`)
    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.025 * S, -L.halfL * 0.84], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    });
    const tailRes = makeSkinnedTube(
        'penguin_tail',
        [[0, 0, 0], [0, 0.038 * S, -0.052 * S], [0, 0.078 * S, -0.028 * S]],
        [0.028 * S, 0.034 * S, 0.022 * S],
        matCoat,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-25, 30], y: [-40, 40] }
        });
    }

    // 9. Sockets & Analytical Colliders
    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0.008 * S, 0.024 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('rider_seat', bodyPivot, [0, sMid.topY + 0.020 * S, -0.010 * S], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider(animGroup, {
        name: 'col_penguin_body',
        type: 'capsule',
        parentNode: animGroup,
        layer: 'creature',
        axis: 'z'
    });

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