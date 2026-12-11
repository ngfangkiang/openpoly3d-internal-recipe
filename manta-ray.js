// Asset: manta_ray | Pack: underwater | OpenPoly3D V1.0 Recipe
// Oceanic Manta Ray with 2-stage flapping airfoil wings, curled cephalic lobes, and skinned whip tail.

export const meta = {
    id: 'manta_ray',
    name: 'Oceanic Manta Ray',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'aquatic_glider', 'bioluminescent_markings'],
    sceneTags: ['aquatic', 'manta_ray', 'ray', 'underwater', 'ocean', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oceanic_cobalt', options: ['oceanic_cobalt', 'reef_midnight', 'coral_albino'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.32, min: 1.08, max: 1.56, step: 0.12 },
        wingSpan: { type: 'number', group: 'proportion', default: 2.40, min: 1.90, max: 2.90, step: 0.20 },
        crestStyle: { type: 'select', group: 'structure', default: 'reef_horns', options: ['smooth', 'reef_horns', 'remora_escort'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Oceanic Manta',
            values: { colorway: 'oceanic_cobalt', accentColor: '', bodyLength: 1.32, wingSpan: 2.40, crestStyle: 'reef_horns', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Juvenile Reef Ray',
            values: { colorway: 'coral_albino', accentColor: '', bodyLength: 1.08, wingSpan: 1.90, crestStyle: 'smooth', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Giant Pelagic Matriarch',
            values: { colorway: 'reef_midnight', accentColor: '', bodyLength: 1.56, wingSpan: 2.90, crestStyle: 'remora_escort', nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Abyssal Glide',
            values: { colorway: 'oceanic_cobalt', accentColor: '#00E5FF', bodyLength: 1.32, wingSpan: 2.46, crestStyle: 'reef_horns', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Midnight Escort',
            values: { colorway: 'reef_midnight', accentColor: '#FF9E2C', bodyLength: 1.44, wingSpan: 2.64, crestStyle: 'remora_escort', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['coral_reef_arch', 'hammerhead_shark', 'sea_turtle_glider', 'bioluminescent_jellyfish'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeBonePivot, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures, buildStylizedEye,
        buildCreatureFin, buildCreatureTail,
        makeLoftSurface, makeTaperedTube, makeCurvedPatch, makeLatheProfile, makeSmoothBlob, makeFaceted,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oceanic_cobalt', 'reef_midnight', 'coral_albino'], 'oceanic_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.08, 1.56, 1.32);
    const wingSpan = clamp(options.wingSpan, 1.90, 2.90, 2.40);
    const crestStyle = pick(options.crestStyle, ['smooth', 'reef_horns', 'remora_escort'], 'reef_horns');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.82, 1.22, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, wingSpan, crestStyle, nightMode, scale: S });

    const PALETTES = {
        oceanic_cobalt: {
            dorsal: '#1B3B5A',
            belly: '#EBF3F7',
            fin: '#13283D',
            chevron: '#9ED2E6',
            cartilage: '#C4B9A5',
            glow: '#00E5FF',
            remora: '#5A768C'
        },
        reef_midnight: {
            dorsal: '#181E2E',
            belly: '#D6DDE6',
            fin: '#2A334B',
            chevron: '#6C84A8',
            cartilage: '#A8A39A',
            glow: '#FF9E2C',
            remora: '#465269'
        },
        coral_albino: {
            dorsal: '#D8E3EA',
            belly: '#FFF8EE',
            fin: '#96B2C4',
            chevron: '#F2C6B8',
            cartilage: '#D9CBB8',
            glow: '#FF6E9A',
            remora: '#E09B84'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oceanic_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfSpan = wingSpan * 0.5 * S;
    const shoulderX = 0.28 * S;
    const wingReach = Math.max(0.48 * S, halfSpan - shoulderX);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.34 * S,
        chestRy: 0.145 * S,
        headLen: 0.36 * S,
        halfSpan,
        shoulderX,
        shoulderZ: 0.08 * S,
        innerSpan: wingReach * 0.54,
        outerSpan: wingReach * 0.46,
        innerLiftY: 0.055 * S,
        innerSweepZ: 0.14 * S,
        outerLiftY: 0.075 * S,
        outerSweepZ: 0.34 * S,
        cephalicX: 0.175 * S,
        cephalicLen: 0.31 * S,
        tailLen: 1.05 * S,
        rEye: 0.026 * S,
        rBarnacle: 0.018 * S,
        rSpine: 0.014 * S
    });

    const matDorsal = makeMat('mat_manta_dorsal', 'organic_skin', {
        color: pal.dorsal, roughness: 0.42, metalness: 0.04, microKind: 'hide_wrinkle', aoMode: 'cool'
    });
    const matBelly = makeMat('mat_manta_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02, aoMode: 'warm'
    });
    const matFin = makeMat('mat_manta_fin', 'secondary_trim', {
        color: pal.fin, roughness: 0.50, metalness: 0.04, microKind: 'hide_wrinkle'
    });
    const matCartilage = makeMat('mat_manta_cartilage', 'stone_mineral', {
        color: pal.cartilage, roughness: 0.84, metalness: 0.02, microKind: 'horn_bone'
    });
    const matRemora = makeMat('mat_manta_remora', 'secondary_trim', {
        color: pal.remora, roughness: 0.44, metalness: 0.05, microKind: 'scales'
    });
    const matGlow = makeMat('mat_manta_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matChevronDecal = makeCanvasDecal('mat_manta_chevron_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.chevron;
        for (const sgn of [-1, 1]) {
            ctx.save();
            ctx.translate(w * 0.5, h * 0.5);
            ctx.scale(sgn, 1);
            ctx.beginPath();
            ctx.moveTo(w * 0.06, -h * 0.34);
            ctx.bezierCurveTo(w * 0.28, -h * 0.38, w * 0.44, -h * 0.14, w * 0.36, h * 0.12);
            ctx.bezierCurveTo(w * 0.28, h * 0.26, w * 0.14, h * 0.16, w * 0.08, h * 0.02);
            ctx.bezierCurveTo(w * 0.04, -h * 0.10, w * 0.03, -h * 0.24, w * 0.06, -h * 0.34);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }
        ctx.fillStyle = glowHex;
        ctx.globalAlpha = 0.72;
        const spots = [
            [-0.14, -0.04, 0.018], [0.14, -0.04, 0.018],
            [-0.19, 0.08, 0.015], [0.19, 0.08, 0.015],
            [-0.11, 0.20, 0.014], [0.11, 0.20, 0.014],
            [-0.07, 0.31, 0.011], [0.07, 0.31, 0.011]
        ];
        for (const [sx, sy, sr] of spots) {
            ctx.beginPath();
            ctx.arc(w * (0.5 + sx), h * (0.5 + sy), w * sr, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        size: 512, roughness: 0.44, metalness: 0.02, transparent: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.48,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oceanic_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_manta_dorsal) matByName.mat_manta_dorsal.color.set(p.dorsal);
        if (matByName.mat_manta_belly) matByName.mat_manta_belly.color.set(p.belly);
        if (matByName.mat_manta_fin) matByName.mat_manta_fin.color.set(p.fin);
        if (matByName.mat_manta_cartilage) matByName.mat_manta_cartilage.color.set(p.cartilage);
        if (matByName.mat_manta_remora) matByName.mat_manta_remora.color.set(p.remora);
        if (matByName.mat_manta_glow) {
            matByName.mat_manta_glow.color.set(g);
            setDayEmissive(matByName.mat_manta_glow, g, 0.35);
            setNightEmissive(matByName.mat_manta_glow, g, 1.55);
        }
        if (matByName.mat_manta_chevron_decal) {
            setDayEmissive(matByName.mat_manta_chevron_decal, g, 0.10);
            setNightEmissive(matByName.mat_manta_chevron_decal, g, 0.48);
        }
    });

    // ---- 1. Central Hydrodynamic Disc Body ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-32, 32], z: [-28, 28] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.84, 0.40, 0.015 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.03, bellyFlat: 0.34
    });
    const torsoMesh = markNamedPart(makeMesh('manta_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 20, radialSeg: 18 }), matDorsal));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0.02 * S);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.48, L.len * 0.72, 0.012 * S, 1 / (sMid.rx * 1.35), 0, { segX: 12, segY: 12, oval: 0.88 });
    const bellyMesh = makeMesh('manta_belly', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, 0.02 * S);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    mountSurfaceDecal('manta_dorsal_chevron_decal', torsoMesh, matChevronDecal, [L.chestRx * 1.65, L.len * 0.64], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, -0.06 * S], parent: bodyPivot
    });

    // 5 pairs of ventral gill slits conformed to the curved underside
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let i = 0; i < 5; i++) {
            const zGill = L.halfL * (0.48 - i * 0.13);
            const gPt = torsoSpec.evalSurfaceAt(zGill, sgn * (146 * Math.PI / 180), 0.004 * S);
            const wSlit = (0.056 - i * 0.005) * S;
            const gillGeo = makeTaperedTube(
                [[-wSlit * 0.5, 0, 0.006 * S], [0, -0.004 * S, 0], [wSlit * 0.5, 0, -0.004 * S]],
                [0.0045 * S, 0.007 * S, 0.0045 * S],
                6, 5, { profile: 'd_trim', normalHint: [0, -1, 0] }
            );
            const gillMesh = makeMesh(`manta_gill_${tag}_${i + 1}`, gillGeo, matFin);
            gillMesh.position.set(gPt[0], gPt[1], gPt[2]);
            bodyPivot.add(gillMesh);
            gillGeo.dispose();
        }
    }

    // Dorsal spine nodules along the rear ridge for top-down and back-3/4 silhouette polish
    for (let i = 0; i < 5; i++) {
        const zSp = L.halfL * (0.28 - i * 0.17);
        const topPt = torsoSpec.evalSurfaceAt(zSp, 0, -0.004 * S);
        const nGeo = makeSmoothBlob(L.rSpine * (1.08 - i * 0.10), {
            wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.85, scaleY: 0.72, scaleZ: 1.85, seed: 41 + i
        });
        const nodule = makeMesh(`manta_spine_nodule_${i + 1}`, nGeo, i % 2 === 0 ? matFin : matGlow, i % 2 === 0);
        nodule.position.set(topPt[0], topPt[1] + 0.005 * S, topPt[2]);
        bodyPivot.add(nodule);
        nGeo.dispose();
    }

    // Hero Asymmetry: 3 sculpted reef barnacles clustered on the left dorsal shoulder
    const barnacleOffsets = [
        [0.14 * S, 0.18 * S, 1.12],
        [0.175 * S, 0.14 * S, 0.86],
        [0.125 * S, 0.12 * S, 0.72]
    ];
    for (let i = 0; i < barnacleOffsets.length; i++) {
        const [bx, bz, bScale] = barnacleOffsets[i];
        const bPt = torsoSpec.evalSurfaceAt(bz, 28 * Math.PI / 180, -0.005 * S);
        const rB = L.rBarnacle * bScale;
        const bGeo = makeLatheProfile(
            [[0, 0], [rB, 0], [rB * 0.88, rB * 0.45], [rB * 0.56, rB * 0.92], [rB * 0.34, rB * 0.72], [0, rB * 0.62]],
            8
        );
        const barnacle = makeMesh(`manta_barnacle_${i + 1}`, makeFaceted(bGeo), matCartilage);
        barnacle.position.set(bx, bPt[1] - 0.004 * S, bz);
        barnacle.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, -0.18 + (rand() - 0.5) * 0.10);
        bodyPivot.add(barnacle);
        bGeo.dispose();
    }

    // ---- 2. 2-Stage Articulated Pectoral Wings (+X = Left, -X = Right) ----
    const wingElbows = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;

        const shoulderPivot = markNamedPart(makeBonePivot(
            `wing_shoulder_${side}_pivot`,
            bodyPivot,
            [sgn * L.shoulderX, 0.005 * S, L.shoulderZ],
            {
                role: 'wing_shoulder', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
                limitsDeg: { y: [-16, 16], z: [-42, 42] }
            }
        ));

        const innerPath = [
            [-sgn * 0.09 * S, -0.006 * S, 0.02 * S],
            [sgn * L.innerSpan * 0.36, L.innerLiftY * 0.45, -L.innerSweepZ * 0.28],
            [sgn * L.innerSpan * 0.72, L.innerLiftY * 0.82, -L.innerSweepZ * 0.66],
            [sgn * (L.innerSpan + 0.035 * S), L.innerLiftY, -L.innerSweepZ]
        ];
        const innerStations = [
            { t: 0.0, profile: 'airfoil', thickness: 0.135 * S, chord: 0.78 * S },
            { t: 0.38, profile: 'airfoil', thickness: 0.102 * S, chord: 0.68 * S },
            { t: 0.74, profile: 'airfoil', thickness: 0.072 * S, chord: 0.52 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.052 * S, chord: 0.38 * S }
        ];
        const innerWingGeo = makeLoftSurface(innerPath, innerStations, {
            tubularSeg: 12, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1],
            mirrorBinormal: sgn < 0, smoothCapNormals: true
        });
        shoulderPivot.add(markNamedPart(makeMesh(`manta_wing_inner_${side}`, innerWingGeo, matDorsal)));
        innerWingGeo.dispose();

        // Swept leading-edge cartilage ridge & bioluminescent trim on inner wing
        const leadInnerPts = [
            [-sgn * 0.03 * S, 0.004 * S, 0.36 * S],
            [sgn * L.innerSpan * 0.42, L.innerLiftY * 0.52, 0.27 * S],
            [sgn * L.innerSpan * 0.96, L.innerLiftY + 0.004 * S, 0.06 * S]
        ];
        const leadInnerGeo = makeTaperedTube(leadInnerPts, [0.026 * S, 0.020 * S, 0.014 * S], 10, 6, {
            profile: 'd_trim', normalHint: [0, 1, 0]
        });
        shoulderPivot.add(makeMesh(`manta_wing_lead_${side}`, leadInnerGeo, matFin));
        leadInnerGeo.dispose();

        const glowStripPts = [
            [sgn * L.innerSpan * 0.16, L.innerLiftY * 0.32 + 0.038 * S, 0.10 * S],
            [sgn * L.innerSpan * 0.56, L.innerLiftY * 0.72 + 0.034 * S, -0.02 * S],
            [sgn * L.innerSpan * 0.94, L.innerLiftY + 0.024 * S, -0.11 * S]
        ];
        const glowStripGeo = makeTaperedTube(glowStripPts, [0.011 * S, 0.009 * S, 0.007 * S], 8, 6, {
            profile: 'd_trim', normalHint: [0, 1, 0]
        });
        shoulderPivot.add(makeMesh(`manta_wing_glow_${side}`, glowStripGeo, matGlow, false));
        glowStripGeo.dispose();

        const elbowPivot = markNamedPart(makeBonePivot(
            `wing_elbow_${side}_pivot`,
            shoulderPivot,
            [sgn * L.innerSpan, L.innerLiftY, -L.innerSweepZ],
            {
                role: 'wing_elbow', kind: 'skinned_bone', order: 'XYZ', axes: ['z'],
                limitsDeg: { z: [-48, 48] }
            }
        ));
        wingElbows[side] = elbowPivot;

        const outerPath = [
            [-sgn * 0.04 * S, -0.002 * S, 0.015 * S],
            [sgn * L.outerSpan * 0.38, L.outerLiftY * 0.42, -L.outerSweepZ * 0.34],
            [sgn * L.outerSpan * 0.76, L.outerLiftY * 0.80, -L.outerSweepZ * 0.74],
            [sgn * L.outerSpan, L.outerLiftY, -L.outerSweepZ]
        ];
        const outerStations = [
            { t: 0.0, profile: 'airfoil', thickness: 0.056 * S, chord: 0.40 * S },
            { t: 0.40, profile: 'airfoil', thickness: 0.038 * S, chord: 0.27 * S },
            { t: 0.78, profile: 'airfoil', thickness: 0.022 * S, chord: 0.14 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.010 * S, chord: 0.045 * S }
        ];
        const outerWingGeo = makeLoftSurface(outerPath, outerStations, {
            tubularSeg: 12, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1],
            mirrorBinormal: sgn < 0, smoothCapNormals: true
        });
        elbowPivot.add(markNamedPart(makeMesh(`manta_wing_outer_${side}`, outerWingGeo, matDorsal)));
        outerWingGeo.dispose();

        const tipTrimPts = [
            [sgn * L.outerSpan * 0.25, L.outerLiftY * 0.28 + 0.014 * S, -L.outerSweepZ * 0.16],
            [sgn * L.outerSpan * 0.65, L.outerLiftY * 0.70 + 0.010 * S, -L.outerSweepZ * 0.56],
            [sgn * L.outerSpan * 0.94, L.outerLiftY * 0.94 + 0.005 * S, -L.outerSweepZ * 0.90]
        ];
        const tipTrimGeo = makeTaperedTube(tipTrimPts, [0.011 * S, 0.008 * S, 0.005 * S], 8, 6, {
            profile: 'd_trim', normalHint: [0, 1, 0]
        });
        elbowPivot.add(makeMesh(`manta_wing_tip_trim_${side}`, tipTrimGeo, matFin));
        tipTrimGeo.dispose();
    }

    // ---- 3. Broad Manta Head, Lateral Eyes & Curled Cephalic Lobes ----
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.006 * S, L.halfL - 0.04 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-14, 14], y: [-22, 22], z: [-10, 10] }
    }));

    const headSpec = {
        headProfile: 'abyssal_predator',
        headLen: L.headLen,
        craniumW: 0.44 * S,
        craniumH: 0.185 * S,
        snoutW: 0.36 * S,
        snoutH: 0.105 * S,
        snoutDrop: 0.004 * S
    };
    const headMesh = markNamedPart(makeMesh('manta_head', makeCreatureHeadLoft(headSpec), matDorsal));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(
        headSpec,
        headMesh,
        headPivot,
        { skin: matDorsal, trim: matFin, trimDark: matFin },
        {
            archetypeRole: 'abyssal_predator',
            irisColor: glowHex,
            fangPairs: 0,
            jawOpenRatio: 0.16,
            hasArticulatedJaw: true,
            skipEyes: true,
            skipNose: true
        }
    );

    // Wide-set lateral manta eyes mounted on orbital ridges
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stalkGeo = makeSmoothBlob(0.036 * S, {
            wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.25, scaleY: 0.82, scaleZ: 1.15, seed: sgn > 0 ? 11 : 12
        });
        const stalk = makeMesh(`manta_eye_stalk_${side}`, stalkGeo, matFin);
        stalk.position.set(sgn * (L.cephalicX + 0.018 * S), 0.018 * S, L.headLen * 0.42);
        headPivot.add(stalk);
        stalkGeo.dispose();

        const eyeRes = buildStylizedEye(`manta_eye_${side}`, {
            radius: L.rEye,
            irisColor: glowHex,
            scleraColor: '#0C1824',
            pupilShape: 'round',
            highlightStyle: 'anime_dual',
            showLash: false,
            showEyelid: true,
            eyelidColor: pal.fin
        });
        eyeRes.group.position.set(sgn * (L.cephalicX + 0.036 * S), 0.020 * S, L.headLen * 0.45);
        eyeRes.group.rotation.set(0, sgn * 1.18, 0);
        headPivot.add(eyeRes.group);

        // Articulated curled cephalic lobe ("devil horn" plankton funnel)
        const cephPivot = markNamedPart(mountPivotAtLocal(
            `fin_${side}_pivot`,
            headPivot,
            [sgn * L.cephalicX, -0.008 * S, L.headLen * 0.54],
            {
                role: 'cephalic_lobe', order: 'XYZ', axes: ['x', 'y', 'z'],
                limitsDeg: { x: [-24, 24], y: [-35, 35], z: [-22, 22] }
            }
        ));

        const lobePts = [
            [0, 0, -0.03 * S],
            [sgn * 0.022 * S, -0.008 * S, L.cephalicLen * 0.36],
            [sgn * 0.012 * S, -0.020 * S, L.cephalicLen * 0.74],
            [-sgn * 0.022 * S, -0.012 * S, L.cephalicLen]
        ];
        const lobeGeo = makeTaperedTube(lobePts, [0.032 * S, 0.028 * S, 0.021 * S, 0.011 * S], 12, 8, {
            profile: 'ribbon', aspect: 2.1, normalHint: [0, 1, 0], twistDeg: sgn * 28
        });
        cephPivot.add(markNamedPart(makeMesh(`manta_cephalic_${side}`, lobeGeo, matDorsal)));
        lobeGeo.dispose();

        const innerVanePts = [
            [-sgn * 0.008 * S, -0.004 * S, 0.01 * S],
            [sgn * 0.004 * S, -0.016 * S, L.cephalicLen * 0.45],
            [-sgn * 0.016 * S, -0.018 * S, L.cephalicLen * 0.86]
        ];
        const innerVaneGeo = makeTaperedTube(innerVanePts, [0.018 * S, 0.015 * S, 0.008 * S], 8, 6, {
            profile: 'ribbon', aspect: 1.8, normalHint: [0, 1, 0]
        });
        cephPivot.add(makeMesh(`manta_cephalic_vane_${side}`, innerVaneGeo, matBelly));
        innerVaneGeo.dispose();

        if (crestStyle === 'reef_horns') {
            const ridgePts = [
                [sgn * 0.012 * S, 0.020 * S, 0.02 * S],
                [sgn * 0.028 * S, 0.018 * S, L.cephalicLen * 0.44],
                [sgn * 0.010 * S, 0.006 * S, L.cephalicLen * 0.84]
            ];
            const ridgeGeo = makeTaperedTube(ridgePts, [0.010 * S, 0.009 * S, 0.005 * S], 8, 6, {
                profile: 'd_trim', normalHint: [0, 1, 0]
            });
            cephPivot.add(makeMesh(`manta_cephalic_crest_${side}`, ridgeGeo, matGlow, false));
            ridgeGeo.dispose();
        }
    }

    // ---- 4. Dorsal Fin, Pelvic Fins & Skinned Whip Tail ----
    buildCreatureFin('manta_dorsal_fin', torsoSpec, matFin, {
        scale: S, placement: 'dorsal',
        zStart: -L.halfL * 0.44, zEnd: -L.halfL * 0.78,
        finSpan: 0.16 * S, sweepBack: 0.11 * S, thickness: 0.024 * S,
        rayCount: 3, rayMat: matGlow, parent: bodyPivot
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.66, sgn * (104 * Math.PI / 180), -0.02 * S);
        const pelvGeo = makeLoftSurface(
            [[0, 0, 0], [sgn * 0.14 * S, -0.006 * S, -0.07 * S], [sgn * 0.22 * S, -0.010 * S, -0.14 * S]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.026 * S, chord: 0.18 * S },
                { t: 0.6, profile: 'airfoil', thickness: 0.016 * S, chord: 0.12 * S },
                { t: 1.0, profile: 'airfoil', thickness: 0.008 * S, chord: 0.05 * S }
            ],
            { tubularSeg: 6, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorBinormal: sgn < 0 }
        );
        const pelvMesh = makeMesh(`manta_pelvic_${side}`, pelvGeo, matFin);
        pelvMesh.position.set(pPt[0], pPt[1], pPt[2]);
        bodyPivot.add(pelvMesh);
        pelvGeo.dispose();
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matDorsal, {
        scale: S, style: 'whip_ray', name: 'manta_whip_tail',
        length: L.tailLen, rMid: 0.024 * S, rTip: 0.007 * S,
        boneCount: 4, bonePrefix: 'tail', tubularSeg: 18, radialSeg: 8
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_whip', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-28, 28], y: [-38, 38] } });
    }

    const tailSpineGeo = makeTaperedTube(
        [[0, 0.012 * S, 0.02 * S], [0, 0.036 * S, -0.06 * S], [0, 0.022 * S, -0.14 * S]],
        [0.011 * S, 0.008 * S, 0.003 * S], 6, 5
    );
    tailRes.bones[0].add(makeMesh('manta_tail_spine', tailSpineGeo, matCartilage));
    tailSpineGeo.dispose();

    // ---- 5. Structure-Knob Variants: Reef Glow Crests OR Asymmetric Remora Escort ----
    if (crestStyle === 'reef_horns') {
        for (let i = 0; i < 3; i++) {
            const zC = L.halfL * (0.36 - i * 0.24);
            const cPt = torsoSpec.evalSurfaceAt(zC, 0, -0.004 * S);
            const cGeo = makeFaceted(new THREE.OctahedronGeometry((0.024 - i * 0.003) * S, 0));
            const crestGem = makeMesh(`manta_dorsal_crest_${i + 1}`, cGeo, matGlow, false);
            crestGem.position.set(cPt[0], cPt[1] + 0.018 * S, cPt[2]);
            crestGem.scale.set(0.65, 1.35, 1.85);
            bodyPivot.add(crestGem);
            cGeo.dispose();
        }
    } else if (crestStyle === 'remora_escort') {
        // Miniature remora hitchhiker tucked beneath the right rear flank (-X)
        const remPos = torsoSpec.evalSurfaceAt(-L.halfL * 0.22, -128 * Math.PI / 180, 0.012 * S);
        const remBodyGeo = makeLatheProfile(
            [
                [0, -0.16 * S], [0.012 * S, -0.11 * S], [0.028 * S, -0.02 * S],
                [0.032 * S, 0.08 * S], [0.022 * S, 0.14 * S], [0, 0.165 * S]
            ],
            10, [1.0, 1.0, 0.72]
        );
        remBodyGeo.rotateX(Math.PI * 0.5);
        const remBody = makeMesh('manta_remora_body', remBodyGeo, matRemora);
        remBody.position.set(remPos[0] - 0.01 * S, remPos[1] - 0.01 * S, remPos[2]);
        remBody.rotation.set(0.06, -0.14, 0.22);
        bodyPivot.add(remBody);
        remBodyGeo.dispose();

        const remTailGeo = makeTaperedTube(
            [[0, 0, -0.14 * S], [0, 0.030 * S, -0.22 * S]],
            [0.012 * S, 0.005 * S], 5, 5, { profile: 'ribbon', aspect: 2.0, normalHint: [0, 1, 0] }
        );
        remBody.add(makeMesh('manta_remora_tail', remTailGeo, matFin));
        remTailGeo.dispose();

        const remPadGeo = makeSmoothBlob(0.016 * S, { wSeg: 6, hSeg: 5, scaleX: 1.0, scaleY: 0.45, scaleZ: 2.2, seed: 88 });
        const remPad = makeMesh('manta_remora_suction_pad', remPadGeo, matCartilage);
        remPad.position.set(0, 0.020 * S, 0.06 * S);
        remBody.add(remPad);
        remPadGeo.dispose();

        for (const rSgn of [-1, 1]) {
            const rEyeGeo = makeSmoothBlob(0.007 * S, { wSeg: 6, hSeg: 5, seed: rSgn > 0 ? 91 : 92 });
            const rEye = makeMesh(`manta_remora_eye_${rSgn > 0 ? 'l' : 'r'}`, rEyeGeo, matGlow, false);
            rEye.position.set(rSgn * 0.022 * S, 0.004 * S, 0.105 * S);
            remBody.add(rEye);
            rEyeGeo.dispose();
        }
    }

    // ---- 6. Standard Sockets & Analytical Colliders ----
    addSocket('head_top', headPivot, [0, 0.11 * S, 0.06 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.02 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('rider_seat', bodyPivot, [0, L.chestRy + 0.012 * S, 0.04 * S], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider(torsoMesh, { name: 'col_manta_body', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        addCollider({
            name: `col_manta_wing_${side}`,
            type: 'box',
            parentNode: wingElbows[side],
            center: [sgn * L.outerSpan * 0.45, L.outerLiftY * 0.45, -L.outerSweepZ * 0.42],
            rot: [0, sgn * 0.34, sgn * 0.14],
            halfExtents: [L.outerSpan * 0.52, 0.045 * S, 0.22 * S],
            layer: 'creature'
        });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number((L.halfSpan * 2).toFixed(4)),
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}