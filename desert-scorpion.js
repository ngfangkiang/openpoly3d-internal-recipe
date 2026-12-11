// Asset: desert_scorpion | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Rig: quadruped_creature (8 articulated arachnid legs + twin pincers + 4-bone curled venom tail)
// Palette: 60% chitin carapace, 30% plated tergites & warm belly, 10% hardened stinger & bioluminescent venom

export const meta = {
    id: 'desert_scorpion',
    name: 'Desert Emperor Scorpion',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wild_creature', 'multiped_walker', 'venom_stinger'],
    sceneTags: ['scorpion', 'arachnid', 'desert', 'insect', 'creature', 'vinyl_chibi'],
    region: ['arid_desert'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emperor_obsidian', options: ['emperor_obsidian', 'desert_amber', 'crimson_sand'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.60, min: 0.52, max: 0.72, step: 0.04 },
        tailCurl: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        carapaceSpines: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emperor Obsidian', values: { colorway: 'emperor_obsidian', accentColor: '', bodyLength: 0.60, tailCurl: 1.0, carapaceSpines: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Dune Juvenile', values: { colorway: 'desert_amber', accentColor: '', bodyLength: 0.52, tailCurl: 0.80, carapaceSpines: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Dune Goliath', values: { colorway: 'crimson_sand', accentColor: '', bodyLength: 0.72, tailCurl: 1.20, carapaceSpines: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'UV Bioluminescent', values: { colorway: 'emperor_obsidian', accentColor: '#00E5FF', bodyLength: 0.64, tailCurl: 1.10, carapaceSpines: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Smooth Sandstalker', values: { colorway: 'desert_amber', accentColor: '#FF9E2C', bodyLength: 0.64, tailCurl: 0.85, carapaceSpines: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['desert_scarab_beetle', 'giant_tarantula', 'sandstone_ruin_pillar', 'oasis_date_palm'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeStrutBetween, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        makeConformedSaddlePad, buildCreatureTail, buildMechanicalLeg,
        makeTaperedTube, makeSmoothBlob, makeRoundedBox, makeBeveledExtrude,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emperor_obsidian', 'desert_amber', 'crimson_sand'], 'emperor_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.52, 0.72, 0.60);
    const tailCurl = clamp(options.tailCurl, 0.75, 1.25, 1.0);
    const carapaceSpines = options.carapaceSpines !== undefined ? Boolean(options.carapaceSpines) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, tailCurl, carapaceSpines, nightMode, scale: S });

    const PALETTES = {
        emperor_obsidian: { carapace: '#2A303C', plate: '#3F485A', belly: '#7A6B5C', claw: '#1B1F27', venom: '#00E5FF' },
        desert_amber: { carapace: '#C98A3C', plate: '#8F5824', belly: '#E8CFA2', claw: '#4A2B16', venom: '#FF9E2C' },
        crimson_sand: { carapace: '#9E3632', plate: '#5C1E22', belly: '#D9A984', claw: '#2D161A', venom: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.emperor_obsidian;
    const venomHex = resolveHex(accentColor, pal.venom);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.165 * S,
        chestRy: 0.088 * S,
        hipY: 0.155 * S,
        headLen: 0.155 * S,
        headW: 0.175 * S,
        headH: 0.105 * S,
        tailCurl,
        carapaceSpines: carapaceSpines ? 1 : 0,
        rCoxa: 0.022 * S,
        rFemur: 0.018 * S,
        rTibia: 0.013 * S,
        rTelson: 0.044 * S
    });

    const matCarapace = makeMat('mat_scorpion_carapace', 'primary_surface', {
        color: pal.carapace, roughness: 0.34, metalness: 0.18, hdrMetalness: 0.34,
        microKind: 'scales', aoShadowTint: 'plum_vinyl', airbrushGradient: 0.08
    });
    const matPlate = makeMat('mat_scorpion_plate', 'secondary_trim', {
        color: pal.plate, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.26,
        microKind: 'horn_bone'
    });
    const matBelly = makeMat('mat_scorpion_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.68, metalness: 0.02,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matClaw = makeMat('mat_scorpion_claw', 'metal_hardware', {
        color: pal.claw, roughness: 0.24, metalness: 0.48, hdrMetalness: 0.72
    });
    const matEye = makeMat('mat_scorpion_eye', 'glass_clear', {
        color: '#12151C', roughness: 0.08, metalness: 0.12
    });
    const matVenom = makeMat('mat_scorpion_venom', 'emissive_core', {
        color: venomHex, roughness: 0.14, metalness: 0.08,
        emissive: venomHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: venomHex, dayEmissiveIntensity: 0.22,
        nightEmissive: venomHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emperor_obsidian;
        const vHex = rHex(applied.accentColor, p.venom);
        if (matByName.mat_scorpion_carapace) matByName.mat_scorpion_carapace.color.set(p.carapace);
        if (matByName.mat_scorpion_plate) matByName.mat_scorpion_plate.color.set(p.plate);
        if (matByName.mat_scorpion_belly) matByName.mat_scorpion_belly.color.set(p.belly);
        if (matByName.mat_scorpion_claw) matByName.mat_scorpion_claw.color.set(p.claw);
        if (matByName.mat_scorpion_venom) {
            matByName.mat_scorpion_venom.color.set(vHex);
            setDayEmissive(matByName.mat_scorpion_venom, vHex, 0.22);
            setNightEmissive(matByName.mat_scorpion_venom, vHex, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.96, 0.86, 0.015 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.02, bellyFlat: 0.14
    });
    const torsoMesh = markNamedPart(makeMesh('scorpion_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 14, radialSeg: 12 }), matCarapace));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.68);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.78);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.38, L.len * 0.68, 0.008 * S, 1 / (sMid.rx * 1.04), 0, { segX: 6, segY: 4, oval: 0.86 });
    const bellyPatch = makeMesh('scorpion_sternite_belly', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.004 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const tergiteCount = 5;
    for (let i = 0; i < tergiteCount; i++) {
        const t0 = 0.56 - i * 0.26;
        const zEnd = L.halfL * t0;
        const zStart = L.halfL * (t0 - 0.22);
        const padGeo = makeConformedSaddlePad(torsoSpec, zStart, zEnd, {
            segZ: 5, segA: 10, spanAngleDeg: 112 - i * 4,
            thickness: 0.011 * S, clearance: (0.003 + (i % 2) * 0.003) * S
        });
        const plateMesh = makeMesh(`scorpion_tergite_${i + 1}`, padGeo, i % 2 === 0 ? matPlate : matCarapace);
        plateMesh.rotation.z = (rand() - 0.5) * 0.03;
        bodyPivot.add(plateMesh);
        padGeo.dispose();

        if (carapaceSpines && i < 4) {
            const zMid = (zStart + zEnd) * 0.5;
            const topPt = torsoSpec.evalSurfaceAt(zMid, 0, 0.010 * S);
            const spineGeo = makeBeveledExtrude([[-0.014 * S, 0], [0.014 * S, 0], [0, 0.034 * S]], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S });
            const spine = makeMesh(`scorpion_dorsal_spine_${i + 1}`, spineGeo, matClaw);
            spine.position.set(topPt[0], topPt[1] - 0.006 * S, topPt[2]);
            spine.rotation.x = -0.32;
            bodyPivot.add(spine);
            spineGeo.dispose();
        }
    }

    const scarFrame = torsoSpec.evalSurfaceFrameAt(L.halfL * 0.16, -0.78, 0.004 * S);
    const scarGeo = makeRoundedBox(0.012 * S, 0.010 * S, 0.072 * S, 0.003 * S, 1, 2.2);
    const scarMesh = makeMesh('scorpion_flank_scar_r', scarGeo, matBelly);
    scarMesh.position.set(...scarFrame.pos);
    scarMesh.rotation.set(scarFrame.rotLongitudinal[0], scarFrame.rotLongitudinal[1], scarFrame.rotLongitudinal[2] + 0.18);
    bodyPivot.add(scarMesh);
    scarGeo.dispose();

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, sFront.cy + 0.006 * S, L.halfL * 0.72], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 18], y: [-24, 24], z: [-12, 12] }
    }));
    const headSpec = {
        headProfile: 'arthropod_insect', headLen: L.headLen,
        craniumW: L.headW, craniumH: L.headH,
        snoutW: L.headW * 0.66, snoutH: L.headH * 0.58, snoutDrop: 0.012 * S,
        tubularSeg: 10, radialSeg: 10
    };
    const headGeo = makeCreatureHeadLoft(headSpec);
    const headMesh = markNamedPart(makeMesh('scorpion_prosoma', headGeo, matCarapace));
    headPivot.add(headMesh);
    headGeo.dispose();

    const tubGeo = makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 1.35, scaleY: 0.65, scaleZ: 1.15 });
    const ocularTub = makeMesh('scorpion_ocular_tubercle', tubGeo, matPlate);
    snapToSurface(ocularTub, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: 52, normalOffset: -0.006 * S });
    tubGeo.dispose();

    const rEye = 0.013 * S;
    const eyeGeo = new THREE.SphereGeometry(rEye, 10, 8);
    const ocelliGeo = new THREE.SphereGeometry(rEye * 0.55, 8, 6);
    const clGeo = new THREE.SphereGeometry(rEye * 0.28, 6, 6);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const medEye = makeMesh(`scorpion_eye_median_${side}`, eyeGeo, matEye, false);
        medEye.userData.aoOccluder = false;
        const cl = makeMesh(`scorpion_eye_glint_${side}`, clGeo, matVenom, false);
        cl.position.set(-sgn * rEye * 0.22, rEye * 0.30, rEye * 0.72);
        medEye.add(cl);
        snapToSurface(medEye, headMesh, { parent: headPivot, azimuthDeg: sgn * 16, elevationDeg: 46, normalOffset: 0.002 * S });

        for (let k = 0; k < 2; k++) {
            const latEye = makeMesh(`scorpion_ocelli_${side}_${k + 1}`, ocelliGeo, matEye, false);
            latEye.userData.aoOccluder = false;
            snapToSurface(latEye, headMesh, { parent: headPivot, azimuthDeg: sgn * (48 + k * 12), elevationDeg: 18 - k * 4, normalOffset: -0.001 * S });
        }
    }
    eyeGeo.dispose(); ocelliGeo.dispose(); clGeo.dispose();

    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -0.014 * S, L.headLen * 0.58], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-10, 28] }
    }));
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const chelPts = [
            [sgn * 0.018 * S, 0, -0.012 * S],
            [sgn * 0.028 * S, -0.004 * S, 0.022 * S],
            [sgn * 0.012 * S, -0.010 * S, 0.046 * S]
        ];
        const chelGeo = makeTaperedTube(chelPts, [0.014 * S, 0.012 * S, 0.005 * S], 8, 6);
        jawPivot.add(makeMesh(`scorpion_chelicera_${side}`, chelGeo, matClaw));
        chelGeo.dispose();
    }

    const palmGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.86, scaleY: 0.62, scaleZ: 1.38 });
    const collarGeo = new THREE.SphereGeometry(0.026 * S, 8, 6);
    const spurGeo = makeBeveledExtrude([[-0.010 * S, 0], [0.010 * S, 0], [0, 0.030 * S]], 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pincerPivot = markNamedPart(makeBonePivot(`pincer_${side}_pivot`, bodyPivot, [sgn * (sFront.rx * 0.82), sFront.cy - 0.005 * S, L.halfL * 0.64], {
            role: 'arm_pincer', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-20, 20] }
        }));
        const pincerOff = makeBoneOffset(pincerPivot, `pincer_${side}_offset`, [0.06, sgn * 0.42, 0], [0, 0, 0], { isPreview: false });

        const pA = [0, 0, 0];
        const pElbow = [sgn * 0.115 * S, 0.018 * S, 0.105 * S];
        const pWrist = [sgn * 0.075 * S, 0.022 * S, 0.225 * S];
        makeStrutBetween(`scorpion_pedipalp_femur_${side}`, pA, pElbow, [0.026 * S, 0.024 * S], matCarapace, { embed: 0.018 * S, radialSeg: 8, parent: pincerOff });
        makeStrutBetween(`scorpion_pedipalp_patella_${side}`, pElbow, pWrist, [0.024 * S, 0.030 * S], matPlate, { embed: 0.018 * S, radialSeg: 8, parent: pincerOff });

        const elbowJoint = makeMesh(`scorpion_pedipalp_joint_${side}`, collarGeo, matBelly);
        elbowJoint.position.set(...pElbow);
        pincerOff.add(elbowJoint);

        const manus = makeMesh(`scorpion_chela_manus_${side}`, palmGeo, matCarapace);
        manus.position.set(pWrist[0] - sgn * 0.010 * S, pWrist[1] + 0.004 * S, pWrist[2] + 0.065 * S);
        manus.rotation.y = -sgn * 0.28;
        pincerOff.add(manus);

        const keelGeo = makeRoundedBox(0.020 * S, 0.014 * S, 0.115 * S, 0.005 * S, 1, 2.2);
        const keel = makeMesh(`scorpion_chela_keel_${side}`, keelGeo, matPlate);
        keel.position.set(pWrist[0] - sgn * 0.012 * S, pWrist[1] + 0.040 * S, pWrist[2] + 0.065 * S);
        keel.rotation.y = -sgn * 0.28;
        pincerOff.add(keel);
        keelGeo.dispose();

        if (carapaceSpines) {
            const spur = makeMesh(`scorpion_pincer_spur_${side}`, spurGeo, matClaw);
            spur.position.set(pElbow[0] + sgn * 0.018 * S, pElbow[1] + 0.014 * S, pElbow[2]);
            spur.rotation.set(0.25, 0, -sgn * (side === 'l' ? 0.65 : 0.45));
            pincerOff.add(spur);
        }

        const fixedPts = [
            [pWrist[0] - sgn * 0.028 * S, pWrist[1] - 0.006 * S, pWrist[2] + 0.125 * S],
            [pWrist[0] - sgn * 0.062 * S, pWrist[1] - 0.008 * S, pWrist[2] + 0.195 * S],
            [pWrist[0] - sgn * 0.115 * S, pWrist[1] - 0.002 * S, pWrist[2] + 0.240 * S]
        ];
        const fixedGeo = makeTaperedTube(fixedPts, [0.024 * S, 0.016 * S, 0.005 * S], 10, 8);
        pincerOff.add(makeMesh(`scorpion_pincer_fixed_${side}`, fixedGeo, matClaw));
        fixedGeo.dispose();

        const clawPivot = markNamedPart(makeBonePivot(`claw_${side}_pivot`, pincerOff, [pWrist[0] + sgn * 0.012 * S, pWrist[1] + 0.008 * S, pWrist[2] + 0.125 * S], {
            role: 'pincer_clamp', kind: 'skinned_bone', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: side === 'l' ? [-32, 8] : [-8, 32] }
        }));
        const movePts = [
            [0, 0, -0.014 * S],
            [-sgn * 0.018 * S, 0.004 * S, 0.068 * S],
            [-sgn * 0.088 * S, 0.002 * S, 0.122 * S]
        ];
        const moveGeo = makeTaperedTube(movePts, [0.021 * S, 0.015 * S, 0.005 * S], 10, 8);
        clawPivot.add(makeMesh(`scorpion_pincer_movable_${side}`, moveGeo, matClaw));
        moveGeo.dispose();
    }
    palmGeo.dispose(); collarGeo.dispose(); spurGeo.dispose();

    const legSpecs = [
        { idx: 1, zFrac: 0.44, reachX: 0.20 * S, kneeLift: 0.078 * S, zSweep: 0.11 * S },
        { idx: 2, zFrac: 0.16, reachX: 0.24 * S, kneeLift: 0.092 * S, zSweep: 0.03 * S },
        { idx: 3, zFrac: -0.14, reachX: 0.25 * S, kneeLift: 0.096 * S, zSweep: -0.05 * S },
        { idx: 4, zFrac: -0.44, reachX: 0.23 * S, kneeLift: 0.088 * S, zSweep: -0.13 * S }
    ];
    const kneeSphereGeo = new THREE.SphereGeometry(L.rFemur * 1.18, 8, 6);
    const footClawGeo = makeSmoothBlob(0.015 * S, { wSeg: 6, hSeg: 6, amp: 0.02, scaleX: 0.85, scaleY: 0.65, scaleZ: 1.55 });
    let frontLegLength = 0.24 * S;
    let rearLegLength = 0.24 * S;

    for (const cfg of legSpecs) {
        const zLeg = L.halfL * cfg.zFrac;
        const sLeg = torsoSpec.evalAtZ(zLeg);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const coxaPos = [sgn * (sLeg.rx * 0.84), sLeg.cy - sLeg.ry * 0.14, zLeg];
            const kneePos = [sgn * (sLeg.rx + cfg.reachX * 0.56), sLeg.cy + cfg.kneeLift, zLeg + cfg.zSweep * 0.46];
            const footPos = [sgn * (sLeg.rx + cfg.reachX), -L.hipY + 0.011 * S, zLeg + cfg.zSweep];
            const leg = buildMechanicalLeg(`leg_${side}${cfg.idx}`, bodyPivot, {
                coxaPos, kneePos, footPos,
                includeFemurPivot: true, includeAnklePivot: false,
                coxaAxes: ['y', 'z'],
                coxaLimitsDeg: { y: [-24, 24], z: [-18, 18] },
                femurLimitsDeg: { x: [-28, 28] },
                kneeLimitsDeg: { x: [-35, 35] }
            });
            if (cfg.idx === 1 && side === 'l') frontLegLength = leg.legLength;
            if (cfg.idx === 4 && side === 'l') rearLegLength = leg.legLength;

            const coxaCap = makeMesh(`scorpion_coxa_${side}${cfg.idx}`, kneeSphereGeo, matBelly);
            leg.coxaPivot.add(coxaCap);

            makeStrutBetween(`scorpion_femur_${side}${cfg.idx}`, [0, 0, 0], leg.femurEndLocal, [L.rCoxa, L.rFemur], matPlate, {
                embed: 0.012 * S, radialSeg: 8, parent: leg.femurHost
            });
            const kneeBall = makeMesh(`scorpion_knee_${side}${cfg.idx}`, kneeSphereGeo, matCarapace);
            leg.kneePivot.add(kneeBall);

            makeStrutBetween(`scorpion_tibia_${side}${cfg.idx}`, [0, 0, 0], leg.footEndLocal, [L.rFemur * 0.92, L.rTibia * 0.72], matCarapace, {
                embed: 0.010 * S, radialSeg: 8, parent: leg.kneePivot
            });
            const tarsus = makeMesh(`scorpion_tarsus_${side}${cfg.idx}`, footClawGeo, matClaw);
            tarsus.position.set(...leg.footEndLocal);
            leg.kneePivot.add(tarsus);
        }
    }
    kneeSphereGeo.dispose(); footClawGeo.dispose();

    const tc = L.tailCurl;
    const tailPts = [
        [0, 0, 0],
        [0, 0.075 * S * tc, -0.145 * S],
        [0, 0.235 * S * tc, -0.175 * S],
        [0, 0.365 * S * tc, -0.045 * S],
        [0, 0.385 * S * tc, 0.115 * S]
    ];
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCarapace, {
        scale: S, style: 'terrestrial', name: 'scorpion_metasoma',
        zAttach: -L.halfL * 0.80,
        points: tailPts,
        radii: [0.060 * S, 0.052 * S, 0.044 * S, 0.036 * S, 0.028 * S],
        boneCount: 4, bonePrefix: 'tail', tubularSeg: 18, radialSeg: 10
    });
    for (let i = 0; i < tailRes.bones.length; i++) {
        const b = tailRes.bones[i];
        registerJoint(b, { role: 'tail_strike', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-35, 30], y: [-25, 25] } });
        if (i < tailRes.bones.length - 1) {
            const ringR = (0.056 - i * 0.008) * S;
            const ringGeo = makeRoundedBox(ringR * 2.15, ringR * 1.45, 0.042 * S, ringR * 0.35, 1, 2.2);
            const ring = makeMesh(`scorpion_tail_segment_${i + 1}`, ringGeo, i % 2 === 0 ? matPlate : matCarapace);
            ring.position.set(0, 0.008 * S, 0);
            b.add(ring);
            ringGeo.dispose();
        }
    }

    const telsonGeo = makeSmoothBlob(L.rTelson, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.92, scaleY: 0.92, scaleZ: 1.32 });
    const telson = markNamedPart(makeMesh('scorpion_telson_vesicle', telsonGeo, matPlate));
    telson.position.set(0, 0.004 * S, 0.038 * S);
    tailRes.tipBone.add(telson);
    telsonGeo.dispose();

    const glandGeo = makeSmoothBlob(L.rTelson * 0.68, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.12, scaleY: 0.72, scaleZ: 0.95 });
    const venomGland = makeMesh('scorpion_venom_gland', glandGeo, matVenom, false);
    venomGland.position.set(0, 0.018 * S, 0.036 * S);
    tailRes.tipBone.add(venomGland);
    glandGeo.dispose();

    const stingerPts = [
        [0, 0.006 * S, 0.072 * S],
        [0, -0.002 * S, 0.135 * S],
        [0, -0.044 * S, 0.172 * S]
    ];
    const stingerGeo = makeTaperedTube(stingerPts, [0.018 * S, 0.011 * S, 0.0025 * S], 10, 8);
    const stinger = markNamedPart(makeMesh('scorpion_aculeus_stinger', stingerGeo, matClaw));
    tailRes.tipBone.add(stinger);
    stingerGeo.dispose();

    const seatPt = torsoSpec.evalSurfaceAt(0, 0, 0.024 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headPivot, [0, L.headH * 0.56, L.headLen * 0.25], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, -0.006 * S, 0.048 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('stinger_fx', tailRes.tipBone, [0, -0.044 * S, 0.175 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_status'] });

    addAutoCollider(torsoMesh, { name: 'col_scorpion_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(telson, { name: 'col_scorpion_stinger', type: 'sphere', parentNode: tailRes.tipBone, layer: 'creature' });

    const axleSpan = (legSpecs[0].zFrac - legSpecs[3].zFrac) * L.halfL;
    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegLength + rearLegLength) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLength.toFixed(4)),
            rearLegLength: Number(rearLegLength.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number(axleSpan.toFixed(4)),
            tailLength: Number((0.62 * S * tc).toFixed(4))
        }
    });
}