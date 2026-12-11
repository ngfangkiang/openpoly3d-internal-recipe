// Asset: blue_whale | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (02C aquatic_flyer) | Rig: aquatic_flyer | Pivot: center (locked)

export const meta = {
    id: 'blue_whale',
    name: 'Blue Whale',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'water_spout', 'ocean_mount'],
    sceneTags: ['aquatic', 'whale', 'blue_whale', 'marine', 'underwater', 'leviathan', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ocean_cobalt', options: ['ocean_cobalt', 'glacier_slate', 'abyssal_indigo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.85, min: 1.55, max: 2.25, step: 0.15 },
        finSpan: { type: 'number', group: 'proportion', default: 0.56, min: 0.42, max: 0.72, step: 0.06 },
        hasBarnacleCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ocean Blue Whale', values: { colorway: 'ocean_cobalt', accentColor: '', bodyLength: 1.85, finSpan: 0.56, hasBarnacleCrown: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Whale Calf', values: { colorway: 'glacier_slate', accentColor: '', bodyLength: 1.55, finSpan: 0.42, hasBarnacleCrown: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Ocean Titan', values: { colorway: 'abyssal_indigo', accentColor: '', bodyLength: 2.25, finSpan: 0.72, hasBarnacleCrown: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Bioluminescent Drift', values: { colorway: 'ocean_cobalt', accentColor: '#00E5FF', bodyLength: 1.85, finSpan: 0.60, hasBarnacleCrown: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Pelagic Glider', values: { colorway: 'glacier_slate', accentColor: '#7CE8FF', bodyLength: 2.00, finSpan: 0.66, hasBarnacleCrown: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['coral_reef_arch', 'sea_turtle', 'manta_ray', 'sunken_anchor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
        buildCreatureFacialFeatures, buildStylizedEye, buildCreatureFin, buildCreatureTail,
        makeTaperedTube, makeCurvedPatch, makeLatheProfile, makeSmoothBlob, makeRoundedBox,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ocean_cobalt', 'glacier_slate', 'abyssal_indigo'], 'ocean_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.55, 2.25, 1.85);
    const finSpan = clamp(options.finSpan, 0.42, 0.72, 0.56);
    const hasBarnacleCrown = options.hasBarnacleCrown !== undefined ? Boolean(options.hasBarnacleCrown) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, finSpan, hasBarnacleCrown, nightMode, scale: S });

    const PALETTES = {
        ocean_cobalt: { body: '#2B5B84', belly: '#DCEBF5', fin: '#1F4668', baleen: '#2A3441', barnacle: '#D8CFC2', glow: '#00E5FF', spout: '#BCEEFF' },
        glacier_slate: { body: '#4A7491', belly: '#EEF6FA', fin: '#355B75', baleen: '#323D4A', barnacle: '#E2D9CC', glow: '#7CE8FF', spout: '#D6F5FF' },
        abyssal_indigo: { body: '#233B6E', belly: '#B8CCE0', fin: '#18294F', baleen: '#1F2533', barnacle: '#C9C0B4', glow: '#4DE8FF', spout: '#9AD8F5' }
    };
    const pal = PALETTES[colorway] || PALETTES.ocean_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.34 * S,
        chestRy: 0.32 * S,
        headLen: 0.62 * S,
        craniumW: 0.54 * S,
        craniumH: 0.36 * S,
        snoutW: 0.44 * S,
        snoutH: 0.20 * S,
        finSpan: finSpan * S,
        tailLen: 0.88 * S,
        rEye: 0.036 * S
    });

    const matBody = makeMat('mat_whale_body', 'organic_skin', { color: pal.body, roughness: 0.42, metalness: 0.04, microKind: 'hide_wrinkle', aoMode: 'cool' });
    const matBelly = makeMat('mat_whale_belly', 'organic_skin', { color: pal.belly, roughness: 0.50, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matFin = makeMat('mat_whale_fin', 'secondary_trim', { color: pal.fin, roughness: 0.38, metalness: 0.06, microKind: 'hide_wrinkle' });
    const matBaleen = makeMat('mat_whale_baleen', 'secondary_trim', { color: pal.baleen, roughness: 0.72, metalness: 0.04 });
    const matBarnacle = makeMat('mat_whale_barnacle', 'stone_mineral', { color: pal.barnacle, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matSpout = makeMat('mat_whale_spout', 'glass_clear', { color: pal.spout, roughness: 0.12, metalness: 0.08, transparent: true, opacity: 0.74, depthWrite: false });
    const matGlow = makeMat('mat_whale_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ocean_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_whale_body) matByName.mat_whale_body.color.set(p.body);
        if (matByName.mat_whale_belly) matByName.mat_whale_belly.color.set(p.belly);
        if (matByName.mat_whale_fin) matByName.mat_whale_fin.color.set(p.fin);
        if (matByName.mat_whale_baleen) matByName.mat_whale_baleen.color.set(p.baleen);
        if (matByName.mat_whale_barnacle) matByName.mat_whale_barnacle.color.set(p.barnacle);
        if (matByName.mat_whale_spout) matByName.mat_whale_spout.color.set(p.spout);
        if (matByName.mat_whale_glow) {
            matByName.mat_whale_glow.color.set(g);
            setDayEmissive(matByName.mat_whale_glow, g, 0.25);
            setNightEmissive(matByName.mat_whale_glow, g, 1.60);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-28, 28], z: [-20, 20] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.80, 0.52, 0.025 * S, {
        dorsalRidge: 0.06, sternalKeel: 0.04, bellyFlat: 0.14
    });
    const torsoMesh = markNamedPart(makeMesh('whale_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 24, radialSeg: 20 }), matBody));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0.06 * L.len);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.42, L.len * 0.64, 0.012 * S, 1 / (sMid.rx * 1.08), 0, { oval: 0.88, segX: 12, segY: 10 });
    const bellyMesh = makeMesh('whale_belly_patch', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, 0.08 * L.len);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    const pleatAnglesDeg = [-42, -28, -14, 0, 14, 28, 42];
    for (const [idx, deg] of pleatAnglesDeg.entries()) {
        const ang = Math.PI + (deg * Math.PI) / 180;
        const pts = [];
        for (let k = 0; k < 5; k++) {
            const zPos = L.halfL * (0.82 - k * 0.28);
            pts.push(torsoSpec.evalSurfaceAt(zPos, ang, 0.005 * S));
        }
        const pGeo = makeTaperedTube(pts, [0.008 * S, 0.012 * S, 0.012 * S, 0.009 * S, 0.004 * S], 12, 5, {
            profile: 'd_trim', normalHint: [0, -1, 0]
        });
        bodyPivot.add(makeMesh(`whale_pleat_${idx}`, pGeo, matBelly));
        pGeo.dispose();
    }

    const glowSpots = [
        { tag: 'l1', z: L.halfL * 0.34, angDeg: 58, r: 0.018 * S },
        { tag: 'r1', z: L.halfL * 0.34, angDeg: -58, r: 0.018 * S },
        { tag: 'l2', z: -L.halfL * 0.06, angDeg: 64, r: 0.015 * S },
        { tag: 'r2', z: -L.halfL * 0.06, angDeg: -64, r: 0.015 * S }
    ];
    for (const sp of glowSpots) {
        const fr = torsoSpec.evalSurfaceFrameAt(sp.z, (sp.angDeg * Math.PI) / 180, -0.003 * S);
        const spotGeo = makeSmoothBlob(sp.r, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.0, scaleY: 0.45, scaleZ: 1.6 });
        const spotMesh = makeMesh(`whale_glow_${sp.tag}`, spotGeo, matGlow, false);
        spotMesh.position.set(fr.pos[0], fr.pos[1], fr.pos[2]);
        spotMesh.rotation.set(fr.rotLongitudinal[0], fr.rotLongitudinal[1], fr.rotLongitudinal[2]);
        bodyPivot.add(spotMesh);
        spotGeo.dispose();
    }

    const makeBarnacleGeo = (rBase, hVal) => makeLatheProfile([
        [0, 0], [rBase, 0], [rBase * 0.92, hVal * 0.35],
        [rBase * 0.64, hVal], [rBase * 0.38, hVal * 0.86], [0, hVal * 0.62]
    ], 8);

    const asymmSpecs = [
        { z: L.halfL * 0.46, angDeg: 62, r: 0.026 * S, h: 0.018 * S },
        { z: L.halfL * 0.38, angDeg: 70, r: 0.019 * S, h: 0.014 * S }
    ];
    for (const [idx, b] of asymmSpecs.entries()) {
        const fr = torsoSpec.evalSurfaceFrameAt(b.z, (b.angDeg * Math.PI) / 180, -0.006 * S);
        const bGeo = makeBarnacleGeo(b.r, b.h);
        const bMesh = makeMesh(`whale_asymm_barnacle_${idx}`, bGeo, matBarnacle);
        bMesh.position.set(fr.pos[0], fr.pos[1], fr.pos[2]);
        bMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(fr.normal[0], fr.normal[1], fr.normal[2]).normalize());
        bodyPivot.add(bMesh);
        bGeo.dispose();
    }

    buildCreatureFin('whale_dorsal_fin', torsoSpec, matFin, {
        scale: S, placement: 'dorsal',
        zStart: -0.22 * L.len, zEnd: -0.38 * L.len,
        finSpan: L.finSpan * 0.28, sweepBack: 0.14 * S, thickness: 0.024 * S,
        rayCount: 2, rayMat: matBody, parent: bodyPivot
    });

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, -0.01 * S, L.halfL - 0.04 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 18], y: [-24, 24], z: [-12, 12] }
    }));

    const headSpec = {
        headProfile: 'abyssal_predator',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.02 * S,
        browRidge: 0.01 * S
    };
    const headMesh = markNamedPart(makeMesh('whale_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matBody, primary: matBody, trim: matBelly, gum: matBaleen
    }, {
        archetypeRole: 'abyssal_predator',
        irisColor: glowHex,
        skipEyes: true,
        skipNose: true,
        hasArticulatedJaw: true,
        fangPairs: 0,
        jawOpenRatio: 0.08
    });

    const ridgePts = [
        evalCreatureHeadPoint(headSpec, 0.20, 0, -0.004 * S),
        evalCreatureHeadPoint(headSpec, 0.50, 0, 0.006 * S),
        evalCreatureHeadPoint(headSpec, 0.82, 0, 0.002 * S)
    ];
    const ridgeGeo = makeTaperedTube(ridgePts, [0.026 * S, 0.020 * S, 0.010 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
    headPivot.add(makeMesh('whale_rostrum_ridge', ridgeGeo, matFin));
    ridgeGeo.dispose();

    const blowPt = evalCreatureHeadPoint(headSpec, 0.24, 0, -0.004 * S);
    const rimGeo = makeRoundedBox(0.095 * S, 0.026 * S, 0.072 * S, 0.010 * S, 4);
    const rimMesh = makeMesh('whale_blowhole_rim', rimGeo, matFin);
    rimMesh.position.set(blowPt[0], blowPt[1] + 0.006 * S, blowPt[2]);
    headPivot.add(rimMesh);
    rimGeo.dispose();

    for (const sgn of [-1, 1]) {
        const slitGeo = makeRoundedBox(0.016 * S, 0.012 * S, 0.042 * S, 0.005 * S, 3);
        const slit = makeMesh(`whale_blowhole_${sgn > 0 ? 'l' : 'r'}`, slitGeo, matBaleen);
        slit.position.set(blowPt[0] + sgn * 0.022 * S, blowPt[1] + 0.017 * S, blowPt[2]);
        slit.rotation.y = -sgn * 0.14;
        headPivot.add(slit);
        slitGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyePt = evalCreatureHeadPoint(headSpec, 0.34, sgn * 88, -0.004 * S);
        const eyeRes = buildStylizedEye(`whale_eye_${side}`, {
            radius: L.rEye,
            irisColor: '#1B3B5A',
            scleraColor: '#EEF5FB',
            pupilShape: 'round',
            highlightStyle: 'anime_dual',
            showLash: false,
            showEyelid: true,
            skinMat: matBody
        });
        eyeRes.group.position.set(eyePt[0], eyePt[1] - 0.018 * S, eyePt[2]);
        eyeRes.group.rotation.y = sgn * (Math.PI * 0.44);
        headPivot.add(eyeRes.group);

        const baleenPts = [
            [sgn * L.snoutW * 0.34, -0.045 * S, L.headLen * 0.24],
            [sgn * L.snoutW * 0.36, -0.052 * S, L.headLen * 0.50],
            [sgn * L.snoutW * 0.24, -0.048 * S, L.headLen * 0.72]
        ];
        const baleenGeo = makeTaperedTube(baleenPts, [0.022 * S, 0.028 * S, 0.016 * S], 10, 5, {
            profile: 'ribbon', aspect: 1.6, normalHint: [0, 1, 0]
        });
        headPivot.add(makeMesh(`whale_baleen_${side}`, baleenGeo, matBaleen));
        baleenGeo.dispose();
    }

    const jawParent = face?.jawHost || headPivot;
    for (const [idx, xOff] of [-0.075 * S, 0, 0.075 * S].entries()) {
        const jGeo = makeTaperedTube([
            [xOff, -0.052 * S, 0.02 * S],
            [xOff * 0.92, -0.068 * S, L.headLen * 0.28],
            [xOff * 0.52, -0.048 * S, L.headLen * 0.56]
        ], [0.012 * S, 0.014 * S, 0.008 * S], 8, 5, { profile: 'd_trim', normalHint: [0, -1, 0] });
        jawParent.add(makeMesh(`whale_jaw_pleat_${idx}`, jGeo, matBelly));
        jGeo.dispose();
    }

    if (hasBarnacleCrown) {
        const crownSpecs = [
            { u: 0.42, th: 28, r: 0.026 * S, h: 0.020 * S },
            { u: 0.54, th: 16, r: 0.021 * S, h: 0.016 * S },
            { u: 0.48, th: -24, r: 0.023 * S, h: 0.018 * S },
            { u: 0.66, th: 10, r: 0.018 * S, h: 0.014 * S },
            { u: 0.60, th: -12, r: 0.016 * S, h: 0.013 * S }
        ];
        for (const [idx, c] of crownSpecs.entries()) {
            const pt = evalCreatureHeadPoint(headSpec, c.u, c.th, -0.005 * S);
            const cGeo = makeBarnacleGeo(c.r, c.h);
            const cMesh = makeMesh(`whale_barnacle_${idx}`, cGeo, matBarnacle);
            cMesh.position.set(pt[0], pt[1], pt[2]);
            cMesh.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI, -c.th * 0.008);
            headPivot.add(cMesh);
            cGeo.dispose();
        }

        for (const sgn of [-1, 1]) {
            const spoutGeo = makeTaperedTube([
                [blowPt[0] + sgn * 0.018 * S, blowPt[1] + 0.005 * S, blowPt[2]],
                [blowPt[0] + sgn * 0.055 * S, blowPt[1] + 0.16 * S, blowPt[2] - 0.02 * S],
                [blowPt[0] + sgn * 0.145 * S, blowPt[1] + 0.28 * S, blowPt[2] - 0.06 * S],
                [blowPt[0] + sgn * 0.215 * S, blowPt[1] + 0.24 * S, blowPt[2] - 0.09 * S]
            ], [0.014 * S, 0.024 * S, 0.036 * S, 0.020 * S], 12, 8);
            headPivot.add(makeMesh(`whale_spout_stalk_${sgn > 0 ? 'l' : 'r'}`, spoutGeo, matSpout, false));
            spoutGeo.dispose();

            const mistGeo = makeSmoothBlob(0.058 * S, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.2, scaleX: 1.25, scaleY: 0.85, scaleZ: 1.1 });
            const mistMesh = makeMesh(`whale_spout_mist_${sgn > 0 ? 'l' : 'r'}`, mistGeo, matSpout, false);
            mistMesh.position.set(blowPt[0] + sgn * 0.17 * S, blowPt[1] + 0.28 * S, blowPt[2] - 0.07 * S);
            headPivot.add(mistMesh);
            mistGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pPt = torsoSpec.evalSurfaceAt(L.halfL * 0.30, sgn * (114 * Math.PI / 180), -0.025 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, pPt, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-28, 28], z: [-24, 24] }
        }));
        buildCreatureFin(`whale_pectoral_${side}`, null, matFin, {
            scale: S, placement: `pectoral_${side}`,
            zStart: 0.16 * S, zEnd: -0.16 * S,
            finSpan: L.finSpan, sweepBack: 0.28 * S, thickness: 0.032 * S,
            rayCount: 3, rayMat: matBelly, parent: finPivot
        });
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'aquatic_propulsion', name: 'whale_tail',
        length: L.tailLen, rMid: 0.098 * S, rTip: 0.040 * S,
        boneCount: 3, bonePrefix: 'tail', tubularSeg: 18, radialSeg: 12
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-28, 28], y: [-24, 24] } });
    }

    const keelGeo = makeRoundedBox(0.068 * S, 0.056 * S, 0.14 * S, 0.022 * S, 4);
    const keelMesh = makeMesh('whale_peduncle_keel', keelGeo, matFin);
    keelMesh.position.set(0, 0, -0.02 * S);
    tailRes.tipBone.add(keelMesh);
    keelGeo.dispose();

    for (const side of ['l', 'r']) {
        buildCreatureFin(`whale_fluke_${side}`, null, matFin, {
            scale: S, placement: `pectoral_${side}`,
            zStart: 0.07 * S, zEnd: -0.15 * S,
            finSpan: L.finSpan * 0.80, sweepBack: 0.20 * S, thickness: 0.024 * S,
            embed: 0.03 * S, rayCount: 2, rayMat: matBelly, parent: tailRes.tipBone
        });
    }

    const sRide = torsoSpec.evalAtZ(0.08 * L.len);
    addSocket('head_top', headPivot, [0, L.craniumH * 0.56, L.headLen * 0.18], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.04 * S, L.headLen * 0.68], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('rider_seat', bodyPivot, [0, sRide.topY, 0.08 * L.len], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider(bodyPivot, { name: 'col_whale_body', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(headPivot, { name: 'col_whale_head', type: 'box', parentNode: headPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: { tailLength: Number(L.tailLen.toFixed(4)) }
    });
}