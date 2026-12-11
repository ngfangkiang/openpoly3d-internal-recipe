// Asset: abyssal_anglerfish | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2C aquatic_flyer) | Rig: aquatic_flyer | Pivot: center (locked)
// Features: Globular abyssal torso, articulated illicium lure (3 styles), hinged fanged maw, skinned propulsion tail

export const meta = {
    id: 'abyssal_anglerfish',
    name: 'Abyssal Anglerfish',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'bioluminescent_lure', 'abyssal_predator'],
    sceneTags: ['aquatic', 'anglerfish', 'fish', 'underwater', 'abyssal', 'bioluminescent', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'midnight_abyss', options: ['midnight_abyss', 'trench_crimson', 'biolum_indigo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.12, min: 0.94, max: 1.34, step: 0.10 },
        finSpan: { type: 'number', group: 'proportion', default: 0.42, min: 0.32, max: 0.54, step: 0.06 },
        lureStyle: { type: 'select', group: 'structure', default: 'lantern_bulb', options: ['lantern_bulb', 'twin_tendrils', 'crown_cluster'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Midnight Lantern Angler',
            values: { colorway: 'midnight_abyss', accentColor: '', bodyLength: 1.12, finSpan: 0.42, lureStyle: 'lantern_bulb', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Juvenile Trench Nibbler',
            values: { colorway: 'trench_crimson', accentColor: '', bodyLength: 0.94, finSpan: 0.32, lureStyle: 'twin_tendrils', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Elder Crowned Matriarch',
            values: { colorway: 'biolum_indigo', accentColor: '', bodyLength: 1.34, finSpan: 0.54, lureStyle: 'crown_cluster', nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Abyssal Ambush Glow',
            values: { colorway: 'midnight_abyss', accentColor: '#00E5FF', bodyLength: 1.12, finSpan: 0.44, lureStyle: 'lantern_bulb', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crimson Twin-Lure Stalker',
            values: { colorway: 'trench_crimson', accentColor: '#FF9E2C', bodyLength: 1.22, finSpan: 0.48, lureStyle: 'twin_tendrils', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['abyssal_jellyfish', 'bioluminescent_coral_reef', 'deep_sea_nautilus', 'sunken_angler_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureFin, buildCreatureTail, makeTaperedTube, makeCurvedPatch, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['midnight_abyss', 'trench_crimson', 'biolum_indigo'], 'midnight_abyss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.94, 1.34, 1.12);
    const finSpan = clamp(options.finSpan, 0.32, 0.54, 0.42);
    const lureStyle = pick(options.lureStyle, ['lantern_bulb', 'twin_tendrils', 'crown_cluster'], 'lantern_bulb');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, finSpan, lureStyle, nightMode, scale: S });

    const PALETTES = {
        midnight_abyss: { body: '#1A3447', belly: '#5C7C8E', fin: '#27536B', trim: '#122230', bone: '#E8DFC8', barnacle: '#8A8478', glow: '#00E5FF' },
        trench_crimson: { body: '#5C1E28', belly: '#A86269', fin: '#822F3B', trim: '#381218', bone: '#F2E5CF', barnacle: '#9E8C7A', glow: '#FF9E2C' },
        biolum_indigo: { body: '#261D4A', belly: '#675D91', fin: '#433478', trim: '#171130', bone: '#E6E2F0', barnacle: '#7E7A91', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.midnight_abyss;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.28 * S,
        chestRy: 0.31 * S,
        headLen: 0.44 * S,
        craniumW: 0.36 * S,
        craniumH: 0.32 * S,
        snoutW: 0.28 * S,
        snoutH: 0.19 * S,
        finSpan: finSpan * S,
        tailLen: 0.62 * S,
        rBulb: 0.048 * S,
        rStud: 0.015 * S
    });

    const matBody = makeMat('mat_angler_body', 'organic_skin', {
        color: pal.body, roughness: 0.36, metalness: 0.06, microKind: 'scales', weathering: 'subtle'
    });
    const matBelly = makeMat('mat_angler_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.46, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matFin = makeMat('mat_angler_fin', 'secondary_trim', {
        color: pal.fin, roughness: 0.56, metalness: 0.04
    });
    const matTrim = makeMat('mat_angler_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.62, metalness: 0.06, microKind: 'hide_wrinkle'
    });
    const matBone = makeMat('mat_angler_bone', 'organic_skin', {
        color: pal.bone, roughness: 0.72, metalness: 0.02, microKind: 'horn_bone'
    });
    const matBarnacle = makeMat('mat_angler_barnacle', 'stone_mineral', {
        color: pal.barnacle, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matGlow = makeMat('mat_angler_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.midnight_abyss;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_angler_body) matByName.mat_angler_body.color.set(p.body);
        if (matByName.mat_angler_belly) matByName.mat_angler_belly.color.set(p.belly);
        if (matByName.mat_angler_fin) matByName.mat_angler_fin.color.set(p.fin);
        if (matByName.mat_angler_trim) matByName.mat_angler_trim.color.set(p.trim);
        if (matByName.mat_angler_bone) matByName.mat_angler_bone.color.set(p.bone);
        if (matByName.mat_angler_barnacle) matByName.mat_angler_barnacle.color.set(p.barnacle);
        if (matByName.mat_angler_glow) {
            matByName.mat_angler_glow.color.set(g);
            setDayEmissive(matByName.mat_angler_glow, g, 0.48);
            setNightEmissive(matByName.mat_angler_glow, g, 1.75);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-25, 25] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.72, 0.54, 0.035 * S, {
        dorsalRidge: 0.14, sternalKeel: 0.16, bellyFlat: 0.08
    });
    const torsoMesh = markNamedPart(makeMesh('angler_torso', torsoSpec.makeTorsoGeo(), matBody));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.len * 0.56, 0.012 * S, 1 / (sMid.rx * 1.02), 0, { oval: 0.86 });
    const bellyMesh = makeMesh('angler_belly', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, 0.02 * S);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const gillOuterPt = torsoSpec.evalSurfaceAt(L.halfL * 0.46, sgn * (94 * Math.PI / 180), 0.003 * S);
        const gillOuterGeo = makeTaperedTube(
            [[0, 0.105 * S, 0.028 * S], [sgn * 0.014 * S, 0, 0], [0, -0.105 * S, 0.028 * S]],
            [0.011 * S, 0.018 * S, 0.011 * S], 8, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] }
        );
        const gillOuter = makeMesh(`angler_operculum_${side}`, gillOuterGeo, matTrim);
        gillOuter.position.set(gillOuterPt[0], gillOuterPt[1], gillOuterPt[2]);
        bodyPivot.add(gillOuter);
        gillOuterGeo.dispose();

        const gillInnerPt = torsoSpec.evalSurfaceAt(L.halfL * 0.34, sgn * (98 * Math.PI / 180), 0.002 * S);
        const gillInnerGeo = makeTaperedTube(
            [[0, 0.072 * S, 0.018 * S], [sgn * 0.010 * S, 0, 0], [0, -0.072 * S, 0.018 * S]],
            [0.008 * S, 0.012 * S, 0.008 * S], 6, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] }
        );
        const gillInner = makeMesh(`angler_gill_slit_${side}`, gillInnerGeo, matFin);
        gillInner.position.set(gillInnerPt[0], gillInnerPt[1], gillInnerPt[2]);
        bodyPivot.add(gillInner);
        gillInnerGeo.dispose();

        const studFracs = [0.22, -0.04, -0.30, -0.54];
        for (let i = 0; i < studFracs.length; i++) {
            const zS = L.halfL * studFracs[i];
            const ang = sgn * ((82 + i * 5) * Math.PI / 180);
            const pt = torsoSpec.evalSurfaceAt(zS, ang, 0.001 * S);
            const studGeo = makeFaceted(new THREE.OctahedronGeometry(L.rStud * (1.0 - i * 0.10), 0));
            const stud = makeMesh(`angler_photophore_${side}_${i + 1}`, studGeo, matGlow, false);
            stud.position.set(pt[0], pt[1], pt[2]);
            bodyPivot.add(stud);
        }
    }

    const dorsalSpineZ = [0.30, 0.10, -0.10];
    for (let i = 0; i < dorsalSpineZ.length; i++) {
        const zD = L.halfL * dorsalSpineZ[i];
        const sD = torsoSpec.evalAtZ(zD);
        const hSp = (0.115 - i * 0.014) * S;
        const spGeo = makeTaperedTube(
            [[0, -0.025 * S, 0], [0, hSp * 0.55, -0.022 * S], [0, hSp, -0.055 * S]],
            [0.015 * S, 0.010 * S, 0.003 * S], 7, 6
        );
        const sp = makeMesh(`angler_dorsal_spine_${i + 1}`, spGeo, matBone);
        sp.position.set(0, sD.topY - 0.008 * S, zD);
        bodyPivot.add(sp);
        spGeo.dispose();
    }

    const barnacleCfg = [
        { z: L.halfL * 0.16, ang: 48 * Math.PI / 180, r: 0.036 * S, h: 0.038 * S },
        { z: L.halfL * 0.04, ang: 58 * Math.PI / 180, r: 0.026 * S, h: 0.030 * S },
        { z: L.halfL * 0.24, ang: 62 * Math.PI / 180, r: 0.022 * S, h: 0.024 * S }
    ];
    for (let i = 0; i < barnacleCfg.length; i++) {
        const b = barnacleCfg[i];
        const frame = torsoSpec.evalSurfaceFrameAt(b.z, b.ang, -0.008 * S);
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [b.r * 1.15, 0], [b.r * 0.95, b.h * 0.55], [b.r * 0.58, b.h], [b.r * 0.34, b.h * 0.72], [0, b.h * 0.65]
        ], 7)));
        const barnacle = makeMesh(`angler_shoulder_barnacle_${i + 1}`, bGeo, matBarnacle);
        barnacle.position.set(frame.pos[0], frame.pos[1], frame.pos[2]);
        barnacle.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(frame.normal[0], frame.normal[1], frame.normal[2]).normalize());
        barnacle.rotateY((rand() - 0.5) * 0.6);
        bodyPivot.add(barnacle);
        bGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.01 * S, L.halfL - 0.04 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-32, 32], z: [-14, 14] }
    }));

    const headSpec = {
        headProfile: 'abyssal_predator',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.03 * S,
        browRidge: 0.05 * S
    };
    const headMesh = markNamedPart(makeMesh('angler_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(
        headSpec, headMesh, headPivot,
        { skin: matBody, trim: matTrim, horn: matBone, teeth: matBone },
        { archetypeRole: 'abyssal_predator', irisColor: glowHex, pupilShape: 'slit', jawOpenRatio: 0.42, hasArticulatedJaw: true, fangPairs: 4 }
    );

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const pB0 = evalCreatureHeadPoint(headSpec, 0.34, sgn * 32, -0.008 * S);
        const pB1 = evalCreatureHeadPoint(headSpec, 0.56, sgn * 38, 0.012 * S);
        const pB2 = evalCreatureHeadPoint(headSpec, 0.72, sgn * 28, -0.004 * S);
        const browGeo = makeTaperedTube([pB0, pB1, pB2], [0.014 * S, 0.022 * S, 0.010 * S], 8, 6, { profile: 'd_trim', normalHint: [sgn * 0.5, 0.85, 0] });
        headPivot.add(makeMesh(`angler_brow_ridge_${side}`, browGeo, matTrim));
        browGeo.dispose();
    }

    const jawHost = face?.jawHost || headPivot;
    const fangOffsets = [
        { x: 0.065 * S, z: 0.25 * S, h: 0.072 * S },
        { x: 0.105 * S, z: 0.19 * S, h: 0.058 * S }
    ];
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        for (let i = 0; i < fangOffsets.length; i++) {
            const f = fangOffsets[i];
            const fangGeo = makeTaperedTube(
                [[0, -0.018 * S, 0], [sgn * -0.006 * S, f.h * 0.55, -0.008 * S], [sgn * -0.014 * S, f.h, -0.022 * S]],
                [0.009 * S, 0.006 * S, 0.002 * S], 6, 5
            );
            const fang = makeMesh(`angler_needle_fang_${side}_${i + 1}`, fangGeo, matBone);
            fang.position.set(sgn * f.x, -0.055 * S, f.z);
            jawHost.add(fang);
            fangGeo.dispose();
        }
    }

    const barbelDefs = [
        { side: 'l', sgn: 1, x: 0.048 * S, z: 0.21 * S, len: 0.095 * S },
        { side: 'r', sgn: -1, x: 0.052 * S, z: 0.19 * S, len: 0.118 * S }
    ];
    for (const bd of barbelDefs) {
        const barbGeo = makeTaperedTube(
            [[0, 0.032 * S, 0], [bd.sgn * 0.018 * S, -bd.len * 0.45, 0.024 * S], [bd.sgn * 0.032 * S, -bd.len, 0.042 * S]],
            [0.011 * S, 0.007 * S, 0.003 * S], 8, 6
        );
        const barb = makeMesh(`angler_chin_barbel_${bd.side}`, barbGeo, matFin);
        barb.position.set(bd.sgn * bd.x, -0.095 * S, bd.z);
        jawHost.add(barb);
        barbGeo.dispose();
    }

    const lureBasePt = evalCreatureHeadPoint(headSpec, 0.36, 0, -0.010 * S);
    const lurePivot = markNamedPart(mountPivotAtLocal('lure_pivot', headPivot, lureBasePt, {
        role: 'lure_sway', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-15, 22], y: [-28, 28] }
    }));

    const collarGeo = makeLatheProfile([
        [0, -0.015 * S], [0.032 * S, -0.015 * S], [0.028 * S, 0.016 * S], [0.018 * S, 0.034 * S], [0, 0.034 * S]
    ], 10);
    lurePivot.add(makeMesh('angler_illicium_collar', collarGeo, matTrim));
    collarGeo.dispose();

    const stalkPts = [
        [0, -0.012 * S, 0],
        [0, 0.21 * S, 0.09 * S],
        [0, 0.25 * S, 0.29 * S],
        [0, 0.15 * S, 0.44 * S]
    ];
    const stalkGeo = makeTaperedTube(stalkPts, [0.016 * S, 0.011 * S, 0.008 * S, 0.005 * S], 14, 7);
    lurePivot.add(markNamedPart(makeMesh('angler_illicium_stalk', stalkGeo, matFin)));
    stalkGeo.dispose();

    const escaTip = [0, 0.135 * S, 0.445 * S];
    if (lureStyle === 'lantern_bulb') {
        const capGeo = makeLatheProfile([
            [0, 0.036 * S], [0.026 * S, 0.032 * S], [0.038 * S, 0.010 * S], [0.016 * S, 0.002 * S], [0, 0.002 * S]
        ], 8);
        const cap = makeMesh('angler_esca_cap', capGeo, matTrim);
        cap.position.set(escaTip[0], escaTip[1] + 0.015 * S, escaTip[2]);
        lurePivot.add(cap);
        capGeo.dispose();

        const bulbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBulb, 1)));
        const bulb = markNamedPart(makeMesh('angler_esca_bulb', bulbGeo, matGlow, false));
        bulb.position.set(escaTip[0], escaTip[1] - 0.012 * S, escaTip[2]);
        bulb.scale.set(0.92, 1.18, 0.92);
        lurePivot.add(bulb);

        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const cx = Math.cos(a);
            const cz = Math.sin(a);
            const ribGeo = makeTaperedTube(
                [[cx * 0.018 * S, 0.030 * S, cz * 0.018 * S], [cx * 0.056 * S, -0.012 * S, cz * 0.056 * S], [cx * 0.012 * S, -0.064 * S, cz * 0.012 * S]],
                [0.004 * S, 0.005 * S, 0.003 * S], 8, 5
            );
            const rib = makeMesh(`angler_esca_rib_${i + 1}`, ribGeo, matTrim);
            rib.position.set(escaTip[0], escaTip[1], escaTip[2]);
            lurePivot.add(rib);
            ribGeo.dispose();
        }

        const tasselGeo = makeTaperedTube([[0, -0.052 * S, 0], [0.008 * S, -0.095 * S, 0.008 * S], [-0.006 * S, -0.135 * S, 0.004 * S]], [0.005 * S, 0.004 * S, 0.002 * S], 6, 5);
        const tassel = makeMesh('angler_esca_tassel', tasselGeo, matFin);
        tassel.position.set(escaTip[0], escaTip[1], escaTip[2]);
        lurePivot.add(tassel);
        tasselGeo.dispose();
    } else if (lureStyle === 'twin_tendrils') {
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const forkGeo = makeTaperedTube(
                [[0, 0.015 * S, 0], [sgn * 0.052 * S, -0.008 * S, 0.036 * S], [sgn * 0.072 * S, -0.048 * S, 0.054 * S]],
                [0.006 * S, 0.005 * S, 0.003 * S], 8, 5
            );
            const fork = makeMesh(`angler_twin_fork_${side}`, forkGeo, matFin);
            fork.position.set(escaTip[0], escaTip[1], escaTip[2]);
            lurePivot.add(fork);
            forkGeo.dispose();

            const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBulb * 0.72, 1)));
            const orb = makeMesh(`angler_twin_bulb_${side}`, orbGeo, matGlow, false);
            orb.position.set(escaTip[0] + sgn * 0.072 * S, escaTip[1] - 0.058 * S, escaTip[2] + 0.054 * S);
            orb.scale.set(0.85, 1.25, 0.85);
            lurePivot.add(orb);

            const whipGeo = makeTaperedTube(
                [[0, 0, 0], [sgn * 0.018 * S, -0.055 * S, 0.012 * S], [sgn * 0.006 * S, -0.105 * S, -0.008 * S]],
                [0.004 * S, 0.003 * S, 0.0015 * S], 6, 4
            );
            const whip = makeMesh(`angler_twin_tendril_${side}`, whipGeo, matGlow, false);
            whip.position.set(escaTip[0] + sgn * 0.072 * S, escaTip[1] - 0.088 * S, escaTip[2] + 0.054 * S);
            lurePivot.add(whip);
            whipGeo.dispose();
        }
    } else {
        const mainBulbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBulb * 1.05, 1)));
        const mainBulb = markNamedPart(makeMesh('angler_crown_bulb_main', mainBulbGeo, matGlow, false));
        mainBulb.position.set(escaTip[0], escaTip[1] - 0.010 * S, escaTip[2]);
        lurePivot.add(mainBulb);

        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const sideStalkGeo = makeTaperedTube(
                [[0, 0.16 * S, 0.07 * S], [sgn * 0.075 * S, 0.25 * S, 0.20 * S], [sgn * 0.115 * S, 0.19 * S, 0.34 * S]],
                [0.009 * S, 0.006 * S, 0.004 * S], 10, 5
            );
            lurePivot.add(makeMesh(`angler_crown_stalk_${side}`, sideStalkGeo, matFin));
            sideStalkGeo.dispose();

            const pearlGeo = makeFaceted(new THREE.OctahedronGeometry(L.rBulb * 0.58, 0));
            const pearl = makeMesh(`angler_crown_pearl_${side}`, pearlGeo, matGlow, false);
            pearl.position.set(sgn * 0.115 * S, 0.175 * S, 0.345 * S);
            lurePivot.add(pearl);
        }

        const crestGeo = makeTaperedTube([[0, 0.018 * S, -0.02 * S], [0, 0.068 * S, -0.05 * S], [0, 0.032 * S, -0.085 * S]], [0.006 * S, 0.008 * S, 0.003 * S], 6, 5);
        const crest = makeMesh('angler_crown_finlet', crestGeo, matFin);
        crest.position.set(escaTip[0], escaTip[1], escaTip[2]);
        lurePivot.add(crest);
        crestGeo.dispose();
    }

    buildCreatureFin('angler_dorsal_fin', torsoSpec, matFin, {
        scale: S, placement: 'dorsal', zStart: -0.04 * S, zEnd: -0.44 * S,
        finSpan: L.finSpan * 0.72, sweepBack: 0.22 * S, rayMat: matBone, parent: bodyPivot
    });

    const analZ = -L.halfL * 0.56;
    const sAnal = torsoSpec.evalAtZ(analZ);
    const analGeo = makeTaperedTube(
        [[0, 0.025 * S, 0.05 * S], [0, -0.075 * S, -0.03 * S], [0, -0.135 * S, -0.14 * S]],
        [0.024 * S, 0.018 * S, 0.006 * S], 8, 6, { profile: 'ribbon', aspect: 0.35, normalHint: [1, 0, 0] }
    );
    const analFin = makeMesh('angler_anal_fin', analGeo, matFin);
    analFin.position.set(0, sAnal.botY + 0.012 * S, analZ);
    bodyPivot.add(analFin);
    analGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pPt = torsoSpec.evalSurfaceAt(L.halfL * 0.28, sgn * (108 * Math.PI / 180), -0.022 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, pPt, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-32, 32], z: [-28, 28] }
        }));
        const lobeGeo = makeLatheProfile([
            [0, -0.02 * S], [0.048 * S, -0.01 * S], [0.054 * S, 0.03 * S], [0.034 * S, 0.075 * S], [0, 0.08 * S]
        ], 8);
        const lobe = makeMesh(`angler_pectoral_lobe_${side}`, lobeGeo, matBody);
        lobe.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        finPivot.add(lobe);
        lobeGeo.dispose();

        buildCreatureFin(`angler_pectoral_${side}`, null, matFin, {
            scale: S, placement: `pectoral_${side}`, zStart: 0.13 * S, zEnd: -0.13 * S,
            finSpan: L.finSpan, sweepBack: 0.18 * S, rayMat: matBone, parent: finPivot
        });
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'aquatic_propulsion', name: 'angler_tail',
        length: L.tailLen, rMid: 0.075 * S, rTip: 0.032 * S, boneCount: 3, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (let i = 0; i < tailRes.bones.length; i++) {
        const b = tailRes.bones[i];
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] } });
        if (i < 2) {
            const scuteGeo = makeTaperedTube(
                [[0, -0.015 * S, 0], [0, (0.055 - i * 0.014) * S, -0.04 * S]],
                [0.011 * S, 0.004 * S], 5, 5
            );
            const scute = makeMesh(`angler_tail_scute_${i + 1}`, scuteGeo, matBone);
            scute.position.set(0, (0.068 - i * 0.018) * S, -0.06 * S);
            b.add(scute);
            scuteGeo.dispose();
        }
    }

    buildCreatureFin('angler_caudal_fluke', null, matFin, {
        scale: S, placement: 'caudal', zStart: 0.13 * S, zEnd: -0.13 * S,
        finSpan: L.finSpan * 0.80, sweepBack: 0.24 * S, embed: 0.025 * S, rayMat: matBone, parent: tailRes.tipBone
    });

    addSocket('head_top', headPivot, [0, L.craniumH * 0.52, 0.08 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.04 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_angler_body', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(headMesh, { name: 'col_angler_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });
    addAutoCollider(tailRes.mesh, { name: 'col_angler_tail', type: 'capsule', axis: 'z', parentNode: tailRes.tailPivot, layer: 'creature' });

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