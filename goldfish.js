// Asset: goldfish | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2C aquatic_flyer) | Rig: aquatic_flyer | Style: vinyl_chibi
// Ornamental fancy goldfish with articulated pectoral/jaw/tail rig, Oranda wen/pearl crown, and veil tail.

export const meta = {
    id: 'goldfish',
    name: 'Ornamental Fancy Goldfish',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'ornamental_pet', 'bioluminescent_fins'],
    sceneTags: ['goldfish', 'fish', 'aquatic', 'underwater', 'ornamental', 'koi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_gold', options: ['imperial_gold', 'calico_shubunkin', 'black_moor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyPlumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        finFlow: { type: 'number', group: 'proportion', default: 0.44, min: 0.28, max: 0.58, step: 0.06 },
        crestStyle: { type: 'select', group: 'structure', default: 'oranda_wen', options: ['oranda_wen', 'pearl_crown', 'sleek_comet'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Imperial Oranda',
            values: { colorway: 'imperial_gold', accentColor: '', bodyPlumpness: 1.0, finFlow: 0.44, crestStyle: 'oranda_wen', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Darting Comet',
            values: { colorway: 'calico_shubunkin', accentColor: '', bodyPlumpness: 0.85, finFlow: 0.28, crestStyle: 'sleek_comet', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Royal Pearlscale',
            values: { colorway: 'imperial_gold', accentColor: '#FFD166', bodyPlumpness: 1.20, finFlow: 0.58, crestStyle: 'pearl_crown', nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Lantern Black Moor',
            values: { colorway: 'black_moor', accentColor: '#00E5FF', bodyPlumpness: 1.05, finFlow: 0.48, crestStyle: 'oranda_wen', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Calico Veil Crown',
            values: { colorway: 'calico_shubunkin', accentColor: '#FF3B6B', bodyPlumpness: 0.90, finFlow: 0.52, crestStyle: 'pearl_crown', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['koi_carp', 'betta_fighting_fish', 'coral_reef_cluster', 'aquarium_lantern_rock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, makeBonePivot, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildStylizedEye,
        buildCreatureFin, buildCreatureTail, makeTaperedTube, makeCurvedPatch,
        makeSmoothBlob, makeLoftSurface, makeFaceted, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_gold', 'calico_shubunkin', 'black_moor'], 'imperial_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyPlumpness = clamp(options.bodyPlumpness, 0.85, 1.20, 1.0);
    const finFlow = clamp(options.finFlow, 0.28, 0.58, 0.44);
    const crestStyle = pick(options.crestStyle, ['oranda_wen', 'pearl_crown', 'sleek_comet'], 'oranda_wen');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyPlumpness, finFlow, crestStyle, nightMode, scale: S });

    const PALETTES = {
        imperial_gold: {
            body: '#F2741F',
            belly: '#FFF1D6',
            spot: '#D62828',
            fin: '#FFB35C',
            ray: '#E6A832',
            wen: '#D93829',
            iris: '#F4A226',
            glow: '#FF9E2C'
        },
        calico_shubunkin: {
            body: '#F4ECE1',
            belly: '#FFF9F0',
            spot: '#D9432B',
            fin: '#B8D4E3',
            ray: '#D4A24C',
            wen: '#E05338',
            iris: '#2F6FD6',
            glow: '#FF6B8B'
        },
        black_moor: {
            body: '#262933',
            belly: '#4A4E5E',
            spot: '#8A5A2B',
            fin: '#3E4454',
            ray: '#C99A45',
            wen: '#353947',
            iris: '#FF9E2C',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isSleek = crestStyle === 'sleek_comet';
    const L = strictLayout({
        S,
        bodyLen: (isSleek ? 0.96 : 0.82) * S,
        halfL: (isSleek ? 0.48 : 0.41) * S,
        chestRx: 0.22 * bodyPlumpness * S,
        chestRy: 0.27 * bodyPlumpness * S,
        headLen: 0.34 * S,
        craniumW: 0.27 * bodyPlumpness * S,
        craniumH: 0.24 * bodyPlumpness * S,
        finSpan: finFlow * S,
        tailLen: (isSleek ? 0.56 : 0.46) * S,
        rEye: (colorway === 'black_moor' ? 0.056 : 0.048) * S
    });

    const matBody = makeMat('mat_goldfish_body', 'organic_skin', {
        color: pal.body, roughness: 0.38, metalness: 0.06, microKind: 'scales',
        clearcoat: 0.35, clearcoatRoughness: 0.22
    });
    const matBelly = makeMat('mat_goldfish_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.46, metalness: 0.04, clearcoat: 0.18, clearcoatRoughness: 0.32
    });
    const matSpot = makeMat('mat_goldfish_spot', 'cloth_accent', {
        color: pal.spot, roughness: 0.42, metalness: 0.04, microKind: 'scales'
    });
    const matFin = makeMat('mat_goldfish_fin', 'secondary_trim', {
        color: pal.fin, roughness: 0.56, metalness: 0.02
    });
    const matRay = makeMat('mat_goldfish_ray', 'metal_hardware', {
        color: pal.ray, roughness: 0.28, metalness: 0.48, hdrMetalness: 0.72
    });
    const matWen = makeMat('mat_goldfish_wen', 'organic_skin', {
        color: pal.wen, roughness: 0.34, metalness: 0.04, clearcoat: 0.30, clearcoatRoughness: 0.24
    });
    const matMouth = makeMat('mat_goldfish_mouth', 'organic_skin', {
        color: '#54242C', roughness: 0.70, metalness: 0.02
    });
    const matGlow = makeMat('mat_goldfish_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalDorsalMat = makeCanvasDecal('mat_goldfish_dorsal_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = pal.spot;
        ctx.globalAlpha = 0.82;
        for (let row = -1; row <= 1; row++) {
            for (let col = -1; col <= 1; col++) {
                const px = cx + col * w * 0.16 + (row % 2 === 0 ? 0 : w * 0.08);
                const py = cy + row * h * 0.18;
                ctx.beginPath();
                ctx.arc(px, py, w * 0.11, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        ctx.strokeStyle = pal.ray;
        ctx.lineWidth = w * 0.024;
        ctx.globalAlpha = 0.90;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 256, roughness: 0.36, metalness: 0.08, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_goldfish_body) matByName.mat_goldfish_body.color.set(p.body);
        if (matByName.mat_goldfish_belly) matByName.mat_goldfish_belly.color.set(p.belly);
        if (matByName.mat_goldfish_spot) matByName.mat_goldfish_spot.color.set(p.spot);
        if (matByName.mat_goldfish_fin) matByName.mat_goldfish_fin.color.set(p.fin);
        if (matByName.mat_goldfish_ray) matByName.mat_goldfish_ray.color.set(p.ray);
        if (matByName.mat_goldfish_wen) matByName.mat_goldfish_wen.color.set(p.wen);
        if (matByName.mat_goldfish_glow) {
            matByName.mat_goldfish_glow.color.set(g);
            setDayEmissive(matByName.mat_goldfish_glow, g, 0.28);
            setNightEmissive(matByName.mat_goldfish_glow, g, 1.55);
        }
    });

    // 1. Primary Root & Plump Hydrodynamic Torso
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-35, 35], z: [-22, 22] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.chestRx, L.chestRy, 0.86, 0.56, 0.032 * S, {
        dorsalRidge: 0.12, sternalKeel: 0.18, bellyFlat: 0.06
    });
    const torsoMesh = markNamedPart(makeMesh('goldfish_torso', torsoSpec.makeTorsoGeo(), matBody));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.bodyLen * 0.58, 0.010 * S, 1 / (sMid.rx * 1.02), 0, { oval: 0.88 });
    const bellyMesh = makeMesh('goldfish_belly', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, 0.02 * S);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    // Asymmetric hero calico / tancho markings on left shoulder & right rear flank
    const spotConfigs = [
        { name: 'goldfish_spot_shoulder_l', z: L.halfL * 0.24, ang: 56 * Math.PI / 180, w: 0.15 * S, h: 0.17 * S },
        { name: 'goldfish_spot_flank_r', z: -L.halfL * 0.18, ang: -74 * Math.PI / 180, w: 0.13 * S, h: 0.14 * S }
    ];
    for (const sc of spotConfigs) {
        const frame = torsoSpec.evalSurfaceFrameAt(sc.z, sc.ang, 0.003 * S);
        const patchGeo = makeCurvedPatch(sc.w, sc.h, 0.009 * S, 1 / (L.chestRx * 1.15), 1 / (L.bodyLen * 0.9), { oval: 0.92 });
        const patch = makeMesh(sc.name, patchGeo, matSpot);
        patch.position.set(frame.pos[0], frame.pos[1], frame.pos[2]);
        patch.rotation.set(frame.rotLongitudinal[0], frame.rotLongitudinal[1], frame.rotLongitudinal[2]);
        bodyPivot.add(patch);
        patchGeo.dispose();
    }

    // Flush curved gill covers (operculum) & inner gill trim
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const gillPt = torsoSpec.evalSurfaceAt(L.halfL * 0.46, sgn * (94 * Math.PI / 180), 0.004 * S);
        const gillGeo = makeTaperedTube(
            [[0, 0.088 * S, 0.024 * S], [sgn * 0.014 * S, 0, -0.008 * S], [0, -0.082 * S, 0.020 * S]],
            [0.011 * S, 0.018 * S, 0.010 * S], 10, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] }
        );
        const gill = markNamedPart(makeMesh(`goldfish_operculum_${side}`, gillGeo, matBelly));
        gill.position.set(gillPt[0], gillPt[1], gillPt[2]);
        bodyPivot.add(gill);
        gillGeo.dispose();

        const rimPt = torsoSpec.evalSurfaceAt(L.halfL * 0.41, sgn * (94 * Math.PI / 180), 0.005 * S);
        const rimGeo = makeTaperedTube(
            [[0, 0.070 * S, 0.016 * S], [sgn * 0.010 * S, 0, -0.006 * S], [0, -0.064 * S, 0.014 * S]],
            [0.005 * S, 0.008 * S, 0.005 * S], 8, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] }
        );
        const rim = makeMesh(`goldfish_gill_rim_${side}`, rimGeo, matRay);
        rim.position.set(rimPt[0], rimPt[1], rimPt[2]);
        bodyPivot.add(rim);
        rimGeo.dispose();
    }

    // Sculpted lateral scale shingles along both flanks for rich side & back-3/4 silhouette
    const scaleZs = [L.halfL * 0.16, -L.halfL * 0.08, -L.halfL * 0.34];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        scaleZs.forEach((zPos, idx) => {
            const pt = torsoSpec.evalSurfaceAt(zPos, sgn * (86 * Math.PI / 180), 0.003 * S);
            const ribGeo = makeTaperedTube(
                [[0, 0.044 * S, 0.012 * S], [sgn * 0.009 * S, 0, -0.005 * S], [0, -0.044 * S, 0.012 * S]],
                [0.006 * S, 0.010 * S, 0.006 * S], 6, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] }
            );
            const rib = makeMesh(`goldfish_scale_rib_${side}_${idx + 1}`, ribGeo, idx === 1 ? matSpot : matRay);
            rib.position.set(pt[0], pt[1], pt[2]);
            bodyPivot.add(rib);
            ribGeo.dispose();
        });
    }

    // Dorsal pearl studs along upper spine (top-down & back-3/4 detail)
    const pearlZs = [L.halfL * 0.52, L.halfL * 0.34, -L.halfL * 0.56, -L.halfL * 0.72];
    pearlZs.forEach((zPos, idx) => {
        const topPt = torsoSpec.evalSurfaceAt(zPos, 0, 0.006 * S);
        const rStud = (idx === 0 || idx === 3 ? 0.016 : 0.020) * S;
        const studGeo = makeSmoothBlob(rStud, { wSeg: 10, hSeg: 8, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.15, seed: 11 + idx });
        const stud = makeMesh(`goldfish_dorsal_pearl_${idx + 1}`, studGeo, idx % 2 === 0 ? matRay : matGlow, false);
        stud.position.set(topPt[0], topPt[1], topPt[2]);
        bodyPivot.add(stud);
        studGeo.dispose();
    });

    // Painted dorsal crest medallion decal
    mountSurfaceDecal('goldfish_dorsal_crest_decal', torsoMesh, decalDorsalMat, [0.16 * S, 0.16 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, -0.08 * S], conformToSurface: 'auto', parent: bodyPivot
    });

    // 2. Head, Expressive Telescope Eyes, Articulated Jaw & Crest/Wen Structure
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.012 * S, L.halfL - 0.04 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-28, 28], z: [-14, 14] }
    }));

    const headSpec = {
        stylizedPet: true,
        headProfile: 'default',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: 0.15 * S,
        snoutH: 0.13 * S,
        snoutDrop: 0.015 * S,
        cheekFullness: 0.22,
        faceFlatten: 0.18
    };
    const headMesh = markNamedPart(makeMesh('goldfish_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);

    // Expressive glossy stylized eyes + sculpted orbital rings
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyePt = evalCreatureHeadPoint(headSpec, 0.56, sgn * 76, 0.010 * S);
        const eyeRes = buildStylizedEye(`goldfish_eye_${side}`, {
            radius: L.rEye,
            irisColor: pal.iris,
            scleraColor: '#FFFDF8',
            pupilShape: 'round',
            highlightStyle: 'anime_dual',
            depthScale: 0.78,
            showLash: false,
            showEyelid: true,
            eyelidColor: pal.body
        });
        eyeRes.group.position.set(eyePt[0], eyePt[1], eyePt[2]);
        eyeRes.group.rotation.y = sgn * 1.12;
        headPivot.add(eyeRes.group);

        const rOrb = L.rEye * 1.16;
        const orbPts = [];
        for (let i = 0; i <= 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            orbPts.push([Math.cos(a) * rOrb, Math.sin(a) * rOrb, 0]);
        }
        const orbGeo = makeTaperedTube(orbPts, 0.013 * S, 14, 6, { closed: true });
        const orbMesh = makeMesh(`goldfish_eye_ring_${side}`, orbGeo, matBelly);
        orbMesh.position.set(eyePt[0] - sgn * 0.008 * S, eyePt[1], eyePt[2]);
        orbMesh.rotation.y = sgn * 1.12;
        headPivot.add(orbMesh);
        orbGeo.dispose();
    }

    // Upper pouting lip
    const upperLipPt = evalCreatureHeadPoint(headSpec, 0.94, 18, 0.002 * S);
    const upperLipGeo = makeTaperedTube(
        [[-0.048 * S, -0.006 * S, -0.018 * S], [0, 0.008 * S, 0.014 * S], [0.048 * S, -0.006 * S, -0.018 * S]],
        [0.012 * S, 0.018 * S, 0.012 * S], 10, 6
    );
    const upperLip = makeMesh('goldfish_lip_upper', upperLipGeo, matWen);
    upperLip.position.set(upperLipPt[0], upperLipPt[1], upperLipPt[2]);
    headPivot.add(upperLip);
    upperLipGeo.dispose();

    // Hinged lower jaw pivot + pouting lower lip + oral cavity + embedded chin barbels
    const jawPivot = markNamedPart(mountPivotAtLocal('jaw_pivot', headPivot, [0, -0.048 * S, L.headLen * 0.42], {
        role: 'jaw_open', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
    }));
    const jawLen = L.headLen * 0.42;
    const lowerLipGeo = makeTaperedTube(
        [[-0.042 * S, 0.006 * S, jawLen * 0.45], [0, -0.006 * S, jawLen], [0.042 * S, 0.006 * S, jawLen * 0.45]],
        [0.011 * S, 0.017 * S, 0.011 * S], 10, 6
    );
    jawPivot.add(makeMesh('goldfish_lip_lower', lowerLipGeo, matBelly));
    lowerLipGeo.dispose();

    const cavityGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, scaleX: 1.15, scaleY: 0.65, scaleZ: 1.25, seed: 3 });
    const cavityMesh = makeMesh('goldfish_oral_cavity', cavityGeo, matMouth, false);
    cavityMesh.position.set(0, 0.004 * S, jawLen * 0.58);
    jawPivot.add(cavityMesh);
    cavityGeo.dispose();

    // Subtle whiskers / chin barbels embedded >= 0.025*S into lower jaw
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const barbelGeo = makeTaperedTube(
            [[sgn * 0.022 * S, 0.004 * S, jawLen * 0.45], [sgn * 0.056 * S, -0.018 * S, jawLen * 0.72], [sgn * 0.072 * S, -0.048 * S, jawLen * 0.62]],
            [0.008 * S, 0.006 * S, 0.003 * S], 8, 6
        );
        jawPivot.add(makeMesh(`goldfish_barbel_${side}`, barbelGeo, matRay));
        barbelGeo.dispose();
    }

    // Structure Knob: Oranda Wen / Pearl Crown / Sleek Comet
    if (crestStyle === 'oranda_wen') {
        const wenGroup = markNamedPart(makeGroup('goldfish_oranda_wen'));
        const wenSpecs = [
            { u: 0.34, th: 0, r: 0.068, seed: 21 },
            { u: 0.52, th: 0, r: 0.062, seed: 22 },
            { u: 0.42, th: 36, r: 0.054, seed: 23 },
            { u: 0.42, th: -36, r: 0.054, seed: 24 },
            { u: 0.24, th: 24, r: 0.048, seed: 25 },
            { u: 0.24, th: -24, r: 0.048, seed: 26 },
            { u: 0.62, th: 22, r: 0.042, seed: 27 }
        ];
        wenSpecs.forEach((ws, idx) => {
            const pt = evalCreatureHeadPoint(headSpec, ws.u, ws.th, 0.016 * S);
            const lobeGeo = makeSmoothBlob(ws.r * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.05, scaleY: 0.88, scaleZ: 1.08, seed: ws.seed });
            const lobe = makeMesh(`goldfish_wen_lobe_${idx + 1}`, lobeGeo, matWen);
            lobe.position.set(pt[0], pt[1], pt[2]);
            wenGroup.add(lobe);
            lobeGeo.dispose();
        });
        const gemPt = evalCreatureHeadPoint(headSpec, 0.48, 12, 0.062 * S);
        const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0));
        const gem = makeMesh('goldfish_wen_pearl', gemGeo, matGlow, false);
        gem.position.set(gemPt[0], gemPt[1], gemPt[2]);
        wenGroup.add(gem);
        headPivot.add(wenGroup);
    } else if (crestStyle === 'pearl_crown') {
        const crownGroup = markNamedPart(makeGroup('goldfish_pearl_crown'));
        const crestArc = makeTaperedTube(
            [
                evalCreatureHeadPoint(headSpec, 0.14, 0, 0.012 * S),
                evalCreatureHeadPoint(headSpec, 0.36, 0, 0.058 * S),
                evalCreatureHeadPoint(headSpec, 0.56, 0, 0.042 * S),
                evalCreatureHeadPoint(headSpec, 0.72, 0, 0.010 * S)
            ],
            [0.016 * S, 0.026 * S, 0.020 * S, 0.010 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0] }
        );
        crownGroup.add(makeMesh('goldfish_crown_ridge', crestArc, matRay));
        crestArc.dispose();

        const crownPearls = [
            { u: 0.28, th: 0, off: 0.058, r: 0.026, glow: false },
            { u: 0.44, th: 0, off: 0.072, r: 0.032, glow: true },
            { u: 0.58, th: 0, off: 0.052, r: 0.022, glow: false },
            { u: 0.40, th: 38, off: 0.030, r: 0.024, glow: false },
            { u: 0.40, th: -38, off: 0.030, r: 0.024, glow: false }
        ];
        crownPearls.forEach((cp, idx) => {
            const pt = evalCreatureHeadPoint(headSpec, cp.u, cp.th, cp.off * S);
            const pGeo = cp.glow
                ? makeFaceted(new THREE.OctahedronGeometry(cp.r * S, 0))
                : makeSmoothBlob(cp.r * S, { wSeg: 10, hSeg: 8, seed: 40 + idx });
            const pMesh = makeMesh(`goldfish_crown_jewel_${idx + 1}`, pGeo, cp.glow ? matGlow : matBelly, !cp.glow);
            pMesh.position.set(pt[0], pt[1], pt[2]);
            crownGroup.add(pMesh);
            pGeo.dispose();
        });
        headPivot.add(crownGroup);
    } else {
        const browGeo = makeTaperedTube(
            [
                evalCreatureHeadPoint(headSpec, 0.20, 0, 0.008 * S),
                evalCreatureHeadPoint(headSpec, 0.46, 0, 0.018 * S),
                evalCreatureHeadPoint(headSpec, 0.68, 0, 0.006 * S)
            ],
            [0.010 * S, 0.016 * S, 0.008 * S], 8, 6, { profile: 'd_trim', normalHint: [0, 1, 0] }
        );
        headPivot.add(makeMesh('goldfish_comet_brow', browGeo, matRay));
        browGeo.dispose();
    }

    // 3. Flowing Dorsal, Articulated Pectoral, Pelvic & Anal Fins
    buildCreatureFin('goldfish_dorsal_fin', torsoSpec, matFin, {
        scale: S, placement: 'dorsal',
        zStart: L.halfL * 0.44, zEnd: -L.halfL * 0.46,
        finSpan: L.finSpan * 0.84, sweepBack: 0.20 * S,
        thickness: 0.020 * S, rayCount: 5, rayMat: matRay, parent: bodyPivot
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pPt = torsoSpec.evalSurfaceAt(L.halfL * 0.30, sgn * (114 * Math.PI / 180), -0.02 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, pPt, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-32, 32], z: [-28, 28] }
        }));
        buildCreatureFin(`goldfish_pectoral_${side}`, null, matFin, {
            scale: S, placement: `pectoral_${side}`,
            zStart: 0.10 * S, zEnd: -0.10 * S,
            finSpan: L.finSpan * 0.88, sweepBack: 0.16 * S,
            thickness: 0.016 * S, rayCount: 4, rayMat: matRay, parent: finPivot
        });

        // Paired swept pelvic fins along lower belly
        const pelvPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.08, sgn * (146 * Math.PI / 180), -0.016 * S);
        const pelvGeo = makeLoftSurface(
            [[0, 0, 0], [sgn * 0.08 * S, -0.07 * S, -0.05 * S], [sgn * 0.14 * S, -0.14 * S, -0.12 * S]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.014 * S, chord: 0.10 * S },
                { t: 0.55, profile: 'airfoil', thickness: 0.010 * S, chord: 0.13 * S },
                { t: 1.0, profile: 'airfoil', thickness: 0.005 * S, chord: 0.05 * S }
            ],
            { tubularSeg: 8, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        const pelvMesh = makeMesh(`goldfish_pelvic_fin_${side}`, pelvGeo, matFin);
        pelvMesh.position.set(pelvPt[0], pelvPt[1], pelvPt[2]);
        bodyPivot.add(pelvMesh);
        pelvGeo.dispose();
    }

    // Swept ventral anal fin
    const sAnal = torsoSpec.evalAtZ(-L.halfL * 0.48);
    const analGeo = makeLoftSurface(
        [[0, 0.018 * S, 0], [0, -0.08 * S, -0.06 * S], [0, -0.15 * S, -0.14 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.014 * S, chord: 0.11 * S },
            { t: 0.55, profile: 'airfoil', thickness: 0.010 * S, chord: 0.13 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.005 * S, chord: 0.04 * S }
        ],
        { tubularSeg: 8, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const analFin = makeMesh('goldfish_anal_fin', analGeo, matFin);
    analFin.position.set(0, sAnal.botY + 0.012 * S, -L.halfL * 0.48);
    bodyPivot.add(analFin);
    analGeo.dispose();

    // 4. Skinned Propulsion Tail + Fancy Twin Veil or Comet Caudal Fluke
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'aquatic_propulsion', name: 'goldfish_tail',
        length: L.tailLen, rMid: 0.068 * S, rTip: 0.028 * S, boneCount: 3, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-38, 38] } });
    }

    if (!isSleek) {
        // Twin fanned fancy veil caudal lobes on tipBone
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const lobeOffset = makeOffsetGroup(tailRes.tipBone, `goldfish_caudal_lobe_${side}_offset`, { rot: [0, sgn * 0.28, 0] });
            buildCreatureFin(`goldfish_caudal_veil_${side}`, null, matFin, {
                scale: S, placement: 'caudal',
                zStart: 0.09 * S, zEnd: -0.09 * S,
                finSpan: L.finSpan * 0.96, sweepBack: 0.28 * S,
                thickness: 0.016 * S, embed: 0.028 * S,
                rayCount: 4, rayMat: matRay, parent: lobeOffset
            });
            const tipPearlGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
            const tipPearl = makeMesh(`goldfish_tail_glow_${side}`, tipPearlGeo, matGlow, false);
            tipPearl.position.set(0, 0.04 * S, -L.finSpan * 0.48);
            lobeOffset.add(tipPearl);
        }
    } else {
        buildCreatureFin('goldfish_caudal_comet', null, matFin, {
            scale: S, placement: 'caudal',
            zStart: 0.10 * S, zEnd: -0.10 * S,
            finSpan: L.finSpan * 1.05, sweepBack: 0.30 * S,
            thickness: 0.018 * S, embed: 0.028 * S,
            rayCount: 5, rayMat: matRay, parent: tailRes.tipBone
        });
        const tipPearlGeo = makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0));
        const tipPearl = makeMesh('goldfish_tail_glow_center', tipPearlGeo, matGlow, false);
        tipPearl.position.set(0, 0, -L.finSpan * 0.52);
        tailRes.tipBone.add(tipPearl);
    }

    // 5. Standard Sockets & Analytical Colliders
    addSocket('head_top', headPivot, [0, L.craniumH * 0.62, L.headLen * 0.34], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, jawLen * 0.92], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_goldfish_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'creature' });
    addAutoCollider(tailRes.tailPivot, { name: 'col_goldfish_tail', type: 'capsule', axis: 'z', parentNode: tailRes.tailPivot, layer: 'creature' });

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