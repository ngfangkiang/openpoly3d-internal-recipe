// Asset: spotted_bulborb_creature | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Bulbous vinyl-chibi bipedal spotted creature with articulated eyestalks, fanged jaw & 3-toed feet.

export const meta = {
    id: 'spotted_bulborb_creature',
    name: 'Spotted Bulborb Creature',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wild_creature', 'articulated_jaw', 'eyestalk_rig'],
    sceneTags: ['bulborb', 'creature', 'spotted', 'bipedal', 'eyestalk', 'forest', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_spotted', options: ['crimson_spotted', 'frost_spotted', 'moss_spotted'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.76, min: 0.66, max: 0.90, step: 0.04 },
        stalkHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.28, step: 0.05 },
        spotDensity: { type: 'select', group: 'structure', default: 'full', options: ['sparse', 'full', 'crowned'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Bulborb', values: { colorway: 'crimson_spotted', accentColor: '', bodyLength: 0.76, stalkHeight: 1.0, spotDensity: 'full', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Dwarf Grubling', values: { colorway: 'crimson_spotted', accentColor: '', bodyLength: 0.66, stalkHeight: 0.80, spotDensity: 'sparse', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Crowned Bulborb', values: { colorway: 'moss_spotted', accentColor: '', bodyLength: 0.90, stalkHeight: 1.25, spotDensity: 'crowned', nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Nocturnal Stalker', values: { colorway: 'frost_spotted', accentColor: '#00E5FF', bodyLength: 0.78, stalkHeight: 1.12, spotDensity: 'full', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Frost Forager', values: { colorway: 'frost_spotted', accentColor: '#FF9E2C', bodyLength: 0.82, stalkHeight: 0.88, spotDensity: 'crowned', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['glowing_forest_mushroom', 'mossy_hollow_log', 'giant_nectar_pellet', 'wild_clover_patch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        makeCurvedPatch, makeSmoothBlob, makeTaperedTube, makeBeveledExtrude,
        makeLatheProfile, makeSkinnedLimb, buildCreatureTail, makeSculptedPawOrHoof,
        blendSeamNormals, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_spotted', 'frost_spotted', 'moss_spotted'], 'crimson_spotted');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.66, 0.90, 0.76);
    const stalkHeight = clamp(options.stalkHeight, 0.78, 1.28, 1.0);
    const spotDensity = pick(options.spotDensity, ['sparse', 'full', 'crowned'], 'full');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, stalkHeight, spotDensity, nightMode, scale: S });

    const PALETTES = {
        crimson_spotted: {
            rump: '#C93B4B', spot: '#FFF6E5', skin: '#F4C6A8', belly: '#FBE6D4',
            sclera: '#FFE88A', iris: '#1F242D', gum: '#9E3B4A', tongue: '#E66C7A',
            sprout: '#56A846', glow: '#FF9E2C'
        },
        frost_spotted: {
            rump: '#2F6FD6', spot: '#EEF5FB', skin: '#DCE8F5', belly: '#F2F7FC',
            sclera: '#B8F2FF', iris: '#162030', gum: '#5C4B7A', tongue: '#8A78B8',
            sprout: '#64C8D8', glow: '#00E5FF'
        },
        moss_spotted: {
            rump: '#3B8C5A', spot: '#E2C285', skin: '#E8C39E', belly: '#F5E4CC',
            sclera: '#F5E08A', iris: '#1D241C', gum: '#8E434D', tongue: '#D96B78',
            sprout: '#7CC448', glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_spotted;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.23 * S,
        chestRy: 0.22 * S,
        hipY: 0.44 * S,
        headLen: 0.34 * S,
        craniumW: 0.35 * S,
        craniumH: 0.31 * S,
        snoutW: 0.31 * S,
        snoutH: 0.22 * S,
        stalkH: 0.22 * stalkHeight * S,
        stalkSepX: 0.095 * S,
        legX: 0.165 * S,
        legZ: 0.01 * S
    });

    const matRump = makeMat('mat_bulborb_rump', 'organic_skin', {
        color: pal.rump, roughness: 0.44, metalness: 0.03,
        microKind: 'hide_wrinkle', aoShadowTint: 'warm_peach', airbrushGradient: 0.09
    });
    const matSpot = makeMat('mat_bulborb_spot', 'organic_skin', {
        color: pal.spot, roughness: 0.42, metalness: 0.02, aoShadowTint: 'warm_peach'
    });
    const matSkin = makeMat('mat_bulborb_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.48, metalness: 0.02,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matBelly = makeMat('mat_bulborb_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.52, metalness: 0.02, aoShadowTint: 'warm_peach'
    });
    const matGum = makeMat('mat_bulborb_gum', 'organic_skin', {
        color: pal.gum, roughness: 0.34, metalness: 0.04
    });
    const matTongue = makeMat('mat_bulborb_tongue', 'organic_skin', {
        color: pal.tongue, roughness: 0.36, metalness: 0.03
    });
    const matFang = makeMat('mat_bulborb_fang', 'secondary_trim', {
        color: '#FFF6E5', roughness: 0.26, metalness: 0.08, microKind: 'horn_bone'
    });
    const matSclera = makeMat('mat_bulborb_sclera', 'glass_clear', {
        color: pal.sclera, roughness: 0.12, metalness: 0.08
    });
    const matIris = makeMat('mat_bulborb_iris', 'emissive_core', {
        color: pal.iris, roughness: 0.07, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matCatchlight = makeMat('mat_bulborb_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.75
    });
    const matSprout = makeMat('mat_bulborb_sprout', 'cloth_accent', {
        color: pal.sprout, roughness: 0.72, metalness: 0.02
    });
    const matSporeCap = makeMat('mat_bulborb_spore', 'emissive_core', {
        color: pal.spot, roughness: 0.38, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_spotted;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bulborb_rump) matByName.mat_bulborb_rump.color.set(p.rump);
        if (matByName.mat_bulborb_spot) matByName.mat_bulborb_spot.color.set(p.spot);
        if (matByName.mat_bulborb_skin) matByName.mat_bulborb_skin.color.set(p.skin);
        if (matByName.mat_bulborb_belly) matByName.mat_bulborb_belly.color.set(p.belly);
        if (matByName.mat_bulborb_gum) matByName.mat_bulborb_gum.color.set(p.gum);
        if (matByName.mat_bulborb_tongue) matByName.mat_bulborb_tongue.color.set(p.tongue);
        if (matByName.mat_bulborb_sclera) matByName.mat_bulborb_sclera.color.set(p.sclera);
        if (matByName.mat_bulborb_sprout) matByName.mat_bulborb_sprout.color.set(p.sprout);
        if (matByName.mat_bulborb_iris) {
            matByName.mat_bulborb_iris.color.set(p.iris);
            setDayEmissive(matByName.mat_bulborb_iris, g, 0.06);
            setNightEmissive(matByName.mat_bulborb_iris, g, 1.45);
        }
        if (matByName.mat_bulborb_spore) {
            matByName.mat_bulborb_spore.color.set(p.spot);
            setDayEmissive(matByName.mat_bulborb_spore, g, 0.08);
            setNightEmissive(matByName.mat_bulborb_spore, g, 1.25);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 1.06, 1.16, 0.026 * S, {
        dorsalRidge: 0.014 * S, sternalKeel: 0, bellyFlat: 0.12
    });
    const torsoMesh = markNamedPart(makeMesh('bulborb_abdomen', torsoSpec.makeTorsoGeo(), matRump));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.62);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.72);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.torsoLen * 0.62, 0.012 * S, 1 / (sMid.rx * 1.05), 0, { segX: 6, segY: 3, oval: 0.88 });
    const bellyPatch = makeMesh('bulborb_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.005 * S, 0.02 * S);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const collarPts = [];
    for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        const p = torsoSpec.evalSurfaceAt(L.halfL * 0.56, a, -0.004 * S);
        collarPts.push(p);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.022 * S, 18, 8, { closed: true, profile: 'round' });
    bodyPivot.add(makeMesh('bulborb_skin_collar', collarGeo, matSkin));
    collarGeo.dispose();

    const baseSpots = [
        { z: -0.10, ang: 0.0, r: 0.066 },
        { z: -0.52, ang: 0.14, r: 0.072 },
        { z: -0.30, ang: 0.85, r: 0.062 },
        { z: -0.32, ang: -0.88, r: 0.060 },
        { z: 0.20, ang: 0.76, r: 0.056 },
        { z: 0.18, ang: -0.78, r: 0.054 },
        { z: -0.74, ang: -0.45, r: 0.058 }
    ];
    const extraSpots = [
        { z: -0.72, ang: 0.52, r: 0.054 },
        { z: -0.02, ang: 1.28, r: 0.048 },
        { z: -0.06, ang: -1.30, r: 0.048 },
        { z: -0.56, ang: 1.22, r: 0.046 },
        { z: -0.58, ang: -1.18, r: 0.045 },
        { z: 0.34, ang: 0.12, r: 0.044 }
    ];
    const activeSpots = spotDensity === 'sparse' ? baseSpots : baseSpots.concat(extraSpots);
    for (let i = 0; i < activeSpots.length; i++) {
        const sp = activeSpots[i];
        const rSpot = sp.r * S;
        const frame = torsoSpec.evalSurfaceFrameAt(sp.z * L.halfL, sp.ang, -0.005 * S);
        const sGeo = makeSmoothBlob(rSpot, { wSeg: 10, hSeg: 8, amp: 0.015, scaleX: 1.0, scaleY: 0.96, scaleZ: 0.32, seed: 11 + i });
        const spotMesh = makeMesh(`bulborb_spot_${i + 1}`, sGeo, matSpot);
        spotMesh.position.set(frame.pos[0], frame.pos[1], frame.pos[2]);
        spotMesh.lookAt(frame.pos[0] + frame.normal[0], frame.pos[1] + frame.normal[1], frame.pos[2] + frame.normal[2]);
        bodyPivot.add(spotMesh);
        sGeo.dispose();
    }

    if (spotDensity === 'crowned') {
        const sporeCapGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0.004 * S], [0.036 * S, 0.014 * S], [0.024 * S, 0.028 * S], [0, 0.034 * S]
        ], 10);
        const sporeZList = [-0.18, -0.44, -0.66];
        for (let i = 0; i < sporeZList.length; i++) {
            const f = torsoSpec.evalSurfaceFrameAt(sporeZList[i] * L.halfL, (i % 2 === 0 ? 0.06 : -0.08), -0.006 * S);
            const cap = makeMesh(`bulborb_dorsal_spore_${i + 1}`, sporeCapGeo, matSporeCap);
            cap.position.set(f.pos[0], f.pos[1], f.pos[2]);
            cap.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...f.normal).normalize());
            bodyPivot.add(cap);
        }
        sporeCapGeo.dispose();
    }

    const sproutFrame = torsoSpec.evalSurfaceFrameAt(0.28 * L.halfL, 0.56, -0.008 * S);
    const sproutRoot = makeBoneOffset(bodyPivot, 'bulborb_sprout_mount', [0, 0, 0], sproutFrame.pos, { isPreview: false });
    sproutRoot.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...sproutFrame.normal).normalize());
    const stemGeo = makeTaperedTube([[0, -0.01 * S, 0], [0.014 * S, 0.045 * S, 0.01 * S], [0.032 * S, 0.095 * S, 0.018 * S]], [0.010 * S, 0.008 * S, 0.005 * S], 8, 6);
    sproutRoot.add(makeMesh('bulborb_forage_stem', stemGeo, matSprout));
    stemGeo.dispose();
    const leafGeo = makeBeveledExtrude([[0, 0], [0.028 * S, 0.024 * S], [0.016 * S, 0.062 * S], [-0.016 * S, 0.056 * S], [-0.022 * S, 0.020 * S]], 0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.008 * S });
    for (const [idx, angY] of [0.35, -1.85].entries()) {
        const leaf = makeMesh(`bulborb_forage_leaf_${idx + 1}`, leafGeo, matSprout);
        leaf.position.set(0.030 * S, 0.088 * S, 0.016 * S);
        leaf.rotation.set(0.55 + idx * 0.18, angY, -0.25 + rand() * 0.08);
        sproutRoot.add(leaf);
    }
    leafGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + 0.006 * S, L.halfL * 0.52], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 18], y: [-28, 28], z: [-12, 12] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.008 * S, 0.04 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 22], y: [-35, 35], z: [-16, 16] }
    }));

    const headSpec = {
        headProfile: 'gastropod_soft',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: -0.022 * S,
        cheekFullness: 0.14
    };
    const headGeo = makeCreatureHeadLoft(headSpec);
    const headMesh = markNamedPart(makeMesh('bulborb_head', headGeo, matSkin));
    headPivot.add(headMesh);
    headGeo.dispose();

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matSkin, primary: matSkin, trim: matGum, gum: matGum, teeth: matFang, tongue: matTongue
    }, {
        archetypeRole: 'gastropod_soft',
        skipEyes: true,
        skipNose: true,
        hasArticulatedJaw: true,
        jawOpenRatio: 0.14,
        fangPairs: 2,
        attachCorrectives: true
    });

    const nostrilGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.15, scaleY: 0.72, scaleZ: 0.55 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nos = makeMesh(`bulborb_nostril_${side}`, nostrilGeo, matGum, false);
        snapToSurface(nos, headMesh, { parent: headPivot, azimuthDeg: sgn * 16, elevationDeg: -4, normalOffset: -0.002 * S });
    }
    nostrilGeo.dispose();

    const heroFangGeo = makeLatheProfile([
        [0, 0], [0.017 * S, 0.004 * S], [0.012 * S, 0.028 * S], [0.004 * S, 0.052 * S], [0, 0.058 * S]
    ], 8);
    const jawMountHost = (faceRes && faceRes.jawHost) ? faceRes.jawHost : headPivot;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const fang = makeMesh(`bulborb_tusk_fang_${side}`, heroFangGeo, matFang);
        fang.position.set(sgn * 0.072 * S, -0.042 * S, L.headLen * 0.54);
        fang.rotation.set(0.18, 0, -sgn * 0.14);
        jawMountHost.add(fang);
    }
    heroFangGeo.dispose();

    const rEye = 0.068 * S;
    const scleraGeo = new THREE.SphereGeometry(rEye, 14, 12);
    const irisGeo = new THREE.SphereGeometry(rEye * 0.52, 12, 10);
    irisGeo.scale(0.95, 1.0, 0.42);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.16, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.08, 6, 6);
    const hoodGeo = new THREE.SphereGeometry(rEye * 1.09, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.56);
    const collarRingGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0.004 * S], [0.036 * S, 0.028 * S], [0.024 * S, 0.040 * S], [0, 0.042 * S]
    ], 10);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stalkPivot = markNamedPart(makeBonePivot(`eyestalk_${side}_pivot`, headPivot, [sgn * L.stalkSepX, L.craniumH * 0.30, L.headLen * 0.22], {
            role: 'eyestalk_bob', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-28, 28], z: [-24, 24] }
        }));
        const tiltZ = side === 'l' ? 0.10 : -0.18;
        const stalkOff = makeBoneOffset(stalkPivot, `eyestalk_${side}_off`, [0.10, 0, tiltZ], [0, 0, 0], { isPreview: false });

        const baseCollar = makeMesh(`bulborb_stalk_base_${side}`, collarRingGeo, matSkin);
        baseCollar.position.set(0, -0.012 * S, 0);
        stalkOff.add(baseCollar);

        const tipPos = [sgn * 0.018 * S, L.stalkH, 0.024 * S];
        const stalkGeo = makeTaperedTube([
            [0, -0.015 * S, 0],
            [sgn * 0.010 * S, L.stalkH * 0.52, 0.014 * S],
            tipPos
        ], [0.028 * S, 0.020 * S, 0.030 * S], 10, 10);
        stalkOff.add(makeMesh(`bulborb_eyestalk_${side}`, stalkGeo, matSkin));
        stalkGeo.dispose();

        const eyeBall = makeMesh(`bulborb_eye_sclera_${side}`, scleraGeo, matSclera, false);
        eyeBall.position.set(tipPos[0], tipPos[1] + rEye * 0.42, tipPos[2] + 0.006 * S);
        eyeBall.userData.aoOccluder = false;
        eyeBall.userData.aoReceiver = false;

        const hood = makeMesh(`bulborb_eye_hood_${side}`, hoodGeo, matSkin);
        hood.rotation.set(-0.62, 0, 0);
        eyeBall.add(hood);

        const iris = makeMesh(`bulborb_eye_iris_${side}`, irisGeo, matIris, false);
        iris.position.set(0, -0.004 * S, rEye * 0.84);
        iris.userData.aoOccluder = false;
        iris.userData.aoReceiver = false;
        eyeBall.add(iris);

        const clA = makeMesh(`bulborb_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-rEye * 0.18, rEye * 0.18, rEye * 0.98);
        const clB = makeMesh(`bulborb_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(rEye * 0.16, -rEye * 0.14, rEye * 0.96);
        eyeBall.add(clA, clB);

        stalkOff.add(eyeBall);
    }
    scleraGeo.dispose(); irisGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose(); hoodGeo.dispose(); collarRingGeo.dispose();

    const sLeg = torsoSpec.evalAtZ(L.legZ);
    const legOriginY = sLeg.cy - sLeg.ry * 0.36;
    const restXDeg = -12;
    const lowerXDeg = 22;
    const a1 = (restXDeg * Math.PI) / 180;
    const a2 = ((restXDeg + lowerXDeg) * Math.PI) / 180;
    const cosSum = 0.52 * Math.cos(a1) + 0.48 * Math.cos(a2);
    const footClearY = 0.052 * S;
    const pairLegLen = Math.max(0.18 * S, (L.hipY + legOriginY - footClearY) / Math.max(0.6, cosSum));

    const haunchGeo = makeSmoothBlob(0.095 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 0.92, scaleY: 1.05, scaleZ: 1.15 });
    const anklePts = [];
    for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        anklePts.push([Math.cos(a) * 0.052 * S, 0, Math.sin(a) * 0.052 * S]);
    }
    const ankleRingGeo = makeTaperedTube(anklePts, 0.012 * S, 12, 8, { closed: true });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const haunch = makeMesh(`bulborb_haunch_${side}`, haunchGeo, matSkin);
        haunch.position.set(sgn * (L.legX * 0.86), legOriginY + 0.032 * S, L.legZ);
        bodyPivot.add(haunch);
        blendSeamNormals(haunch, null, torsoMesh, null, 0.05 * S);

        const leg = makeSkinnedLimb(`leg_r${side}`, matSkin, {
            upperLen: pairLegLen * 0.52,
            lowerLen: pairLegLen * 0.48,
            rTop: 0.068 * S,
            rJoint: 0.054 * S,
            rEnd: 0.048 * S,
            chubbyFlare: 0.22,
            isLeg: true,
            profile: 'anatomical_leg',
            origin: [sgn * L.legX, legOriginY, L.legZ],
            restAngleXDeg: restXDeg,
            lowerBendXDeg: lowerXDeg,
            upperBoneName: `leg_r${side}_pivot`,
            lowerBoneName: `shin_r${side}_pivot`,
            parent: bodyPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const ankleCuff = makeMesh(`bulborb_ankle_cuff_${side}`, ankleRingGeo, matSkin);
        ankleCuff.position.set(leg.endInAttachFrame[0], leg.endInAttachFrame[1] + 0.016 * S, leg.endInAttachFrame[2]);
        leg.lowerAttachFrame.add(ankleCuff);

        const footGroup = makeSculptedPawOrHoof(`bulborb_foot_${side}`, 'dino_three_toe', {
            primary: matSkin, claw: matFang, pad: matBelly
        }, { scale: 1.05 * S });
        footGroup.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.018 * S);
        footGroup.rotation.set(leg.endRestRot[0], leg.endRestRot[1], leg.endRestRot[2]);
        leg.lowerBone.add(footGroup);
    }
    haunchGeo.dispose();
    ankleRingGeo.dispose();

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matRump, {
        scale: S,
        style: 'terrestrial',
        zAttach: -L.halfL * 0.80,
        length: 0.14 * S,
        droopY: -0.015 * S,
        rBase: 0.056 * S,
        rMid: 0.038 * S,
        rTip: 0.016 * S,
        boneCount: 2,
        bonePrefix: 'tail',
        pivotName: 'tail_pivot'
    });
    if (tailRes && tailRes.bones) {
        for (const b of tailRes.bones) {
            registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 25], y: [-35, 35] } });
        }
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.52, L.headLen * 0.15], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', (faceRes && faceRes.jawPivot) ? faceRes.jawPivot : headPivot, [0, -0.02 * S, L.headLen * 0.58], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('rider_seat', bodyPivot, [0, sMid.topY + 0.01 * S, -0.04 * S], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider(animGroup, { name: 'col_bulborb_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headPivot, { name: 'col_bulborb_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(pairLegLen.toFixed(4)),
            frontLegLength: Number(pairLegLen.toFixed(4)),
            rearLegLength: Number(pairLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.legX * 2).toFixed(4))
        }
    });
}