// Asset: woodland_deer | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Quadruped woodland stag/doe with 3-zone countershading, articulated ears, digitigrade hooves, and tiered branching antlers.

export const meta = {
    id: 'woodland_deer',
    name: 'Woodland Stag Deer',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ambient_wildlife', 'equippable_sockets'],
    sceneTags: ['deer', 'stag', 'wildlife', 'forest', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'autumn_fawn', options: ['autumn_fawn', 'winter_white', 'spirit_stag'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.18, min: 1.04, max: 1.32, step: 0.04 },
        antlerTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Autumn Stag', values: { colorway: 'autumn_fawn', accentColor: '', bodyLength: 1.18, antlerTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Meadow Doe', values: { colorway: 'autumn_fawn', accentColor: '', bodyLength: 1.04, antlerTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Forest Monarch', values: { colorway: 'winter_white', accentColor: '', bodyLength: 1.32, antlerTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Spirit Stag', values: { colorway: 'spirit_stag', accentColor: '#00E5FF', bodyLength: 1.22, antlerTier: 3, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Young Buck', values: { colorway: 'winter_white', accentColor: '#FF9E2C', bodyLength: 1.12, antlerTier: 1, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['woodland_fox', 'forest_oak_tree', 'mossy_forest_boulder', 'wooden_trail_signpost'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeSkinnedLimb, makeSculptedPawOrHoof, blendSeamNormals,
        makeTaperedTube, makeLatheProfile, makeCurvedPatch, makeSmoothBlob, makeRoundedBox,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['autumn_fawn', 'winter_white', 'spirit_stag'], 'autumn_fawn');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.04, 1.32, 1.18);
    const antlerTier = clampInt(options.antlerTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, antlerTier, nightMode, scale: S });

    const PALETTES = {
        autumn_fawn: { coat: '#A5693F', cream: '#F3E5CE', antler: '#DFD2BA', hoof: '#3A2D26', leather: '#5A3A22', moss: '#4A8B45', brass: '#D4A24C', eye: '#3B2518', gem: '#FF9E2C' },
        winter_white: { coat: '#DCDAD3', cream: '#F8F6F0', antler: '#C8BCA8', hoof: '#41464E', leather: '#6E4726', moss: '#3B7A57', brass: '#D4A24C', eye: '#4E6B8A', gem: '#8FD3F4' },
        spirit_stag: { coat: '#465872', cream: '#D6E8F5', antler: '#CBE3F2', hoof: '#283242', leather: '#3A3248', moss: '#2E8B7A', brass: '#B8C4D0', eye: '#00E5FF', gem: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.autumn_fawn;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.215 * S,
        chestRy: 0.255 * S,
        hipY: 0.78 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: 0.01 * S,
        neckH: 0.44 * S,
        neckFwd: 0.26 * S,
        headLen: 0.34 * S,
        antlerTier
    });

    const matCoat = makeMat('mat_deer_coat', 'organic_skin', { color: pal.coat, roughness: 0.58, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matCream = makeMat('mat_deer_cream', 'cloth_accent', { color: pal.cream, roughness: 0.76, metalness: 0.02 });
    const matAntler = makeMat('mat_deer_antler', 'secondary_trim', { color: pal.antler, roughness: 0.64, metalness: 0.03, microKind: 'horn_bone' });
    const matHoof = makeMat('mat_deer_hoof', 'stone_mineral', { color: pal.hoof, roughness: 0.44, metalness: 0.06 });
    const matLeather = makeMat('mat_deer_leather', 'wood_natural', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matMoss = makeMat('mat_deer_moss', 'primary_surface', { color: pal.moss, roughness: 0.86, metalness: 0.01 });
    const matBrass = makeMat('mat_deer_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matGem = makeMat('mat_deer_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22, nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.autumn_fawn;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_deer_coat) matByName.mat_deer_coat.color.set(p.coat);
        if (matByName.mat_deer_cream) matByName.mat_deer_cream.color.set(p.cream);
        if (matByName.mat_deer_antler) matByName.mat_deer_antler.color.set(p.antler);
        if (matByName.mat_deer_hoof) matByName.mat_deer_hoof.color.set(p.hoof);
        if (matByName.mat_deer_leather) matByName.mat_deer_leather.color.set(p.leather);
        if (matByName.mat_deer_moss) matByName.mat_deer_moss.color.set(p.moss);
        if (matByName.mat_deer_brass) matByName.mat_deer_brass.color.set(p.brass);
        if (matByName.mat_deer_gem) {
            matByName.mat_deer_gem.color.set(g);
            setDayEmissive(matByName.mat_deer_gem, g, 0.22);
            setNightEmissive(matByName.mat_deer_gem, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.80, 0.92, 0.035 * S, {
        proportionMode: 'heroic_steed', dorsalRidge: 0.03, sternalKeel: 0.14, bellyFlat: 0.08,
        muscleProfile: { pectoralBulge: 0.10, ribFluting: 0.03, flankTuck: 0.12, haunchFlare: 0.14 }
    });
    const torsoMesh = markNamedPart(makeMesh('deer_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.105 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.62, scaleY: 1.18, scaleZ: 1.05, seed: 11 + sgn });
        const scapMesh = makeMesh(`deer_scapula_${side}`, scapGeo, matCoat);
        scapMesh.position.set(sgn * (sFront.rx * 0.72), sFront.cy + 0.02 * S, L.frontZ - 0.02 * S);
        bodyPivot.add(scapMesh);
        blendSeamNormals(scapMesh, null, torsoMesh, null, 0.06 * S);

        const haunchGeo = makeSmoothBlob(0.118 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.68, scaleY: 1.22, scaleZ: 1.12, seed: 23 + sgn });
        const haunchMesh = makeMesh(`deer_haunch_${side}`, haunchGeo, matCoat);
        haunchMesh.position.set(sgn * (sRear.rx * 0.70), sRear.cy + 0.015 * S, L.rearZ - 0.01 * S);
        bodyPivot.add(haunchMesh);
        blendSeamNormals(haunchMesh, null, torsoMesh, null, 0.06 * S);
    }

    const bellySpecs = [
        { tag: 'front', z: L.halfL * 0.42, w: 0.22 * S, h: 0.28 * S, curv: 3.4 },
        { tag: 'mid', z: 0.0, w: 0.20 * S, h: 0.30 * S, curv: 3.8 },
        { tag: 'rear', z: -L.halfL * 0.40, w: 0.19 * S, h: 0.26 * S, curv: 3.6 }
    ];
    for (const b of bellySpecs) {
        const sb = torsoSpec.evalAtZ(b.z);
        const pGeo = makeCurvedPatch(b.w, b.h, 0.014 * S, b.curv / S, 0.4 / S, { segX: 6, segY: 3, oval: 0.85 });
        const pMesh = makeMesh(`deer_belly_${b.tag}`, pGeo, matCream);
        pMesh.position.set(0, sb.botY + 0.008 * S, b.z);
        pMesh.rotation.set(Math.PI * 0.5, 0, 0);
        bodyPivot.add(pMesh);
    }

    const chestRuffGeo = makeSmoothBlob(0.092 * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.2, scaleX: 0.92, scaleY: 1.15, scaleZ: 0.75, seed: 37 });
    const chestRuff = makeMesh('deer_chest_ruff', chestRuffGeo, matCream);
    chestRuff.position.set(0, sFront.cy - 0.04 * S, L.halfL * 0.82);
    bodyPivot.add(chestRuff);

    const sRump = torsoSpec.evalAtZ(-L.halfL * 0.78);
    const rumpGeo = makeCurvedPatch(0.19 * S, 0.20 * S, 0.016 * S, 3.2 / S, 1.8 / S, { segX: 6, segY: 3, oval: 0.92 });
    const rumpPatch = makeMesh('deer_rump_patch', rumpGeo, matCream);
    rumpPatch.position.set(0, sRump.cy + 0.02 * S, -L.halfL * 0.90);
    rumpPatch.rotation.set(-0.22, Math.PI, 0);
    bodyPivot.add(rumpPatch);

    const spotCoords = [
        [0.14, 0.52, 0.026], [-0.04, 0.58, 0.022], [-0.22, 0.48, 0.025],
        [0.10, -0.54, 0.024], [-0.08, -0.46, 0.026], [-0.26, -0.56, 0.021]
    ];
    for (let i = 0; i < spotCoords.length; i++) {
        const [zFrac, angRad, rSpot] = spotCoords[i];
        const frame = torsoSpec.evalSurfaceFrameAt(zFrac * L.halfL, angRad, 0.001 * S);
        const sGeo = makeSmoothBlob(rSpot * S, { wSeg: 6, hSeg: 5, amp: 0.08, scaleX: 1.0, scaleY: 0.42, scaleZ: 1.32, seed: 50 + i });
        const spot = makeMesh(`deer_spot_${i + 1}`, sGeo, matCream);
        spot.position.set(...frame.pos);
        spot.rotation.set(...frame.rotLongitudinal);
        bodyPivot.add(spot);
    }

    const headSpec = {
        headProfile: 'equine_horse', headLen: L.headLen,
        craniumW: 0.152 * S, craniumH: 0.164 * S,
        snoutW: 0.072 * S, snoutH: 0.078 * S, snoutDrop: 0.024 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S, name: 'deer_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.118 * S, rMid: 0.088 * S, rTip: 0.070 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    for (let i = 0; i < 2; i++) {
        const u = 0.25 + i * 0.34;
        const info = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.003 * S);
        const tGeo = makeSmoothBlob((0.048 - i * 0.008) * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.05, scaleY: 1.25, scaleZ: 0.55, seed: 71 + i });
        const tMesh = makeMesh(`deer_throat_ruff_${i + 1}`, tGeo, matCream);
        tMesh.position.set(...info.localPos);
        tMesh.rotation.set(info.rotX, 0, 0);
        info.bone.add(tMesh);
    }

    for (let i = 0; i < 2; i++) {
        const u = 0.28 + i * 0.34;
        const info = neckRes.evalNeckAt(u, 0.004 * S);
        const mGeo = makeSmoothBlob((0.036 - i * 0.005) * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 0.58, scaleY: 1.15, scaleZ: 1.35, seed: 83 + i });
        const mMesh = makeMesh(`deer_neck_crest_${i + 1}`, mGeo, matCoat);
        mMesh.position.set(...info.localPos);
        info.bone.add(mMesh);
    }

    const collarPts = [];
    const collarSegs = 12;
    const collarAnchor = neckRes.evalNeckAt(0.18, 0);
    const rCollarX = collarAnchor.radius * 1.10;
    const rCollarZ = collarAnchor.radius * 1.16;
    for (let i = 0; i < collarSegs; i++) {
        const a = (i / collarSegs) * Math.PI * 2;
        collarPts.push([Math.sin(a) * rCollarX, 0.01 * S, Math.cos(a) * rCollarZ]);
    }
    const collarMesh = markNamedPart(makeMesh('deer_woodland_collar', makeTaperedTube(collarPts, 0.015 * S, 16, 6, { profile: 'strap', aspect: 1.5, closed: true }), matLeather));
    collarMesh.position.set(0, collarAnchor.localPos[1], collarAnchor.localPos[2]);
    collarMesh.rotation.set(0.32, 0, 0);
    collarAnchor.bone.add(collarMesh);

    const bellGeo = makeLatheProfile([[0, -0.024 * S], [0.022 * S, -0.020 * S], [0.020 * S, 0.002 * S], [0.011 * S, 0.020 * S], [0, 0.024 * S]], 10);
    const bellMesh = makeMesh('deer_collar_bell_r', bellGeo, matBrass);
    bellMesh.position.set(-rCollarX * 0.55, collarAnchor.localPos[1] - 0.036 * S, collarAnchor.localPos[2] + rCollarZ * 0.88);
    bellMesh.rotation.set(0.18, 0, -0.22);
    collarAnchor.bone.add(bellMesh);

    const charmGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.85, scaleY: 1.25, scaleZ: 0.85, seed: 97 });
    const charmMesh = makeMesh('deer_collar_gem_r', charmGeo, matGem);
    charmMesh.position.set(-rCollarX * 0.55, collarAnchor.localPos[1] - 0.060 * S, collarAnchor.localPos[2] + rCollarZ * 0.90);
    collarAnchor.bone.add(charmMesh);

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-45, 45], z: [-20, 20] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.58, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('deer_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matCoat, trim: matCream, nostril: matHoof }, {
        faceHost: headOffset, archetypeRole: 'equine_horse', irisColor: pal.eye, pupilShape: 'horizontal', hasArticulatedJaw: false
    });

    const chinPatchGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 0.86, scaleY: 0.52, scaleZ: 1.45, seed: 103 });
    const chinPatch = makeMesh('deer_chin_cream', chinPatchGeo, matCream);
    chinPatch.position.set(0, -0.052 * S, L.headLen * 0.54);
    headOffset.add(chinPatch);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalCreatureHeadPoint(headSpec, 0.22, sgn * 64, -0.008 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earBase, {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-20, 25], y: [-25, 25], z: [-25, 25] }
        }));
        const earOffset = makeBoneOffset(earPivot, `ear_${side}_offset`, [-0.46, sgn * 0.34, -sgn * 0.58], [0, 0, 0], { isPreview: false });
        const earOuterGeo = makeCurvedPatch(0.068 * S, 0.145 * S, 0.012 * S, 5.2 / S, 1.2 / S, { segX: 6, segY: 5, oval: 0.95 });
        const earOuter = makeMesh(`deer_ear_outer_${side}`, earOuterGeo, matCoat);
        earOuter.position.set(0, 0.068 * S, 0);
        earOffset.add(earOuter);

        const earInnerGeo = makeCurvedPatch(0.044 * S, 0.105 * S, 0.007 * S, 4.4 / S, 1.0 / S, { segX: 5, segY: 4, oval: 0.92 });
        const earInner = makeMesh(`deer_ear_inner_${side}`, earInnerGeo, matCream);
        earInner.position.set(0, 0.064 * S, 0.009 * S);
        earOffset.add(earInner);
    }

    if (antlerTier === 0) {
        const tuftGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.15, scaleY: 0.65, scaleZ: 1.15, seed: 119 });
        const tuft = makeMesh('deer_brow_tuft', tuftGeo, matCoat);
        tuft.position.set(...evalCreatureHeadPoint(headSpec, 0.26, 0, 0.002 * S));
        headOffset.add(tuft);
    } else {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pediclePos = evalCreatureHeadPoint(headSpec, 0.26, sgn * 28, -0.010 * S);
            const pedicle = makeBoneOffset(headOffset, `antler_root_${side}`, [-0.42, 0, 0], pediclePos, { isPreview: false });

            const burrGeo = makeLatheProfile([[0, -0.008 * S], [0.022 * S, -0.006 * S], [0.026 * S, 0.008 * S], [0.018 * S, 0.022 * S], [0, 0.024 * S]], 10);
            pedicle.add(makeMesh(`antler_burr_${side}`, burrGeo, matAntler));

            const beamScale = antlerTier === 1 ? 0.56 : antlerTier === 2 ? 1.0 : 1.24;
            const beamPts = antlerTier === 1
                ? [[0, 0.01 * S, 0], [sgn * 0.055 * S, 0.12 * S, -0.01 * S], [sgn * 0.085 * S, 0.21 * S, 0.03 * S]]
                : [
                    [0, 0.01 * S, 0],
                    [sgn * 0.065 * S * beamScale, 0.10 * S * beamScale, -0.025 * S * beamScale],
                    [sgn * 0.165 * S * beamScale, 0.21 * S * beamScale, -0.010 * S * beamScale],
                    [sgn * 0.225 * S * beamScale, 0.34 * S * beamScale, 0.075 * S * beamScale],
                    [sgn * 0.195 * S * beamScale, 0.44 * S * beamScale, 0.145 * S * beamScale]
                ];
            const beamRadii = antlerTier === 1
                ? [0.016 * S, 0.011 * S, 0.004 * S]
                : [0.018 * S, 0.015 * S, 0.013 * S, 0.009 * S, 0.004 * S];
            pedicle.add(markNamedPart(makeMesh(`antler_beam_${side}`, makeTaperedTube(beamPts, beamRadii, 12, 7), matAntler)));

            if (antlerTier >= 2) {
                const browPts = [
                    [sgn * 0.052 * S * beamScale, 0.08 * S * beamScale, -0.015 * S * beamScale],
                    [sgn * 0.068 * S * beamScale, 0.12 * S * beamScale, 0.075 * S * beamScale],
                    [sgn * 0.056 * S * beamScale, 0.17 * S * beamScale, 0.125 * S * beamScale]
                ];
                pedicle.add(makeMesh(`antler_brow_tine_${side}`, makeTaperedTube(browPts, [0.011 * S, 0.008 * S, 0.003 * S], 8, 6), matAntler));

                const midPts = [
                    [sgn * 0.155 * S * beamScale, 0.20 * S * beamScale, -0.005 * S * beamScale],
                    [sgn * 0.185 * S * beamScale, 0.28 * S * beamScale, 0.085 * S * beamScale],
                    [sgn * 0.165 * S * beamScale, 0.35 * S * beamScale, 0.135 * S * beamScale]
                ];
                pedicle.add(makeMesh(`antler_mid_tine_${side}`, makeTaperedTube(midPts, [0.011 * S, 0.0075 * S, 0.003 * S], 8, 6), matAntler));

                const rearPts = [
                    [sgn * 0.210 * S * beamScale, 0.30 * S * beamScale, 0.045 * S * beamScale],
                    [sgn * 0.255 * S * beamScale, 0.39 * S * beamScale, -0.015 * S * beamScale],
                    [sgn * 0.245 * S * beamScale, 0.46 * S * beamScale, -0.035 * S * beamScale]
                ];
                pedicle.add(makeMesh(`antler_rear_tine_${side}`, makeTaperedTube(rearPts, [0.010 * S, 0.007 * S, 0.003 * S], 8, 6), matAntler));

                if (side === 'l') {
                    const vinePts = [
                        [0.06 * S * beamScale, 0.10 * S * beamScale, -0.01 * S * beamScale],
                        [0.12 * S * beamScale, 0.16 * S * beamScale, 0.01 * S * beamScale],
                        [0.17 * S * beamScale, 0.22 * S * beamScale, -0.02 * S * beamScale],
                        [0.21 * S * beamScale, 0.30 * S * beamScale, 0.05 * S * beamScale]
                    ];
                    pedicle.add(makeMesh('antler_vine_l', makeTaperedTube(vinePts, 0.006 * S, 10, 5), matMoss));
                    for (let k = 0; k < 3; k++) {
                        const vp = vinePts[k + 1];
                        const lGeo = makeCurvedPatch(0.026 * S, 0.044 * S, 0.005 * S, 3.0 / S, 1.5 / S, { segX: 4, segY: 3, oval: 0.9 });
                        const leaf = makeMesh(`antler_leaf_l_${k + 1}`, lGeo, matMoss);
                        leaf.position.set(vp[0] + (k % 2 === 0 ? 0.014 : -0.012) * S, vp[1], vp[2] + 0.012 * S);
                        leaf.rotation.set(0.35 + rand() * 0.2, 0.6 * k, -0.45 + rand() * 0.3);
                        pedicle.add(leaf);
                    }
                    const crystalGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.78, scaleY: 1.38, scaleZ: 0.78, seed: 131 });
                    const crystal = makeMesh('antler_gem_l', crystalGeo, matGem);
                    crystal.position.set(0.175 * S * beamScale, 0.225 * S * beamScale, 0.012 * S * beamScale);
                    pedicle.add(crystal);
                }
            }

            if (antlerTier >= 3) {
                const crownPts = [
                    [sgn * 0.220 * S * beamScale, 0.33 * S * beamScale, 0.070 * S * beamScale],
                    [sgn * 0.285 * S * beamScale, 0.42 * S * beamScale, 0.095 * S * beamScale],
                    [sgn * 0.295 * S * beamScale, 0.51 * S * beamScale, 0.115 * S * beamScale]
                ];
                pedicle.add(makeMesh(`antler_crown_tine_${side}`, makeTaperedTube(crownPts, [0.0095 * S, 0.0065 * S, 0.003 * S], 8, 6), matAntler));

                const royalPts = [
                    [sgn * 0.190 * S * beamScale, 0.36 * S * beamScale, 0.095 * S * beamScale],
                    [sgn * 0.135 * S * beamScale, 0.45 * S * beamScale, 0.135 * S * beamScale],
                    [sgn * 0.115 * S * beamScale, 0.52 * S * beamScale, 0.155 * S * beamScale]
                ];
                pedicle.add(makeMesh(`antler_royal_tine_${side}`, makeTaperedTube(royalPts, [0.009 * S, 0.006 * S, 0.003 * S], 8, 6), matAntler));

                if (side === 'r') {
                    const lx = -0.175 * S * beamScale;
                    const ly = 0.215 * S * beamScale;
                    const lz = 0.010 * S * beamScale;
                    const cordPts = [[lx, ly + 0.005 * S, lz], [lx, ly - 0.055 * S, lz + 0.01 * S]];
                    pedicle.add(makeMesh('antler_lantern_cord_r', makeTaperedTube(cordPts, 0.0035 * S, 4, 5), matLeather));

                    const capGeo = makeLatheProfile([[0, -0.022 * S], [0.018 * S, -0.020 * S], [0.022 * S, 0.008 * S], [0.010 * S, 0.022 * S], [0, 0.025 * S]], 8);
                    const cap = makeMesh('antler_lantern_frame_r', capGeo, matBrass);
                    cap.position.set(lx, ly - 0.072 * S, lz + 0.01 * S);
                    pedicle.add(cap);

                    const coreGeo = makeRoundedBox(0.024 * S, 0.028 * S, 0.024 * S, 0.007 * S, 1, 2.4);
                    const core = makeMesh('antler_lantern_core_r', coreGeo, matGem);
                    core.position.set(lx, ly - 0.074 * S, lz + 0.01 * S);
                    pedicle.add(core);
                }
            }
        }
    }

    const deg = Math.PI / 180;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 38;
        const ankleX = isFront ? -6 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.052 * S) / Math.max(0.6, cosSum);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.074 : 0.084) * S,
                rJoint: 0.044 * S,
                rEnd: 0.032 * S,
                chubbyFlare: 0.16,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.72), originY, zPos],
                restAngleXDeg: restX,
                lowerBendXDeg: lowerX,
                ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            const fetGeo = makeSmoothBlob(0.030 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.92, scaleY: 0.85, scaleZ: 1.18, seed: 141 + sgn });
            const fetlock = makeMesh(`deer_fetlock_${prefix}${side}`, fetGeo, matCream);
            fetlock.position.set(0, -totalDrop * 0.19, -0.008 * S);
            leg.ankleAttachFrame.add(fetlock);

            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', { primary: matCoat, claw: matHoof }, { scale: S * 0.74 });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S, style: 'terrestrial', name: 'deer_tail', zAttach: -L.halfL * 0.84,
        points: [[0, 0, 0], [0, 0.035 * S, -0.095 * S], [0, 0.095 * S, -0.155 * S]],
        radii: [0.042 * S, 0.056 * S, 0.022 * S], boneCount: 2, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 35], y: [-35, 35] } });
    }
    const tailPuffGeo = makeSmoothBlob(0.044 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 0.88, scaleY: 0.95, scaleZ: 1.35, seed: 163 });
    const tailPuff = makeMesh('deer_tail_underpuff', tailPuffGeo, matCream);
    tailPuff.position.set(0, -0.018 * S, -0.012 * S);
    tailRes.bones[1].add(tailPuff);

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.024 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        addSocket(`saddlebag_${side}`, bodyPivot, [sgn * (sMid.rx + 0.015 * S), sMid.cy + 0.03 * S, L.saddleZ - 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }
    addSocket('head_top', headOffset, [0, 0.12 * S, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.045 * S, L.headLen * 0.82], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_deer_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_deer_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.hipY - 0.06 * S).toFixed(4)),
            frontLegLength: Number((L.hipY - 0.06 * S).toFixed(4)),
            rearLegLength: Number((L.hipY - 0.06 * S).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            hockHeight: Number((L.hipY * 0.34).toFixed(4))
        }
    });
}