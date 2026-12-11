// Asset: ocean_apex_shark | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2C aquatic_flyer) | Rig: aquatic_flyer | Pivot: center (locked)
// Features: Countershaded torpedo torso, 5-pair gill slits, articulated jaw, 7 fins, skinned tail, asymmetric gear/tracker

export const meta = {
    id: 'ocean_apex_shark',
    name: 'Ocean Apex Shark',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'apex_predator', 'articulated_jaw'],
    sceneTags: ['shark', 'aquatic', 'predator', 'ocean', 'underwater', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'great_white', options: ['great_white', 'tiger_reef', 'abyssal_mako'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.50, min: 1.25, max: 1.80, step: 0.05 },
        finSpan: { type: 'number', group: 'proportion', default: 0.56, min: 0.42, max: 0.72, step: 0.05 },
        crestGear: { type: 'select', group: 'structure', default: 'apex_band', options: ['clean_wild', 'apex_band', 'deep_tracker'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Great White Apex',
            values: { colorway: 'great_white', accentColor: '', bodyLength: 1.50, finSpan: 0.56, crestGear: 'apex_band', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Juvenile Reef Shark',
            values: { colorway: 'tiger_reef', accentColor: '', bodyLength: 1.25, finSpan: 0.42, crestGear: 'clean_wild', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Elder Megalodon',
            values: { colorway: 'great_white', accentColor: '#FF9E2C', bodyLength: 1.80, finSpan: 0.72, crestGear: 'apex_band', nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Abyssal Sonar Hunt',
            values: { colorway: 'abyssal_mako', accentColor: '#00E5FF', bodyLength: 1.55, finSpan: 0.60, crestGear: 'deep_tracker', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tagged Tiger Patrol',
            values: { colorway: 'tiger_reef', accentColor: '#FF3B6B', bodyLength: 1.65, finSpan: 0.66, crestGear: 'deep_tracker', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['manta_ray_glider', 'coral_reef_arch', 'deep_sea_submersible', 'angler_lantern_fish'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildCreatureFin, buildCreatureTail, makeConformedSaddlePad,
        makeTaperedTube, makeCurvedPatch, makeRoundedBox, makeFaceted, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['great_white', 'tiger_reef', 'abyssal_mako'], 'great_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.25, 1.80, 1.50);
    const finSpan = clamp(options.finSpan, 0.42, 0.72, 0.56);
    const crestGear = pick(options.crestGear, ['clean_wild', 'apex_band', 'deep_tracker'], 'apex_band');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, finSpan, crestGear, nightMode, scale: S });

    const PALETTES = {
        great_white: { body: '#4D6173', belly: '#EDF3F7', fin: '#3A4B5C', gill: '#25313D', eye: '#182430', glow: '#00E5FF', leather: '#5A3A22', brass: '#D4A24C' },
        tiger_reef: { body: '#5D7068', belly: '#F4EEDB', fin: '#42524B', gill: '#2A3631', eye: '#FF9E2C', glow: '#FF9E2C', leather: '#6B4426', brass: '#C99846' },
        abyssal_mako: { body: '#233B59', belly: '#9BB6CE', fin: '#182A42', gill: '#101C2C', eye: '#00E5FF', glow: '#00E5FF', leather: '#333C4A', brass: '#B8C4D0' }
    };
    const pal = PALETTES[colorway] || PALETTES.great_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.27 * S,
        chestRy: 0.29 * S,
        headLen: 0.52 * S,
        finSpan: finSpan * S,
        tailLen: 0.76 * S,
        hasApexBand: crestGear === 'apex_band',
        hasDeepTracker: crestGear === 'deep_tracker',
        rRivet: 0.011 * S,
        rBeacon: 0.026 * S
    });

    const matBody = makeMat('mat_shark_body', 'organic_skin', {
        color: pal.body, roughness: 0.42, metalness: 0.04, microKind: 'hide_wrinkle', weathering: 'subtle'
    });
    const matBelly = makeMat('mat_shark_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02
    });
    const matFin = makeMat('mat_shark_fin', 'secondary_trim', {
        color: pal.fin, roughness: 0.46, metalness: 0.04, microKind: 'scales'
    });
    const matGill = makeMat('mat_shark_gill', 'stone_mineral', {
        color: pal.gill, roughness: 0.78, metalness: 0.02
    });
    const matTeeth = makeMat('mat_shark_teeth', 'organic_skin', {
        color: '#FFF6E5', roughness: 0.16, metalness: 0.05
    });
    const matGum = makeMat('mat_shark_gum', 'organic_skin', {
        color: '#A84452', roughness: 0.34, metalness: 0.02
    });
    const matLeather = makeMat('mat_shark_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matBrass = makeMat('mat_shark_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_shark_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const decalTagMat = makeCanvasDecal('mat_shark_tag_decal', (ctx, w, h) => {
        ctx.fillStyle = '#24303C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = Math.round(w * 0.045);
        ctx.strokeRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.30)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('APEX-07', w * 0.5, h * 0.40, w * 0.76);
        ctx.fillStyle = glowHex;
        ctx.fillRect(w * 0.16, h * 0.66, w * 0.68, h * 0.14);
    }, {
        width: 256, height: 128, roughness: 0.32, metalness: 0.12, transparent: false,
        dayEmissive: '#102030', dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.great_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shark_body) matByName.mat_shark_body.color.set(p.body);
        if (matByName.mat_shark_belly) matByName.mat_shark_belly.color.set(p.belly);
        if (matByName.mat_shark_fin) matByName.mat_shark_fin.color.set(p.fin);
        if (matByName.mat_shark_gill) matByName.mat_shark_gill.color.set(p.gill);
        if (matByName.mat_shark_leather) matByName.mat_shark_leather.color.set(p.leather);
        if (matByName.mat_shark_brass) matByName.mat_shark_brass.color.set(p.brass);
        if (matByName.mat_shark_glow) {
            matByName.mat_shark_glow.color.set(g);
            setDayEmissive(matByName.mat_shark_glow, g, 0.35);
            setNightEmissive(matByName.mat_shark_glow, g, 1.65);
        }
        if (matByName.mat_shark_tag_decal) {
            setNightEmissive(matByName.mat_shark_tag_decal, g, 0.65);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-35, 35], z: [-22, 22] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.80, 0.56, 0.025 * S, {
        dorsalRidge: 0.14, sternalKeel: 0.08, bellyFlat: 0.10
    });
    const torsoMesh = markNamedPart(makeMesh('shark_torso', torsoSpec.makeTorsoGeo(), matBody));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.48, L.len * 0.66, 0.012 * S, 1 / (sMid.rx * 1.02), 0, { oval: 0.88 });
    const bellyMesh = makeMesh('shark_belly_countershade', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, 0.04 * S);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stripePts = [
            torsoSpec.evalSurfaceAt(L.halfL * 0.62, sgn * (108 * Math.PI / 180), 0.002 * S),
            torsoSpec.evalSurfaceAt(L.halfL * 0.15, sgn * (104 * Math.PI / 180), 0.002 * S),
            torsoSpec.evalSurfaceAt(-L.halfL * 0.35, sgn * (100 * Math.PI / 180), 0.002 * S),
            torsoSpec.evalSurfaceAt(-L.halfL * 0.72, sgn * (96 * Math.PI / 180), 0.002 * S)
        ];
        const stripeGeo = makeTaperedTube(stripePts, [0.010 * S, 0.016 * S, 0.013 * S, 0.007 * S], 12, 6, {
            profile: 'd_trim', normalHint: [sgn, -0.2, 0]
        });
        bodyPivot.add(makeMesh(`shark_countershade_seam_${tag}`, stripeGeo, matBelly));
        stripeGeo.dispose();

        for (let gIdx = 0; gIdx < 5; gIdx++) {
            const zGill = L.halfL * (0.66 - gIdx * 0.072);
            const gTop = torsoSpec.evalSurfaceAt(zGill + 0.008 * S, sgn * (74 * Math.PI / 180), 0.003 * S);
            const gMid = torsoSpec.evalSurfaceAt(zGill, sgn * (94 * Math.PI / 180), 0.005 * S);
            const gBot = torsoSpec.evalSurfaceAt(zGill + 0.008 * S, sgn * (114 * Math.PI / 180), 0.003 * S);
            const rGill = (0.0095 - gIdx * 0.0007) * S;
            const gillGeo = makeTaperedTube([gTop, gMid, gBot], [rGill * 0.65, rGill, rGill * 0.65], 6, 5, {
                profile: 'd_trim', normalHint: [sgn, 0, 0]
            });
            bodyPivot.add(makeMesh(`shark_gill_${tag}_${gIdx + 1}`, gillGeo, matGill));
            gillGeo.dispose();
        }

        const keelPts = [
            torsoSpec.evalSurfaceAt(-L.halfL * 0.46, sgn * (90 * Math.PI / 180), 0.002 * S),
            torsoSpec.evalSurfaceAt(-L.halfL * 0.68, sgn * (90 * Math.PI / 180), 0.016 * S),
            torsoSpec.evalSurfaceAt(-L.halfL * 0.88, sgn * (90 * Math.PI / 180), 0.006 * S)
        ];
        const keelGeo = makeTaperedTube(keelPts, [0.008 * S, 0.018 * S, 0.009 * S], 8, 5, {
            profile: 'd_trim', normalHint: [sgn, 0, 0]
        });
        bodyPivot.add(makeMesh(`shark_caudal_keel_${tag}`, keelGeo, matFin));
        keelGeo.dispose();
    }

    for (let sIdx = 0; sIdx < 3; sIdx++) {
        const zScar = L.halfL * (0.14 - sIdx * 0.055);
        const scarA = torsoSpec.evalSurfaceAt(zScar + 0.03 * S, 52 * Math.PI / 180, 0.003 * S);
        const scarB = torsoSpec.evalSurfaceAt(zScar - 0.02 * S, 76 * Math.PI / 180, 0.004 * S);
        const scarGeo = makeTaperedTube([scarA, scarB], [0.004 * S, 0.006 * S], 5, 4, {
            profile: 'd_trim', normalHint: [0.85, 0.5, 0]
        });
        bodyPivot.add(makeMesh(`shark_battle_scar_l_${sIdx + 1}`, scarGeo, matBelly));
        scarGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.02 * S, L.halfL - 0.04 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-32, 32], z: [-14, 14] }
    }));
    const headSpec = {
        headProfile: 'abyssal_predator',
        headLen: L.headLen,
        craniumW: 0.34 * S,
        craniumH: 0.28 * S,
        snoutW: 0.20 * S,
        snoutH: 0.14 * S,
        snoutDrop: 0.02 * S,
        browRidge: 0.03 * S
    };
    const headMesh = markNamedPart(makeMesh('shark_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);

    const snoutBellyGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.05, scaleY: 0.42, scaleZ: 1.75 });
    const snoutBelly = makeMesh('shark_snout_ventral', snoutBellyGeo, matBelly);
    snoutBelly.position.set(0, -0.055 * S, L.headLen * 0.42);
    headPivot.add(snoutBelly);
    snoutBellyGeo.dispose();

    const face = buildCreatureFacialFeatures(
        headSpec,
        headMesh,
        headPivot,
        { skin: matBody, trim: matFin, gum: matGum, teeth: matTeeth, nostril: matGill },
        { archetypeRole: 'abyssal_predator', irisColor: pal.eye, fangPairs: 4, hasArticulatedJaw: true, jawOpenRatio: 0.34 }
    );

    buildCreatureFin('shark_dorsal_primary', torsoSpec, matFin, {
        scale: S, placement: 'dorsal', zStart: 0.34 * S, zEnd: -0.14 * S,
        finSpan: L.finSpan * 0.88, sweepBack: 0.28 * S, thickness: 0.044 * S, rayMat: matBody, parent: bodyPivot
    });
    buildCreatureFin('shark_dorsal_secondary', torsoSpec, matFin, {
        scale: S, placement: 'dorsal', zStart: -L.halfL * 0.44, zEnd: -L.halfL * 0.72,
        finSpan: L.finSpan * 0.30, sweepBack: 0.10 * S, thickness: 0.022 * S, rayMat: matBody, parent: bodyPivot
    });

    const finPivots = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pPt = torsoSpec.evalSurfaceAt(L.halfL * 0.34, sgn * (114 * Math.PI / 180), -0.022 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, pPt, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-28, 28], z: [-24, 24] }
        }));
        finPivots[side] = finPivot;
        buildCreatureFin(`shark_pectoral_${side}`, null, matFin, {
            scale: S, placement: `pectoral_${side}`, zStart: 0.16 * S, zEnd: -0.16 * S,
            finSpan: L.finSpan, sweepBack: 0.26 * S, thickness: 0.034 * S, rayMat: matBody, parent: finPivot
        });

        const pelvPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.28, sgn * (132 * Math.PI / 180), -0.014 * S);
        const pelvGroup = buildCreatureFin(`shark_pelvic_${side}`, null, matFin, {
            scale: S, placement: `pectoral_${side}`, zStart: 0.08 * S, zEnd: -0.08 * S,
            finSpan: L.finSpan * 0.34, sweepBack: 0.10 * S, thickness: 0.020 * S, parent: bodyPivot
        });
        if (pelvGroup) {
            pelvGroup.position.set(pelvPt[0], pelvPt[1], pelvPt[2]);
            pelvGroup.rotation.z = sgn * -0.28;
        }
    }

    const analPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.60, Math.PI, -0.012 * S);
    const analGroup = buildCreatureFin('shark_anal_fin', null, matFin, {
        scale: S, placement: 'dorsal', zStart: 0.07 * S, zEnd: -0.07 * S,
        finSpan: L.finSpan * 0.24, sweepBack: 0.09 * S, thickness: 0.018 * S, parent: bodyPivot
    });
    if (analGroup) {
        analGroup.position.set(analPt[0], analPt[1], analPt[2]);
        analGroup.rotation.z = Math.PI;
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'aquatic_propulsion', name: 'shark_tail',
        length: L.tailLen, rMid: 0.085 * S, rTip: 0.036 * S, boneCount: 3, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-36, 36] } });
    }
    buildCreatureFin('shark_caudal_fluke', null, matFin, {
        scale: S, placement: 'caudal', zStart: 0.14 * S, zEnd: -0.14 * S,
        finSpan: L.finSpan * 0.88, sweepBack: 0.32 * S, embed: 0.028 * S, rayMat: matBody, parent: tailRes.tipBone
    });

    if (L.hasApexBand) {
        const sDorsal = torsoSpec.evalAtZ(0.08 * S);
        const tagY = sDorsal.topY + L.finSpan * 0.34;
        const clampGeo = makeRoundedBox(0.068 * S, 0.095 * S, 0.145 * S, 0.014 * S, 2, 2.3);
        const clampMesh = makeMesh('shark_dorsal_tag_clamp', clampGeo, matLeather);
        clampMesh.position.set(0, tagY, 0.04 * S);
        bodyPivot.add(clampMesh);
        clampGeo.dispose();

        const plateGeo = makeRoundedBox(0.018 * S, 0.072 * S, 0.118 * S, 0.005 * S, 2, 2.2);
        const plateMesh = makeMesh('shark_dorsal_tag_plate', plateGeo, matBrass);
        plateMesh.position.set(0.034 * S, tagY, 0.04 * S);
        bodyPivot.add(plateMesh);
        plateGeo.dispose();

        mountSurfaceDecal('shark_dorsal_tag_id', plateMesh, decalTagMat, [0.098 * S, 0.052 * S], {
            face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: false
        });

        for (const zOff of [-0.042 * S, 0.042 * S]) {
            const rivGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.082 * S, 8);
            const riv = makeMesh(`shark_dorsal_rivet_${zOff > 0 ? 'f' : 'r'}`, rivGeo, matBrass);
            riv.rotation.z = Math.PI * 0.5;
            riv.position.set(0, tagY, 0.04 * S + zOff);
            bodyPivot.add(riv);
            rivGeo.dispose();
        }

        const hookPts = [
            [-0.14 * S, -0.05 * S, L.headLen * 0.36],
            [-0.18 * S, -0.08 * S, L.headLen * 0.30],
            [-0.17 * S, -0.12 * S, L.headLen * 0.24],
            [-0.13 * S, -0.10 * S, L.headLen * 0.21]
        ];
        const hookGeo = makeTaperedTube(hookPts, [0.010 * S, 0.012 * S, 0.010 * S, 0.005 * S], 10, 6);
        headPivot.add(makeMesh('shark_trophy_hook', hookGeo, matBrass));
        hookGeo.dispose();
    }

    if (L.hasDeepTracker) {
        const harnessGeo = makeConformedSaddlePad(torsoSpec, -0.22 * S, 0.26 * S, {
            spanAngleDeg: 135, thickness: 0.016 * S, clearance: 0.006 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('shark_tracker_harness', harnessGeo, matLeather)));
        harnessGeo.dispose();

        const sTop = torsoSpec.evalAtZ(0.14 * S);
        const podGeo = makeRoundedBox(0.16 * S, 0.075 * S, 0.22 * S, 0.018 * S, 2, 2.4);
        const podMesh = makeMesh('shark_sonar_pod', podGeo, matBrass);
        podMesh.position.set(0.08 * S, sTop.topY + 0.018 * S, 0.14 * S);
        podMesh.rotation.z = -0.22;
        bodyPivot.add(podMesh);
        podGeo.dispose();

        mountSurfaceDecal('shark_sonar_screen', podMesh, decalTagMat, [0.11 * S, 0.065 * S], {
            face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: false
        });

        const antGeo = makeTaperedTube([
            [0.12 * S, sTop.topY + 0.04 * S, 0.10 * S],
            [0.17 * S, sTop.topY + 0.18 * S, 0.02 * S],
            [0.19 * S, sTop.topY + 0.28 * S, -0.06 * S]
        ], [0.011 * S, 0.008 * S, 0.005 * S], 8, 6);
        bodyPivot.add(makeMesh('shark_sonar_antenna', antGeo, matBrass));
        antGeo.dispose();

        const beaconGeo = makeFaceted(new THREE.OctahedronGeometry(L.rBeacon, 0));
        const beacon = makeMesh('shark_sonar_beacon', beaconGeo, matGlow, false);
        beacon.position.set(0.19 * S, sTop.topY + 0.29 * S, -0.06 * S);
        bodyPivot.add(beacon);
        beaconGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (let nIdx = 0; nIdx < 3; nIdx++) {
                const zNode = L.halfL * (0.28 - nIdx * 0.28);
                const pt = torsoSpec.evalSurfaceAt(zNode, sgn * (86 * Math.PI / 180), 0.005 * S);
                const nodeGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
                const nodeMesh = makeMesh(`shark_lateral_sensor_${tag}_${nIdx + 1}`, nodeGeo, matGlow, false);
                nodeMesh.position.set(pt[0], pt[1], pt[2]);
                bodyPivot.add(nodeMesh);
                nodeGeo.dispose();
            }
        }
    }

    addSocket('head_top', headPivot, [0, 0.16 * S, 0.12 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.04 * S, L.headLen * 0.74], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('dorsal_mount', bodyPivot, [0, sMid.topY + 0.06 * S, 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_shark_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'creature' });
    addAutoCollider(finPivots.l, { name: 'col_shark_fin_l', type: 'box', parentNode: finPivots.l, layer: 'creature' });
    addAutoCollider(finPivots.r, { name: 'col_shark_fin_r', type: 'box', parentNode: finPivots.r, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            tailLength: Number(L.tailLen.toFixed(4)),
            finSpan: Number((L.finSpan * 2).toFixed(4))
        }
    });
}