// Asset: farm_rooster | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi bipedal barnyard rooster with S-curved hackle neck, scalloped comb, Z-fold avian wings, arched sickle tail plumes, and digitigrade spurred talons.
export const meta = {
    id: 'farm_rooster',
    name: 'Barnyard Rooster',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.38, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['farm_animal', 'bipedal_bird', 'wing_flap', 'morning_crow'],
    sceneTags: ['rooster', 'chicken', 'bird', 'farm', 'animal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rhode_island_red', options: ['rhode_island_red', 'golden_phoenix', 'snow_leghorn'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tailPlumeScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        wingFold: { type: 'number', group: 'proportion', default: 0.85, min: 0.15, max: 0.95, step: 0.05 },
        hasBandana: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Heritage Rooster', values: { colorway: 'rhode_island_red', accentColor: '', tailPlumeScale: 1.0, wingFold: 0.85, hasBandana: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bantam Cockerel', values: { colorway: 'snow_leghorn', accentColor: '', tailPlumeScale: 0.75, wingFold: 0.92, hasBandana: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Prize Show Rooster', values: { colorway: 'golden_phoenix', accentColor: '', tailPlumeScale: 1.30, wingFold: 0.78, hasBandana: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Dawn Herald', values: { colorway: 'rhode_island_red', accentColor: '#FF9E2C', tailPlumeScale: 1.05, wingFold: 0.82, hasBandana: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crowing Flap', values: { colorway: 'golden_phoenix', accentColor: '#00E5FF', tailPlumeScale: 1.15, wingFold: 0.20, hasBandana: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['farm_hen', 'farm_baby_chick', 'wooden_chicken_coop', 'barnyard_fence'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, buildCreatureNeck, buildCreatureTail,
        makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        makeBackMountWingChain, buildAvianWingPlumage, makeFeatherGeo,
        makeSkinnedLimb, makeConformedLimbCuff,
        makeCurvedPatch, makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeRoundedBox,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rhode_island_red', 'golden_phoenix', 'snow_leghorn'], 'rhode_island_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tailPlumeScale = clamp(options.tailPlumeScale, 0.75, 1.30, 1.0);
    const wingFold = clamp(options.wingFold, 0.15, 0.95, 0.85);
    const hasBandana = options.hasBandana !== undefined ? Boolean(options.hasBandana) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, tailPlumeScale, wingFold, hasBandana, nightMode, scale: S });

    const PALETTES = {
        rhode_island_red: {
            body: '#9E3324', breast: '#C45335', hackle: '#E07A32', tail: '#1B3836',
            wingTip: '#2D4D48', comb: '#D92B3A', earlobe: '#F5E8D3', beak: '#E5A93B',
            bandana: '#2F6FD6', charm: '#D4A24C', glow: '#FF9E2C', eye: '#E69A28'
        },
        golden_phoenix: {
            body: '#C96A24', breast: '#E89B42', hackle: '#F2C14E', tail: '#1E2D3D',
            wingTip: '#A63A2B', comb: '#E03140', earlobe: '#FFF4DE', beak: '#D9942E',
            bandana: '#C93B4B', charm: '#F2C14E', glow: '#FF9E2C', eye: '#D96B27'
        },
        snow_leghorn: {
            body: '#F2EFE9', breast: '#FFFFFF', hackle: '#FAF5E8', tail: '#D9D2C5',
            wingTip: '#E8DFD1', comb: '#DE2A3B', earlobe: '#FFF8F0', beak: '#E6A732',
            bandana: '#3B8C5A', charm: '#D4A24C', glow: '#00E5FF', eye: '#D97B24'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.rhode_island_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hipY: 0.255 * S,
        torsoLen: 0.34 * S,
        halfL: 0.17 * S,
        chestRx: 0.118 * S,
        chestRy: 0.125 * S,
        headLen: 0.138 * S,
        craniumW: 0.094 * S,
        craniumH: 0.096 * S,
        neckH: 0.155 * S,
        legX: 0.064 * S,
        legOriginY: -0.045 * S,
        legZ: -0.015 * S,
        footPadH: 0.020 * S,
        humerusLen: 0.095 * S,
        radiusLen: 0.105 * S,
        manusLen: 0.088 * S,
        tailBaseLen: 0.105 * S,
        tailPlumeScale
    });

    const matBody = makeMat('mat_rooster_body', 'organic_skin', { color: pal.body, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold', aoShadowTint: 'warm_peach', airbrushGradient: 0.08 });
    const matBreast = makeMat('mat_rooster_breast', 'organic_skin', { color: pal.breast, roughness: 0.64, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06 });
    const matHackle = makeMat('mat_rooster_hackle', 'organic_skin', { color: pal.hackle, roughness: 0.48, metalness: 0.05, aoShadowTint: 'warm_peach', airbrushGradient: 0.07 });
    const matTail = makeMat('mat_rooster_tail', 'secondary_trim', { color: pal.tail, roughness: 0.34, metalness: 0.22 });
    const matWingTip = makeMat('mat_rooster_wingtip', 'secondary_trim', { color: pal.wingTip, roughness: 0.44, metalness: 0.12 });
    const matComb = makeMat('mat_rooster_comb', 'organic_skin', { color: pal.comb, roughness: 0.42, metalness: 0.02, aoShadowTint: 'warm_peach' });
    const matEarlobe = makeMat('mat_rooster_earlobe', 'organic_skin', { color: pal.earlobe, roughness: 0.50, metalness: 0.02 });
    const matBeak = makeMat('mat_rooster_beak', 'secondary_trim', { color: pal.beak, roughness: 0.40, metalness: 0.04, microKind: 'horn_bone' });
    const matClaw = makeMat('mat_rooster_claw', 'metal_hardware', { color: '#3A322C', roughness: 0.32, metalness: 0.14 });
    const matBandana = makeMat('mat_rooster_bandana', 'cloth_accent', { color: pal.bandana, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matCharm = makeMat('mat_rooster_charm', 'emissive_core', {
        color: pal.charm, roughness: 0.24, metalness: 0.54,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rhode_island_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rooster_body) matByName.mat_rooster_body.color.set(p.body);
        if (matByName.mat_rooster_breast) matByName.mat_rooster_breast.color.set(p.breast);
        if (matByName.mat_rooster_hackle) matByName.mat_rooster_hackle.color.set(p.hackle);
        if (matByName.mat_rooster_tail) matByName.mat_rooster_tail.color.set(p.tail);
        if (matByName.mat_rooster_wingtip) matByName.mat_rooster_wingtip.color.set(p.wingTip);
        if (matByName.mat_rooster_comb) matByName.mat_rooster_comb.color.set(p.comb);
        if (matByName.mat_rooster_earlobe) matByName.mat_rooster_earlobe.color.set(p.earlobe);
        if (matByName.mat_rooster_beak) matByName.mat_rooster_beak.color.set(p.beak);
        if (matByName.mat_rooster_bandana) matByName.mat_rooster_bandana.color.set(p.bandana);
        if (matByName.mat_rooster_charm) {
            matByName.mat_rooster_charm.color.set(p.charm);
            setDayEmissive(matByName.mat_rooster_charm, g, 0.12);
            setNightEmissive(matByName.mat_rooster_charm, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.24, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.84, 0.68, 0.018 * S, {
        dorsalRidge: 0.04, sternalKeel: 0.18, bellyFlat: 0.05
    });
    bodyOffset.add(markNamedPart(makeMesh('rooster_torso', torsoSpec.makeTorsoGeo(), matBody)));

    const sMid = torsoSpec.evalAtZ(0.02 * S);
    const breastGeo = makeCurvedPatch(sMid.rx * 1.42, L.torsoLen * 0.56, 0.010 * S, 1 / (sMid.rx * 1.06), 0, { oval: 0.88 });
    const breastMesh = makeMesh('rooster_breast_patch', breastGeo, matBreast);
    breastMesh.rotation.x = Math.PI * 0.5;
    breastMesh.position.set(0, sMid.botY + 0.004 * S, 0.025 * S);
    bodyOffset.add(breastMesh);
    breastGeo.dispose();

    const saddleFeatherGeo = makeFeatherGeo(0.115 * S, 0.032 * S, 0.007 * S, { segL: 5, ringPts: 6, droop: 0.34, style: 'avian_organic' });
    for (let i = 0; i < 6; i++) {
        const side = i % 2 === 0 ? 1 : -1;
        const row = Math.floor(i / 2);
        const zSaddle = -L.halfL * (0.28 + row * 0.18);
        const pt = torsoSpec.evalSurfaceAt(zSaddle, side * (52 + row * 12) * Math.PI / 180, 0.002 * S);
        const sf = makeMesh(`rooster_saddle_hackle_${i}`, saddleFeatherGeo, matHackle);
        sf.position.set(pt[0], pt[1], pt[2]);
        sf.rotation.set(-0.48 - row * 0.08, Math.PI + side * 0.28, side * 0.32);
        bodyOffset.add(sf);
    }
    saddleFeatherGeo.dispose();

    const neck = buildCreatureNeck(torsoSpec, bodyOffset, matHackle, {
        scale: S, zNeck: L.halfL * 0.78, embedChest: 0.055 * S, embedHead: 0.030 * S,
        neckH: L.neckH, neckFwd: 0.055 * S, rBase: 0.070 * S, rMid: 0.052 * S, rTip: 0.042 * S,
        craniumW: L.craniumW, craniumH: L.craniumH, boneCount: 3, name: 'rooster_neck'
    });
    markNamedPart(neck.neckPivot);
    for (let i = 1; i < neck.bones.length; i++) {
        registerJoint(neck.bones[i], { role: 'neck_flex', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-15, 15] } });
    }

    const hackleGeo = makeFeatherGeo(0.095 * S, 0.028 * S, 0.006 * S, { segL: 4, ringPts: 6, droop: 0.22, style: 'avian_organic' });
    const hackleCount = 8;
    for (let i = 0; i < hackleCount; i++) {
        const ang = (i / hackleCount) * Math.PI * 2;
        const surf = neck.evalNeckSurfaceAt(0.30, ang, -0.002 * S);
        const hf = makeMesh(`rooster_neck_hackle_${i}`, hackleGeo, matHackle);
        hf.position.set(surf.localPos[0], surf.localPos[1], surf.localPos[2]);
        hf.rotation.set(1.18, Math.atan2(surf.surfaceNormal[0], surf.surfaceNormal[2]), 0);
        surf.bone.add(hf);
    }
    hackleGeo.dispose();

    if (hasBandana) {
        const bandPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            const sPt = neck.evalNeckSurfaceAt(0.18, a, 0.008 * S);
            bandPts.push(sPt.inPivotPos);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.015 * S, 16, 8, { closed: true, profile: 'strap' });
        neck.neckPivot.add(markNamedPart(makeMesh('rooster_bandana_collar', bandGeo, matBandana)));
        bandGeo.dispose();

        const bibGeo = makeBeveledExtrude([[-0.046 * S, 0], [0.046 * S, 0], [0.010 * S, -0.088 * S]], 0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.010 * S });
        const frontNeck = neck.evalNeckSurfaceAt(0.16, Math.PI, 0.012 * S);
        const bib = makeMesh('rooster_bandana_bib', bibGeo, matBandana);
        bib.position.set(frontNeck.inPivotPos[0] + 0.014 * S, frontNeck.inPivotPos[1] - 0.006 * S, frontNeck.inPivotPos[2] + 0.008 * S);
        bib.rotation.set(-0.24, 0.22, -0.14);
        neck.neckPivot.add(bib);
        bibGeo.dispose();

        const rCharm = 0.017 * S;
        const charm = makeMesh('rooster_dawn_charm', new THREE.SphereGeometry(rCharm, 10, 8), matCharm, false);
        charm.position.set(frontNeck.inPivotPos[0] + 0.018 * S, frontNeck.inPivotPos[1] - 0.022 * S, frontNeck.inPivotPos[2] + 0.022 * S);
        neck.neckPivot.add(charm);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neck.tipBone, neck.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 28], y: [-45, 45], z: [-20, 20] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_offset', [0.22, 0, 0], [0, 0, 0], { isPreview: false });

    const headSpec = {
        headProfile: 'avian_raptor', headLen: L.headLen,
        craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: 0.048 * S, snoutH: 0.044 * S, snoutDrop: 0.012 * S
    };
    const headGeo = makeCreatureHeadLoft(headSpec);
    const headMesh = markNamedPart(makeMesh('rooster_head', headGeo, matHackle));
    headOffset.add(headMesh);
    headGeo.dispose();

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headOffset, {
        skin: matHackle, trim: matBeak, horn: matBeak
    }, {
        archetypeRole: 'avian_raptor', irisColor: pal.eye,
        hasArticulatedJaw: true, jawOpenRatio: wingFold < 0.40 ? 0.35 : 0.04
    });

    const beakTipGeo = makeTaperedTube([
        [0, 0.002 * S, L.headLen * 0.54],
        [0, -0.002 * S, L.headLen * 0.78],
        [0, -0.018 * S, L.headLen * 0.94]
    ], [0.022 * S, 0.015 * S, 0.003 * S], 8, 6);
    headOffset.add(makeMesh('rooster_beak_hook', beakTipGeo, matBeak));
    beakTipGeo.dispose();

    const combPts = [
        [-0.048 * S, 0.000 * S],
        [-0.056 * S, 0.042 * S],
        [-0.036 * S, 0.068 * S],
        [-0.022 * S, 0.044 * S],
        [-0.006 * S, 0.078 * S],
        [0.010 * S, 0.048 * S],
        [0.028 * S, 0.074 * S],
        [0.042 * S, 0.042 * S],
        [0.056 * S, 0.058 * S],
        [0.064 * S, 0.022 * S],
        [0.046 * S, -0.004 * S]
    ];
    const combGeo = makeBeveledExtrude(combPts, 0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S });
    const combPt = evalCreatureHeadPoint(headSpec, 0.42, 0, -0.012 * S);
    const combMesh = markNamedPart(makeMesh('rooster_comb', combGeo, matComb));
    combMesh.position.set(0, combPt[1], combPt[2] + 0.008 * S);
    combMesh.rotation.z = 0.09;
    headOffset.add(combMesh);
    combGeo.dispose();

    const wattleGeo = makeSmoothBlob(0.021 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.56, scaleY: 1.55, scaleZ: 0.95 });
    const lobeGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.45, scaleY: 1.15, scaleZ: 1.05 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wattle = makeMesh(`rooster_wattle_${side}`, wattleGeo, matComb);
        wattle.position.set(sgn * 0.016 * S, -0.042 * S, L.headLen * 0.48);
        wattle.rotation.set(0.14, 0, sgn * 0.14);
        headOffset.add(wattle);

        const earPt = evalCreatureHeadPoint(headSpec, 0.30, sgn * 96, -0.003 * S);
        const earlobe = makeMesh(`rooster_earlobe_${side}`, lobeGeo, matEarlobe);
        earlobe.position.set(earPt[0], earPt[1] - 0.008 * S, earPt[2]);
        headOffset.add(earlobe);
    }
    wattleGeo.dispose();
    lobeGeo.dispose();

    const sWing = torsoSpec.evalAtZ(L.halfL * 0.24);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingChain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body', wingType: 'avian', scale: S,
            scapulaPos: [sgn * (sWing.rx * 0.84), sWing.cy + sWing.ry * 0.14, L.halfL * 0.24],
            humerusLength: L.humerusLen, radiusLength: L.radiusLen, manusLength: L.manusLen,
            foldAmount: wingFold
        });
        markNamedPart(wingChain.shoulderPivot);
        buildAvianWingPlumage(wingChain, {
            primary: matTail, covert: matBody, secondary: matBreast, tip: matWingTip, frame: matBody
        }, {
            scale: S, style: 'avian_organic',
            scapularCount: 4, secondaryCount: 5, primaryCount: 6, chordScale: 0.90
        });
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matTail, {
        scale: S, style: 'terrestrial', name: 'rooster_tail_base',
        zAttach: -L.halfL * 0.76, length: L.tailBaseLen,
        rMid: 0.040 * S, rTip: 0.022 * S, boneCount: 3, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_plume_sway', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-35, 35] } });
    }

    const plumeSpecs = [
        { len: 0.30, w: 0.046, droop: 0.72, yaw: 0.00, pitch: 0.78, y: 0.012, mat: matTail },
        { len: 0.27, w: 0.042, droop: 0.64, yaw: 0.24, pitch: 0.66, y: 0.008, mat: matTail },
        { len: 0.27, w: 0.042, droop: 0.64, yaw: -0.24, pitch: 0.66, y: 0.008, mat: matTail },
        { len: 0.23, w: 0.038, droop: 0.56, yaw: 0.44, pitch: 0.52, y: 0.002, mat: matWingTip },
        { len: 0.23, w: 0.038, droop: 0.56, yaw: -0.44, pitch: 0.52, y: 0.002, mat: matWingTip },
        { len: 0.19, w: 0.034, droop: 0.42, yaw: 0.15, pitch: 0.38, y: -0.006, mat: matHackle },
        { len: 0.19, w: 0.034, droop: 0.42, yaw: -0.15, pitch: 0.38, y: -0.006, mat: matHackle }
    ];
    for (let i = 0; i < plumeSpecs.length; i++) {
        const sp = plumeSpecs[i];
        const pGeo = makeFeatherGeo(sp.len * S * tailPlumeScale, sp.w * S, 0.008 * S, {
            segL: 6, ringPts: 6, droop: sp.droop, style: 'plume_phoenix'
        });
        const plume = makeMesh(`rooster_sickle_plume_${i}`, pGeo, sp.mat);
        plume.position.set(0, sp.y * S, 0.015 * S);
        plume.rotation.set(sp.pitch, Math.PI + sp.yaw, sp.yaw * 0.28);
        tailRes.tipBone.add(plume);
        pGeo.dispose();
    }

    const totalLegDrop = Math.max(0.11 * S, L.hipY + L.legOriginY - L.footPadH);
    const upperLegLen = totalLegDrop * 0.50;
    const lowerLegLen = totalLegDrop * 0.50;
    const spurGeo = makeTaperedTube([[0, 0, 0], [0, 0.004 * S, -0.026 * S]], [0.007 * S, 0.002 * S], 6, 6);
    const frontToeGeo = makeTaperedTube([[0, 0, 0], [0, -0.002 * S, 0.042 * S], [0, -0.004 * S, 0.072 * S]], [0.010 * S, 0.008 * S, 0.005 * S], 6, 6);
    const backToeGeo = makeTaperedTube([[0, 0, 0], [0, -0.003 * S, -0.036 * S]], [0.008 * S, 0.004 * S], 5, 6);
    const clawGeo = makeTaperedTube([[0, 0, 0], [0, -0.004 * S, 0.016 * S]], [0.0045 * S, 0.0015 * S], 4, 5);
    const footHubGeo = makeRoundedBox(0.028 * S, 0.020 * S, 0.030 * S, 0.008 * S, 2, 2.2);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_r${side}`, matBeak, {
            upperLen: upperLegLen, lowerLen: lowerLegLen,
            rTop: 0.034 * S, rJoint: 0.019 * S, rEnd: 0.014 * S,
            chubbyFlare: 0.14, isLeg: true,
            origin: [sgn * L.legX, L.legOriginY, L.legZ],
            upperBoneName: `leg_r${side}_pivot`, lowerBoneName: `shin_r${side}_pivot`,
            parent: bodyPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const drumstickGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.0, yEndFrac: 0.92,
            clearance: 0.014 * S, flareTop: 0.016 * S, flareBot: 0.008 * S
        });
        leg.upperAttachFrame.add(makeMesh(`rooster_drumstick_${side}`, drumstickGeo, matBody));
        drumstickGeo.dispose();

        const spur = makeMesh(`rooster_spur_${side}`, spurGeo, matClaw);
        spur.position.set(-sgn * 0.008 * S, -lowerLegLen * 0.62, -0.008 * S);
        spur.rotation.y = -sgn * 0.35;
        leg.lowerAttachFrame.add(spur);

        if (hasBandana && side === 'l') {
            const bandRing = makeMesh('rooster_leg_band_l', new THREE.TorusGeometry(0.017 * S, 0.004 * S, 6, 12), matCharm);
            bandRing.rotation.x = Math.PI * 0.5;
            bandRing.position.set(0, -lowerLegLen * 0.42, 0);
            leg.lowerAttachFrame.add(bandRing);
        }

        const footGroup = new THREE.Group();
        footGroup.name = `rooster_foot_${side}`;
        footGroup.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2]);
        leg.lowerBone.add(footGroup);

        footGroup.add(makeMesh(`rooster_foot_hub_${side}`, footHubGeo, matBeak));
        for (const [idx, yaw] of [[-0.42], [0], [0.42]].entries()) {
            const toeHost = new THREE.Group();
            toeHost.rotation.y = yaw[0];
            const toe = makeMesh(`rooster_toe_${side}_${idx}`, frontToeGeo, matBeak);
            const claw = makeMesh(`rooster_claw_${side}_${idx}`, clawGeo, matClaw);
            claw.position.set(0, -0.004 * S, 0.068 * S);
            toeHost.add(toe, claw);
            footGroup.add(toeHost);
        }
        const hallux = makeMesh(`rooster_hallux_${side}`, backToeGeo, matBeak);
        footGroup.add(hallux);
    }
    spurGeo.dispose();
    frontToeGeo.dispose();
    backToeGeo.dispose();
    clawGeo.dispose();
    footHubGeo.dispose();

    addSocket('head_top', headOffset, [0, L.craniumH * 0.56, 0.01 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headOffset, face?.jawMouthAnchorLocal || [0, -0.01 * S, L.headLen * 0.85], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_rooster_body', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'creature' });

    const wingSpanVal = (sWing.rx * 1.68 + (L.humerusLen + L.radiusLen + L.manusLen) * 2 * (1 - wingFold * 0.65));

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(totalLegDrop.toFixed(4)),
            rearLegLength: Number(totalLegDrop.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: 0,
            wingSpan: Number(wingSpanVal.toFixed(4))
        }
    });
}