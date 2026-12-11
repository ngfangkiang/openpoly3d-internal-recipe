// Asset: tuna | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (aquatic_flyer) | Rig: aquatic_flyer | Pivot: center
// Stylized pelagic bluefin/yellowfin tuna with countershaded torpedo torso, finlets, and telemetry tag.

export const meta = {
    id: 'tuna',
    name: 'Pacific Bluefin Tuna',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'pelagic_schooling'],
    sceneTags: ['tuna', 'fish', 'aquatic', 'underwater', 'ocean', 'pelagic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bluefin', options: ['bluefin', 'yellowfin', 'albacore'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.40, min: 1.15, max: 1.65, step: 0.05 },
        finSpan: { type: 'number', group: 'proportion', default: 0.46, min: 0.34, max: 0.60, step: 0.04 },
        hasResearchTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pacific Bluefin', values: { colorway: 'bluefin', accentColor: '', bodyLength: 1.40, finSpan: 0.46, hasResearchTag: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Juvenile Skipjack', values: { colorway: 'albacore', accentColor: '', bodyLength: 1.15, finSpan: 0.36, hasResearchTag: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Giant Trophy Bluefin', values: { colorway: 'bluefin', accentColor: '#FFD166', bodyLength: 1.65, finSpan: 0.58, hasResearchTag: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Midnight Pelagic Run', values: { colorway: 'bluefin', accentColor: '#00E5FF', bodyLength: 1.40, finSpan: 0.48, hasResearchTag: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Yellowfin Sprinter', values: { colorway: 'yellowfin', accentColor: '#FFB703', bodyLength: 1.50, finSpan: 0.54, hasResearchTag: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['manta_ray', 'reef_shark', 'coral_arch', 'clownfish'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildCreatureFin, buildCreatureTail, makeTaperedTube, makeCurvedPatch,
        makeBeveledExtrude, makeLatheProfile, makeFaceted,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bluefin', 'yellowfin', 'albacore'], 'bluefin');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.15, 1.65, 1.40);
    const finSpan = clamp(options.finSpan, 0.34, 0.60, 0.46);
    const hasResearchTag = options.hasResearchTag !== undefined ? Boolean(options.hasResearchTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, finSpan, hasResearchTag, nightMode, scale: S });

    const PALETTES = {
        bluefin: { body: '#1A3B6E', belly: '#DCE6F0', fin: '#274C77', finlet: '#E5B43B', stripe: '#56A3D9', glow: '#00E5FF' },
        yellowfin: { body: '#1E4E68', belly: '#E8EFF5', fin: '#E8A825', finlet: '#FFD166', stripe: '#F4C430', glow: '#FFB703' },
        albacore: { body: '#2C4969', belly: '#E2EBF2', fin: '#3F5E7D', finlet: '#C9D6E3', stripe: '#7EB2DD', glow: '#48CAE4' }
    };
    const pal = PALETTES[colorway] || PALETTES.bluefin;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.25 * S,
        chestRy: 0.31 * S,
        headLen: 0.44 * S,
        finSpan: finSpan * S,
        tailLen: 0.66 * S,
        hasResearchTag
    });

    const matBody = makeMat('mat_tuna_body', 'organic_skin', {
        color: pal.body, roughness: 0.34, metalness: 0.22, hdrMetalness: 0.46, microKind: 'scales'
    });
    const matBelly = makeMat('mat_tuna_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.38, metalness: 0.14, hdrMetalness: 0.32
    });
    const matFin = makeMat('mat_tuna_fin', 'secondary_trim', {
        color: pal.fin, roughness: 0.46, metalness: 0.06
    });
    const matFinlet = makeMat('mat_tuna_finlet', 'secondary_trim', {
        color: pal.finlet, roughness: 0.42, metalness: 0.08
    });
    const matStripe = makeMat('mat_tuna_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.32, metalness: 0.26, hdrMetalness: 0.52
    });
    const matTagMetal = makeMat('mat_tuna_tag_metal', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.84
    });
    const matTagBody = makeMat('mat_tuna_tag_body', 'primary_surface', {
        color: '#D95D39', roughness: 0.68, metalness: 0.04
    });
    const matGlow = makeMat('mat_tuna_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bluefin;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tuna_body) matByName.mat_tuna_body.color.set(p.body);
        if (matByName.mat_tuna_belly) matByName.mat_tuna_belly.color.set(p.belly);
        if (matByName.mat_tuna_fin) matByName.mat_tuna_fin.color.set(p.fin);
        if (matByName.mat_tuna_finlet) matByName.mat_tuna_finlet.color.set(p.finlet);
        if (matByName.mat_tuna_stripe) matByName.mat_tuna_stripe.color.set(p.stripe);
        if (matByName.mat_tuna_glow) {
            matByName.mat_tuna_glow.color.set(g);
            setDayEmissive(matByName.mat_tuna_glow, g, 0.35);
            setNightEmissive(matByName.mat_tuna_glow, g, 1.65);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-35, 35], z: [-22, 22] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.76, 0.56, 0.02 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.14
    });
    const torsoMesh = markNamedPart(makeMesh('tuna_torso', torsoSpec.makeTorsoGeo(), matBody));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.48, L.len * 0.66, 0.012 * S, 1 / (sMid.rx * 0.98), 0, { oval: 0.88 });
    const bellyMesh = makeMesh('tuna_belly', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, 0.02 * S);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    // Iridescent lateral line stripes and double-curved flush operculum gill covers
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stripePts = [];
        for (let i = 0; i <= 6; i++) {
            const u = i / 6;
            const zVal = L.halfL * (0.64 - u * 1.38);
            const ang = sgn * ((82 + Math.sin(u * Math.PI) * 6) * Math.PI / 180);
            stripePts.push(torsoSpec.evalSurfaceAt(zVal, ang, 0.004 * S));
        }
        const stripeGeo = makeTaperedTube(stripePts, [0.008 * S, 0.015 * S, 0.018 * S, 0.015 * S, 0.012 * S, 0.009 * S, 0.006 * S], 14, 6, {
            profile: 'd_trim', aspect: 1.3, normalHint: [sgn, 0, 0]
        });
        bodyPivot.add(makeMesh(`tuna_lateral_stripe_${tag}`, stripeGeo, matStripe));
        stripeGeo.dispose();

        const gillOuterPt = torsoSpec.evalSurfaceAt(L.halfL * 0.56, sgn * (96 * Math.PI / 180), 0.004 * S);
        const gillOuterGeo = makeTaperedTube(
            [[0, 0.11 * S, 0.028 * S], [sgn * 0.012 * S, 0, -0.008 * S], [0, -0.10 * S, 0.024 * S]],
            [0.010 * S, 0.016 * S, 0.010 * S], 10, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] }
        );
        const gillOuter = makeMesh(`tuna_operculum_${tag}`, gillOuterGeo, matBelly);
        gillOuter.position.set(gillOuterPt[0], gillOuterPt[1], gillOuterPt[2]);
        bodyPivot.add(gillOuter);
        gillOuterGeo.dispose();

        const gillInnerPt = torsoSpec.evalSurfaceAt(L.halfL * 0.49, sgn * (98 * Math.PI / 180), 0.003 * S);
        const gillInnerGeo = makeTaperedTube(
            [[0, 0.075 * S, 0.016 * S], [sgn * 0.008 * S, 0, -0.005 * S], [0, -0.07 * S, 0.014 * S]],
            [0.007 * S, 0.011 * S, 0.007 * S], 8, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] }
        );
        const gillInner = makeMesh(`tuna_gill_slit_${tag}`, gillInnerGeo, matFin);
        gillInner.position.set(gillInnerPt[0], gillInnerPt[1], gillInnerPt[2]);
        bodyPivot.add(gillInner);
        gillInnerGeo.dispose();
    }

    // Subtle dorsal countershading mackerel bands along the upper back
    for (let i = 0; i < 4; i++) {
        const zBand = L.halfL * (0.28 - i * 0.24);
        const bandPts = [];
        for (let k = -3; k <= 3; k++) {
            const ang = (k / 3) * (54 * Math.PI / 180);
            bandPts.push(torsoSpec.evalSurfaceAt(zBand - Math.abs(k) * 0.012 * S, ang, 0.003 * S));
        }
        const bandGeo = makeTaperedTube(bandPts, [0.006 * S, 0.011 * S, 0.014 * S, 0.015 * S, 0.014 * S, 0.011 * S, 0.006 * S], 10, 6, {
            profile: 'd_trim', normalHint: [0, 1, 0]
        });
        bodyPivot.add(makeMesh(`tuna_dorsal_band_${i + 1}`, bandGeo, matStripe));
        bandGeo.dispose();
    }

    // Streamlined conical head & glossy eyes
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.015 * S, L.halfL - 0.04 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-30, 30], z: [-12, 12] }
    }));
    const headSpec = {
        headProfile: 'abyssal_predator',
        headLen: L.headLen,
        craniumW: 0.30 * S,
        craniumH: 0.27 * S,
        snoutW: 0.16 * S,
        snoutH: 0.14 * S,
        snoutDrop: 0.02 * S
    };
    const headMesh = markNamedPart(makeMesh('tuna_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);
    const face = buildCreatureFacialFeatures(
        headSpec, headMesh, headPivot,
        { skin: matBody, trim: matBelly, nostril: matFin },
        { archetypeRole: 'abyssal_predator', irisColor: glowHex, pupilShape: 'round', fangPairs: 0, jawOpenRatio: 0.10 }
    );

    // First anterior spiny dorsal fin + second tall sickle dorsal fin
    buildCreatureFin('tuna_dorsal_first', torsoSpec, matFin, {
        scale: S, placement: 'dorsal',
        zStart: L.halfL * 0.38, zEnd: -L.halfL * 0.08,
        finSpan: L.finSpan * 0.52, sweepBack: 0.18 * S,
        rayCount: 4, rayMat: matStripe, parent: bodyPivot
    });
    buildCreatureFin('tuna_dorsal_second', torsoSpec, matFinlet, {
        scale: S, placement: 'dorsal',
        zStart: -L.halfL * 0.14, zEnd: -L.halfL * 0.38,
        finSpan: L.finSpan * 0.68, sweepBack: 0.22 * S,
        rayCount: 3, rayMat: matFin, parent: bodyPivot
    });

    // Ventral sickle anal fin mirroring the second dorsal fin
    const analPts2D = [
        [0, 0],
        [-0.08 * S, -L.finSpan * 0.56],
        [-0.17 * S, -L.finSpan * 0.50],
        [-0.14 * S, -0.02 * S]
    ];
    const analGeo = makeBeveledExtrude(analPts2D, 0.022 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.010 * S });
    const analAnchor = torsoSpec.evalAtZ(-L.halfL * 0.22);
    const analFin = makeMesh('tuna_anal_fin', analGeo, matFinlet);
    analFin.position.set(0, analAnchor.botY + 0.02 * S, -L.halfL * 0.18);
    bodyPivot.add(analFin);
    analGeo.dispose();

    // Paired ventral pelvic fins under chest
    const pelvicPts2D = [
        [0, 0],
        [-0.06 * S, -0.14 * S],
        [-0.13 * S, -0.11 * S],
        [-0.09 * S, 0]
    ];
    const pelvicGeo = makeBeveledExtrude(pelvicPts2D, 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S });
    for (const sgn of [-1, 1]) {
        const pSurf = torsoSpec.evalSurfaceAt(L.halfL * 0.24, sgn * (152 * Math.PI / 180), -0.012 * S);
        const pelvic = makeMesh(`tuna_pelvic_${sgn > 0 ? 'l' : 'r'}`, pelvicGeo, matFin);
        pelvic.position.set(pSurf[0], pSurf[1], pSurf[2]);
        pelvic.rotation.set(0.18, sgn * 0.12, sgn * 0.42);
        bodyPivot.add(pelvic);
    }
    pelvicGeo.dispose();

    // Articulated swept pectoral fins (+X = Left, -X = Right)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pPt = torsoSpec.evalSurfaceAt(L.halfL * 0.34, sgn * (108 * Math.PI / 180), -0.022 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, pPt, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-32, 32], z: [-28, 28] }
        }));
        buildCreatureFin(`tuna_pectoral_${side}`, null, matFin, {
            scale: S, placement: `pectoral_${side}`,
            zStart: 0.11 * S, zEnd: -0.11 * S,
            finSpan: L.finSpan, sweepBack: 0.28 * S,
            rayCount: 3, rayMat: matStripe, parent: finPivot
        });
    }

    // Skinned propulsion tail + caudal peduncle lateral keels + lunate crescent caudal fluke
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'aquatic_propulsion', name: 'tuna_tail',
        length: L.tailLen, rMid: 0.068 * S, rTip: 0.028 * S, boneCount: 3, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] } });
    }

    // Signature tuna dorsal & ventral finlet rows along rear torso & upper tail
    const finletPts2D = [
        [0, 0],
        [-0.032 * S, 0.052 * S],
        [-0.064 * S, 0.014 * S],
        [-0.048 * S, -0.010 * S]
    ];
    const finletGeo = makeBeveledExtrude(finletPts2D, 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S });
    for (let i = 0; i < 4; i++) {
        const zPos = -L.halfL * (0.45 + i * 0.11);
        const sl = torsoSpec.evalAtZ(zPos);
        const dFinlet = makeMesh(`tuna_dorsal_finlet_${i + 1}`, finletGeo, matFinlet);
        dFinlet.position.set(0, sl.topY - 0.010 * S, zPos);
        dFinlet.scale.setScalar(1.0 - i * 0.10);
        bodyPivot.add(dFinlet);

        const vFinlet = makeMesh(`tuna_ventral_finlet_${i + 1}`, finletGeo, matFinlet);
        vFinlet.position.set(0, sl.botY + 0.010 * S, zPos);
        vFinlet.rotation.x = Math.PI;
        vFinlet.scale.setScalar(0.95 - i * 0.10);
        bodyPivot.add(vFinlet);
    }
    const tailBoneMid = tailRes.bones[1] || tailRes.tailPivot;
    for (let i = 0; i < 2; i++) {
        const zOff = -i * 0.08 * S;
        const dTailFinlet = makeMesh(`tuna_tail_dorsal_finlet_${i + 1}`, finletGeo, matFinlet);
        dTailFinlet.position.set(0, (0.058 - i * 0.014) * S, zOff);
        dTailFinlet.scale.setScalar(0.62 - i * 0.12);
        tailBoneMid.add(dTailFinlet);

        const vTailFinlet = makeMesh(`tuna_tail_ventral_finlet_${i + 1}`, finletGeo, matFinlet);
        vTailFinlet.position.set(0, -(0.058 - i * 0.014) * S, zOff);
        vTailFinlet.rotation.x = Math.PI;
        vTailFinlet.scale.setScalar(0.58 - i * 0.12);
        tailBoneMid.add(vTailFinlet);
    }
    finletGeo.dispose();

    // Signature scombrid lateral caudal keels on narrow peduncle
    const keelGeo = makeTaperedTube(
        [[0, 0, 0.07 * S], [0, 0, 0], [0, 0, -0.08 * S]],
        [0.008 * S, 0.022 * S, 0.008 * S], 8, 6, { profile: 'd_trim', aspect: 1.5, normalHint: [0, 1, 0] }
    );
    for (const sgn of [-1, 1]) {
        const keel = makeMesh(`tuna_caudal_keel_${sgn > 0 ? 'l' : 'r'}`, keelGeo, matFin);
        keel.position.set(sgn * 0.036 * S, 0, -0.04 * S);
        keel.rotation.z = sgn * Math.PI * 0.5;
        tailBoneMid.add(keel);
    }
    keelGeo.dispose();

    // Tall crescent lunate caudal fluke on tail tip bone
    buildCreatureFin('tuna_caudal_fluke', null, matFin, {
        scale: S, placement: 'caudal',
        zStart: 0.11 * S, zEnd: -0.11 * S,
        finSpan: L.finSpan * 0.92, sweepBack: 0.30 * S,
        embed: 0.026 * S, rayCount: 4, rayMat: matStripe, parent: tailRes.tipBone
    });

    // Hero Asymmetry: Left-flank marine research satellite telemetry tag + glowing beacon
    if (hasResearchTag) {
        const tagFrame = torsoSpec.evalSurfaceFrameAt(L.halfL * 0.08, 42 * Math.PI / 180, -0.008 * S);
        const tagGroup = new THREE.Group();
        tagGroup.name = 'tuna_research_tag_group';
        tagGroup.position.set(tagFrame.pos[0], tagFrame.pos[1], tagFrame.pos[2]);
        tagGroup.rotation.set(
            -0.28 + (rand() - 0.5) * 0.06,
            0.22 + (rand() - 0.5) * 0.06,
            -0.68
        );

        const rCollar = 0.022 * S;
        const collarGeo = makeLatheProfile([
            [0, -0.025 * S], [rCollar * 0.7, -0.025 * S], [rCollar, 0.005 * S],
            [rCollar * 1.15, 0.018 * S], [rCollar * 0.85, 0.026 * S], [0, 0.026 * S]
        ], 10);
        tagGroup.add(makeMesh('tuna_tag_collar', collarGeo, matTagMetal));
        collarGeo.dispose();

        const rCapsule = 0.024 * S;
        const capsuleGeo = makeLatheProfile([
            [0, 0.016 * S], [rCapsule * 0.85, 0.022 * S], [rCapsule, 0.048 * S],
            [rCapsule * 0.92, 0.115 * S], [rCapsule * 0.55, 0.132 * S], [0, 0.136 * S]
        ], 12);
        tagGroup.add(makeMesh('tuna_tag_capsule', capsuleGeo, matTagBody));
        capsuleGeo.dispose();

        const whipGeo = makeTaperedTube(
            [[0, 0.125 * S, 0], [0, 0.185 * S, -0.018 * S], [0, 0.245 * S, -0.055 * S]],
            [0.006 * S, 0.004 * S, 0.003 * S], 8, 6
        );
        tagGroup.add(makeMesh('tuna_tag_antenna', whipGeo, matTagMetal));
        whipGeo.dispose();

        const beaconGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
        const beacon = makeMesh('tuna_tag_beacon', beaconGeo, matGlow, false);
        beacon.position.set(0, 0.252 * S, -0.058 * S);
        tagGroup.add(beacon);

        bodyPivot.add(tagGroup);
    }

    addSocket('head_top', headPivot, [0, 0.15 * S, 0.08 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.03 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_tuna_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'creature' });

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