// Asset: alchemist_clockwork_shiba | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Vinyl chibi Shiba Inu companion with brass alchemist goggles, dorsal potion pack, and articulated wind-up key.
// Rig: quadruped_creature (unified hybrid skeleton, synced facial morphs, spinning wind-up key & energy core).

export const meta = {
    id: 'alchemist_clockwork_shiba',
    name: 'Alchemist Clockwork Shiba Companion',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs', 'clockwork_key_spin', 'alchemist_pack'],
    sceneTags: ['pet', 'shiba', 'alchemist', 'clockwork', 'steampunk', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amber_brass', options: ['amber_brass', 'sesame_copper', 'frost_silver'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.27, min: 0.23, max: 0.31, step: 0.02 },
        alchemyGear: { type: 'select', group: 'structure', default: 'full_pack', options: ['full_pack', 'goggles_only', 'collar_only'] },
        hasWindupKey: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Alchemist Shiba',
            values: { colorway: 'amber_brass', accentColor: '', bodyLength: 0.27, alchemyGear: 'full_pack', hasWindupKey: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Apprentice Pup',
            values: { colorway: 'amber_brass', accentColor: '', bodyLength: 0.23, alchemyGear: 'collar_only', hasWindupKey: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Master Brew Loaf',
            values: { colorway: 'sesame_copper', accentColor: '', bodyLength: 0.31, alchemyGear: 'full_pack', hasWindupKey: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Aether Glow Pup',
            values: { colorway: 'frost_silver', accentColor: '#00E5FF', bodyLength: 0.27, alchemyGear: 'full_pack', hasWindupKey: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Goggled Scout',
            values: { colorway: 'sesame_copper', accentColor: '#FF3B6B', bodyLength: 0.29, alchemyGear: 'goggles_only', hasWindupKey: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['brass_alchemist_potion_rack', 'clockwork_winding_station', 'cozy_alchemist_pet_bed', 'arcane_brass_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        makeConformedSaddlePad, makeSkinnedLimb, makeSkinnedTube,
        makeBeveledExtrude, makeCogPoints, makeTaperedTube, makeLatheProfile,
        makeSmoothBlob, makeRoundedBox, makeCanvasDecal, mountSurfaceDecal,
        snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amber_brass', 'sesame_copper', 'frost_silver'], 'amber_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.23, 0.31, 0.27);
    const alchemyGear = pick(options.alchemyGear, ['full_pack', 'goggles_only', 'collar_only'], 'full_pack');
    const hasWindupKey = options.hasWindupKey !== undefined ? Boolean(options.hasWindupKey) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, alchemyGear, hasWindupKey, nightMode, scale: S });

    const PALETTES = {
        amber_brass: {
            coat: '#E09A58', belly: '#FFF6E5', leather: '#5A3A22', strapTrim: '#7D4F2D',
            brass: '#D4A24C', iron: '#3A414A', cloth: '#C93B4B', glow: '#00E5FF', elixirAlt: '#FF9E2C'
        },
        sesame_copper: {
            coat: '#76553E', belly: '#F4E6D2', leather: '#442B1B', strapTrim: '#6A4428',
            brass: '#C87D4B', iron: '#343A42', cloth: '#2F6FD6', glow: '#FF9E2C', elixirAlt: '#FF3B6B'
        },
        frost_silver: {
            coat: '#DDE7F2', belly: '#FFFFFF', leather: '#2E435A', strapTrim: '#45607D',
            brass: '#B8C4D0', iron: '#434B56', cloth: '#3B8C5A', glow: '#00E5FF', elixirAlt: '#7C4DFF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.amber_brass;
    const glowHex = resolveHex(accentColor, pal.glow);
    const elixirAltHex = resolveHex(accentColor, pal.elixirAlt);

    const L = strictLayout({
        S,
        craniumH: 0.20 * S,
        headLen: 0.206 * S,
        craniumW: 0.232 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.096 * S,
        chestRy: 0.093 * S,
        legLen: 0.104 * S,
        hipY: 0.146 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        hasGoggles: alchemyGear === 'full_pack' || alchemyGear === 'goggles_only',
        hasAlchemyPack: alchemyGear === 'full_pack',
        hasWindupKey
    });

    const matCoat = makeMat('mat_shiba_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matBelly = makeMat('mat_shiba_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matEarInner = makeMat('mat_shiba_ear_inner', 'organic_skin', {
        color: '#F4C6A8', roughness: 0.50, metalness: 0.0
    });
    const matLeather = makeMat('mat_alchemy_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_alchemy_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_clockwork_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_clockwork_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.82
    });
    const matCork = makeMat('mat_vial_cork', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.84, metalness: 0.02, microKind: 'cork'
    });
    const matEye = makeMat('mat_shiba_eye', 'glass_clear', {
        color: '#1A1D24', roughness: 0.07, metalness: 0.10
    });
    const matGlass = makeMat('mat_alchemy_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matCatchlight = makeMat('mat_shiba_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matBlush = makeMat('mat_shiba_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.50, metalness: 0.0
    });
    const matElixirMain = makeMat('mat_elixir_main', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matElixirAlt = makeMat('mat_elixir_alt', 'emissive_core', {
        color: elixirAltHex, roughness: 0.14, metalness: 0.08,
        emissive: elixirAltHex, emissiveIntensity: nightMode ? 1.30 : 0.22,
        dayEmissive: elixirAltHex, dayEmissiveIntensity: 0.22,
        nightEmissive: elixirAltHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });
    const matGaugeDial = makeCanvasDecal('mat_pressure_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#F7EFE1';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3A414A';
        ctx.lineWidth = w * 0.04;
        ctx.stroke();
        for (let i = 0; i < 9; i++) {
            const a = (-0.75 + (i / 8) * 1.5) * Math.PI;
            const r0 = rad * 0.68;
            const r1 = rad * 0.88;
            ctx.strokeStyle = i >= 6 ? '#C93B4B' : '#3A414A';
            ctx.lineWidth = w * 0.028;
            ctx.beginPath();
            ctx.moveTo(cx + Math.sin(a) * r0, cy - Math.cos(a) * r0);
            ctx.lineTo(cx + Math.sin(a) * r1, cy - Math.cos(a) * r1);
            ctx.stroke();
        }
        ctx.fillStyle = '#5A3A22';
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('AETHER', cx, cy + rad * 0.52, rad * 1.2);
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.036;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rad * 0.54, cy - rad * 0.36);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.11, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.25, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amber_brass;
        const gMain = rHex(applied.accentColor, p.glow);
        const gAlt = rHex(applied.accentColor, p.elixirAlt);
        if (matByName.mat_shiba_coat) matByName.mat_shiba_coat.color.set(p.coat);
        if (matByName.mat_shiba_belly) matByName.mat_shiba_belly.color.set(p.belly);
        if (matByName.mat_alchemy_leather) matByName.mat_alchemy_leather.color.set(p.leather);
        if (matByName.mat_alchemy_cloth) matByName.mat_alchemy_cloth.color.set(p.cloth);
        if (matByName.mat_clockwork_brass) matByName.mat_clockwork_brass.color.set(p.brass);
        if (matByName.mat_clockwork_iron) matByName.mat_clockwork_iron.color.set(p.iron);
        if (matByName.mat_elixir_main) {
            matByName.mat_elixir_main.color.set(gMain);
            setDayEmissive(matByName.mat_elixir_main, gMain, 0.28);
            setNightEmissive(matByName.mat_elixir_main, gMain, 1.45);
        }
        if (matByName.mat_elixir_alt) {
            matByName.mat_elixir_alt.color.set(gAlt);
            setDayEmissive(matByName.mat_elixir_alt, gAlt, 0.22);
            setNightEmissive(matByName.mat_elixir_alt, gAlt, 1.30);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 0.98, 0.014 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoGeo = torsoSpec.makeTorsoGeo();
    bodyPivot.add(markNamedPart(makeMesh('shiba_torso', torsoGeo, matCoat)));
    torsoGeo.dispose();

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.36, L.torsoLen * 0.62, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.85 });
    const bellyPatch = makeMesh('shiba_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const saddleBlanketGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.44, L.halfL * 0.34, {
        spanAngleDeg: 112, thickness: 0.0028 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('alchemist_saddle_cloth', saddleBlanketGeo, matCloth));
    saddleBlanketGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.48, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.058 * S, 0.030 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.11, snoutProtrude: 0.10, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('shiba_head', headGeo, matCoat));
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
        const eyeM = makeMesh(`shiba_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`shiba_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.24, rEye * 0.28, rEye * 0.42);
        const clB = makeMesh(`shiba_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.24, -rEye * 0.22, rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose();
    clBigGeo.dispose();
    clSmallGeo.dispose();

    const browDotGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.15, scaleY: 0.85, scaleZ: 0.42 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const browDot = makeMesh(`shiba_brow_dot_${side}`, browDotGeo, matBelly, false);
        browDot.userData.aoOccluder = false;
        snapToSurface(browDot, headMesh, { parent: headPivot, azimuthDeg: sgn * 20, elevationDeg: 14, normalOffset: -0.001 * S });
    }
    browDotGeo.dispose();

    const noseGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.25, scaleY: 0.85, scaleZ: 0.78 });
    const noseMesh = makeMesh('shiba_nose', noseGeo, matEye, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.16, scaleY: 0.88, scaleZ: 0.78 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`shiba_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`shiba_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 40, elevationDeg: -18, normalOffset: -0.001 * S });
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

    const earOuterGeo = makeBeveledExtrude([[-0.036 * S, 0], [0.036 * S, 0], [0, 0.096 * S]], 0.024 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.016 * S });
    const earInnerGeo = makeBeveledExtrude([[-0.018 * S, 0.014 * S], [0.018 * S, 0.014 * S], [0, 0.068 * S]], 0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.008 * S });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.068 * S, 0.068 * S, 0.008 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 20], z: [-25, 25] }
        });
        const tiltZ = side === 'l' ? 0.38 : -0.18;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.08, 0, tiltZ], [0, 0, 0], { isPreview: false });
        const earOuter = makeMesh(`shiba_ear_${side}`, earOuterGeo, matCoat);
        earOuter.position.set(0, -0.014 * S, 0);
        earOff.add(earOuter);
        const earInner = makeMesh(`shiba_ear_inner_${side}`, earInnerGeo, matEarInner, false);
        earInner.position.set(0, -0.012 * S, 0.012 * S);
        earOff.add(earInner);
        if (side === 'r') {
            const cuffGeo = new THREE.TorusGeometry(0.014 * S, 0.0038 * S, 6, 12);
            const earCuff = makeMesh('shiba_ear_brass_cuff', cuffGeo, matBrass);
            earCuff.position.set(-0.018 * S, 0.044 * S, 0.002 * S);
            earCuff.rotation.set(0.2, 0.6, 0.45);
            earOff.add(earCuff);
            cuffGeo.dispose();
        }
    }
    earOuterGeo.dispose();
    earInnerGeo.dispose();

    if (L.hasGoggles) {
        const strapPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            strapPts.push([
                Math.sin(a) * (L.craniumW * 0.505),
                0.036 * S + Math.cos(a) * 0.018 * S,
                Math.cos(a) * (L.headLen * 0.475) + 0.004 * S
            ]);
        }
        const strapGeo = makeTaperedTube(strapPts, 0.010 * S, 20, 8, { closed: true, profile: 'strap' });
        headPivot.add(markNamedPart(makeMesh('goggle_leather_strap', strapGeo, matLeather)));
        strapGeo.dispose();

        const rLens = 0.030 * S;
        const rimGeo = makeLatheProfile([
            [0, -0.010 * S], [rLens * 1.14, -0.010 * S], [rLens * 1.18, 0.014 * S],
            [rLens * 0.88, 0.016 * S], [rLens * 0.84, 0.002 * S], [0, 0.002 * S]
        ], 14);
        rimGeo.rotateX(Math.PI * 0.5);
        const lensGeo = makeLatheProfile([
            [0, 0], [rLens * 0.86, 0.002 * S], [rLens * 0.55, 0.010 * S], [0, 0.013 * S]
        ], 12);
        lensGeo.rotateX(Math.PI * 0.5);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const goggleHousing = makeMesh(`alchemist_goggle_rim_${side}`, rimGeo, matBrass);
            goggleHousing.position.set(sgn * 0.044 * S, 0.056 * S, L.headLen * 0.445);
            goggleHousing.rotation.set(-0.28, sgn * 0.24, 0);
            headPivot.add(goggleHousing);

            const lensMesh = makeMesh(`alchemist_goggle_lens_${side}`, lensGeo, matGlass, false);
            lensMesh.position.set(0, 0, 0.006 * S);
            goggleHousing.add(lensMesh);

            if (side === 'l') {
                const loupeGeo = makeLatheProfile([
                    [0, -0.006 * S], [rLens * 0.68, -0.006 * S], [rLens * 0.72, 0.008 * S],
                    [rLens * 0.52, 0.009 * S], [0, 0.003 * S]
                ], 12);
                loupeGeo.rotateX(Math.PI * 0.5);
                const loupe = makeMesh('alchemist_goggle_loupe', loupeGeo, matIron);
                loupe.position.set(rLens * 0.64, rLens * 0.36, 0.012 * S);
                loupe.rotation.set(0.12, 0.22, -0.45);
                goggleHousing.add(loupe);
                loupeGeo.dispose();
            }
        }
        rimGeo.dispose();
        lensGeo.dispose();

        const bridgeGeo = makeRoundedBox(0.032 * S, 0.010 * S, 0.012 * S, 0.003 * S, 2, 2.2);
        const bridge = makeMesh('alchemist_goggle_bridge', bridgeGeo, matBrass);
        bridge.position.set(0, 0.058 * S, L.headLen * 0.475);
        bridge.rotation.x = -0.24;
        headPivot.add(bridge);
        bridgeGeo.dispose();
    }

    const collarPts = [];
    for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        collarPts.push([
            Math.sin(a) * 0.084 * S,
            0.040 * S - Math.cos(a) * 0.020 * S,
            L.halfL * 0.64 + Math.cos(a) * 0.074 * S
        ]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.014 * S, 18, 8, { closed: true, profile: 'strap' });
    bodyPivot.add(markNamedPart(makeMesh('alchemist_collar', collarGeo, matLeather)));
    collarGeo.dispose();

    const claspGeo = makeRoundedBox(0.028 * S, 0.022 * S, 0.014 * S, 0.004 * S, 2, 2.2);
    const collarClasp = makeMesh('collar_brass_clasp', claspGeo, matBrass);
    collarClasp.position.set(0.014 * S, 0.018 * S, L.halfL * 0.64 + 0.076 * S);
    collarClasp.rotation.y = 0.16;
    bodyPivot.add(collarClasp);
    claspGeo.dispose();

    const corePivot = markNamedPart(makeBonePivot('core_pivot', bodyPivot, [0.014 * S, -0.004 * S, L.halfL * 0.64 + 0.084 * S], {
        role: 'energy_core', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-20, 20], z: [-25, 25] }
    }));
    const pendantBezelGeo = makeLatheProfile([
        [0, -0.018 * S], [0.017 * S, -0.014 * S], [0.020 * S, 0.004 * S], [0.013 * S, 0.018 * S], [0, 0.020 * S]
    ], 10);
    corePivot.add(makeMesh('pendant_brass_cage', pendantBezelGeo, matBrass));
    pendantBezelGeo.dispose();
    const pendantCoreGeo = makeSmoothBlob(0.014 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0 });
    corePivot.add(makeMesh('pendant_aether_core', pendantCoreGeo, matElixirMain, false));
    pendantCoreGeo.dispose();

    if (L.hasAlchemyPack) {
        for (const zFrac of [-0.24, 0.16]) {
            const zS = L.halfL * zFrac;
            const sStr = torsoSpec.evalAtZ(zS);
            const gPts = [];
            for (let i = 0; i < 14; i++) {
                const a = (i / 14) * Math.PI * 2;
                gPts.push([Math.sin(a) * (sStr.rx + 0.004 * S), sStr.cy + Math.cos(a) * (sStr.ry + 0.004 * S), zS]);
            }
            const gGeo = makeTaperedTube(gPts, 0.008 * S, 18, 6, { closed: true, profile: 'strap' });
            bodyPivot.add(makeMesh(`harness_girth_${zFrac > 0 ? 'f' : 'r'}`, gGeo, matLeather));
            gGeo.dispose();
        }

        const packRackGeo = makeRoundedBox(0.115 * S, 0.026 * S, 0.105 * S, 0.008 * S, 2, 2.3);
        const packRack = markNamedPart(makeMesh('alchemist_dorsal_rack', packRackGeo, matBrass));
        packRack.position.set(0, sMid.topY + 0.005 * S, -0.008 * S);
        bodyPivot.add(packRack);
        packRackGeo.dispose();

        const rVial = 0.020 * S;
        const vialGlassGeo = makeLatheProfile([
            [0, 0], [rVial * 0.72, 0.004 * S], [rVial, 0.020 * S], [rVial * 0.92, 0.042 * S],
            [rVial * 0.44, 0.056 * S], [rVial * 0.44, 0.072 * S], [rVial * 0.56, 0.076 * S], [0, 0.076 * S]
        ], 12);
        const vialLiquidGeo = makeLatheProfile([
            [0, 0.004 * S], [rVial * 0.62, 0.007 * S], [rVial * 0.84, 0.020 * S],
            [rVial * 0.76, 0.039 * S], [0, 0.041 * S]
        ], 10);
        const corkGeo = makeLatheProfile([
            [0, 0], [rVial * 0.38, 0], [rVial * 0.46, 0.016 * S], [0, 0.016 * S]
        ], 8);
        const neckRingGeo = new THREE.TorusGeometry(rVial * 0.52, 0.0032 * S, 6, 10);
        neckRingGeo.rotateX(Math.PI * 0.5);

        const vialSpecs = [
            { tag: 'front', z: 0.026 * S, matLiq: matElixirMain, tiltZ: -0.34 },
            { tag: 'rear', z: -0.024 * S, matLiq: matElixirAlt, tiltZ: -0.40 }
        ];
        for (const vs of vialSpecs) {
            const sV = torsoSpec.evalAtZ(vs.z);
            const vialHolder = new THREE.Group();
            vialHolder.name = `potion_vial_${vs.tag}_group`;
            vialHolder.position.set(sV.rx * 0.86, sV.cy + sV.ry * 0.34, vs.z);
            vialHolder.rotation.set(0.08, 0, vs.tiltZ);
            bodyPivot.add(vialHolder);

            vialHolder.add(makeMesh(`potion_vial_liquid_${vs.tag}`, vialLiquidGeo, vs.matLiq, false));
            vialHolder.add(makeMesh(`potion_vial_glass_${vs.tag}`, vialGlassGeo, matGlass, false));
            const cork = makeMesh(`potion_vial_cork_${vs.tag}`, corkGeo, matCork);
            cork.position.set(0, 0.070 * S, 0);
            vialHolder.add(cork);
            const ring = makeMesh(`potion_vial_ring_${vs.tag}`, neckRingGeo, matBrass);
            ring.position.set(0, 0.062 * S, 0);
            vialHolder.add(ring);
        }
        vialGlassGeo.dispose();
        vialLiquidGeo.dispose();
        corkGeo.dispose();
        neckRingGeo.dispose();

        const rGauge = 0.025 * S;
        const gaugeGeo = makeLatheProfile([
            [0, -0.014 * S], [rGauge, -0.014 * S], [rGauge * 1.06, 0.010 * S], [rGauge * 0.96, 0.014 * S], [0, 0.014 * S]
        ], 14);
        gaugeGeo.rotateZ(Math.PI * 0.5);
        const gaugeMesh = markNamedPart(makeMesh('alchemist_pressure_gauge', gaugeGeo, matBrass));
        gaugeMesh.position.set(-sMid.rx * 0.94, sMid.cy + sMid.ry * 0.42, 0.022 * S);
        bodyPivot.add(gaugeMesh);
        gaugeGeo.dispose();

        mountSurfaceDecal('gauge_dial_decal', gaugeMesh, matGaugeDial, [rGauge * 1.68, rGauge * 1.68], {
            face: '-x', shape: 'circle', surfaceOffset: 0.0045, parent: bodyPivot
        });

        const pipeGeo = makeTaperedTube([
            [-sMid.rx * 0.86, sMid.cy + sMid.ry * 0.55, 0.020 * S],
            [-sMid.rx * 0.96, sMid.cy + sMid.ry * 0.72, -0.008 * S],
            [-sMid.rx * 0.55, sMid.topY + 0.016 * S, -0.032 * S]
        ], 0.0055 * S, 12, 6, { profile: 'round' });
        bodyPivot.add(makeMesh('alchemist_condenser_pipe', pipeGeo, matBrass));
        pipeGeo.dispose();

        const pouchGeo = makeRoundedBox(0.030 * S, 0.048 * S, 0.056 * S, 0.009 * S, 2, 2.3);
        const pouch = makeMesh('alchemist_flank_pouch', pouchGeo, matLeather);
        pouch.position.set(-sMid.rx * 0.92, sMid.cy + sMid.ry * 0.24, -0.034 * S);
        pouch.rotation.z = 0.24;
        bodyPivot.add(pouch);
        pouchGeo.dispose();

        const pouchBuckleGeo = makeRoundedBox(0.008 * S, 0.014 * S, 0.018 * S, 0.002 * S, 2, 2.1);
        const pouchBuckle = makeMesh('alchemist_pouch_buckle', pouchBuckleGeo, matBrass);
        pouchBuckle.position.set(-0.016 * S, 0.004 * S, 0);
        pouch.add(pouchBuckle);
        pouchBuckleGeo.dispose();
    }

    if (L.hasWindupKey) {
        const zKey = -L.halfL * 0.28;
        const sKey = torsoSpec.evalAtZ(zKey);
        const plateGeo = makeLatheProfile([
            [0, -0.008 * S], [0.038 * S, -0.008 * S], [0.036 * S, 0.010 * S], [0, 0.010 * S]
        ], 14);
        const gearPlate = makeMesh('clockwork_gear_housing', plateGeo, matIron);
        gearPlate.position.set(0, sKey.topY + 0.004 * S, zKey);
        bodyPivot.add(gearPlate);
        plateGeo.dispose();

        const cogBigGeo = makeBeveledExtrude(makeCogPoints(10, 0.026 * S, 0.019 * S, 0.45), 0.008 * S, 0.002 * S, { axis: 'y' });
        const cogBig = makeMesh('clockwork_cog_primary', cogBigGeo, matBrass);
        cogBig.position.set(-0.016 * S, sKey.topY + 0.014 * S, zKey - 0.012 * S);
        bodyPivot.add(cogBig);
        cogBigGeo.dispose();

        const cogSmallGeo = makeBeveledExtrude(makeCogPoints(8, 0.018 * S, 0.012 * S, 0.45), 0.008 * S, 0.002 * S, { axis: 'y' });
        const cogSmall = makeMesh('clockwork_cog_secondary', cogSmallGeo, matIron);
        cogSmall.position.set(0.018 * S, sKey.topY + 0.015 * S, zKey + 0.010 * S);
        bodyPivot.add(cogSmall);
        cogSmallGeo.dispose();

        const windupPivot = markNamedPart(makeBonePivot('windup_key_pivot', bodyPivot, [0, sKey.topY + 0.012 * S, zKey], {
            role: 'clockwork_key', kind: 'skinned_bone', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y' }
        }));
        const stemGeo = makeLatheProfile([
            [0, -0.014 * S], [0.011 * S, -0.014 * S], [0.009 * S, 0.056 * S],
            [0.014 * S, 0.064 * S], [0.011 * S, 0.074 * S], [0, 0.074 * S]
        ], 10);
        windupPivot.add(makeMesh('windup_key_stem', stemGeo, matBrass));
        stemGeo.dispose();

        for (const sgn of [-1, 1]) {
            const loopPts = [];
            for (let i = 0; i < 12; i++) {
                const a = (i / 12) * Math.PI * 2;
                loopPts.push([
                    sgn * (0.026 * S + Math.cos(a) * 0.022 * S),
                    0.076 * S + Math.sin(a) * 0.020 * S,
                    0
                ]);
            }
            const loopGeo = makeTaperedTube(loopPts, 0.0068 * S, 16, 8, { closed: true, profile: 'round' });
            windupPivot.add(makeMesh(`windup_key_loop_${sgn > 0 ? 'l' : 'r'}`, loopGeo, matBrass));
            loopGeo.dispose();
        }
        const keyRivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
        const keyRivet = makeMesh('windup_key_rivet', keyRivetGeo, matIron);
        keyRivet.position.set(0, 0.074 * S, 0);
        windupPivot.add(keyRivet);
        keyRivetGeo.dispose();
    }

    const pawGeo = makeRoundedBox(0.056 * S, 0.032 * S, 0.064 * S, 0.014 * S, 2, 2.25);
    const cuffRingGeo = new THREE.TorusGeometry(0.028 * S, 0.005 * S, 6, 12);
    cuffRingGeo.rotateX(Math.PI * 0.5);
    const legPairLens = { f: L.legLen, r: L.legLen };

    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.024 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                upperLen: pairLegLen * 0.55, lowerLen: pairLegLen * 0.45,
                rTop: 0.034 * S, rJoint: 0.028 * S, rEnd: 0.024 * S, chubbyFlare: 0.20, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const paw = makeMesh(`shiba_paw_${prefix}${side}`, pawGeo, matBelly);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.010 * S);
            leg.lowerBone.add(paw);

            if (prefix === 'f') {
                const band = makeMesh(`clockwork_ankle_band_${side}`, cuffRingGeo, side === 'l' ? matBrass : matLeather);
                band.position.set(leg.endLocalPos[0], leg.endLocalPos[1] + 0.012 * S, leg.endLocalPos[2]);
                leg.lowerBone.add(band);
            }
        }
    }
    pawGeo.dispose();
    cuffRingGeo.dispose();

    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.032 * S, -L.halfL * 0.84], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    }));
    const tailRes = makeSkinnedTube('shiba_tail', [
        [0, 0, 0],
        [0, 0.056 * S, -0.058 * S],
        [0, 0.118 * S, -0.026 * S],
        [0, 0.124 * S, 0.022 * S]
    ], [0.026 * S, 0.036 * S, 0.032 * S, 0.022 * S], matCoat, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }
    const tailTipGeo = makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.0, scaleY: 1.0, scaleZ: 1.1 });
    const tailTip = makeMesh('shiba_tail_cream_tip', tailTipGeo, matBelly);
    tailTip.position.set(tailRes.tipLocalPos[0], tailRes.tipLocalPos[1], tailRes.tipLocalPos[2]);
    tailRes.tipBone.add(tailTip);
    tailTipGeo.dispose();

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -0.035 * S, L.headLen * 0.52], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('pack_slot', bodyPivot, [0, sMid.topY + 0.024 * S, -0.008 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_shiba_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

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