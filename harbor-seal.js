// Asset: harbor_seal | Pack: underwater | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Harbor Seal · Hydrodynamic Torso + Articulated Flippers + Skinned Split-Fluke Tail
// Asymmetric Sailor Neckerchief + Brass Anchor Medallion + Bioluminescent Arctic Pearl

export const meta = {
    id: 'harbor_seal',
    name: 'Harbor Seal',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'arctic_companion'],
    sceneTags: ['aquatic', 'seal', 'pinniped', 'marine', 'arctic', 'underwater', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'harbor_silver', options: ['harbor_silver', 'arctic_pup', 'spotted_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.32, min: 1.15, max: 1.55, step: 0.08 },
        flipperSpan: { type: 'number', group: 'proportion', default: 0.46, min: 0.36, max: 0.58, step: 0.06 },
        hasSailorScarf: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Harbor Seal',
            values: { colorway: 'harbor_silver', accentColor: '', bodyLength: 1.32, flipperSpan: 0.46, hasSailorScarf: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Arctic Whitecoat Pup',
            values: { colorway: 'arctic_pup', accentColor: '', bodyLength: 1.15, flipperSpan: 0.36, hasSailorScarf: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Elder Bull Seal',
            values: { colorway: 'spotted_slate', accentColor: '', bodyLength: 1.55, flipperSpan: 0.58, hasSailorScarf: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Aurora Tide Swim',
            values: { colorway: 'spotted_slate', accentColor: '#00E5FF', bodyLength: 1.36, flipperSpan: 0.48, hasSailorScarf: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sleek Wild Swimmer',
            values: { colorway: 'harbor_silver', accentColor: '#FF9E2C', bodyLength: 1.44, flipperSpan: 0.54, hasSailorScarf: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['arctic_ice_floe', 'emperor_penguin', 'nautical_buoy_lantern', 'narwhal_guardian'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureFin, buildCreatureTail, makeTaperedTube, makeCurvedPatch, makeSmoothBlob, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['harbor_silver', 'arctic_pup', 'spotted_slate'], 'harbor_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.15, 1.55, 1.32);
    const flipperSpan = clamp(options.flipperSpan, 0.36, 0.58, 0.46);
    const hasSailorScarf = options.hasSailorScarf !== undefined ? Boolean(options.hasSailorScarf) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, flipperSpan, hasSailorScarf, nightMode, scale: S });

    const PALETTES = {
        harbor_silver: {
            body: '#7D8B99', belly: '#E5EBF0', spot: '#4B5663', flipper: '#4F5C6A',
            nose: '#252B33', scarf: '#C93B4B', scarfStripe: '#FFF6E5', eye: '#1F2C38', glow: '#00E5FF'
        },
        arctic_pup: {
            body: '#E8EFF5', belly: '#F9FCFF', spot: '#C6D4E1', flipper: '#B5C5D4',
            nose: '#2B3038', scarf: '#2F6FD6', scarfStripe: '#FFF6E5', eye: '#1A2430', glow: '#66E8FF'
        },
        spotted_slate: {
            body: '#525E6E', belly: '#C7D2DC', spot: '#323B47', flipper: '#36404D',
            nose: '#1E232A', scarf: '#D97B29', scarfStripe: '#FFF6E5', eye: '#1C2833', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.harbor_silver;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.255 * S,
        chestRy: 0.245 * S,
        headLen: 0.38 * S,
        flipperSpan: flipperSpan * S,
        tailLen: 0.46 * S,
        rMedallion: 0.044 * S,
        rPearl: 0.024 * S
    });

    const matBody = makeMat('mat_seal_body', 'organic_skin', {
        color: pal.body, roughness: 0.42, metalness: 0.04, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_seal_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02, aoMode: 'warm'
    });
    const matSpot = makeMat('mat_seal_spot', 'secondary_trim', {
        color: pal.spot, roughness: 0.46, metalness: 0.03
    });
    const matFlipper = makeMat('mat_seal_flipper', 'secondary_trim', {
        color: pal.flipper, roughness: 0.56, metalness: 0.03, microKind: 'leather'
    });
    const matNose = makeMat('mat_seal_nose', 'organic_skin', {
        color: pal.nose, roughness: 0.14, metalness: 0.08
    });
    const matWhisker = makeMat('mat_seal_whisker', 'secondary_trim', {
        color: '#EAEFF4', roughness: 0.36, metalness: 0.04
    });
    const matBlush = makeMat('mat_seal_blush', 'organic_skin', {
        color: '#F29B96', roughness: 0.48, metalness: 0.02
    });
    const matScarf = makeMat('mat_seal_scarf', 'cloth_accent', {
        color: pal.scarf, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matScarfTrim = makeMat('mat_seal_scarf_trim', 'cloth_accent', {
        color: pal.scarfStripe, roughness: 0.84, metalness: 0.01
    });
    const matBrass = makeMat('mat_seal_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_seal_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matAnchorDecal = makeCanvasDecal('mat_seal_anchor_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#243447';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E8C476';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.055;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.22, w * 0.07, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.15);
        ctx.lineTo(cx, cy + h * 0.24);
        ctx.moveTo(cx - w * 0.16, cy - h * 0.04);
        ctx.lineTo(cx + w * 0.16, cy - h * 0.04);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy + h * 0.05, w * 0.21, 0.22 * Math.PI, 0.78 * Math.PI);
        ctx.stroke();
    }, { size: 256, clipCircle: true, transparent: true, roughness: 0.32, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.harbor_silver;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_seal_body) matByName.mat_seal_body.color.set(p.body);
        if (matByName.mat_seal_belly) matByName.mat_seal_belly.color.set(p.belly);
        if (matByName.mat_seal_spot) matByName.mat_seal_spot.color.set(p.spot);
        if (matByName.mat_seal_flipper) matByName.mat_seal_flipper.color.set(p.flipper);
        if (matByName.mat_seal_nose) matByName.mat_seal_nose.color.set(p.nose);
        if (matByName.mat_seal_scarf) matByName.mat_seal_scarf.color.set(p.scarf);
        if (matByName.mat_seal_scarf_trim) matByName.mat_seal_scarf_trim.color.set(p.scarfStripe);
        if (matByName.mat_seal_glow) {
            matByName.mat_seal_glow.color.set(g);
            setDayEmissive(matByName.mat_seal_glow, g, 0.35);
            setNightEmissive(matByName.mat_seal_glow, g, 1.65);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-24, 24] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.86, 0.56, 0.025 * S, {
        dorsalRidge: 0.03,
        sternalKeel: 0.03,
        bellyFlat: 0.07
    });
    const torsoMesh = markNamedPart(makeMesh('seal_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 26, radialSeg: 20 }), matBody));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.56);
    const sMid = torsoSpec.evalAtZ(0.02 * S);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.52);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.46, L.len * 0.62, 0.012 * S, 1 / (sMid.rx * 1.02), 0, { oval: 0.90 });
    const bellyMesh = makeMesh('seal_belly_patch', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, 0.02 * S);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    const chestBibGeo = makeCurvedPatch(sFront.rx * 1.24, L.len * 0.28, 0.010 * S, 1 / (sFront.rx * 0.95), 0, { oval: 0.88 });
    const chestBib = makeMesh('seal_chest_bib', chestBibGeo, matBelly);
    chestBib.rotation.x = Math.PI * 0.34;
    chestBib.position.set(0, sFront.botY + 0.045 * S, L.halfL * 0.54);
    bodyPivot.add(chestBib);
    chestBibGeo.dispose();

    const spotConfigs = [
        { z: 0.24 * L.halfL, ang: 0.52, rSpot: 0.056 * S },
        { z: -0.08 * L.halfL, ang: -0.78, rSpot: 0.064 * S },
        { z: -0.34 * L.halfL, ang: 0.64, rSpot: 0.052 * S },
        { z: 0.08 * L.halfL, ang: 1.08, rSpot: 0.044 * S },
        { z: -0.22 * L.halfL, ang: -1.16, rSpot: 0.048 * S },
        { z: -0.54 * L.halfL, ang: -0.32, rSpot: 0.046 * S }
    ];
    for (const [idx, sc] of spotConfigs.entries()) {
        const frame = torsoSpec.evalSurfaceFrameAt(sc.z, sc.ang, -0.006 * S);
        const spotGeo = makeSmoothBlob(sc.rSpot, {
            wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.2,
            scaleX: 1.15, scaleY: 0.34, scaleZ: 1.32, seed: 41 + idx * 13
        });
        const spotMesh = makeMesh(`seal_coat_spot_${idx + 1}`, spotGeo, matSpot);
        spotMesh.position.set(frame.pos[0], frame.pos[1], frame.pos[2]);
        const nVec = new THREE.Vector3(frame.normal[0], frame.normal[1], frame.normal[2]).normalize();
        spotMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), nVec);
        bodyPivot.add(spotMesh);
        spotGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const foldPt = torsoSpec.evalSurfaceAt(L.halfL * 0.62, sgn * (78 * Math.PI / 180), -0.004 * S);
        const foldGeo = makeTaperedTube(
            [[0, 0.065 * S, 0.012 * S], [sgn * 0.010 * S, 0, -0.006 * S], [0, -0.065 * S, 0.012 * S]],
            [0.010 * S, 0.018 * S, 0.010 * S],
            8, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] }
        );
        const foldMesh = makeMesh(`seal_shoulder_fold_${side}`, foldGeo, matBody);
        foldMesh.position.set(foldPt[0], foldPt[1], foldPt[2]);
        bodyPivot.add(foldMesh);
        foldGeo.dispose();
    }

    const bioPts = [
        { z: 0.14 * L.halfL, ang: -0.22, rDot: 0.015 * S },
        { z: -0.40 * L.halfL, ang: 0.18, rDot: 0.013 * S }
    ];
    for (const [idx, bp] of bioPts.entries()) {
        const f = torsoSpec.evalSurfaceFrameAt(bp.z, bp.ang, 0.002 * S);
        const dotGeo = makeFaceted(new THREE.OctahedronGeometry(bp.rDot, 1));
        dotGeo.scale(1.0, 0.45, 1.0);
        const dotMesh = makeMesh(`seal_aurora_fleck_${idx + 1}`, dotGeo, matGlow, false);
        dotMesh.position.set(f.pos[0], f.pos[1], f.pos[2]);
        const nVec = new THREE.Vector3(f.normal[0], f.normal[1], f.normal[2]).normalize();
        dotMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), nVec);
        bodyPivot.add(dotMesh);
        dotGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.048 * S, L.halfL - 0.045 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 24], y: [-40, 40], z: [-18, 18] }
    }));

    const headSpec = {
        headProfile: 'canine_fox',
        headLen: L.headLen,
        craniumW: 0.31 * S,
        craniumH: 0.275 * S,
        snoutW: 0.185 * S,
        snoutH: 0.135 * S,
        snoutDrop: 0.022 * S,
        browRidge: 0.02,
        cheekFullness: 0.18
    };
    const headMesh = markNamedPart(makeMesh('seal_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matBody,
        trim: matBelly,
        nostril: matNose,
        trimDark: matNose
    }, {
        archetypeRole: 'canine_fox',
        irisColor: pal.eye,
        pupilShape: 'round',
        hasArticulatedJaw: false
    });

    const chinPt = evalCreatureHeadPoint(headSpec, 0.72, 180, -0.012 * S);
    const chinGeo = makeSmoothBlob(0.056 * S, {
        wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.12, seed: 19
    });
    const chinMesh = makeMesh('seal_chin_puff', chinGeo, matBelly);
    chinMesh.position.set(chinPt[0], chinPt[1], chinPt[2]);
    headPivot.add(chinMesh);
    chinGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;

        const padPt = evalCreatureHeadPoint(headSpec, 0.80, sgn * 102, -0.008 * S);
        const padGeo = makeSmoothBlob(0.046 * S, {
            wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.2, scaleX: 1.05, scaleY: 0.88, scaleZ: 1.15, seed: side === 'l' ? 7 : 11
        });
        const padMesh = makeMesh(`seal_muzzle_pad_${side}`, padGeo, matBelly);
        padMesh.position.set(padPt[0], padPt[1], padPt[2]);
        headPivot.add(padMesh);
        padGeo.dispose();

        for (let wIdx = 0; wIdx < 3; wIdx++) {
            const yOff = (1 - wIdx) * 0.015 * S;
            const zOff = (wIdx - 1) * 0.008 * S;
            const wLen = (0.115 + (wIdx === 1 ? 0.025 : 0)) * S;
            const droop = (-0.012 - wIdx * 0.008) * S;
            const wGeo = makeTaperedTube(
                [
                    [padPt[0] - sgn * 0.015 * S, padPt[1] + yOff, padPt[2] + zOff],
                    [padPt[0] + sgn * wLen * 0.55, padPt[1] + yOff + 0.004 * S, padPt[2] + zOff - 0.014 * S],
                    [padPt[0] + sgn * wLen, padPt[1] + yOff + droop, padPt[2] + zOff - 0.042 * S]
                ],
                [0.0042 * S, 0.0028 * S, 0.0014 * S],
                6, 5
            );
            headPivot.add(makeMesh(`seal_whisker_${side}_${wIdx + 1}`, wGeo, matWhisker, false));
            wGeo.dispose();
        }

        const earPt = evalCreatureHeadPoint(headSpec, 0.28, sgn * 76, -0.006 * S);
        const earGeo = makeSmoothBlob(0.022 * S, {
            wSeg: 8, hSeg: 6, amp: 0.06, freq: 2.0, scaleX: 0.55, scaleY: 1.1, scaleZ: 1.25, seed: side === 'l' ? 23 : 29
        });
        const earMesh = makeMesh(`seal_ear_bump_${side}`, earGeo, matSpot);
        earMesh.position.set(earPt[0], earPt[1], earPt[2]);
        headPivot.add(earMesh);
        earGeo.dispose();

        const blushPt = evalCreatureHeadPoint(headSpec, 0.54, sgn * 84, -0.002 * S);
        const blushGeo = makeSmoothBlob(0.032 * S, {
            wSeg: 8, hSeg: 6, amp: 0.03, freq: 2.0, scaleX: 0.35, scaleY: 0.72, scaleZ: 1.1, seed: 31
        });
        const blushMesh = makeMesh(`seal_cheek_blush_${side}`, blushGeo, matBlush, false);
        blushMesh.position.set(blushPt[0], blushPt[1], blushPt[2]);
        headPivot.add(blushMesh);
        blushGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pPt = torsoSpec.evalSurfaceAt(L.halfL * 0.34, sgn * (114 * Math.PI / 180), -0.026 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, pPt, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 25], y: [-34, 34], z: [-28, 28] }
        }));
        buildCreatureFin(`seal_pectoral_${side}`, null, matFlipper, {
            scale: S,
            placement: `pectoral_${side}`,
            zStart: 0.125 * S,
            zEnd: -0.125 * S,
            finSpan: L.flipperSpan,
            sweepBack: 0.21 * S,
            thickness: 0.034 * S,
            rayCount: 4,
            rayMat: matBody,
            parent: finPivot
        });

        for (let cIdx = 0; cIdx < 3; cIdx++) {
            const frac = 0.62 + cIdx * 0.14;
            const cx = sgn * L.flipperSpan * (0.76 + cIdx * 0.07);
            const cy = -0.012 * S - cIdx * 0.005 * S;
            const cz = (0.045 - frac * 0.17) * S;
            const clawGeo = makeTaperedTube(
                [[cx - sgn * 0.024 * S, cy, cz + 0.012 * S], [cx + sgn * 0.014 * S, cy - 0.006 * S, cz - 0.014 * S]],
                [0.0075 * S, 0.0022 * S],
                5, 5
            );
            finPivot.add(makeMesh(`seal_claw_${side}_${cIdx + 1}`, clawGeo, matNose, false));
            clawGeo.dispose();
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S,
        style: 'aquatic_propulsion',
        name: 'seal_tail',
        length: L.tailLen,
        rMid: 0.105 * S,
        rTip: 0.052 * S,
        boneCount: 3,
        bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 20], y: [-34, 34] } });
    }

    const stubGeo = makeSmoothBlob(0.042 * S, {
        wSeg: 8, hSeg: 8, amp: 0.05, freq: 2.0, scaleX: 0.85, scaleY: 0.72, scaleZ: 1.45, seed: 53
    });
    const stubMesh = makeMesh('seal_tail_stub', stubGeo, matBody);
    stubMesh.position.set(0, 0.016 * S, -0.028 * S);
    tailRes.tipBone.add(stubMesh);
    stubGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hindOffset = makeOffsetGroup(tailRes.tipBone, `hind_flipper_${side}_offset`, {
            rot: [0.06, sgn * 0.34, sgn * 0.14],
            pos: [sgn * 0.022 * S, -0.006 * S, 0.018 * S]
        });
        buildCreatureFin(`seal_hind_flipper_${side}`, null, matFlipper, {
            scale: S,
            placement: 'caudal',
            zStart: 0.095 * S,
            zEnd: -0.095 * S,
            finSpan: L.flipperSpan * 0.62,
            sweepBack: 0.24 * S,
            thickness: 0.024 * S,
            embed: 0.032 * S,
            rayCount: 3,
            rayMat: matBody,
            parent: hindOffset
        });
    }

    if (hasSailorScarf) {
        const zCollar = L.halfL * 0.74;
        const sCollar = torsoSpec.evalAtZ(zCollar);
        const rxC = sCollar.rx + 0.014 * S;
        const ryC = sCollar.ry + 0.014 * S;
        const collarPts = [];
        const segN = 18;
        for (let i = 0; i <= segN; i++) {
            const a = (i / segN) * Math.PI * 2;
            const zWave = Math.cos(a) * -0.024 * S;
            collarPts.push([
                Math.sin(a) * rxC,
                sCollar.cy + Math.cos(a) * ryC,
                zCollar + zWave
            ]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.028 * S, 24, 8, { profile: 'strap', aspect: 0.55, closed: true });
        bodyPivot.add(markNamedPart(makeMesh('seal_sailor_scarf_collar', collarGeo, matScarf)));
        collarGeo.dispose();

        const stripePts = collarPts.map((pt) => [pt[0] * 1.03, pt[1] + 0.002 * S, pt[2] - 0.012 * S]);
        const stripeGeo = makeTaperedTube(stripePts, 0.0085 * S, 24, 6, { profile: 'strap', aspect: 0.5, closed: true });
        bodyPivot.add(makeMesh('seal_sailor_scarf_stripe', stripeGeo, matScarfTrim));
        stripeGeo.dispose();

        const knotPt = [rxC * 0.76, sCollar.cy - ryC * 0.52, zCollar + 0.012 * S];
        const knotGeo = makeSmoothBlob(0.038 * S, {
            wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.4, scaleX: 1.15, scaleY: 0.92, scaleZ: 1.05, seed: 67
        });
        const knotMesh = makeMesh('seal_scarf_knot', knotGeo, matScarf);
        knotMesh.position.set(knotPt[0], knotPt[1], knotPt[2]);
        bodyPivot.add(knotMesh);
        knotGeo.dispose();

        const tailA = makeTaperedTube([
            [knotPt[0], knotPt[1], knotPt[2]],
            [knotPt[0] + 0.055 * S, knotPt[1] - 0.022 * S, knotPt[2] - 0.085 * S],
            [knotPt[0] + 0.085 * S, knotPt[1] - 0.048 * S, knotPt[2] - 0.195 * S]
        ], [0.024 * S, 0.030 * S, 0.016 * S], 10, 6, { profile: 'ribbon', aspect: 0.28, normalHint: [1, 0.4, 0] });
        bodyPivot.add(makeMesh('seal_scarf_tail_long', tailA, matScarf));
        tailA.dispose();

        const tailB = makeTaperedTube([
            [knotPt[0], knotPt[1] - 0.008 * S, knotPt[2]],
            [knotPt[0] + 0.036 * S, knotPt[1] - 0.045 * S, knotPt[2] - 0.062 * S],
            [knotPt[0] + 0.052 * S, knotPt[1] - 0.082 * S, knotPt[2] - 0.135 * S]
        ], [0.020 * S, 0.024 * S, 0.013 * S], 10, 6, { profile: 'ribbon', aspect: 0.28, normalHint: [0.8, 0.6, 0] });
        bodyPivot.add(makeMesh('seal_scarf_tail_short', tailB, matScarfTrim));
        tailB.dispose();

        const medHost = makeOffsetGroup(bodyPivot, 'seal_medallion_offset', {
            rot: [0.32, 0.22 + (rand() - 0.5) * 0.06, 0.08],
            pos: [rxC * 0.28, sCollar.cy - ryC * 0.92, zCollar + 0.038 * S]
        });
        const medGeo = makeLatheProfile([
            [0, -0.008 * S],
            [L.rMedallion * 0.92, -0.008 * S],
            [L.rMedallion, -0.004 * S],
            [L.rMedallion, 0.005 * S],
            [L.rMedallion * 0.90, 0.009 * S],
            [0, 0.009 * S]
        ], 20);
        medGeo.rotateX(Math.PI * 0.5);
        const medMesh = markNamedPart(makeMesh('seal_anchor_medallion', medGeo, matBrass));
        medHost.add(medMesh);
        medGeo.dispose();

        mountSurfaceDecal('seal_anchor_emblem', medMesh, matAnchorDecal, [L.rMedallion * 1.65, L.rMedallion * 1.65], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: medHost
        });

        const bezelGeo = makeLatheProfile([
            [0, -0.007 * S],
            [L.rPearl * 1.18, -0.007 * S],
            [L.rPearl * 1.24, 0.005 * S],
            [L.rPearl * 0.92, 0.009 * S],
            [0, 0.009 * S]
        ], 14);
        const bezelMesh = makeMesh('seal_pearl_bezel', bezelGeo, matBrass);
        bezelMesh.position.set(knotPt[0] + 0.022 * S, knotPt[1] + 0.010 * S, knotPt[2] + 0.022 * S);
        bezelMesh.rotation.set(0.65, 0.55, 0);
        bodyPivot.add(bezelMesh);
        bezelGeo.dispose();

        const pearlGeo = makeFaceted(new THREE.OctahedronGeometry(L.rPearl, 1));
        const pearlMesh = makeMesh('seal_arctic_pearl', pearlGeo, matGlow, false);
        pearlMesh.position.set(knotPt[0] + 0.032 * S, knotPt[1] + 0.012 * S, knotPt[2] + 0.032 * S);
        bodyPivot.add(pearlMesh);
        pearlGeo.dispose();
    }

    const rBackSwell = sRear.rx * 0.42;
    const dorsalBumpGeo = makeSmoothBlob(rBackSwell, {
        wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 1.0, scaleY: 0.32, scaleZ: 1.55, seed: 83
    });
    const dorsalBump = makeMesh('seal_croup_contour', dorsalBumpGeo, matBody);
    dorsalBump.position.set(0, sRear.topY - rBackSwell * 0.16, -L.halfL * 0.48);
    bodyPivot.add(dorsalBump);
    dorsalBumpGeo.dispose();

    addSocket('head_top', headPivot, [0, 0.155 * S, 0.08 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.035 * S, L.headLen * 0.78], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_seal_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'creature' });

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