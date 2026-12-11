// Asset: creature_swimming_fin | Pack: underwater | OpenPoly3D V1.0 Recipe
// Hydrodynamic vinyl-chibi aquatic swimmer with articulated multi-rayed pectoral, dorsal, pelvic & caudal swimming fins.
// Rig: aquatic_flyer (center/locked, +Z forward) | 5-tier PBR roughness ladder + localized bioluminescent accents.

export const meta = {
    id: 'creature_swimming_fin',
    name: 'Creature Swimming Fin',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'articulated_fins', 'bioluminescent_lure'],
    sceneTags: ['aquatic', 'swimming_fin', 'fish', 'underwater', 'reef', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_teal', options: ['abyssal_teal', 'coral_reef', 'void_indigo', 'kelp_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.35, min: 1.15, max: 1.60, step: 0.05 },
        finSpan: { type: 'number', group: 'proportion', default: 0.54, min: 0.38, max: 0.68, step: 0.06 },
        crestStyle: { type: 'select', group: 'structure', default: 'fin_crest', options: ['fin_crest', 'angler_lure', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Reef Fin Swimmer', values: { colorway: 'abyssal_teal', accentColor: '', bodyLength: 1.35, finSpan: 0.54, crestStyle: 'fin_crest', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Juvenile Dartfin', values: { colorway: 'coral_reef', accentColor: '', bodyLength: 1.15, finSpan: 0.38, crestStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Abyssal Glider', values: { colorway: 'void_indigo', accentColor: '', bodyLength: 1.60, finSpan: 0.68, crestStyle: 'angler_lure', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Bioluminescent Drift', values: { colorway: 'abyssal_teal', accentColor: '#00E5FF', bodyLength: 1.35, finSpan: 0.56, crestStyle: 'angler_lure', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Kelp Canopy Sailfin', values: { colorway: 'kelp_emerald', accentColor: '#FF9E2C', bodyLength: 1.48, finSpan: 0.62, crestStyle: 'fin_crest', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['abyssal_coral_reef_arch', 'bioluminescent_jelly_lantern', 'underwater_diver_chibi', 'sunken_brass_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureFin, buildCreatureTail, makeTaperedTube, makeCurvedPatch, makeLatheProfile,
        makeSmoothBlob, makeFaceted, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_teal', 'coral_reef', 'void_indigo', 'kelp_emerald'], 'abyssal_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.15, 1.60, 1.35);
    const finSpan = clamp(options.finSpan, 0.38, 0.68, 0.54);
    const crestStyle = pick(options.crestStyle, ['fin_crest', 'angler_lure', 'none'], 'fin_crest');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, finSpan, crestStyle, nightMode, scale: S });

    const PALETTES = {
        abyssal_teal: { body: '#1E4D5C', belly: '#8AB8C4', fin: '#2E8394', ray: '#143440', coral: '#D9896C', glow: '#00E5FF' },
        coral_reef: { body: '#D95D48', belly: '#F7D8BA', fin: '#E89B3C', ray: '#8A3828', coral: '#F2C6A0', glow: '#FF9E2C' },
        void_indigo: { body: '#2B244D', belly: '#6E6696', fin: '#513D82', ray: '#1C1736', coral: '#8C6E99', glow: '#FF3B6B' },
        kelp_emerald: { body: '#245C46', belly: '#A4C9A8', fin: '#3B8C68', ray: '#193D2F', coral: '#C9B37E', glow: '#5CFFB0' }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.24 * S,
        chestRy: 0.28 * S,
        headLen: 0.45 * S,
        craniumW: 0.30 * S,
        craniumH: 0.26 * S,
        finSpan: finSpan * S,
        tailLen: 0.74 * S,
        rTag: 0.038 * S,
        rNode: 0.015 * S,
        rBulb: 0.046 * S
    });

    const matBody = makeMat('mat_swim_body', 'organic_skin', { color: pal.body, roughness: 0.38, metalness: 0.06, microKind: 'scales' });
    const matBelly = makeMat('mat_swim_belly', 'organic_skin', { color: pal.belly, roughness: 0.48, metalness: 0.02 });
    const matFin = makeMat('mat_swim_fin', 'secondary_trim', { color: pal.fin, roughness: 0.44, metalness: 0.04 });
    const matRay = makeMat('mat_swim_ray', 'secondary_trim', { color: pal.ray, roughness: 0.68, metalness: 0.04, microKind: 'horn_bone' });
    const matBrass = makeMat('mat_swim_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.85 });
    const matCoral = makeMat('mat_swim_coral', 'stone_mineral', { color: pal.coral, roughness: 0.88, metalness: 0.02 });
    const matGlow = makeMat('mat_swim_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matTagDecal = makeCanvasDecal('mat_swim_tag_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2A333D';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#00E5FF';
        ctx.font = `bold ${Math.round(w * 0.26)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', w * 0.5, h * 0.52, w * 0.65);
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_swim_body) matByName.mat_swim_body.color.set(p.body);
        if (matByName.mat_swim_belly) matByName.mat_swim_belly.color.set(p.belly);
        if (matByName.mat_swim_fin) matByName.mat_swim_fin.color.set(p.fin);
        if (matByName.mat_swim_ray) matByName.mat_swim_ray.color.set(p.ray);
        if (matByName.mat_swim_coral) matByName.mat_swim_coral.color.set(p.coral);
        if (matByName.mat_swim_glow) {
            matByName.mat_swim_glow.color.set(g);
            setDayEmissive(matByName.mat_swim_glow, g, 0.42);
            setNightEmissive(matByName.mat_swim_glow, g, 1.65);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-25, 25] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.78, 0.62, 0.03 * S, {
        dorsalRidge: 0.12, sternalKeel: 0.15, bellyFlat: 0.10,
        muscleProfile: { pectoralBulge: 0.12, ribFluting: 0.05, flankTuck: 0.08, haunchFlare: 0.06 }
    });
    const torsoMesh = markNamedPart(makeMesh('swimmer_torso', torsoSpec.makeTorsoGeo(), matBody));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.len * 0.58, 0.012 * S, 1 / (sMid.rx * 1.04), 0, { oval: 0.86 });
    const bellyMesh = makeMesh('swimmer_belly_plate', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, 0.02 * S);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [gi, zFrac] of [0.54, 0.44].entries()) {
            const gillPt = torsoSpec.evalSurfaceAt(L.halfL * zFrac, sgn * (96 * Math.PI / 180), 0.004 * S);
            const hSpan = (gi === 0 ? 0.085 : 0.066) * S;
            const gillGeo = makeTaperedTube(
                [[0, hSpan, 0.022 * S], [sgn * 0.012 * S, 0, 0], [0, -hSpan, 0.022 * S]],
                [0.009 * S, 0.015 * S, 0.009 * S], 8, 6,
                { profile: 'd_trim', normalHint: [sgn, 0, 0] }
            );
            const gill = makeMesh(`swimmer_gill_${tag}_${gi + 1}`, gillGeo, gi === 0 ? matFin : matRay);
            gill.position.set(gillPt[0], gillPt[1], gillPt[2]);
            bodyPivot.add(gill);
            gillGeo.dispose();
        }

        for (const [ni, zFrac] of [0.24, -0.04, -0.32].entries()) {
            const nodePt = torsoSpec.evalSurfaceAt(L.halfL * zFrac, sgn * (78 * Math.PI / 180), -0.004 * S);
            const nodeGeo = makeSmoothBlob(L.rNode * (1 - ni * 0.14), { wSeg: 8, hSeg: 6, scaleX: 0.65, scaleY: 0.9, scaleZ: 1.35, amp: 0.04, seed: ni + 7 });
            const nodeMesh = makeMesh(`swimmer_lateral_node_${tag}_${ni + 1}`, nodeGeo, matGlow, false);
            nodeMesh.position.set(nodePt[0], nodePt[1], nodePt[2]);
            bodyPivot.add(nodeMesh);
            nodeGeo.dispose();
        }

        const keelPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.66, sgn * (92 * Math.PI / 180), -0.006 * S);
        const keelGeo = makeTaperedTube(
            [[0, 0, 0.10 * S], [sgn * 0.026 * S, 0, 0], [0, 0, -0.10 * S]],
            [0.007 * S, 0.014 * S, 0.006 * S], 8, 6,
            { profile: 'd_trim', normalHint: [sgn, 0, 0] }
        );
        const keelMesh = makeMesh(`swimmer_peduncle_keel_${tag}`, keelGeo, matRay);
        keelMesh.position.set(keelPt[0], keelPt[1], keelPt[2]);
        bodyPivot.add(keelMesh);
        keelGeo.dispose();
    }

    for (const [si, zFrac] of [0.64, 0.48, -0.58].entries()) {
        const scutePt = torsoSpec.evalSurfaceAt(L.halfL * zFrac, 0, -0.008 * S);
        const scuteGeo = makeTaperedTube(
            [[0, 0, 0.042 * S], [0, 0.032 * S, -0.012 * S], [0, 0.006 * S, -0.056 * S]],
            [0.012 * S, 0.016 * S, 0.007 * S], 8, 6,
            { profile: 'd_trim', normalHint: [0, 1, 0] }
        );
        const scute = makeMesh(`swimmer_dorsal_scute_${si + 1}`, scuteGeo, matRay);
        scute.position.set(scutePt[0], scutePt[1], scutePt[2]);
        bodyPivot.add(scute);
        scuteGeo.dispose();
    }

    // Hero Asymmetry: Left-shoulder brass marine research tag + reef barnacle cluster
    const tagFrame = torsoSpec.evalSurfaceFrameAt(L.halfL * 0.14, 58 * Math.PI / 180, 0.003 * S);
    const tagDiskGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rTag * 0.92, -0.012 * S], [L.rTag, -0.004 * S],
        [L.rTag, 0.008 * S], [L.rTag * 0.88, 0.012 * S], [0, 0.012 * S]
    ], 16, null, 35);
    const tagDisk = makeMesh('swimmer_reef_tag_l', tagDiskGeo, matBrass);
    tagDisk.position.set(tagFrame.pos[0], tagFrame.pos[1], tagFrame.pos[2]);
    const tagQuat = new THREE.Quaternion().setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        new THREE.Vector3(tagFrame.normal[0], tagFrame.normal[1], tagFrame.normal[2]).normalize()
    );
    tagDisk.quaternion.copy(tagQuat);
    bodyPivot.add(tagDisk);
    tagDiskGeo.dispose();
    mountSurfaceDecal('swimmer_reef_tag_emblem', tagDisk, matTagDecal, [L.rTag * 1.56, L.rTag * 1.56], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0035 * S, parent: tagDisk
    });

    for (const [bi, cfg] of [
        [0.04, 44, 0.024], [-0.04, 52, 0.019], [0.00, 38, 0.016]
    ].entries()) {
        const bPt = torsoSpec.evalSurfaceAt(L.halfL * cfg[0], cfg[1] * Math.PI / 180, -0.005 * S);
        const bGeo = makeSmoothBlob(cfg[2] * S, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 3.2, scaleY: 0.72, seed: bi + 19 });
        const bMesh = makeMesh(`swimmer_coral_barnacle_${bi + 1}`, bGeo, matCoral);
        bMesh.position.set(bPt[0], bPt[1], bPt[2]);
        bMesh.rotation.set((rand() - 0.5) * 0.14, (rand() - 0.5) * 0.14, (rand() - 0.5) * 0.14);
        bodyPivot.add(bMesh);
        bGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.02 * S, L.halfL - 0.04 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-15, 15] }
    }));
    const headSpec = {
        headProfile: 'abyssal_predator', headLen: L.headLen,
        craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: 0.22 * S, snoutH: 0.16 * S, snoutDrop: 0.03 * S
    };
    const headMesh = markNamedPart(makeMesh('swimmer_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);
    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matBody, trim: matFin, horn: matRay }, {
        archetypeRole: 'abyssal_predator', irisColor: glowHex
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheekPt = evalCreatureHeadPoint(headSpec, 0.22, sgn * 98, -0.012 * S);
        const cheekGeo = makeTaperedTube(
            [[0, 0, 0.02 * S], [sgn * 0.062 * S, -0.018 * S, -0.065 * S], [sgn * 0.088 * S, -0.026 * S, -0.145 * S]],
            [0.016 * S, 0.012 * S, 0.004 * S], 8, 6,
            { profile: 'ribbon', aspect: 0.36, normalHint: [0, 1, 0] }
        );
        const cheekFin = makeMesh(`swimmer_cheek_fin_${tag}`, cheekGeo, matFin);
        cheekFin.position.set(cheekPt[0], cheekPt[1], cheekPt[2]);
        headPivot.add(cheekFin);
        cheekGeo.dispose();

        const barbelHost = face?.jawHost || headPivot;
        const barbelGeo = makeTaperedTube(
            [[sgn * 0.048 * S, -0.012 * S, 0.14 * S], [sgn * 0.072 * S, -0.055 * S, 0.19 * S], [sgn * 0.086 * S, -0.095 * S, 0.13 * S]],
            [0.012 * S, 0.008 * S, 0.004 * S], 8, 6
        );
        barbelHost.add(makeMesh(`swimmer_chin_barbel_${tag}`, barbelGeo, matFin));
        barbelGeo.dispose();
    }

    if (crestStyle === 'fin_crest') {
        const crestPts = [
            evalCreatureHeadPoint(headSpec, 0.56, 0, -0.016 * S),
            [0, L.craniumH * 0.78, L.headLen * 0.20],
            [0, L.craniumH * 0.96, -L.headLen * 0.06],
            [0, L.craniumH * 0.62, -L.headLen * 0.22]
        ];
        const crestGeo = makeTaperedTube(crestPts, [0.018 * S, 0.026 * S, 0.020 * S, 0.008 * S], 10, 6, {
            profile: 'ribbon', aspect: 2.2, normalHint: [0, 1, 0]
        });
        headPivot.add(makeMesh('swimmer_cranial_crest', crestGeo, matFin));
        crestGeo.dispose();

        for (const [pi, pt] of [[0, L.craniumH * 0.84, L.headLen * 0.12], [0, L.craniumH * 0.96, -L.headLen * 0.06]].entries()) {
            const pearl = makeMesh(`swimmer_crest_pearl_${pi + 1}`, makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), matGlow, false);
            pearl.position.set(pt[0], pt[1], pt[2]);
            headPivot.add(pearl);
        }
    } else if (crestStyle === 'angler_lure') {
        const lureGeo = makeTaperedTube(
            [[0, L.craniumH * 0.42, 0.04 * S], [0, L.craniumH * 1.18, 0.20 * S], [0, L.craniumH * 1.06, 0.44 * S], [0, L.craniumH * 0.68, 0.52 * S]],
            [0.015 * S, 0.011 * S, 0.008 * S, 0.005 * S], 12, 6
        );
        headPivot.add(makeMesh('swimmer_lure_stalk', lureGeo, matRay));
        lureGeo.dispose();

        const collarGeo = makeLatheProfile([
            [0, -0.010 * S], [0.020 * S, -0.010 * S], [0.024 * S, 0], [0.020 * S, 0.010 * S], [0, 0.010 * S]
        ], 12, null, 35);
        const collar = makeMesh('swimmer_lure_collar', collarGeo, matBrass);
        collar.position.set(0, L.craniumH * 0.69, 0.52 * S);
        headPivot.add(collar);
        collarGeo.dispose();

        const bulb = makeMesh('swimmer_lure_bulb', makeFaceted(new THREE.OctahedronGeometry(L.rBulb, 0)), matGlow, false);
        bulb.position.set(0, L.craniumH * 0.54, 0.52 * S);
        headPivot.add(bulb);
    }

    // Hero Swimming Fins: Dorsal Sail Fin
    buildCreatureFin('swimmer_dorsal_fin', torsoSpec, matFin, {
        scale: S, placement: 'dorsal',
        zStart: L.halfL * 0.46, zEnd: -L.halfL * 0.52,
        finSpan: L.finSpan * 0.72, sweepBack: 0.26 * S,
        rayCount: 6, rayMat: matRay, parent: bodyPivot
    });

    // Hero Swimming Fins: Articulated Pectoral Glider Fins (+X = Left, -X = Right)
    const pectoralPivots = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pPt = torsoSpec.evalSurfaceAt(L.halfL * 0.34, sgn * (108 * Math.PI / 180), -0.022 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, pPt, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-35, 35], z: [-28, 28] }
        }));
        pectoralPivots[side] = finPivot;

        const finOffset = makeOffsetGroup(finPivot, `fin_${side}_offset`, { rot: [0, 0, sgn * -0.08], pos: [0, 0, 0] });
        const shoulderGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.55, amp: 0.05, seed: sgn > 0 ? 3 : 5 });
        const shoulderMesh = makeMesh(`swimmer_pectoral_root_${side}`, shoulderGeo, matBody);
        shoulderMesh.position.set(sgn * 0.022 * S, 0, 0);
        finOffset.add(shoulderMesh);
        shoulderGeo.dispose();

        buildCreatureFin(`swimmer_pectoral_${side}`, null, matFin, {
            scale: S, placement: `pectoral_${side}`,
            zStart: 0.16 * S, zEnd: -0.16 * S,
            finSpan: L.finSpan, sweepBack: 0.24 * S,
            rayCount: 6, rayMat: matRay, parent: finOffset
        });

        const tipPearl = makeMesh(`swimmer_pectoral_glow_${side}`, makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), matGlow, false);
        tipPearl.position.set(sgn * (L.finSpan * 0.76), 0.008 * S, -0.14 * S);
        finOffset.add(tipPearl);
    }

    // Secondary Swimming Fins: Pelvic Stabilizers + Ventral Anal Fin (active on fin_crest & angler_lure silhouettes)
    if (crestStyle !== 'none') {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pelPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.26, sgn * (134 * Math.PI / 180), -0.018 * S);
            const pelPivot = markNamedPart(mountPivotAtLocal(`pelvic_fin_${side}_pivot`, bodyPivot, pelPt, {
                role: 'pelvic_fin', order: 'XYZ', axes: ['y', 'z'],
                limitsDeg: { y: [-24, 24], z: [-20, 20] }
            }));
            const pelOffset = makeOffsetGroup(pelPivot, `pelvic_fin_${side}_offset`, { rot: [0.08, 0, sgn * -0.34], pos: [0, 0, 0] });
            buildCreatureFin(`swimmer_pelvic_${side}`, null, matFin, {
                scale: S, placement: `pectoral_${side}`,
                zStart: 0.08 * S, zEnd: -0.09 * S,
                finSpan: L.finSpan * 0.44, sweepBack: 0.14 * S,
                rayCount: 4, rayMat: matRay, parent: pelOffset
            });
        }

        const analPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.56, Math.PI, -0.012 * S);
        const analGeo = makeTaperedTube(
            [[0, 0.010 * S, 0.11 * S], [0, -0.085 * S, -0.04 * S], [0, -0.035 * S, -0.16 * S]],
            [0.012 * S, 0.016 * S, 0.006 * S], 8, 6,
            { profile: 'ribbon', aspect: 2.0, normalHint: [0, 1, 0] }
        );
        const analFin = makeMesh('swimmer_anal_fin', analGeo, matFin);
        analFin.position.set(analPt[0], analPt[1], analPt[2]);
        bodyPivot.add(analFin);
        analGeo.dispose();
    }

    // Propulsion Tail & Caudal Swimming Fluke
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'aquatic_propulsion', name: 'swimmer_tail',
        length: L.tailLen, rMid: 0.084 * S, rTip: 0.032 * S, boneCount: 3, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] } });
    }

    const tailFinletGeo = makeTaperedTube(
        [[0, 0.036 * S, 0.06 * S], [0, 0.095 * S, -0.02 * S], [0, 0.042 * S, -0.10 * S]],
        [0.009 * S, 0.012 * S, 0.005 * S], 8, 6,
        { profile: 'ribbon', aspect: 1.8, normalHint: [0, 1, 0] }
    );
    const tailFinlet = makeMesh('swimmer_tail_dorsal_finlet', tailFinletGeo, matFin);
    tailRes.bones[1].add(tailFinlet);
    tailFinletGeo.dispose();

    buildCreatureFin('swimmer_caudal_fluke', null, matFin, {
        scale: S, placement: 'caudal',
        zStart: 0.12 * S, zEnd: -0.12 * S,
        finSpan: L.finSpan * 0.80, sweepBack: 0.28 * S,
        embed: 0.025 * S, rayCount: 5, rayMat: matRay, parent: tailRes.tipBone
    });

    addSocket('head_top', headPivot, [0, L.craniumH * 0.62, L.headLen * 0.22], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.04 * S, L.headLen * 0.75], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(bodyPivot, { name: 'col_swimmer_body', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(pectoralPivots.l, { name: 'col_swimmer_fin_l', type: 'box', parentNode: pectoralPivots.l, layer: 'creature' });
    addAutoCollider(pectoralPivots.r, { name: 'col_swimmer_fin_r', type: 'box', parentNode: pectoralPivots.r, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {
            tailLength: Number(L.tailLen.toFixed(4)),
            finSpan: Number(((L.finSpan + L.chestRx) * 2).toFixed(4))
        }
    });
}