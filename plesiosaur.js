// Asset: plesiosaur | Pack: dinosaur | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 2C aquatic_flyer | Rig: aquatic_flyer (center / locked)
// Hero 4-flipper prehistoric marine reptile with S-curved skinned neck & propulsion tail

export const meta = {
    id: 'plesiosaur',
    name: 'Jurassic Sea Plesiosaur',
    pack: 'dinosaur',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'water',
        clearanceRadius: 1.65,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['swimming_creature', 'aquatic_mount', 'long_neck_reach'],
    sceneTags: ['plesiosaur', 'dinosaur', 'prehistoric', 'aquatic', 'marine_reptile', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'jurassic_teal', options: ['jurassic_teal', 'kelp_emerald', 'abyssal_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        neckLength: { type: 'number', group: 'proportion', default: 0.95, min: 0.72, max: 1.22, step: 0.05 },
        flipperSpan: { type: 'number', group: 'proportion', default: 0.62, min: 0.48, max: 0.78, step: 0.06 },
        hasDorsalCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Jurassic Sea Plesiosaur',
            values: { colorway: 'jurassic_teal', accentColor: '', neckLength: 0.95, flipperSpan: 0.62, hasDorsalCrest: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Lagoon Juvenile',
            values: { colorway: 'kelp_emerald', accentColor: '', neckLength: 0.72, flipperSpan: 0.48, hasDorsalCrest: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Elder Elasmosaur',
            values: { colorway: 'abyssal_slate', accentColor: '', neckLength: 1.22, flipperSpan: 0.78, hasDorsalCrest: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Abyssal Bioluminescence',
            values: { colorway: 'abyssal_slate', accentColor: '#00E5FF', neckLength: 1.00, flipperSpan: 0.66, hasDorsalCrest: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Kelp Reef Glider',
            values: { colorway: 'kelp_emerald', accentColor: '#FF9E2C', neckLength: 1.12, flipperSpan: 0.56, hasDorsalCrest: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['mosasaurus', 'triceratops', 'pteranodon', 'ammonite_nautilus'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        makeLatheProfile, makeSmoothBlob, makeCurvedPatch, makeTaperedTube, makeFaceted,
        createCreatureTorsoSpec, buildCreatureNeck, makeCreatureHeadLoft, evalCreatureHeadPoint,
        buildCreatureFacialFeatures, buildCreatureFin, buildCreatureTail,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['jurassic_teal', 'kelp_emerald', 'abyssal_slate'], 'jurassic_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const neckLength = clamp(options.neckLength, 0.72, 1.22, 0.95);
    const flipperSpan = clamp(options.flipperSpan, 0.48, 0.78, 0.62);
    const hasDorsalCrest = options.hasDorsalCrest !== undefined ? Boolean(options.hasDorsalCrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, neckLength, flipperSpan, hasDorsalCrest, nightMode, scale: S });

    const PALETTES = {
        jurassic_teal: {
            body: '#2A6F7D',
            belly: '#D8E3D0',
            fin: '#1D4B59',
            spot: '#193C47',
            shell: '#C4B69C',
            kelp: '#3B7A4A',
            teeth: '#F5EEDB',
            glow: '#00E5FF'
        },
        kelp_emerald: {
            body: '#356E52',
            belly: '#E3DEC2',
            fin: '#224A38',
            spot: '#1B3A2C',
            shell: '#C8B99D',
            kelp: '#4F8F44',
            teeth: '#F5EEDB',
            glow: '#FF9E2C'
        },
        abyssal_slate: {
            body: '#32425C',
            belly: '#99ABB8',
            fin: '#1F2A3E',
            spot: '#182133',
            shell: '#A6A29B',
            kelp: '#2E6359',
            teeth: '#EEF3F7',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.jurassic_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bodyLen: 1.18 * S,
        halfL: 0.59 * S,
        chestRx: 0.34 * S,
        chestRy: 0.24 * S,
        neckLen: neckLength * S,
        headLen: 0.34 * S,
        craniumW: 0.19 * S,
        craniumH: 0.145 * S,
        flipperSpan: flipperSpan * S,
        rearFlipperSpan: flipperSpan * 0.82 * S,
        tailLen: 0.68 * S,
        hasDorsalCrest
    });

    const matBody = makeMat('mat_plesio_body', 'organic_skin', {
        color: pal.body, roughness: 0.40, metalness: 0.04, microKind: 'scales'
    });
    const matBelly = makeMat('mat_plesio_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02
    });
    const matFin = makeMat('mat_plesio_fin', 'secondary_trim', {
        color: pal.fin, roughness: 0.44, metalness: 0.04, microKind: 'hide_wrinkle'
    });
    const matSpot = makeMat('mat_plesio_spot', 'secondary_trim', {
        color: pal.spot, roughness: 0.50, metalness: 0.02
    });
    const matShell = makeMat('mat_plesio_barnacle', 'stone_mineral', {
        color: pal.shell, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matKelp = makeMat('mat_plesio_kelp', 'cloth_accent', {
        color: pal.kelp, roughness: 0.68, metalness: 0.02
    });
    const matTeeth = makeMat('mat_plesio_teeth', 'secondary_trim', {
        color: pal.teeth, roughness: 0.26, metalness: 0.04, microKind: 'horn_bone'
    });
    const matGlow = makeMat('mat_plesio_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.jurassic_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_plesio_body) matByName.mat_plesio_body.color.set(p.body);
        if (matByName.mat_plesio_belly) matByName.mat_plesio_belly.color.set(p.belly);
        if (matByName.mat_plesio_fin) matByName.mat_plesio_fin.color.set(p.fin);
        if (matByName.mat_plesio_spot) matByName.mat_plesio_spot.color.set(p.spot);
        if (matByName.mat_plesio_barnacle) matByName.mat_plesio_barnacle.color.set(p.shell);
        if (matByName.mat_plesio_kelp) matByName.mat_plesio_kelp.color.set(p.kelp);
        if (matByName.mat_plesio_teeth) matByName.mat_plesio_teeth.color.set(p.teeth);
        if (matByName.mat_plesio_glow) {
            matByName.mat_plesio_glow.color.set(g);
            setDayEmissive(matByName.mat_plesio_glow, g, 0.35);
            setNightEmissive(matByName.mat_plesio_glow, g, 1.65);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-22, 22] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.chestRx, L.chestRy, 0.88, 0.68, 0.025 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.06, bellyFlat: 0.25
    });
    const torsoMesh = markNamedPart(makeMesh('plesiosaur_torso', torsoSpec.makeTorsoGeo(), matBody));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.48, L.bodyLen * 0.66, 0.014 * S, 1 / (sMid.rx * 1.12), 0, { oval: 0.88 });
    const bellyMesh = makeMesh('plesiosaur_belly', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, -0.02 * S);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    const ribZs = [0.28, 0.14, 0.0, -0.14, -0.28];
    for (const [idx, rz] of ribZs.entries()) {
        const sl = torsoSpec.evalAtZ(rz * S);
        const ribW = sl.rx * 1.24;
        const ribGeo = makeTaperedTube(
            [[-ribW * 0.5, 0.012 * S, 0], [0, -0.006 * S, 0], [ribW * 0.5, 0.012 * S, 0]],
            [0.012 * S, 0.018 * S, 0.012 * S],
            8, 6, { profile: 'd_trim', normalHint: [0, -1, 0] }
        );
        const rib = makeMesh(`plesiosaur_ventral_rib_${idx + 1}`, ribGeo, matBelly);
        rib.position.set(0, sl.botY + 0.002 * S, rz * S);
        bodyPivot.add(rib);
        ribGeo.dispose();
    }

    const spotCoords = [
        [0.24, 52, 0.056], [-0.02, 48, 0.064], [-0.26, 56, 0.048]
    ];
    for (const [idx, [zF, angDeg, rSpot]] of spotCoords.entries()) {
        for (const sgn of [-1, 1]) {
            const frame = torsoSpec.evalSurfaceFrameAt(zF * S, sgn * (angDeg * Math.PI / 180), -0.006 * S);
            const spotGeo = makeSmoothBlob(rSpot * S, { scaleX: 1.0, scaleY: 0.34, scaleZ: 1.35, wSeg: 8, hSeg: 6, amp: 0.06, seed: 11 + idx * 7 + (sgn > 0 ? 3 : 0) });
            const spot = makeMesh(`plesiosaur_spot_${sgn > 0 ? 'l' : 'r'}_${idx + 1}`, spotGeo, matSpot);
            spot.position.set(frame.pos[0], frame.pos[1], frame.pos[2]);
            spot.rotation.set(frame.rotLongitudinal[0], frame.rotLongitudinal[1], frame.rotLongitudinal[2]);
            bodyPivot.add(spot);
            spotGeo.dispose();
        }
    }

    const barnacleSpecs = [
        { z: 0.28 * S, ang: 44 * Math.PI / 180, rBarnacle: 0.036 * S, h: 0.028 * S, name: 'plesiosaur_barnacle_l1' },
        { z: 0.21 * S, ang: 56 * Math.PI / 180, rBarnacle: 0.026 * S, h: 0.022 * S, name: 'plesiosaur_barnacle_l2' },
        { z: 0.33 * S, ang: 58 * Math.PI / 180, rBarnacle: 0.022 * S, h: 0.019 * S, name: 'plesiosaur_barnacle_l3' },
        { z: -0.22 * S, ang: -62 * Math.PI / 180, rBarnacle: 0.030 * S, h: 0.024 * S, name: 'plesiosaur_barnacle_r1' }
    ];
    for (const b of barnacleSpecs) {
        const frame = torsoSpec.evalSurfaceFrameAt(b.z, b.ang, -0.008 * S);
        const bGeo = makeFaceted(makeLatheProfile([
            [0, 0],
            [b.rBarnacle, 0],
            [b.rBarnacle * 0.84, b.h * 0.55],
            [b.rBarnacle * 0.54, b.h],
            [b.rBarnacle * 0.30, b.h * 0.72],
            [0, b.h * 0.65]
        ], 7));
        const bMesh = makeMesh(b.name, bGeo, matShell);
        bMesh.position.set(frame.pos[0], frame.pos[1], frame.pos[2]);
        const upVec = new THREE.Vector3(0, 1, 0);
        const nVec = new THREE.Vector3(frame.normal[0], frame.normal[1], frame.normal[2]).normalize();
        bMesh.quaternion.setFromUnitVectors(upVec, nVec);
        bMesh.rotateY((rand() - 0.5) * 0.5);
        bodyPivot.add(bMesh);
        bGeo.dispose();
    }

    const budFrame = torsoSpec.evalSurfaceFrameAt(0.25 * S, 49 * Math.PI / 180, -0.005 * S);
    const budGeo = makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0));
    const budMesh = makeMesh('plesiosaur_anemone_bud', budGeo, matGlow, false);
    budMesh.position.set(budFrame.pos[0], budFrame.pos[1], budFrame.pos[2]);
    bodyPivot.add(budMesh);
    budGeo.dispose();

    const kelpFrame = torsoSpec.evalSurfaceFrameAt(-0.24 * S, -64 * Math.PI / 180, -0.006 * S);
    const kelpGeo = makeTaperedTube(
        [[0, 0, 0], [-0.04 * S, -0.01 * S, -0.10 * S], [-0.07 * S, 0.015 * S, -0.22 * S], [-0.04 * S, -0.01 * S, -0.32 * S]],
        [0.016 * S, 0.024 * S, 0.018 * S, 0.006 * S],
        10, 6, { profile: 'ribbon', aspect: 0.32, normalHint: [0, 1, 0] }
    );
    const kelpMesh = makeMesh('plesiosaur_kelp_frond', kelpGeo, matKelp);
    kelpMesh.position.set(kelpFrame.pos[0], kelpFrame.pos[1], kelpFrame.pos[2]);
    bodyPivot.add(kelpMesh);
    kelpGeo.dispose();

    const neck = buildCreatureNeck(torsoSpec, bodyPivot, matBody, {
        scale: S,
        zNeck: L.halfL * 0.78,
        embedChest: 0.06 * S,
        embedHead: 0.04 * S,
        neckH: L.neckLen * 0.62,
        neckFwd: L.neckLen * 0.76,
        rBase: 0.14 * S,
        rMid: 0.095 * S,
        rTip: 0.068 * S,
        aspect: 1.06,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        boneCount: 4,
        name: 'plesiosaur_neck',
        pivotName: 'neck_pivot',
        bonePrefix: 'neck',
        limitsDeg: { x: [-28, 32], y: [-38, 38], z: [-18, 18] }
    });
    markNamedPart(neck.neckPivot);
    for (const b of neck.bones) {
        registerJoint(b, {
            role: 'neck_sway', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-22, 24], y: [-28, 28], z: [-14, 14] }
        });
    }

    const throatUs = [0.16, 0.32, 0.48, 0.64, 0.80];
    for (const [idx, u] of throatUs.entries()) {
        const pt = neck.evalNeckSurfaceAt(u, Math.PI, -0.004 * S);
        const scuteGeo = makeSmoothBlob(pt.radius * 0.72, { scaleX: 1.15, scaleY: 0.38, scaleZ: 0.85, wSeg: 8, hSeg: 6, amp: 0.04 });
        const scute = makeMesh(`plesiosaur_throat_scute_${idx + 1}`, scuteGeo, matBelly);
        scute.position.set(pt.localPos[0], pt.localPos[1], pt.localPos[2]);
        scute.rotation.x = pt.rotX;
        pt.bone.add(scute);
        scuteGeo.dispose();
    }

    if (L.hasDorsalCrest) {
        const neckCrestUs = [0.18, 0.34, 0.50, 0.66, 0.80];
        for (const [idx, u] of neckCrestUs.entries()) {
            const pt = neck.evalNeckAt(u, -0.008 * S);
            const cH = (0.048 - idx * 0.005) * S;
            const cGeo = makeTaperedTube(
                [[0, 0, 0], [0, cH * 0.65, -0.020 * S], [0, cH, -0.045 * S]],
                [0.018 * S, 0.014 * S, 0.004 * S],
                6, 5, { profile: 'ribbon', aspect: 0.45, normalHint: [1, 0, 0] }
            );
            const cMesh = makeMesh(`plesiosaur_neck_crest_${idx + 1}`, cGeo, matFin);
            cMesh.position.set(pt.localPos[0], pt.localPos[1], pt.localPos[2]);
            pt.bone.add(cMesh);
            cGeo.dispose();
        }

        const dorsalZs = [0.34, 0.17, 0.0, -0.17, -0.34];
        for (const [idx, dz] of dorsalZs.entries()) {
            const frame = torsoSpec.evalSurfaceFrameAt(dz * S, 0, -0.010 * S);
            const archScale = 1.0 - Math.abs(idx - 2) * 0.16;
            const finH = 0.072 * archScale * S;
            const dGeo = makeTaperedTube(
                [[0, 0, 0.025 * S], [0, finH * 0.68, -0.012 * S], [0, finH, -0.055 * S]],
                [0.024 * S, 0.016 * S, 0.005 * S],
                6, 5, { profile: 'ribbon', aspect: 0.40, normalHint: [1, 0, 0] }
            );
            const dMesh = makeMesh(`plesiosaur_dorsal_scute_${idx + 1}`, dGeo, matFin);
            dMesh.position.set(frame.pos[0], frame.pos[1], frame.pos[2]);
            bodyPivot.add(dMesh);
            dGeo.dispose();
        }

        const glowZs = [0.16, -0.14];
        for (const [idx, gz] of glowZs.entries()) {
            for (const sgn of [-1, 1]) {
                const frame = torsoSpec.evalSurfaceFrameAt(gz * S, sgn * (76 * Math.PI / 180), -0.004 * S);
                const gGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
                const gMesh = makeMesh(`plesiosaur_bio_node_${sgn > 0 ? 'l' : 'r'}_${idx + 1}`, gGeo, matGlow, false);
                gMesh.position.set(frame.pos[0], frame.pos[1], frame.pos[2]);
                bodyPivot.add(gMesh);
                gGeo.dispose();
            }
        }
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neck.tipBone, neck.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 24], y: [-38, 38], z: [-16, 16] }
    }));

    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: 0.115 * S,
        snoutH: 0.092 * S,
        snoutDrop: 0.016 * S,
        browRidge: 0.018 * S
    };
    const headMesh = markNamedPart(makeMesh('plesiosaur_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(
        headSpec, headMesh, headPivot,
        { skin: matBody, trim: matFin, horn: matTeeth, teeth: matTeeth },
        { archetypeRole: 'draconic', irisColor: glowHex, pupilShape: 'slit', hasArticulatedJaw: true, fangPairs: 4 }
    );

    for (const sgn of [-1, 1]) {
        const bStart = evalCreatureHeadPoint(headSpec, 0.34, sgn * 36, -0.006 * S);
        const bEnd = evalCreatureHeadPoint(headSpec, 0.08, sgn * 42, 0.016 * S);
        const ridgeGeo = makeTaperedTube(
            [bStart, [(bStart[0] + bEnd[0]) * 0.5, (bStart[1] + bEnd[1]) * 0.5 + 0.014 * S, (bStart[2] + bEnd[2]) * 0.5], bEnd],
            [0.012 * S, 0.015 * S, 0.005 * S],
            8, 5, { profile: 'd_trim', normalHint: [0, 1, 0] }
        );
        headPivot.add(makeMesh(`plesiosaur_brow_crest_${sgn > 0 ? 'l' : 'r'}`, ridgeGeo, matFin));
        ridgeGeo.dispose();
    }

    const finPivots = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;

        const frontPt = torsoSpec.evalSurfaceAt(L.halfL * 0.34, sgn * (102 * Math.PI / 180), -0.022 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, frontPt, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 25], y: [-30, 30], z: [-38, 38] }
        }));
        finPivots[side] = finPivot;

        const finOffset = makeOffsetGroup(finPivot, `fin_${side}_offset`, { rot: [0, -sgn * 0.10, -sgn * 0.08] });

        const cuffGeo = makeSmoothBlob(0.088 * S, { scaleX: 1.15, scaleY: 0.72, scaleZ: 1.48, wSeg: 10, hSeg: 8, amp: 0.04 });
        const cuff = makeMesh(`plesiosaur_front_girdle_${side}`, cuffGeo, matBody);
        cuff.position.set(sgn * 0.02 * S, 0, 0);
        finOffset.add(cuff);
        cuffGeo.dispose();

        buildCreatureFin(`plesiosaur_front_flipper_${side}`, null, matFin, {
            scale: S, placement: `pectoral_${side}`,
            zStart: 0.14 * S, zEnd: -0.15 * S,
            finSpan: L.flipperSpan, sweepBack: 0.24 * S,
            thickness: 0.036 * S, rayCount: 4, rayMat: matBody, parent: finOffset
        });

        for (let tIdx = 0; tIdx < 3; tIdx++) {
            const frac = 0.28 + tIdx * 0.24;
            const rTubercle = (0.017 - tIdx * 0.003) * S;
            const tubGeo = makeSmoothBlob(rTubercle, { scaleX: 0.9, scaleY: 0.65, scaleZ: 1.3, wSeg: 6, hSeg: 5 });
            const tub = makeMesh(`plesiosaur_flipper_tubercle_${side}_${tIdx + 1}`, tubGeo, matBelly);
            tub.position.set(sgn * L.flipperSpan * frac, 0.002 * S, (0.11 - frac * 0.24) * S);
            finOffset.add(tub);
            tubGeo.dispose();
        }

        const rearPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.42, sgn * (106 * Math.PI / 180), -0.022 * S);
        const rearPivot = markNamedPart(mountPivotAtLocal(`fin_rear_${side}_pivot`, bodyPivot, rearPt, {
            role: 'pelvic_fin', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-22, 22], y: [-28, 28], z: [-32, 32] }
        }));
        const rearOffset = makeOffsetGroup(rearPivot, `fin_rear_${side}_offset`, { rot: [0, -sgn * 0.16, -sgn * 0.12] });

        const rearCuffGeo = makeSmoothBlob(0.076 * S, { scaleX: 1.1, scaleY: 0.70, scaleZ: 1.42, wSeg: 10, hSeg: 8, amp: 0.04 });
        const rearCuff = makeMesh(`plesiosaur_rear_girdle_${side}`, rearCuffGeo, matBody);
        rearCuff.position.set(sgn * 0.018 * S, 0, 0);
        rearOffset.add(rearCuff);
        rearCuffGeo.dispose();

        buildCreatureFin(`plesiosaur_rear_flipper_${side}`, null, matFin, {
            scale: S, placement: `pectoral_${side}`,
            zStart: 0.12 * S, zEnd: -0.13 * S,
            finSpan: L.rearFlipperSpan, sweepBack: 0.22 * S,
            thickness: 0.032 * S, rayCount: 3, rayMat: matBody, parent: rearOffset
        });
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'aquatic_propulsion', name: 'plesiosaur_tail',
        length: L.tailLen, rMid: 0.085 * S, rTip: 0.028 * S,
        boneCount: 3, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-35, 35] }
        });
    }

    buildCreatureFin('plesiosaur_caudal_fluke', null, matFin, {
        scale: S, placement: 'caudal',
        zStart: 0.11 * S, zEnd: -0.11 * S,
        finSpan: L.flipperSpan * 0.44, sweepBack: 0.22 * S,
        embed: 0.025 * S, rayMat: matSpot, parent: tailRes.tipBone
    });

    const saddleSlice = torsoSpec.evalAtZ(0.04 * S);
    addSocket('head_top', headPivot, [0, L.craniumH * 0.56, L.headLen * 0.18], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.025 * S, L.headLen * 0.78], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('saddle_seat', bodyPivot, [0, saddleSlice.topY + 0.01 * S, 0.04 * S], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider(torsoMesh, { name: 'col_plesiosaur_body', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(headMesh, { name: 'col_plesiosaur_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });
    addAutoCollider(finPivots.l, { name: 'col_plesiosaur_fin_l', type: 'box', parentNode: finPivots.l, layer: 'creature' });
    addAutoCollider(finPivots.r, { name: 'col_plesiosaur_fin_r', type: 'box', parentNode: finPivots.r, layer: 'creature' });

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
            neckLength: Number(L.neckLen.toFixed(4)),
            wingSpan: Number((L.chestRx * 2 + L.flipperSpan * 2).toFixed(4))
        }
    });
}