// Asset: flamingo | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Greater Pink Flamingo with S-curved skinned neck, downward-bent filter beak, 3-stage Z-fold feathered wings, and articulated stilt legs with webbed feet.
export const meta = {
    id: 'flamingo',
    name: 'Greater Pink Flamingo',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'ground', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wading_bird', 'avian_wings', 'lagoon_wildlife'],
    sceneTags: ['flamingo', 'bird', 'avian', 'wading', 'tropical', 'lagoon', 'animal_wild', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coral_pink', options: ['coral_pink', 'caribbean_crimson', 'pale_blush', 'sunset_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpread: { type: 'number', group: 'proportion', default: 0.20, min: 0.05, max: 0.95, step: 0.15 },
        neckLength: { type: 'number', group: 'proportion', default: 0.62, min: 0.50, max: 0.76, step: 0.06 },
        crestAndPlume: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Coral Lagoon', values: { colorway: 'coral_pink', accentColor: '', wingSpread: 0.20, neckLength: 0.62, crestAndPlume: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Fledgling Blush', values: { colorway: 'pale_blush', accentColor: '', wingSpread: 0.05, neckLength: 0.50, crestAndPlume: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Crimson Display', values: { colorway: 'caribbean_crimson', accentColor: '', wingSpread: 0.90, neckLength: 0.76, crestAndPlume: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Moonlit Sanctuary', values: { colorway: 'coral_pink', accentColor: '#00E5FF', wingSpread: 0.45, neckLength: 0.64, crestAndPlume: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunset Glider', values: { colorway: 'sunset_gold', accentColor: '#FF9E2C', wingSpread: 0.80, neckLength: 0.58, crestAndPlume: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tropical_toucan', 'lagoon_water_lily_pad', 'savanna_crane', 'flamingo_chick'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildStylizedEye,
        makeBackMountWingChain, buildAvianWingPlumage, makeFeatherGeo,
        buildCreatureTail, makeSkinnedTube, makeTaperedTube, makeLatheProfile,
        makeCurvedPatch, makeBeveledExtrude, makeFaceted,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coral_pink', 'caribbean_crimson', 'pale_blush', 'sunset_gold'], 'coral_pink');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpread = clamp(options.wingSpread, 0.05, 0.95, 0.20);
    const neckLength = clamp(options.neckLength, 0.50, 0.76, 0.62);
    const crestAndPlume = options.crestAndPlume !== undefined ? Boolean(options.crestAndPlume) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpread, neckLength, crestAndPlume, nightMode, scale: S });

    const PALETTES = {
        coral_pink: { body: '#F57B8E', crimson: '#E04362', belly: '#FFD6DD', legs: '#E86B7D', beak: '#F7D2C8', iris: '#F5B82E', glow: '#FF5E99' },
        caribbean_crimson: { body: '#EB525E', crimson: '#C4273E', belly: '#FFC2B8', legs: '#D94B5A', beak: '#FAD0C4', iris: '#FFCC33', glow: '#FF3B6B' },
        pale_blush: { body: '#F7B2BE', crimson: '#E87E95', belly: '#FFF0F3', legs: '#EB94A4', beak: '#FCE2DC', iris: '#E8A838', glow: '#FF9E2C' },
        sunset_gold: { body: '#F58C6C', crimson: '#E3564B', belly: '#FFE2C7', legs: '#E07563', beak: '#FAD9C8', iris: '#FFD24D', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.coral_pink;
    const glowHex = resolveHex(accentColor, pal.glow);

    const foldAmount = clamp(1.0 - wingSpread, 0.05, 0.95, 0.80);
    const L = strictLayout({
        S,
        bodyLen: 0.54 * S,
        halfL: 0.27 * S,
        chestRx: 0.162 * S,
        chestRy: 0.172 * S,
        bodyY: 0.68 * S,
        hipX: 0.068 * S,
        hipLocalY: -0.095 * S,
        hipLocalZ: -0.022 * S,
        upperLegLen: 0.275 * S,
        lowerLegLen: 0.295 * S,
        footSoleH: 0.016 * S,
        neckH: neckLength * S,
        headLen: 0.168 * S,
        humerusLen: 0.175 * S,
        radiusLen: 0.215 * S,
        manusLen: 0.195 * S,
        tailLen: 0.185 * S
    });

    const matBody = makeMat('mat_flam_body', 'organic_skin', { color: pal.body, roughness: 0.56, metalness: 0.02, microKind: 'cloth_fold' });
    const matCrimson = makeMat('mat_flam_crimson', 'cloth_accent', { color: pal.crimson, roughness: 0.52, metalness: 0.03, microKind: 'cloth_fold' });
    const matBelly = makeMat('mat_flam_belly', 'organic_skin', { color: pal.belly, roughness: 0.62, metalness: 0.01 });
    const matPrimary = makeMat('mat_flam_primary', 'secondary_trim', { color: '#23262E', roughness: 0.34, metalness: 0.06 });
    const matBeak = makeMat('mat_flam_beak', 'secondary_trim', { color: pal.beak, roughness: 0.28, metalness: 0.04 });
    const matLegs = makeMat('mat_flam_legs', 'organic_skin', { color: pal.legs, roughness: 0.44, metalness: 0.03, microKind: 'scales' });
    const matBand = makeMat('mat_flam_band', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.55 });
    const matGlow = makeMat('mat_flam_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coral_pink;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_flam_body) matByName.mat_flam_body.color.set(p.body);
        if (matByName.mat_flam_crimson) matByName.mat_flam_crimson.color.set(p.crimson);
        if (matByName.mat_flam_belly) matByName.mat_flam_belly.color.set(p.belly);
        if (matByName.mat_flam_legs) matByName.mat_flam_legs.color.set(p.legs);
        if (matByName.mat_flam_beak) matByName.mat_flam_beak.color.set(p.beak);
        if (matByName.mat_flam_glow) {
            matByName.mat_flam_glow.color.set(g);
            setDayEmissive(matByName.mat_flam_glow, g, 0.28);
            setNightEmissive(matByName.mat_flam_glow, g, 1.55);
        }
    });

    // Root body pivot & proud avian pitch offset
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.bodyY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 22], y: [-35, 35], z: [-15, 15] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.14, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.chestRx, L.chestRy, 0.76, 0.50, 0.025 * S, {
        dorsalRidge: 0.06, sternalKeel: 0.18
    });
    const torsoMesh = markNamedPart(makeMesh('flamingo_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matBody));
    bodyOffset.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0.02 * S);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.18, L.bodyLen * 0.58, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.88 });
    const bellyMesh = makeMesh('flamingo_breast_patch', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, 0.03 * S);
    bodyOffset.add(bellyMesh);
    bellyGeo.dispose();

    // Sculpted feathered mantle & back plumage layers for rich top-down / back-3/4 views
    if (crestAndPlume) {
        for (let i = 0; i < 2; i++) {
            const zMantle = (0.04 - i * 0.11) * S;
            const sBack = torsoSpec.evalAtZ(zMantle);
            const mantleGeo = makeCurvedPatch(sBack.rx * (1.35 - i * 0.18), 0.18 * S, 0.009 * S, -1 / (sBack.rx * 1.1), 0.35, { oval: 0.82 });
            const mantleMesh = makeMesh(`flamingo_mantle_${i + 1}`, mantleGeo, i === 0 ? matCrimson : matBody);
            mantleMesh.rotation.x = -Math.PI * 0.5 + 0.16;
            mantleMesh.position.set(0, sBack.topY + 0.006 * S, zMantle);
            bodyOffset.add(mantleMesh);
            mantleGeo.dispose();
        }
    }

    // Feathered chest-to-neck transition collar
    const neckRootPos = [0, 0.035 * S, L.halfL * 0.68];
    const collarGeo = makeLatheProfile([
        [0, 0], [0.092 * S, 0.01 * S], [0.088 * S, 0.055 * S], [0.068 * S, 0.10 * S], [0, 0.105 * S]
    ], 14);
    const collarMesh = makeMesh('flamingo_neck_collar', collarGeo, matBody);
    collarMesh.position.set(0, 0.015 * S, L.halfL * 0.66);
    collarMesh.rotation.x = 0.52;
    bodyOffset.add(collarMesh);
    collarGeo.dispose();

    // Iconic graceful S-curve skinned flamingo neck
    const neckPivot = markNamedPart(makeBonePivot('neck_pivot', bodyOffset, neckRootPos, {
        role: 'neck_bend', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-45, 45], z: [-25, 25] }
    }));
    const neckPts = [
        [0, -0.02 * S, -0.04 * S],
        [0, L.neckH * 0.18, 0.135 * S],
        [0, L.neckH * 0.48, 0.045 * S],
        [0, L.neckH * 0.78, -0.015 * S],
        [0, L.neckH * 0.96, 0.055 * S],
        [0, L.neckH, 0.105 * S]
    ];
    const neckRadii = [0.072 * S, 0.046 * S, 0.035 * S, 0.031 * S, 0.032 * S, 0.035 * S];
    const neckRig = makeSkinnedTube('flamingo_neck', neckPts, neckRadii, matBody, {
        boneCount: 4, bonePrefix: 'neck', parent: neckPivot, tubularSeg: 24, radialSeg: 12
    });
    for (const b of neckRig.bones) {
        registerJoint(b, { role: 'neck_chain', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-22, 22], y: [-28, 28], z: [-18, 18] } });
    }

    // Head & iconic downward-bent flamingo filter beak
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRig.tipBone, neckRig.tipLocalPos, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 28], y: [-45, 45], z: [-20, 20] }
    }));
    const headSpec = {
        headProfile: 'avian_raptor', headLen: L.headLen,
        craniumW: 0.108 * S, craniumH: 0.104 * S, snoutW: 0.058 * S, snoutH: 0.052 * S, snoutDrop: 0.012 * S
    };
    const headMesh = markNamedPart(makeMesh('flamingo_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);

    // Glossy avian eyes + pale facial lore patches
    const rEye = 0.019 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eye = buildStylizedEye(`flamingo_eye_${side}`, {
            radius: rEye, irisColor: pal.iris, scleraColor: '#FFF9F2',
            pupilShape: 'round', highlightStyle: 'anime_dual', showLash: true, showEyelid: true, eyelidColor: pal.body
        });
        eye.group.position.set(sgn * 0.044 * S, 0.015 * S, 0.046 * S);
        eye.group.rotation.y = sgn * 1.12;
        headPivot.add(eye.group);

        const loreGeo = makeTaperedTube([
            [sgn * 0.036 * S, 0.008 * S, 0.052 * S],
            [sgn * 0.025 * S, 0.002 * S, 0.088 * S]
        ], [0.014 * S, 0.011 * S], 6, 8);
        headPivot.add(makeMesh(`flamingo_lore_${side}`, loreGeo, matBelly));
        loreGeo.dispose();
    }

    // Upper bent beak: pale ivory-pink bridge -> jet-black downward-hooked tip
    const upperBeakBaseGeo = makeTaperedTube([
        [0, 0.006 * S, 0.072 * S],
        [0, 0.002 * S, 0.132 * S],
        [0, -0.022 * S, 0.168 * S]
    ], [0.026 * S, 0.024 * S, 0.020 * S], 10, 10, { profile: 'd_trim', normalHint: [0, 1, 0] });
    headPivot.add(makeMesh('flamingo_beak_upper_base', upperBeakBaseGeo, matBeak));
    upperBeakBaseGeo.dispose();

    const upperBeakTipGeo = makeTaperedTube([
        [0, -0.018 * S, 0.162 * S],
        [0, -0.068 * S, 0.186 * S],
        [0, -0.118 * S, 0.178 * S]
    ], [0.021 * S, 0.016 * S, 0.005 * S], 10, 10, { profile: 'd_trim', normalHint: [0, 0, 1] });
    headPivot.add(makeMesh('flamingo_beak_upper_tip', upperBeakTipGeo, matPrimary));
    upperBeakTipGeo.dispose();

    // Articulated lower mandible (deeper box-shaped flamingo filter bill)
    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -0.016 * S, 0.072 * S], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 32] }
    }));
    const lowerBeakBaseGeo = makeTaperedTube([
        [0, 0, -0.005 * S],
        [0, -0.008 * S, 0.056 * S],
        [0, -0.032 * S, 0.088 * S]
    ], [0.023 * S, 0.024 * S, 0.020 * S], 8, 10, { profile: 'd_trim', normalHint: [0, -1, 0] });
    jawPivot.add(makeMesh('flamingo_beak_lower_base', lowerBeakBaseGeo, matBeak));
    lowerBeakBaseGeo.dispose();

    const lowerBeakTipGeo = makeTaperedTube([
        [0, -0.028 * S, 0.082 * S],
        [0, -0.070 * S, 0.102 * S],
        [0, -0.102 * S, 0.096 * S]
    ], [0.020 * S, 0.015 * S, 0.006 * S], 8, 10, { profile: 'd_trim', normalHint: [0, 0, -1] });
    jawPivot.add(makeMesh('flamingo_beak_lower_tip', lowerBeakTipGeo, matPrimary));
    lowerBeakTipGeo.dispose();

    // Optional decorative crown plumes + night-mode luminescent crest tip
    if (crestAndPlume) {
        const crestAngles = [
            { x: 0, rotY: 0, rotX: 0.42, len: 0.115 * S, w: 0.024 * S, mat: matCrimson },
            { x: 0.018 * S, rotY: 0.24, rotX: 0.50, len: 0.092 * S, w: 0.020 * S, mat: matBody },
            { x: -0.018 * S, rotY: -0.24, rotX: 0.50, len: 0.092 * S, w: 0.020 * S, mat: matBody }
        ];
        for (const [idx, c] of crestAngles.entries()) {
            const pGeo = makeFeatherGeo(c.len, c.w, 0.006 * S, { droop: 0.22, style: 'plume_phoenix' });
            const plume = makeMesh(`flamingo_crest_plume_${idx + 1}`, pGeo, c.mat);
            plume.position.set(c.x, 0.044 * S, 0.018 * S);
            plume.rotation.set(c.rotX, Math.PI + c.rotY, 0);
            headPivot.add(plume);
            pGeo.dispose();
        }
        const crestGem = makeMesh('flamingo_crest_beacon', makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)), matGlow, false);
        crestGem.position.set(0, 0.068 * S, 0.036 * S);
        headPivot.add(crestGem);
    }

    // 3-Stage Z-fold avian wings with coral coverts, crimson secondaries, and black primary flight feathers
    let wingChainL = null;
    let wingChainR = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body',
            wingType: 'avian',
            scale: S,
            scapulaPos: [sgn * L.chestRx * 0.78, L.chestRy * 0.28, L.halfL * 0.22],
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount
        });
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);
        buildAvianWingPlumage(chain, {
            primary: matPrimary,
            covert: matBody,
            secondary: matCrimson,
            tip: matPrimary,
            frame: matBody
        }, {
            scale: S,
            style: 'avian_organic',
            scapularCount: 4,
            secondaryCount: 7,
            primaryCount: 8,
            featherThickness: 0.010 * S
        });
        if (side === 'l') wingChainL = chain;
        else wingChainR = chain;
    }

    // Short drooping avian tail + layered tail fan feathers
    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matBody, {
        scale: S, style: 'terrestrial', name: 'flamingo_tail',
        length: L.tailLen, droopY: -0.075 * S, rBase: 0.056 * S, rMid: 0.034 * S, rTip: 0.014 * S,
        boneCount: 2, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_sway', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 20], y: [-25, 25] } });
    }
    const tailFanCount = crestAndPlume ? 5 : 3;
    for (let i = 0; i < tailFanCount; i++) {
        const frac = tailFanCount > 1 ? (i / (tailFanCount - 1)) * 2 - 1 : 0;
        const fGeo = makeFeatherGeo((0.155 - Math.abs(frac) * 0.025) * S, 0.032 * S, 0.007 * S, { droop: 0.26, style: 'avian_organic' });
        const fMesh = makeMesh(`flamingo_tail_feather_${i + 1}`, fGeo, Math.abs(frac) > 0.6 ? matCrimson : matBody);
        fMesh.position.set(frac * 0.024 * S, -0.006 * S, -0.02 * S);
        fMesh.rotation.set(-0.34, Math.PI + frac * 0.28, 0);
        tailRes.bones[0].add(fMesh);
        fGeo.dispose();
    }

    // Two articulated long stilt legs with backward-bending intertarsal joints & webbed 3-toed feet
    const rJoint = 0.021 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side}_pivot`, bodyPivot, [sgn * L.hipX, L.hipLocalY, L.hipLocalZ], {
            role: 'leg_hip', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 45], z: [-15, 15] }
        }));

        // Plump feathered thigh puff embedding leg cleanly into torso belly
        const thighGeo = makeLatheProfile([
            [0, 0.04 * S], [0.052 * S, 0.03 * S], [0.048 * S, -0.025 * S], [0.024 * S, -0.075 * S], [0, -0.082 * S]
        ], 12);
        legPivot.add(makeMesh(`flamingo_thigh_${side}`, thighGeo, matBody));
        thighGeo.dispose();

        // Upper slender tibiotarsus angling slightly backward to the avian intertarsal joint
        const jointLocal = [0, -L.upperLegLen, -0.042 * S];
        const upperLegGeo = makeTaperedTube([
            [0, -0.035 * S, 0],
            [0, -L.upperLegLen * 0.55, -0.022 * S],
            jointLocal
        ], [0.017 * S, 0.013 * S, 0.014 * S], 10, 8);
        legPivot.add(makeMesh(`flamingo_upper_leg_${side}`, upperLegGeo, matLegs));
        upperLegGeo.dispose();

        // Articulated lower leg (tarsometatarsus) pivoting at the iconic backward-bending ankle/heel knob
        const shinPivot = markNamedPart(mountPivotAtLocal(`shin_${side}_pivot`, legPivot, jointLocal, {
            role: 'leg_knee', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-15, 115] }
        }));
        const knobGeo = makeLatheProfile([
            [0, rJoint * 1.1], [rJoint * 0.92, rJoint * 0.55], [rJoint, 0], [rJoint * 0.86, -rJoint * 0.65], [0, -rJoint * 1.1]
        ], 12);
        shinPivot.add(makeMesh(`flamingo_ankle_knob_${side}`, knobGeo, matCrimson));
        knobGeo.dispose();

        const footAnchor = [0, -L.lowerLegLen, 0.042 * S];
        const lowerLegGeo = makeTaperedTube([
            [0, 0.008 * S, 0],
            [0, -L.lowerLegLen * 0.50, 0.022 * S],
            footAnchor
        ], [0.013 * S, 0.011 * S, 0.013 * S], 10, 8);
        shinPivot.add(makeMesh(`flamingo_lower_leg_${side}`, lowerLegGeo, matLegs));
        lowerLegGeo.dispose();

        // Asymmetric brass ornithology band + night beacon on left leg
        if (side === 'l') {
            const bandGeo = makeLatheProfile([
                [0.012 * S, 0.018 * S], [0.0165 * S, 0.016 * S], [0.0165 * S, -0.016 * S], [0.012 * S, -0.018 * S]
            ], 12);
            const band = makeMesh('flamingo_leg_band_l', bandGeo, matBand);
            band.position.set(0, -L.lowerLegLen * 0.64, 0.027 * S);
            band.rotation.x = 0.14;
            shinPivot.add(band);
            bandGeo.dispose();

            const pip = makeMesh('flamingo_band_beacon', makeFaceted(new THREE.OctahedronGeometry(0.008 * S, 0)), matGlow, false);
            pip.position.set(0.017 * S, -L.lowerLegLen * 0.64, 0.029 * S);
            shinPivot.add(pip);
        }

        // Webbed 3-toed flamingo foot planted flat on y = 0
        const footGroup = new THREE.Group();
        footGroup.name = `flamingo_foot_${side}`;
        footGroup.position.set(footAnchor[0], footAnchor[1], footAnchor[2]);
        shinPivot.add(footGroup);

        const toeAngles = [-0.42, 0, 0.42];
        const toeLens = [0.098 * S, 0.116 * S, 0.098 * S];
        for (const [ti, ang] of toeAngles.entries()) {
            const tLen = toeLens[ti];
            const tx = Math.sin(ang) * tLen;
            const tz = Math.cos(ang) * tLen;
            const toeGeo = makeTaperedTube([
                [0, 0.004 * S, 0],
                [tx * 0.55, -0.004 * S, tz * 0.55],
                [tx, -0.008 * S, tz]
            ], [0.010 * S, 0.0075 * S, 0.0045 * S], 6, 6);
            footGroup.add(makeMesh(`flamingo_toe_${side}_${ti + 1}`, toeGeo, matLegs));
            toeGeo.dispose();
        }
        // Small rear hallux spur
        const halluxGeo = makeTaperedTube([[0, 0.006 * S, -0.004 * S], [0, -0.004 * S, -0.032 * S]], [0.008 * S, 0.004 * S], 4, 6);
        footGroup.add(makeMesh(`flamingo_hallux_${side}`, halluxGeo, matLegs));
        halluxGeo.dispose();

        // Sculpted foot webbing membrane connecting the 3 forward toes
        const webPts = [
            [0, 0],
            [Math.sin(-0.42) * 0.092 * S, Math.cos(-0.42) * 0.092 * S],
            [Math.sin(-0.21) * 0.088 * S, Math.cos(-0.21) * 0.088 * S],
            [0, 0.108 * S],
            [Math.sin(0.21) * 0.088 * S, Math.cos(0.21) * 0.088 * S],
            [Math.sin(0.42) * 0.092 * S, Math.cos(0.42) * 0.092 * S]
        ];
        const webGeo = makeBeveledExtrude(webPts, 0.005 * S, 0.0015 * S, { axis: 'y', bevelSegments: 1 });
        const webMesh = makeMesh(`flamingo_web_${side}`, webGeo, matBeak);
        webMesh.position.set(0, -0.008 * S, 0);
        footGroup.add(webMesh);
        webGeo.dispose();
    }

    // Standard sockets
    addSocket('head_top', headPivot, [0, 0.062 * S, 0.025 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, -0.085 * S, 0.105 * S], [0, 0, 0], { accepts: ['vfx_breath', 'pickup'] });
    addSocket('back_mount', bodyOffset, [0, L.chestRy + 0.01 * S, -0.02 * S], [0, Math.PI, 0], { accepts: ['prop_small', 'vfx_status'] });

    // Analytical colliders (3 primitives)
    addAutoCollider(bodyOffset, { name: 'col_flamingo_torso', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });
    if (wingChainL) addAutoCollider(wingChainL.elbowPivot, { name: 'col_flamingo_wing_l', type: 'box', parentNode: wingChainL.elbowPivot, layer: 'creature' });
    if (wingChainR) addAutoCollider(wingChainR.elbowPivot, { name: 'col_flamingo_wing_r', type: 'box', parentNode: wingChainR.elbowPivot, layer: 'creature' });

    const totalWingSpan = (L.chestRx * 1.56 + (L.humerusLen + L.radiusLen + L.manusLen) * 2 * (0.35 + 0.65 * wingSpread));
    const totalLegLength = L.upperLegLen + L.lowerLegLen + L.footSoleH;

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: ({ alignShiftY }) => ({
            wingSpan: Number(totalWingSpan.toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            legLength: Number(totalLegLength.toFixed(4)),
            hipHeight: Number((L.bodyY + L.hipLocalY + alignShiftY).toFixed(4))
        })
    });
}