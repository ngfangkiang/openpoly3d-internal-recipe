// Asset: venomous_scorpion | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Blueprint: Articulated 8-legged arachnid with arched skinned stinger tail, twin hinged pincers, and tiered chitin armor.
export const meta = {
    id: 'venomous_scorpion',
    name: 'Venomous Scorpion',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_creature', 'equippable_sockets'],
    sceneTags: ['scorpion', 'arachnid', 'venomous', 'insect', 'desert', 'creature'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_jade', options: ['obsidian_jade', 'desert_amber', 'crimson_emperor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.92, min: 0.78, max: 1.12, step: 0.04 },
        carapaceTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        tailArch: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Stalker', values: { colorway: 'obsidian_jade', accentColor: '', bodyLength: 0.92, carapaceTier: 2, tailArch: 1.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Juvenile', values: { colorway: 'desert_amber', accentColor: '', bodyLength: 0.78, carapaceTier: 0, tailArch: 0.80, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Crimson Emperor', values: { colorway: 'crimson_emperor', accentColor: '', bodyLength: 1.12, carapaceTier: 3, tailArch: 1.25, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Bioluminescent Hunter', values: { colorway: 'obsidian_jade', accentColor: '#39FF14', bodyLength: 0.96, carapaceTier: 2, tailArch: 1.10, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Dune Striker', values: { colorway: 'desert_amber', accentColor: '#FF9E2C', bodyLength: 1.04, carapaceTier: 1, tailArch: 0.90, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['giant_horned_beetle', 'desert_sand_viper', 'oasis_sandstone_ruin', 'alchemist_venom_vial'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeConformedSaddlePad,
        makeCurvedPatch, makeSmoothBlob, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, buildMechanicalLeg, makeSkinnedTube,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_jade', 'desert_amber', 'crimson_emperor'], 'obsidian_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.78, 1.12, 0.92);
    const carapaceTier = clampInt(options.carapaceTier, 0, 3, 2);
    const tailArch = clamp(options.tailArch, 0.75, 1.25, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, carapaceTier, tailArch, nightMode, scale: S });

    const PALETTES = {
        obsidian_jade: { chitin: '#272D38', plate: '#1B2029', ventral: '#574E45', metal: '#D4A24C', venom: '#39FF14' },
        desert_amber: { chitin: '#8C5225', plate: '#5C3116', ventral: '#D8B589', metal: '#C9963B', venom: '#FF9E2C' },
        crimson_emperor: { chitin: '#6E1E29', plate: '#3A121A', ventral: '#A87868', metal: '#D9A74A', venom: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_jade;
    const venomHex = resolveHex(accentColor, pal.venom);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.23 * S,
        chestRy: 0.145 * S,
        hipY: 0.24 * S,
        headLen: 0.19 * S,
        tailArch,
        carapaceTier,
        rCoxa: 0.036 * S,
        rFemur: 0.028 * S,
        rTibia: 0.020 * S,
        rClawTip: 0.008 * S,
        rEyeMain: 0.020 * S,
        rEyeSide: 0.011 * S,
        rTelson: 0.072 * S,
        frontLegZ: bodyLength * 0.22 * S,
        rearLegZ: -bodyLength * 0.24 * S
    });

    const matChitin = makeMat('mat_scorpion_chitin', 'primary_surface', {
        color: pal.chitin, roughness: 0.36, metalness: 0.14, hdrMetalness: 0.28, microKind: 'scales'
    });
    const matPlate = makeMat('mat_scorpion_plate', 'secondary_trim', {
        color: pal.plate, roughness: 0.28, metalness: 0.24, hdrMetalness: 0.46, microKind: 'horn_bone'
    });
    const matVentral = makeMat('mat_scorpion_ventral', 'organic_skin', {
        color: pal.ventral, roughness: 0.66, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matHardware = makeMat('mat_scorpion_hardware', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matEye = makeMat('mat_scorpion_eye', 'glass_clear', {
        color: '#111418', roughness: 0.08, metalness: 0.22
    });
    const matVenom = makeMat('mat_scorpion_venom', 'emissive_core', {
        color: venomHex, roughness: 0.14, metalness: 0.08,
        emissive: venomHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: venomHex, dayEmissiveIntensity: 0.35,
        nightEmissive: venomHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matMarking = makeCanvasDecal('mat_scorpion_marking', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = venomHex;
        ctx.lineWidth = Math.max(4, w * 0.032);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.14);
        ctx.lineTo(w * 0.72, h * 0.42);
        ctx.lineTo(w * 0.5, h * 0.62);
        ctx.lineTo(w * 0.28, h * 0.42);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.34, h * 0.72);
        ctx.lineTo(w * 0.5, h * 0.86);
        ctx.lineTo(w * 0.66, h * 0.72);
        ctx.stroke();
    }, {
        width: 256, height: 256, roughness: 0.32, metalness: 0.08,
        dayEmissive: venomHex, dayEmissiveIntensity: 0.18,
        nightEmissive: venomHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_jade;
        const vHex = rHex(applied.accentColor, p.venom);
        if (matByName.mat_scorpion_chitin) matByName.mat_scorpion_chitin.color.set(p.chitin);
        if (matByName.mat_scorpion_plate) matByName.mat_scorpion_plate.color.set(p.plate);
        if (matByName.mat_scorpion_ventral) matByName.mat_scorpion_ventral.color.set(p.ventral);
        if (matByName.mat_scorpion_hardware) matByName.mat_scorpion_hardware.color.set(p.metal);
        if (matByName.mat_scorpion_venom) {
            matByName.mat_scorpion_venom.color.set(vHex);
            setDayEmissive(matByName.mat_scorpion_venom, vHex, 0.35);
            setNightEmissive(matByName.mat_scorpion_venom, vHex, 1.65);
        }
        if (matByName.mat_scorpion_marking) {
            setDayEmissive(matByName.mat_scorpion_marking, vHex, 0.18);
            setNightEmissive(matByName.mat_scorpion_marking, vHex, 1.15);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-35, 35], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.94, 0.68, 0.025 * S, {
        dorsalRidge: 0.12, sternalKeel: 0.04, bellyFlat: 0.24,
        muscleProfile: { pectoralBulge: 0.12, ribFluting: 0.08, flankTuck: 0.05, haunchFlare: 0.06 }
    });
    const torsoMesh = markNamedPart(makeMesh('scorpion_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matChitin));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.56);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.74);

    // Ventral sternum patch
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.42, L.len * 0.64, 0.012 * S, 1 / (sMid.rx * 1.15), 0, { segX: 6, segY: 3, oval: 0.72 });
    const bellyMesh = makeMesh('scorpion_sternum', bellyGeo, matVentral);
    bellyMesh.position.set(0, sMid.botY + 0.008 * S, 0);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bodyPivot.add(bellyMesh);

    // Prosoma anterior dorsal shield
    const shieldGeo = makeConformedSaddlePad(torsoSpec, L.halfL * 0.16, L.halfL * 0.74, {
        segZ: 5, segA: 12, spanAngleDeg: 112, thickness: 0.018 * S, clearance: 0.006 * S
    });
    const shieldMesh = markNamedPart(makeMesh('prosoma_shield', shieldGeo, matPlate));
    bodyPivot.add(shieldMesh);
    mountSurfaceDecal('prosoma_decal', shieldMesh, matMarking, [0.16 * S, 0.18 * S], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0.02 * S, -0.02 * S], parent: bodyPivot
    });

    // Segmented mesosoma tergite plates (controlled by carapaceTier)
    const tergiteCount = carapaceTier >= 1 ? 5 : 3;
    for (let i = 0; i < tergiteCount; i++) {
        const zEnd = L.halfL * (0.14 - i * 0.18);
        const zStart = Math.max(-L.halfL * 0.80, zEnd - L.halfL * 0.17);
        const stepClear = (0.007 + (i % 2) * 0.004) * S;
        const tGeo = makeConformedSaddlePad(torsoSpec, zStart, zEnd, {
            segZ: 3, segA: 10, spanAngleDeg: 106 - i * 6,
            thickness: (0.014 + carapaceTier * 0.003) * S, clearance: stepClear
        });
        bodyPivot.add(makeMesh(`mesosoma_tergite_${i + 1}`, tGeo, i % 2 === 0 ? matPlate : matChitin));

        if (carapaceTier >= 2) {
            const zSpine = (zStart + zEnd) * 0.5;
            const ptTop = torsoSpec.evalSurfaceAt(zSpine, 0, stepClear + 0.016 * S);
            const spineGeo = makeRoundedBox(0.036 * S, 0.026 * S, 0.056 * S, 0.008 * S, 1, 2.3, 0.55);
            const spine = makeMesh(`dorsal_keel_${i + 1}`, spineGeo, matPlate);
            spine.position.set(ptTop[0], ptTop[1], ptTop[2]);
            spine.rotation.x = -0.22;
            bodyPivot.add(spine);
        }

        if (carapaceTier >= 3 && i < 4) {
            const zSp = (zStart + zEnd) * 0.5;
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const fFrame = torsoSpec.evalSurfaceFrameAt(zSp, sgn * 0.92, 0.008 * S);
                const barbGeo = makeLatheProfile([[0, 0], [0.014 * S, 0.005 * S], [0.006 * S, 0.042 * S], [0, 0.056 * S]], 7);
                const barb = makeMesh(`flank_barb_${i + 1}_${side}`, barbGeo, matPlate);
                barb.position.set(fFrame.pos[0], fFrame.pos[1], fFrame.pos[2]);
                barb.rotation.set(-0.35, 0, -sgn * 1.05);
                bodyPivot.add(barb);
            }
        }
    }

    // Asymmetric dorsal venom gland scar on right flank (Hero Asymmetry)
    const scarFrame = torsoSpec.evalSurfaceFrameAt(-L.halfL * 0.08, -0.68, 0.009 * S);
    const scarGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, scaleX: 1.3, scaleY: 0.55, scaleZ: 2.2, seed: 41 });
    const scarMesh = makeMesh('asymmetric_venom_gland_r', scarGeo, matVenom);
    scarMesh.position.set(scarFrame.pos[0], scarFrame.pos[1], scarFrame.pos[2]);
    scarMesh.rotation.set(0.1, -0.35, 0.55);
    bodyPivot.add(scarMesh);

    // Head, ocular tubercle, glossy arachnid eyes & chelicerae jaw
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, sFront.cy + 0.006 * S, L.halfL * 0.72], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 20], y: [-25, 25], z: [-10, 10] }
    }));
    const headSpec = {
        headProfile: 'arthropod_insect', headLen: L.headLen,
        craniumW: L.chestRx * 0.92, craniumH: L.chestRy * 0.88,
        snoutW: L.chestRx * 0.52, snoutH: L.chestRy * 0.54, snoutDrop: 0.015 * S
    };
    const headMesh = markNamedPart(makeMesh('scorpion_head', makeCreatureHeadLoft(headSpec), matPlate));
    headPivot.add(headMesh);

    const tubercleGeo = makeRoundedBox(0.082 * S, 0.036 * S, 0.072 * S, 0.012 * S, 2, 2.4, 0.78);
    const tubercle = makeMesh('ocular_tubercle', tubercleGeo, matChitin);
    tubercle.position.set(0, L.chestRy * 0.56, L.headLen * 0.16);
    headPivot.add(tubercle);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const mainEye = makeMesh(`eye_median_${side}`, makeSmoothBlob(L.rEyeMain, { wSeg: 8, hSeg: 6, scaleZ: 0.78 }), matEye);
        mainEye.position.set(sgn * 0.028 * S, L.chestRy * 0.62, L.headLen * 0.30);
        headPivot.add(mainEye);

        for (let k = 0; k < 2; k++) {
            const sideEye = makeMesh(`eye_lateral_${k + 1}_${side}`, makeSmoothBlob(L.rEyeSide, { wSeg: 7, hSeg: 5 }), matEye);
            sideEye.position.set(sgn * (0.068 + k * 0.018) * S, L.chestRy * (0.34 - k * 0.05), L.headLen * (0.48 - k * 0.14));
            headPivot.add(sideEye);
        }
    }

    const jawPivot = markNamedPart(mountPivotAtLocal('jaw_pivot', headPivot, [0, -0.025 * S, L.headLen * 0.52], {
        role: 'jaw_chomp', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
    }));
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const chelPts = [[sgn * 0.026 * S, 0, -0.015 * S], [sgn * 0.044 * S, -0.008 * S, 0.048 * S], [sgn * 0.018 * S, -0.024 * S, 0.088 * S]];
        const chelGeo = makeTaperedTube(chelPts, [0.024 * S, 0.018 * S, 0.006 * S], 8, 8);
        jawPivot.add(makeMesh(`chelicera_${side}`, chelGeo, matPlate));
        const fangGeo = makeLatheProfile([[0, 0], [0.008 * S, 0.004 * S], [0, 0.032 * S]], 6);
        const fang = makeMesh(`chelicera_fang_${side}`, fangGeo, matVenom);
        fang.position.set(sgn * 0.018 * S, -0.024 * S, 0.084 * S);
        fang.rotation.set(Math.PI * 0.62, 0, sgn * 0.28);
        jawPivot.add(fang);
    }

    // Twin articulated pedipalps / pincers
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pincerPivot = markNamedPart(mountPivotAtLocal(`pincer_${side}_pivot`, bodyPivot, [
            sgn * (L.chestRx * 0.80), sFront.cy - 0.006 * S, L.halfL * 0.64
        ], {
            role: 'pincer_arm', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-20, 20] }
        }));
        const pincerOffset = makeOffsetGroup(pincerPivot, `pincer_${side}_offset`, { rot: [0.06, -sgn * 0.14, 0] });

        const pElbow = [sgn * 0.16 * S, 0.02 * S, 0.14 * S];
        const pWrist = [sgn * 0.19 * S, -0.01 * S, 0.34 * S];
        pincerOffset.add(makeStrutBetween(`pincer_femur_${side}`, [0, 0, 0], pElbow, [0.038 * S, 0.034 * S], matChitin, { embed: 0.016 * S, radialSeg: 8 }));
        const elbowCap = makeMesh(`pincer_elbow_${side}`, makeSmoothBlob(0.044 * S, { wSeg: 8, hSeg: 6 }), matPlate);
        elbowCap.position.set(pElbow[0], pElbow[1], pElbow[2]);
        pincerOffset.add(elbowCap);

        pincerOffset.add(makeStrutBetween(`pincer_forearm_${side}`, pElbow, pWrist, [0.040 * S, 0.048 * S], matChitin, { embed: 0.016 * S, radialSeg: 8 }));

        // Asymmetric brass trophy ring on left pincer forearm
        if (side === 'l') {
            const ringGeo = makeLatheProfile([
                [0.044 * S, -0.018 * S], [0.056 * S, -0.014 * S], [0.056 * S, 0.014 * S], [0.044 * S, 0.018 * S], [0.044 * S, -0.018 * S]
            ], 12);
            const ring = makeMesh('pincer_trophy_ring_l', ringGeo, matHardware);
            ring.position.set((pElbow[0] + pWrist[0]) * 0.5, (pElbow[1] + pWrist[1]) * 0.5, (pElbow[2] + pWrist[2]) * 0.5);
            ring.rotation.set(Math.PI * 0.5, 0, -0.15);
            pincerOffset.add(ring);
        }

        // Chela palm
        const palmPos = [pWrist[0] - sgn * 0.015 * S, pWrist[1] + 0.008 * S, pWrist[2] + 0.09 * S];
        const palmGeo = makeSmoothBlob(0.088 * S, { wSeg: 10, hSeg: 8, scaleX: 0.88, scaleY: 0.68, scaleZ: 1.38, seed: side === 'l' ? 11 : 17 });
        const palmMesh = markNamedPart(makeMesh(`chela_palm_${side}`, palmGeo, matPlate));
        palmMesh.position.set(palmPos[0], palmPos[1], palmPos[2]);
        palmMesh.rotation.y = -sgn * 0.22;
        pincerOffset.add(palmMesh);

        if (carapaceTier >= 2) {
            const spurGeo = makeLatheProfile([[0, 0], [0.018 * S, 0.008 * S], [0.007 * S, 0.052 * S], [0, 0.068 * S]], 7);
            const spur = makeMesh(`chela_spur_${side}`, spurGeo, matPlate);
            spur.position.set(palmPos[0] + sgn * 0.058 * S, palmPos[1] + 0.022 * S, palmPos[2] - 0.02 * S);
            spur.rotation.set(-0.35, 0, -sgn * 0.92);
            pincerOffset.add(spur);
        }

        // Fixed outer claw finger
        const fixedPts = [
            [palmPos[0] + sgn * 0.032 * S, palmPos[1] - 0.004 * S, palmPos[2] + 0.065 * S],
            [palmPos[0] + sgn * 0.042 * S, palmPos[1] - 0.008 * S, palmPos[2] + 0.17 * S],
            [palmPos[0] - sgn * 0.022 * S, palmPos[1] - 0.014 * S, palmPos[2] + 0.265 * S]
        ];
        pincerOffset.add(makeMesh(`chela_fixed_${side}`, makeTaperedTube(fixedPts, [0.036 * S, 0.026 * S, 0.008 * S], 10, 8), matPlate));

        // Articulated inner movable claw finger
        const clawPivot = markNamedPart(mountPivotAtLocal(`claw_${side}_pivot`, pincerOffset, [
            palmPos[0] - sgn * 0.034 * S, palmPos[1] - 0.008 * S, palmPos[2] + 0.062 * S
        ], {
            role: 'claw_pinch', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: side === 'l' ? [-28, 12] : [-12, 28] }
        }));
        const clawOffset = makeOffsetGroup(clawPivot, `claw_${side}_offset`, { rot: [0, sgn * 0.12, 0] });
        const movPts = [
            [0, 0, -0.012 * S],
            [-sgn * 0.022 * S, -0.004 * S, 0.095 * S],
            [sgn * 0.020 * S, -0.010 * S, 0.185 * S]
        ];
        clawOffset.add(makeMesh(`chela_movable_${side}`, makeTaperedTube(movPts, [0.030 * S, 0.022 * S, 0.007 * S], 9, 8), matChitin));

        // Inner serration teeth
        for (let t = 0; t < 3; t++) {
            const toothGeo = makeRoundedBox(0.012 * S, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.2);
            const tooth = makeMesh(`chela_tooth_${t + 1}_${side}`, toothGeo, t === 2 ? matVenom : matHardware);
            tooth.position.set(sgn * (0.004 + t * 0.004) * S, -0.006 * S, (0.045 + t * 0.046) * S);
            clawOffset.add(tooth);
        }
    }

    // 8 Articulated walking legs (4 pairs: leg_l1..l4, leg_r1..r4) via buildMechanicalLeg
    const legSpecs = [
        { idx: 1, zFrac: 0.44, yawDeg: 28, reach: 0.36, kneeH: 0.13 },
        { idx: 2, zFrac: 0.14, yawDeg: 8, reach: 0.41, kneeH: 0.15 },
        { idx: 3, zFrac: -0.16, yawDeg: -14, reach: 0.43, kneeH: 0.16 },
        { idx: 4, zFrac: -0.46, yawDeg: -36, reach: 0.45, kneeH: 0.17 }
    ];
    let avgLegLength = 0;
    for (const ls of legSpecs) {
        const zLeg = L.halfL * ls.zFrac;
        const sLeg = torsoSpec.evalAtZ(zLeg);
        const coxaY = sLeg.cy - sLeg.ry * 0.36;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const yaw = sgn * ls.yawDeg;
            const yawRad = (yaw * Math.PI) / 180;
            const coxaX = sgn * (sLeg.rx * 0.86);
            const reach = ls.reach * S;
            const kneeOut = reach * 0.54;
            const footOut = reach;
            const coxaPos = [coxaX, coxaY, zLeg];
            const kneePos = [coxaX + sgn * Math.cos(yawRad) * kneeOut, coxaY + ls.kneeH * S, zLeg + Math.sin(yawRad) * kneeOut];
            const footPos = [coxaX + sgn * Math.cos(yawRad) * footOut, -L.hipY + 0.012 * S, zLeg + Math.sin(yawRad) * footOut];

            const leg = buildMechanicalLeg(`leg_${side}${ls.idx}`, bodyPivot, {
                coxaPos, kneePos, footPos, yawDeg: yaw,
                includeFemurPivot: true, includeAnklePivot: false,
                coxaAxes: ['y'], coxaLimitsDeg: { y: [-22, 22] },
                femurLimitsDeg: { z: [-28, 28] }, kneeLimitsDeg: { z: [-35, 35] }
            });
            avgLegLength += leg.legLength;

            const coxaCap = makeMesh(`coxa_cap_${side}${ls.idx}`, makeSmoothBlob(L.rCoxa, { wSeg: 7, hSeg: 5 }), matVentral);
            leg.coxaPivot.add(coxaCap);

            leg.femurHost.add(makeStrutBetween(`femur_${side}${ls.idx}`, [0, 0, 0], leg.femurEndLocal, [L.rFemur, L.rFemur * 0.84], matChitin, { embed: 0.014 * S, radialSeg: 7 }));

            const patella = makeMesh(`patella_${side}${ls.idx}`, makeSmoothBlob(L.rFemur * 1.12, { wSeg: 7, hSeg: 5 }), matPlate);
            leg.kneePivot.add(patella);

            leg.kneePivot.add(makeStrutBetween(`tibia_${side}${ls.idx}`, [0, 0, 0], leg.footEndLocal, [L.rTibia, L.rClawTip * 1.2], matPlate, { embed: 0.012 * S, radialSeg: 7 }));

            const clawGeo = makeLatheProfile([[0, 0], [L.rClawTip * 1.3, 0.006 * S], [0, 0.032 * S]], 6);
            const claw = makeMesh(`tarsus_claw_${side}${ls.idx}`, clawGeo, matHardware);
            claw.position.set(leg.footEndLocal[0], leg.footEndLocal[1] + 0.008 * S, leg.footEndLocal[2]);
            claw.rotation.x = Math.PI;
            leg.kneePivot.add(claw);
        }
    }
    avgLegLength /= (legSpecs.length * 2);

    // Arched segmented metasoma tail + glowing venom conduits + telson stinger
    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + sRear.ry * 0.14, -L.halfL * 0.76], {
        role: 'tail_base', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-35, 45], y: [-35, 35] }
    }));

    const archH = 0.66 * S * L.tailArch;
    const archBack = 0.34 * S;
    const tailPts = [
        [0, 0, 0.04 * S],
        [0, 0.12 * S * L.tailArch, -archBack * 0.62],
        [0, archH * 0.56, -archBack],
        [0, archH * 0.94, -archBack * 0.42],
        [0, archH, 0.14 * S * L.tailArch]
    ];
    const tailRadii = [0.095 * S, 0.076 * S, 0.062 * S, 0.050 * S, 0.038 * S];
    const tailRig = makeSkinnedTube('scorpion_tail', tailPts, tailRadii, matChitin, {
        boneCount: 4, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 18, radialSeg: 10
    });
    for (let i = 0; i < tailRig.bones.length; i++) {
        registerJoint(tailRig.bones[i], {
            role: 'tail_strike', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-28, 38], y: [-24, 24] }
        });

        // Segmented metasoma armor collar + glowing venom seam on each tail bone
        const segScale = 1 - i * 0.14;
        if (carapaceTier >= 1) {
            const segGeo = makeRoundedBox(0.118 * S * segScale, 0.096 * S * segScale, 0.110 * S * segScale, 0.022 * S * segScale, 2, 2.3);
            const segPlate = makeMesh(`metasoma_seg_${i + 1}`, segGeo, matPlate);
            segPlate.position.set(0, 0.012 * S * segScale, 0);
            segPlate.rotation.z = (rand() - 0.5) * 0.04;
            tailRig.bones[i].add(segPlate);
        }
        const seamGeo = makeSmoothBlob(0.022 * S * segScale, { wSeg: 7, hSeg: 5, scaleX: 1.8, scaleY: 0.55, scaleZ: 0.7 });
        const seam = makeMesh(`tail_venom_node_${i + 1}`, seamGeo, matVenom);
        seam.position.set(0, 0.048 * S * segScale, 0);
        tailRig.bones[i].add(seam);
    }

    // Telson venom bulb + razor aculeus stinger on tailRig.tipBone
    const telsonGeo = makeSmoothBlob(L.rTelson, { wSeg: 10, hSeg: 8, scaleX: 0.86, scaleY: 0.92, scaleZ: 1.34, seed: 73 });
    const telsonBulb = markNamedPart(makeMesh('telson_venom_bulb', telsonGeo, matVenom));
    telsonBulb.position.set(0, 0.01 * S, 0.055 * S);
    tailRig.tipBone.add(telsonBulb);

    if (carapaceTier >= 2) {
        const capGeo = makeConformedSaddlePad(torsoSpec, -0.06 * S, 0.06 * S, { segZ: 2, segA: 8, spanAngleDeg: 80, thickness: 0.008 * S, clearance: 0.004 * S });
        capGeo.dispose();
        const collarGeo = makeLatheProfile([
            [0, -0.022 * S], [0.052 * S, -0.022 * S], [0.068 * S, 0.014 * S], [0.048 * S, 0.032 * S], [0, 0.032 * S]
        ], 10);
        const collar = makeMesh('telson_collar', collarGeo, matPlate);
        collar.position.set(0, 0.008 * S, 0.008 * S);
        collar.rotation.x = Math.PI * 0.5;
        tailRig.tipBone.add(collar);
    }

    const stingerPts = [
        [0, 0.012 * S, 0.11 * S],
        [0, -0.008 * S, 0.21 * S],
        [0, -0.072 * S, 0.275 * S]
    ];
    const stingerMesh = markNamedPart(makeMesh('aculeus_stinger', makeTaperedTube(stingerPts, [0.030 * S, 0.016 * S, 0.003 * S], 10, 8), matPlate));
    tailRig.tipBone.add(stingerMesh);

    const dropGeo = makeSmoothBlob(0.014 * S, { wSeg: 7, hSeg: 6, scaleY: 1.4 });
    const venomDrop = makeMesh('stinger_venom_drop', dropGeo, matVenom);
    venomDrop.position.set(0, -0.076 * S, 0.276 * S);
    tailRig.tipBone.add(venomDrop);

    // Strongly-bound sockets
    addSocket('head_top', headPivot, [0, L.chestRy * 0.85, L.headLen * 0.18], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, -0.018 * S, 0.095 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('rider_seat', bodyPivot, torsoSpec.evalSurfaceAt(0.02 * S, 0, 0.032 * S), [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('custom_stinger_fx', tailRig.tipBone, [0, -0.076 * S, 0.285 * S], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_trail'] });

    // Analytical colliders
    addAutoCollider(torsoMesh, { name: 'col_scorpion_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z', pad: 0.04 * S });
    addAutoCollider(telsonBulb, { name: 'col_scorpion_stinger', type: 'sphere', parentNode: tailRig.tipBone, layer: 'creature', pad: 0.03 * S });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(avgLegLength.toFixed(4)),
            frontLegLength: Number(avgLegLength.toFixed(4)),
            rearLegLength: Number(avgLegLength.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontLegZ - L.rearLegZ).toFixed(4)),
            stridePhaseCount: 4
        }
    });
}