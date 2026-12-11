// Asset: mosasaurus | Pack: dinosaur | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'mosasaurus',
    name: 'Mosasaurus',
    pack: 'dinosaur',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'apex_marine_predator'],
    sceneTags: ['mosasaurus', 'dinosaur', 'prehistoric', 'aquatic', 'marine_reptile', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cretaceous_slate', options: ['cretaceous_slate', 'abyssal_obsidian', 'kelp_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.45, min: 1.20, max: 1.70, step: 0.10 },
        finSpan: { type: 'number', group: 'proportion', default: 0.54, min: 0.40, max: 0.68, step: 0.07 },
        crestStyle: { type: 'select', group: 'structure', default: 'spined_ridge', options: ['spined_ridge', 'armored_scutes', 'smooth_pelagic'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cretaceous Apex', values: { colorway: 'cretaceous_slate', accentColor: '', bodyLength: 1.45, finSpan: 0.54, crestStyle: 'spined_ridge', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Juvenile Hunter', values: { colorway: 'kelp_emerald', accentColor: '', bodyLength: 1.20, finSpan: 0.40, crestStyle: 'smooth_pelagic', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Leviathan', values: { colorway: 'abyssal_obsidian', accentColor: '', bodyLength: 1.70, finSpan: 0.68, crestStyle: 'armored_scutes', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Abyssal Biolume', values: { colorway: 'abyssal_obsidian', accentColor: '#00E5FF', bodyLength: 1.45, finSpan: 0.61, crestStyle: 'spined_ridge', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Armored Trench Stalker', values: { colorway: 'kelp_emerald', accentColor: '#FF9E2C', bodyLength: 1.55, finSpan: 0.61, crestStyle: 'armored_scutes', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['plesiosaurus', 'megalodon', 'tyrannosaurus_rex', 'pteranodon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureFin, buildCreatureTail, makeTaperedTube, makeCurvedPatch, makeRoundedBox, makeLatheProfile, makeFaceted,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cretaceous_slate', 'abyssal_obsidian', 'kelp_emerald'], 'cretaceous_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.20, 1.70, 1.45);
    const finSpan = clamp(options.finSpan, 0.40, 0.68, 0.54);
    const crestStyle = pick(options.crestStyle, ['spined_ridge', 'armored_scutes', 'smooth_pelagic'], 'spined_ridge');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, finSpan, crestStyle, nightMode, scale: S });

    const PALETTES = {
        cretaceous_slate: { body: '#2B4C59', belly: '#B8C9C4', fin: '#1F3A47', scute: '#3E5E6B', glow: '#38E8FF', barnacle: '#C7BDA8' },
        abyssal_obsidian: { body: '#232838', belly: '#6E7A8F', fin: '#1B2030', scute: '#3B4259', glow: '#00E5FF', barnacle: '#9DA3B0' },
        kelp_emerald: { body: '#285242', belly: '#C4D1AD', fin: '#1E3D31', scute: '#486E4E', glow: '#FF9E2C', barnacle: '#D4C59E' }
    };
    const pal = PALETTES[colorway] || PALETTES.cretaceous_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.25 * S,
        chestRy: 0.27 * S,
        headLen: 0.54 * S,
        craniumW: 0.30 * S,
        craniumH: 0.24 * S,
        snoutW: 0.19 * S,
        snoutH: 0.14 * S,
        finSpan: finSpan * S,
        pelvicSpan: finSpan * 0.68 * S,
        tailLen: 0.88 * S
    });

    const matBody = makeMat('mat_mosa_body', 'organic_skin', { color: pal.body, roughness: 0.34, metalness: 0.06, microKind: 'scales' });
    const matBelly = makeMat('mat_mosa_belly', 'organic_skin', { color: pal.belly, roughness: 0.46, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matFin = makeMat('mat_mosa_fin', 'secondary_trim', { color: pal.fin, roughness: 0.42, metalness: 0.05, microKind: 'leather' });
    const matScute = makeMat('mat_mosa_scute', 'stone_mineral', { color: pal.scute, roughness: 0.64, metalness: 0.04, microKind: 'horn_bone' });
    const matTeeth = makeMat('mat_mosa_teeth', 'secondary_trim', { color: '#F2EAD9', roughness: 0.24, metalness: 0.06, microKind: 'horn_bone' });
    const matBarnacle = makeMat('mat_mosa_barnacle', 'stone_mineral', { color: pal.barnacle, roughness: 0.88, metalness: 0.02 });
    const matGlow = makeMat('mat_mosa_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cretaceous_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mosa_body) matByName.mat_mosa_body.color.set(p.body);
        if (matByName.mat_mosa_belly) matByName.mat_mosa_belly.color.set(p.belly);
        if (matByName.mat_mosa_fin) matByName.mat_mosa_fin.color.set(p.fin);
        if (matByName.mat_mosa_scute) matByName.mat_mosa_scute.color.set(p.scute);
        if (matByName.mat_mosa_barnacle) matByName.mat_mosa_barnacle.color.set(p.barnacle);
        if (matByName.mat_mosa_glow) {
            matByName.mat_mosa_glow.color.set(g);
            setDayEmissive(matByName.mat_mosa_glow, g, 0.35);
            setNightEmissive(matByName.mat_mosa_glow, g, 1.65);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-25, 25] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.80, 0.66, 0.03 * S, {
        dorsalRidge: 0.12, sternalKeel: 0.10, bellyFlat: 0.14
    });
    const torsoMesh = markNamedPart(makeMesh('mosasaurus_torso', torsoSpec.makeTorsoGeo(), matBody));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.len * 0.60, 0.012 * S, 1 / (sMid.rx * 1.08), 0, { oval: 0.88 });
    const bellyMesh = makeMesh('mosasaurus_belly', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, 0.02 * S);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    for (let i = 0; i < 5; i++) {
        const zBand = L.halfL * (0.42 - i * 0.22);
        const sl = torsoSpec.evalAtZ(zBand);
        const wSpan = sl.rx * 0.82;
        const scuteGeo = makeTaperedTube(
            [[-wSpan, sl.botY + 0.022 * S, zBand], [0, sl.botY - 0.004 * S, zBand + 0.015 * S], [wSpan, sl.botY + 0.022 * S, zBand]],
            [0.010 * S, 0.018 * S, 0.010 * S],
            8, 6, { profile: 'd_trim', normalHint: [0, -1, 0] }
        );
        bodyPivot.add(makeMesh(`mosasaurus_ventral_scute_${i}`, scuteGeo, matBelly));
        scuteGeo.dispose();
    }

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.72);
    const throatGeo = makeTaperedTube(
        [[0, sFront.botY + 0.035 * S, L.halfL * 0.56], [0, sFront.botY + 0.020 * S, L.halfL * 0.82], [0, sFront.botY + 0.048 * S, L.halfL * 1.02]],
        [sFront.rx * 0.62, sFront.rx * 0.54, sFront.rx * 0.36],
        8, 8, { profile: 'd_trim', normalHint: [0, -1, 0] }
    );
    bodyPivot.add(makeMesh('mosasaurus_throat_fold', throatGeo, matBelly));
    throatGeo.dispose();

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.02 * S, L.halfL - 0.04 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-15, 15] }
    }));

    const headSpec = {
        headProfile: 'abyssal_predator',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.02 * S,
        browRidge: 0.14,
        cheekboneFlare: 0.10
    };
    const headMesh = markNamedPart(makeMesh('mosasaurus_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(
        headSpec, headMesh, headPivot,
        { skin: matBody, trim: matScute, horn: matTeeth, teeth: matTeeth },
        { archetypeRole: 'abyssal_predator', irisColor: glowHex, pupilShape: 'slit', fangPairs: 5, jawOpenRatio: 0.30, hasArticulatedJaw: true }
    );

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const p0 = evalCreatureHeadPoint(headSpec, 0.24, sgn * 44, -0.004 * S);
        const p1 = evalCreatureHeadPoint(headSpec, 0.42, sgn * 46, 0.012 * S);
        const p2 = evalCreatureHeadPoint(headSpec, 0.62, sgn * 38, -0.004 * S);
        const browGeo = makeTaperedTube([p0, p1, p2], [0.014 * S, 0.022 * S, 0.010 * S], 8, 6, { profile: 'd_trim', normalHint: [sgn * 0.5, 0.86, 0] });
        headPivot.add(makeMesh(`mosasaurus_brow_ridge_${side}`, browGeo, matScute));
        browGeo.dispose();

        const c0 = evalCreatureHeadPoint(headSpec, 0.16, sgn * 96, -0.006 * S);
        const c1 = evalCreatureHeadPoint(headSpec, 0.34, sgn * 92, 0.006 * S);
        const cheekGeo = makeTaperedTube([c0, c1], [0.020 * S, 0.014 * S], 6, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] });
        headPivot.add(makeMesh(`mosasaurus_cheek_plate_${side}`, cheekGeo, matScute));
        cheekGeo.dispose();
    }

    const n0 = evalCreatureHeadPoint(headSpec, 0.46, 0, -0.004 * S);
    const n1 = evalCreatureHeadPoint(headSpec, 0.68, 0, 0.010 * S);
    const n2 = evalCreatureHeadPoint(headSpec, 0.86, 0, -0.003 * S);
    const nasalGeo = makeTaperedTube([n0, n1, n2], [0.012 * S, 0.016 * S, 0.008 * S], 8, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
    headPivot.add(makeMesh('mosasaurus_nasal_crest', nasalGeo, matScute));
    nasalGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pPt = torsoSpec.evalSurfaceAt(L.halfL * 0.36, sgn * (112 * Math.PI / 180), -0.025 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, pPt, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-32, 32], z: [-28, 28] }
        }));
        const cuffGeo = makeRoundedBox(0.08 * S, 0.075 * S, 0.16 * S, 0.024 * S, { segments: 2, smoothness: 2.3 });
        const cuff = makeMesh(`mosasaurus_shoulder_cuff_${side}`, cuffGeo, matBody);
        cuff.position.set(sgn * 0.02 * S, 0, 0);
        finPivot.add(cuff);
        cuffGeo.dispose();
        buildCreatureFin(`mosasaurus_pectoral_${side}`, null, matFin, {
            scale: S, placement: `pectoral_${side}`, zStart: 0.15 * S, zEnd: -0.15 * S,
            finSpan: L.finSpan, sweepBack: 0.22 * S, rayMat: matScute, parent: finPivot
        });

        const hPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.42, sgn * (114 * Math.PI / 180), -0.022 * S);
        const pelvicPivot = markNamedPart(mountPivotAtLocal(`pelvic_fin_${side}_pivot`, bodyPivot, hPt, {
            role: 'pelvic_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-26, 26], z: [-24, 24] }
        }));
        const hCuffGeo = makeRoundedBox(0.065 * S, 0.060 * S, 0.12 * S, 0.018 * S, { segments: 2, smoothness: 2.3 });
        const hCuff = makeMesh(`mosasaurus_pelvic_cuff_${side}`, hCuffGeo, matBody);
        hCuff.position.set(sgn * 0.015 * S, 0, 0);
        pelvicPivot.add(hCuff);
        hCuffGeo.dispose();
        buildCreatureFin(`mosasaurus_pelvic_${side}`, null, matFin, {
            scale: S, placement: `pectoral_${side}`, zStart: 0.11 * S, zEnd: -0.11 * S,
            finSpan: L.pelvicSpan, sweepBack: 0.18 * S, rayMat: matScute, parent: pelvicPivot
        });
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'aquatic_propulsion', name: 'mosasaurus_tail',
        length: L.tailLen, rMid: 0.092 * S, rTip: 0.036 * S, boneCount: 4, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-32, 32] } });
    }
    buildCreatureFin('mosasaurus_caudal_fluke', null, matFin, {
        scale: S, placement: 'caudal', zStart: 0.14 * S, zEnd: -0.14 * S,
        finSpan: L.finSpan * 0.84, sweepBack: 0.30 * S, embed: 0.03 * S, rayMat: matScute, parent: tailRes.tipBone
    });

    if (crestStyle === 'spined_ridge') {
        buildCreatureFin('mosasaurus_dorsal_fin', torsoSpec, matFin, {
            scale: S, placement: 'dorsal', zStart: L.halfL * 0.34, zEnd: -L.halfL * 0.56,
            finSpan: L.finSpan * 0.44, sweepBack: 0.18 * S, rayMat: matScute, parent: bodyPivot
        });
        for (let i = 0; i < 7; i++) {
            const frac = i / 6;
            const zPos = L.halfL * (0.62 - frac * 1.24);
            const pt = torsoSpec.evalSurfaceAt(zPos, 0, -0.014 * S);
            const hSpine = (0.085 - Math.abs(frac - 0.38) * 0.045) * S;
            const rSpine = 0.022 * S * (1 - frac * 0.25);
            const spineGeo = makeTaperedTube(
                [[0, 0, 0], [0, hSpine * 0.55, -0.025 * S], [0, hSpine, -0.068 * S]],
                [rSpine, rSpine * 0.62, rSpine * 0.16],
                6, 6, { profile: 'd_trim', normalHint: [0, 0, 1] }
            );
            const spine = makeMesh(`mosasaurus_dorsal_spine_${i}`, spineGeo, matScute);
            spine.position.set(pt[0], pt[1], pt[2]);
            bodyPivot.add(spine);
            spineGeo.dispose();
        }
        for (let i = 0; i < Math.min(3, tailRes.bones.length - 1); i++) {
            const b = tailRes.bones[i];
            const hTailSpine = (0.055 - i * 0.012) * S;
            const tSpineGeo = makeTaperedTube(
                [[0, 0.04 * S, 0], [0, 0.04 * S + hTailSpine, -0.05 * S]],
                [0.015 * S, 0.004 * S],
                5, 5, { profile: 'd_trim', normalHint: [0, 0, 1] }
            );
            b.add(makeMesh(`mosasaurus_tail_spine_${i}`, tSpineGeo, matScute));
            tSpineGeo.dispose();
        }
    } else if (crestStyle === 'armored_scutes') {
        for (let i = 0; i < 6; i++) {
            const frac = i / 5;
            const zPos = L.halfL * (0.56 - frac * 1.12);
            const pt = torsoSpec.evalSurfaceAt(zPos, 0, -0.010 * S);
            const plateW = (0.16 - Math.abs(frac - 0.4) * 0.06) * S;
            const plateGeo = makeRoundedBox(plateW, 0.042 * S, 0.13 * S, 0.014 * S, { segments: 2, smoothness: 2.3, taper: 0.78 });
            const plate = makeMesh(`mosasaurus_dorsal_plate_${i}`, plateGeo, matScute);
            plate.position.set(pt[0], pt[1] + 0.010 * S, pt[2]);
            bodyPivot.add(plate);
            plateGeo.dispose();
        }
        for (let i = 0; i < 4; i++) {
            const zPos = L.halfL * (0.44 - i * 0.30);
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const fr = torsoSpec.evalSurfaceFrameAt(zPos, sgn * (48 * Math.PI / 180), -0.006 * S);
                const studGeo = makeRoundedBox(0.036 * S, 0.030 * S, 0.085 * S, 0.010 * S, { segments: 2, smoothness: 2.2 });
                const stud = makeMesh(`mosasaurus_flank_stud_${side}_${i}`, studGeo, matScute);
                stud.position.set(fr.pos[0], fr.pos[1], fr.pos[2]);
                stud.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...fr.normal).normalize());
                bodyPivot.add(stud);
                studGeo.dispose();
            }
        }
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const hp = evalCreatureHeadPoint(headSpec, 0.20, sgn * 38, -0.005 * S);
            const hornGeo = makeTaperedTube([[0, 0, 0], [sgn * 0.035 * S, 0.045 * S, -0.065 * S]], [0.022 * S, 0.006 * S], 6, 6);
            const horn = makeMesh(`mosasaurus_brow_horn_${side}`, hornGeo, matScute);
            horn.position.set(hp[0], hp[1], hp[2]);
            headPivot.add(horn);
            hornGeo.dispose();
        }
    } else {
        const keelPts = [];
        const keelR = [];
        for (let i = 0; i <= 5; i++) {
            const zPos = L.halfL * (0.64 - (i / 5) * 1.28);
            const pt = torsoSpec.evalSurfaceAt(zPos, 0, -0.004 * S);
            keelPts.push([pt[0], pt[1] + 0.008 * S, pt[2]]);
            keelR.push((0.018 - Math.abs(i / 5 - 0.5) * 0.012) * S);
        }
        const keelGeo = makeTaperedTube(keelPts, keelR, 12, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
        bodyPivot.add(makeMesh('mosasaurus_pelagic_keel', keelGeo, matFin));
        keelGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const s0 = torsoSpec.evalSurfaceAt(L.halfL * 0.10, sgn * (78 * Math.PI / 180), -0.004 * S);
            const s1 = torsoSpec.evalSurfaceAt(-L.halfL * 0.52, sgn * (82 * Math.PI / 180), -0.004 * S);
            const strakeGeo = makeTaperedTube([s0, s1], [0.014 * S, 0.008 * S], 8, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] });
            bodyPivot.add(makeMesh(`mosasaurus_hydro_strake_${side}`, strakeGeo, matFin));
            strakeGeo.dispose();
        }
    }

    for (let i = 0; i < 5; i++) {
        const zNode = L.halfL * (0.48 - i * 0.25);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const fr = torsoSpec.evalSurfaceFrameAt(zNode, sgn * (68 * Math.PI / 180), -0.003 * S);
            const rNode = (0.016 - i * 0.0014) * S;
            const nodeGeo = makeFaceted(new THREE.OctahedronGeometry(rNode, 0));
            const nodeMesh = makeMesh(`mosasaurus_bio_node_${side}_${i}`, nodeGeo, matGlow, false);
            nodeMesh.position.set(fr.pos[0], fr.pos[1], fr.pos[2]);
            nodeMesh.scale.set(0.65, 0.75, 1.35);
            bodyPivot.add(nodeMesh);
            nodeGeo.dispose();
        }
    }

    const barnacleSpecs = [
        { z: L.halfL * 0.44, ang: 52, r: 0.024 * S, h: 0.022 * S },
        { z: L.halfL * 0.36, ang: 60, r: 0.018 * S, h: 0.018 * S },
        { z: L.halfL * 0.40, ang: 44, r: 0.015 * S, h: 0.016 * S }
    ];
    barnacleSpecs.forEach((bSpec, idx) => {
        const fr = torsoSpec.evalSurfaceFrameAt(bSpec.z, bSpec.ang * Math.PI / 180, -0.008 * S);
        const barnGeo = makeLatheProfile(
            [[0, 0], [bSpec.r, 0], [bSpec.r * 0.82, bSpec.h * 0.55], [bSpec.r * 0.48, bSpec.h], [0, bSpec.h * 0.76]],
            8
        );
        const barn = makeMesh(`mosasaurus_barnacle_${idx}`, barnGeo, matBarnacle);
        barn.position.set(fr.pos[0], fr.pos[1], fr.pos[2]);
        barn.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...fr.normal).normalize());
        bodyPivot.add(barn);
        barnGeo.dispose();
    });

    const scarPts = [
        torsoSpec.evalSurfaceAt(L.halfL * 0.14, -56 * Math.PI / 180, -0.002 * S),
        torsoSpec.evalSurfaceAt(L.halfL * 0.04, -68 * Math.PI / 180, 0.003 * S),
        torsoSpec.evalSurfaceAt(-L.halfL * 0.06, -80 * Math.PI / 180, -0.002 * S)
    ];
    const scarGeo = makeTaperedTube(scarPts, [0.007 * S, 0.011 * S, 0.006 * S], 8, 5, { profile: 'd_trim', normalHint: [-1, 0.3, 0] });
    bodyPivot.add(makeMesh('mosasaurus_battle_scar_r', scarGeo, matBelly));
    scarGeo.dispose();

    addSocket('head_top', headPivot, [0, 0.15 * S, 0.12 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.04 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_mosasaurus_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'creature' });
    addAutoCollider(headPivot, { name: 'col_mosasaurus_head', type: 'box', parentNode: headPivot, layer: 'creature' });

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