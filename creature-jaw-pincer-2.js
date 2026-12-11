// Asset: creature_jaw_pincer | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Vinyl-chibi armored jaw-pincer beetle creature with articulated mandibles, 6 skinned legs, and glowing tail bulb.

export const meta = {
    id: 'creature_jaw_pincer',
    name: 'Creature Jaw Pincer',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['crawler_creature', 'articulated_mandibles', 'multiped_gait'],
    sceneTags: ['creature', 'pincer', 'jaw', 'beetle', 'insect', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_stag', options: ['emerald_stag', 'obsidian_ember', 'amber_dune'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pincerScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 },
        pincerSpread: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.05 },
        hasDorsalSpines: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Emerald Stag',
            values: { colorway: 'emerald_stag', accentColor: '', pincerScale: 1.0, pincerSpread: 0.25, hasDorsalSpines: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Dune Larva',
            values: { colorway: 'amber_dune', accentColor: '', pincerScale: 0.80, pincerSpread: 0.10, hasDorsalSpines: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Titan Mandible',
            values: { colorway: 'obsidian_ember', accentColor: '', pincerScale: 1.30, pincerSpread: 0.65, hasDorsalSpines: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Bioluminescent Hunter',
            values: { colorway: 'obsidian_ember', accentColor: '#00E5FF', pincerScale: 1.15, pincerSpread: 0.85, hasDorsalSpines: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Smooth Carapace',
            values: { colorway: 'amber_dune', accentColor: '#FF9E2C', pincerScale: 1.10, pincerSpread: 0.45, hasDorsalSpines: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['forest_beetle_larva', 'mossy_hollow_log', 'glow_spore_cluster', 'chitin_shield_buckler'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeConformedSaddlePad,
        makeCurvedPatch, makeSkinnedLimb, makeConformedLimbCuff, buildCreatureTail,
        makeTaperedTube, makeBeveledExtrude, makeSmoothBlob, makeRoundedBox,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_stag', 'obsidian_ember', 'amber_dune'], 'emerald_stag');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pincerScale = clamp(options.pincerScale, 0.75, 1.35, 1.0);
    const pincerSpread = clamp(options.pincerSpread, 0.0, 1.0, 0.25);
    const hasDorsalSpines = options.hasDorsalSpines !== undefined ? Boolean(options.hasDorsalSpines) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, pincerScale, pincerSpread, hasDorsalSpines, nightMode, scale: S });

    const PALETTES = {
        emerald_stag: { primary: '#2E6F40', trim: '#1E3A2A', belly: '#D8CFAF', horn: '#3D2B24', glow: '#56FF9E', sigil: '#D4A24C' },
        obsidian_ember: { primary: '#3A414A', trim: '#22272E', belly: '#8C7A6B', horn: '#4A2C2A', glow: '#FF7B2C', sigil: '#FF9E2C' },
        amber_dune: { primary: '#B86B32', trim: '#5A3A22', belly: '#F2E4C8', horn: '#472B18', glow: '#00E5FF', sigil: '#FFF6E5' }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_stag;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        pincerScale,
        pincerSpread,
        torsoLen: 0.44 * S,
        halfL: 0.22 * S,
        chestRx: 0.145 * S,
        chestRy: 0.115 * S,
        hipY: 0.195 * S,
        headLen: 0.165 * S,
        craniumW: 0.195 * S,
        craniumH: 0.135 * S,
        pincerLen: 0.27 * S * pincerScale,
        pincerBaseX: 0.068 * S,
        frontZ: 0.135 * S,
        midZ: 0.005 * S,
        rearZ: -0.125 * S,
        footPadH: 0.022 * S
    });

    const matChitin = makeMat('mat_chitin_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.36, metalness: 0.14, hdrMetalness: 0.28,
        microKind: 'scales', aoShadowTint: 'plum_vinyl', airbrushGradient: 0.08
    });
    const matTrim = makeMat('mat_chitin_dark', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.10, microKind: 'hide_wrinkle'
    });
    const matBelly = makeMat('mat_belly_plate', 'organic_skin', {
        color: pal.belly, roughness: 0.72, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matHorn = makeMat('mat_pincer_horn', 'stone_mineral', {
        color: pal.horn, roughness: 0.44, metalness: 0.08, microKind: 'horn_bone'
    });
    const matBrass = makeMat('mat_brass_ring', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matEye = makeMat('mat_eye_gloss', 'glass_clear', {
        color: '#141820', roughness: 0.08, metalness: 0.18
    });
    const matCatchlight = makeMat('mat_eye_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matGlow = makeMat('mat_bio_glow', 'emissive_core', {
        color: glowHex, roughness: 0.22, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matSigil = makeCanvasDecal('mat_carapace_sigil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.sigil;
        ctx.fillStyle = pal.sigil;
        ctx.lineWidth = w * 0.045;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (let i = 0; i < 2; i++) {
            const yOff = h * (0.28 + i * 0.26);
            ctx.beginPath();
            ctx.moveTo(w * 0.22, yOff + h * 0.14);
            ctx.lineTo(w * 0.50, yOff);
            ctx.lineTo(w * 0.78, yOff + h * 0.14);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.78, w * 0.06, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, roughness: 0.42, metalness: 0.25, alphaTest: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_stag;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chitin_primary) matByName.mat_chitin_primary.color.set(p.primary);
        if (matByName.mat_chitin_dark) matByName.mat_chitin_dark.color.set(p.trim);
        if (matByName.mat_belly_plate) matByName.mat_belly_plate.color.set(p.belly);
        if (matByName.mat_pincer_horn) matByName.mat_pincer_horn.color.set(p.horn);
        if (matByName.mat_bio_glow) {
            matByName.mat_bio_glow.color.set(g);
            setDayEmissive(matByName.mat_bio_glow, g, 0.22);
            setNightEmissive(matByName.mat_bio_glow, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 15], y: [-28, 28], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.94, 0.90, 0.016 * S, {
        dorsalRidge: 0.012 * S, sternalKeel: 0.004 * S, bellyFlat: 0.14
    });
    const torsoMesh = markNamedPart(makeMesh('creature_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 14, radialSeg: 12 }), matTrim));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.78);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.78);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.38, L.torsoLen * 0.68, 0.010 * S, 1 / (sMid.rx * 1.04), 0, { segX: 6, segY: 3, oval: 0.86 });
    const bellyMesh = makeMesh('creature_belly_patch', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.003 * S, 0);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    const pronotumGeo = makeConformedSaddlePad(torsoSpec, L.halfL * 0.08, L.halfL * 0.78, {
        segZ: 7, segA: 10, spanAngleDeg: 132, thickness: 0.016 * S, clearance: 0.004 * S
    });
    const pronotumMesh = markNamedPart(makeMesh('carapace_pronotum', pronotumGeo, matChitin));
    bodyPivot.add(pronotumMesh);
    pronotumGeo.dispose();

    const abdomenShellGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.76, L.halfL * 0.02, {
        segZ: 8, segA: 10, spanAngleDeg: 142, thickness: 0.014 * S, clearance: 0.004 * S
    });
    const abdomenShellMesh = markNamedPart(makeMesh('carapace_abdomen', abdomenShellGeo, matChitin));
    bodyPivot.add(abdomenShellMesh);
    abdomenShellGeo.dispose();

    const seamPts = [
        [0, sRear.topY + 0.018 * S, -L.halfL * 0.72],
        [0, sMid.topY + 0.022 * S, 0],
        [0, sFront.topY + 0.018 * S, L.halfL * 0.72]
    ];
    const seamGeo = makeTaperedTube(seamPts, [0.008 * S, 0.011 * S, 0.009 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
    bodyPivot.add(makeMesh('carapace_center_seam', seamGeo, matTrim));
    seamGeo.dispose();

    mountSurfaceDecal('carapace_sigil_decal', pronotumMesh, matSigil, [L.chestRx * 0.92, L.torsoLen * 0.24], {
        face: '+y', shape: 'rect', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: bodyPivot
    });

    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 7, 5);
    for (const [idx, zPos] of [-L.halfL * 0.42, -L.halfL * 0.14, L.halfL * 0.36].entries()) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const frame = torsoSpec.evalSurfaceFrameAt(zPos, sgn * 0.72, 0.016 * S);
            const stud = makeMesh(`carapace_stud_${side}_${idx}`, rivetGeo, matBrass, false);
            stud.position.set(frame.pos[0], frame.pos[1], frame.pos[2]);
            bodyPivot.add(stud);
        }
    }
    rivetGeo.dispose();

    if (hasDorsalSpines) {
        const spineGeo = makeBeveledExtrude([[-0.014 * S, 0], [0.018 * S, 0], [-0.006 * S, 0.052 * S]], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S });
        for (const [idx, zFrac] of [-0.48, -0.18, 0.36].entries()) {
            const zSpine = L.halfL * zFrac;
            const sl = torsoSpec.evalAtZ(zSpine);
            const spine = makeMesh(`dorsal_spine_${idx}`, spineGeo, matHorn);
            spine.position.set(0, sl.topY + 0.010 * S, zSpine);
            spine.rotation.set(-0.22 + (rand() - 0.5) * 0.06, 0, (rand() - 0.5) * 0.05);
            bodyPivot.add(spine);
        }
        spineGeo.dispose();

        const crysFrame = torsoSpec.evalSurfaceFrameAt(-L.halfL * 0.38, -0.58, 0.012 * S);
        const crysGeo = makeBeveledExtrude([[-0.014 * S, 0], [0.014 * S, 0], [0.005 * S, 0.044 * S], [-0.008 * S, 0.036 * S]], 0.016 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S });
        const asymCrystal = makeMesh('carapace_spore_cluster_r', crysGeo, matGlow, false);
        asymCrystal.position.set(crysFrame.pos[0], crysFrame.pos[1], crysFrame.pos[2]);
        asymCrystal.rotation.set(0.18, -0.35, -0.42);
        bodyPivot.add(asymCrystal);
        crysGeo.dispose();
    }

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.10, L.halfL * 0.78], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-28, 28], z: [-14, 14] }
    });
    const collarGeo = makeRoundedBox(L.craniumW * 0.86, L.craniumH * 0.76, 0.068 * S, 0.022 * S, 2, 2.3);
    const collarMesh = makeMesh('neck_chitin_collar', collarGeo, matTrim);
    collarMesh.position.set(0, 0, 0.014 * S);
    neckPivot.add(collarMesh);
    collarGeo.dispose();

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.008 * S, 0.048 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-38, 38], z: [-18, 18] }
    }));

    const headGeo = makeCreatureHeadLoft({
        headProfile: 'arthropod_insect',
        headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: L.craniumW * 0.72, snoutH: L.craniumH * 0.62,
        snoutDrop: 0.014 * S, browRidge: 0.014 * S, cheekboneFlare: 0.012 * S,
        tubularSeg: 12, radialSeg: 12
    });
    const headMesh = markNamedPart(makeMesh('creature_head', headGeo, matChitin));
    headPivot.add(headMesh);
    headGeo.dispose();

    const browGeo = makeRoundedBox(L.craniumW * 0.78, 0.026 * S, 0.072 * S, 0.010 * S, 2, 2.2);
    const browMesh = makeMesh('head_brow_plate', browGeo, matTrim);
    browMesh.position.set(0, L.craniumH * 0.34, L.headLen * 0.34);
    browMesh.rotation.x = 0.24;
    headPivot.add(browMesh);
    browGeo.dispose();

    if (hasDorsalSpines) {
        const browHornGeo = makeTaperedTube([[0, 0, 0], [-0.012 * S, 0.026 * S, 0.032 * S], [-0.018 * S, 0.048 * S, 0.056 * S]], [0.016 * S, 0.011 * S, 0.004 * S], 8, 6);
        const browHornR = makeMesh('head_asym_horn_r', browHornGeo, matHorn);
        browHornR.position.set(-0.026 * S, L.craniumH * 0.36, L.headLen * 0.36);
        headPivot.add(browHornR);
        browHornGeo.dispose();
    }

    const rEye = 0.028 * S;
    const eyeGeo = new THREE.SphereGeometry(rEye, 10, 8);
    eyeGeo.scale(0.88, 1.04, 1.12);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.25, 7, 5);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.13, 6, 5);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`creature_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`creature_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(sgn * rEye * 0.20, rEye * 0.30, rEye * 0.72);
        const clB = makeMesh(`creature_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(-sgn * rEye * 0.18, -rEye * 0.18, rEye * 0.78);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 48, elevationDeg: 10, normalOffset: -rEye * 0.22 });
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const antPts = [
            [sgn * 0.036 * S, L.craniumH * 0.24, L.headLen * 0.42],
            [sgn * 0.088 * S, L.craniumH * 0.44, L.headLen * 0.62],
            [sgn * 0.132 * S, L.craniumH * 0.30, L.headLen * 0.78]
        ];
        const antGeo = makeTaperedTube(antPts, [0.008 * S, 0.006 * S, 0.004 * S], 8, 6);
        headPivot.add(makeMesh(`head_antenna_${side}`, antGeo, matTrim));
        antGeo.dispose();
    }

    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -L.craniumH * 0.24, L.headLen * 0.26], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 32] }
    }));
    const labiumGeo = makeRoundedBox(L.craniumW * 0.48, 0.026 * S, 0.068 * S, 0.010 * S, 2, 2.2);
    const labiumMesh = makeMesh('jaw_lower_labium', labiumGeo, matTrim);
    labiumMesh.position.set(0, -0.006 * S, 0.028 * S);
    jawPivot.add(labiumMesh);
    labiumGeo.dispose();

    const palpGeo = makeTaperedTube([[0, 0, 0], [0, -0.006 * S, 0.028 * S], [0, -0.002 * S, 0.052 * S]], [0.007 * S, 0.006 * S, 0.004 * S], 6, 5);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const palp = makeMesh(`jaw_palp_${side}`, palpGeo, matHorn);
        palp.position.set(sgn * 0.028 * S, -0.006 * S, 0.042 * S);
        palp.rotation.y = -sgn * 0.22;
        jawPivot.add(palp);
    }
    palpGeo.dispose();

    const spreadRad = (pincerSpread - 0.25) * 0.46;
    const condyleGeo = makeRoundedBox(0.052 * S, 0.048 * S, 0.054 * S, 0.016 * S, 2, 2.3);
    const toothGeo = makeBeveledExtrude([[-0.012 * S, 0], [0.012 * S, 0], [0, 0.032 * S * pincerScale]], 0.014 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.003 * S });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pincerPivot = markNamedPart(makeBonePivot(`jaw_pincer_${side}_pivot`, headPivot, [sgn * L.pincerBaseX, -L.craniumH * 0.08, L.headLen * 0.62], {
            role: 'mandible_pincer', kind: 'skinned_bone', order: 'XYZ', axes: ['y'],
            limitsDeg: side === 'l' ? { y: [-24, 34] } : { y: [-34, 24] }
        }));
        const pincerOff = makeBoneOffset(pincerPivot, `jaw_pincer_${side}_off`, [0, sgn * spreadRad, 0], [0, 0, 0], { isPreview: true });

        const condyle = makeMesh(`pincer_condyle_${side}`, condyleGeo, matTrim);
        condyle.position.set(-sgn * 0.008 * S, 0, -0.006 * S);
        pincerOff.add(condyle);

        const pLen = L.pincerLen;
        const armPts = [
            [0, 0, -0.014 * S],
            [sgn * 0.064 * S * pincerScale, 0.008 * S, pLen * 0.34],
            [sgn * 0.072 * S * pincerScale, 0.014 * S, pLen * 0.68],
            [sgn * 0.018 * S * pincerScale, 0.006 * S, pLen * 0.94],
            [-sgn * 0.012 * S * pincerScale, 0.002 * S, pLen]
        ];
        const armRadii = [0.028 * S, 0.025 * S * pincerScale, 0.020 * S * pincerScale, 0.012 * S * pincerScale, 0.004 * S];
        const armGeo = makeTaperedTube(armPts, armRadii, 12, 8, { profile: 'blade_lock', aspect: 0.72, normalHint: [0, 1, 0] });
        pincerOff.add(markNamedPart(makeMesh(`pincer_blade_${side}`, armGeo, matHorn)));
        armGeo.dispose();

        const veinPts = [
            [sgn * 0.048 * S * pincerScale, 0.016 * S, pLen * 0.24],
            [sgn * 0.068 * S * pincerScale, 0.022 * S, pLen * 0.56],
            [sgn * 0.036 * S * pincerScale, 0.016 * S, pLen * 0.80]
        ];
        const veinGeo = makeTaperedTube(veinPts, [0.006 * S, 0.007 * S, 0.004 * S], 8, 6);
        pincerOff.add(makeMesh(`pincer_glow_vein_${side}`, veinGeo, matGlow, false));
        veinGeo.dispose();

        const tooth1 = makeMesh(`pincer_tooth_inner1_${side}`, toothGeo, matHorn);
        tooth1.position.set(sgn * 0.050 * S * pincerScale, 0.008 * S, pLen * 0.42);
        tooth1.rotation.y = -sgn * Math.PI * 0.48;
        pincerOff.add(tooth1);

        const tooth2 = makeMesh(`pincer_tooth_inner2_${side}`, toothGeo, matHorn);
        tooth2.position.set(sgn * 0.048 * S * pincerScale, 0.010 * S, pLen * 0.68);
        tooth2.rotation.y = -sgn * Math.PI * 0.36;
        tooth2.scale.set(0.82, 0.82, 0.82);
        pincerOff.add(tooth2);

        if (side === 'l') {
            const bandPts = [];
            for (let i = 0; i < 10; i++) {
                const a = (i / 10) * Math.PI * 2;
                bandPts.push([
                    0.064 * S * pincerScale + Math.cos(a) * 0.027 * S * pincerScale,
                    0.008 * S + Math.sin(a) * 0.021 * S * pincerScale,
                    pLen * 0.34
                ]);
            }
            const bandGeo = makeTaperedTube(bandPts, 0.0075 * S, 10, 6, { closed: true, profile: 'strap' });
            pincerOff.add(makeMesh('pincer_asym_brass_band_l', bandGeo, matBrass));
            bandGeo.dispose();
        }
    }
    condyleGeo.dispose();
    toothGeo.dispose();

    const footGeo = makeBeveledExtrude([[-0.018 * S, 0], [0.018 * S, 0], [0.010 * S, 0.044 * S], [-0.010 * S, 0.044 * S]], 0.018 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.006 * S });
    const legSpecs = [
        { idx: 1, zPos: L.frontZ, restXDeg: -10, lowerXDeg: 14, restZDeg: 22 },
        { idx: 2, zPos: L.midZ, restXDeg: 0, lowerXDeg: 12, restZDeg: 26 },
        { idx: 3, zPos: L.rearZ, restXDeg: 12, lowerXDeg: -14, restZDeg: 22 }
    ];
    const legLens = [];
    for (const cfg of legSpecs) {
        const sLeg = torsoSpec.evalAtZ(cfg.zPos);
        const originY = sLeg.cy - sLeg.ry * 0.24;
        const rX = (cfg.restXDeg * Math.PI) / 180;
        const lX = (cfg.lowerXDeg * Math.PI) / 180;
        const rZ = (cfg.restZDeg * Math.PI) / 180;
        const cosFactor = (0.52 * Math.cos(rX) + 0.48 * Math.cos(rX + lX)) * Math.cos(rZ);
        const pairLegLen = Math.max(0.08 * S, (L.hipY + originY - L.footPadH) / Math.max(0.55, cosFactor));
        legLens.push(pairLegLen);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${side}${cfg.idx}`, matTrim, {
                upperLen: pairLegLen * 0.52,
                lowerLen: pairLegLen * 0.48,
                rTop: 0.028 * S,
                rJoint: 0.022 * S,
                rEnd: 0.016 * S,
                chubbyFlare: 0.16,
                radialSeg: 8,
                rings: 8,
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.78), originY, cfg.zPos],
                restAngleXDeg: cfg.restXDeg,
                restAngleZDeg: sgn * cfg.restZDeg,
                lowerBendXDeg: cfg.lowerXDeg,
                upperBoneName: `leg_${side}${cfg.idx}_pivot`,
                lowerBoneName: `shin_${side}${cfg.idx}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const cuffGeo = makeConformedLimbCuff(leg, {
                segment: 'upper', yStartFrac: 0.18, yEndFrac: 0.82,
                clearance: 0.012 * S, flareTop: 0.005 * S, flareBot: 0.004 * S, radialSeg: 8
            });
            leg.upperAttachFrame.add(makeMesh(`leg_cuff_${side}${cfg.idx}`, cuffGeo, matChitin));
            cuffGeo.dispose();

            const foot = makeMesh(`leg_tarsus_${side}${cfg.idx}`, footGeo, matHorn);
            foot.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - L.footPadH * 0.35, leg.endLocalPos[2] + 0.008 * S);
            leg.lowerBone.add(foot);
        }
    }
    footGeo.dispose();

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matTrim, {
        scale: S, style: 'terrestrial', zAttach: -L.halfL * 0.80,
        length: 0.18 * S, droopY: -0.02 * S, rBase: 0.056 * S, rMid: 0.042 * S, rTip: 0.024 * S,
        boneCount: 3, bonePrefix: 'tail', pivotName: 'tail_pivot', name: 'creature_tail'
    });
    if (tailRes) {
        for (const b of tailRes.bones) {
            registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-22, 26], y: [-36, 36] } });
        }
        const bulbGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.25 });
        const bulbMesh = makeMesh('tail_lantern_bulb', bulbGeo, matGlow, false);
        bulbMesh.position.set(tailRes.caudalAnchorLocal[0], tailRes.caudalAnchorLocal[1], tailRes.caudalAnchorLocal[2] - 0.012 * S);
        tailRes.tipBone.add(bulbMesh);
        bulbGeo.dispose();

        const capGeo = makeRoundedBox(0.050 * S, 0.032 * S, 0.036 * S, 0.010 * S, 2, 2.2);
        const capMesh = makeMesh('tail_lantern_cap', capGeo, matChitin);
        capMesh.position.set(tailRes.caudalAnchorLocal[0], tailRes.caudalAnchorLocal[1] + 0.014 * S, tailRes.caudalAnchorLocal[2] + 0.004 * S);
        tailRes.tipBone.add(capMesh);
        capGeo.dispose();
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, L.headLen * 0.24], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, 0.068 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('rider_seat', bodyPivot, [0, sMid.topY + 0.026 * S, 0], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider(torsoMesh, { name: 'col_pincer_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_pincer_head', type: 'box', parentNode: headPivot, layer: 'creature' });

    const avgLeg = legLens.reduce((acc, v) => acc + v, 0) / legLens.length;
    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(avgLeg.toFixed(4)),
            frontLegLength: Number(legLens[0].toFixed(4)),
            rearLegLength: Number(legLens[2].toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            stridePhaseCount: 3
        }
    });
}