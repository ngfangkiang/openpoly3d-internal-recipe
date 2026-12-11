// Asset: tropical_parrot | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 2C aquatic_flyer (Avian) | Rig: aquatic_flyer (3-Stage Z-Fold Feathered Wings + Skinned Neck & Tail)
// Vinyl Chibi Tropical Macaw with graduated tail plumes, hooked beak, and asymmetric explorer accents.

export const meta = {
    id: 'tropical_parrot',
    name: 'Tropical Macaw Parrot',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'shoulder_companion', 'tropical_wildlife'],
    sceneTags: ['parrot', 'macaw', 'bird', 'avian', 'tropical', 'flyer', 'vinyl_chibi'],
    region: ['tropical_island', 'pirate_cove', 'southeast_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'scarlet_macaw', options: ['scarlet_macaw', 'blue_gold_macaw', 'emerald_amazon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.66, max: 0.92, step: 0.04 },
        wingSpan: { type: 'number', group: 'proportion', default: 1.28, min: 1.04, max: 1.56, step: 0.08 },
        crestStyle: { type: 'select', group: 'structure', default: 'royal_plume', options: ['royal_plume', 'none', 'pirate_bandana'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Scarlet Macaw',
            values: { colorway: 'scarlet_macaw', accentColor: '', bodyLength: 0.78, wingSpan: 1.28, crestStyle: 'royal_plume', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Amazon',
            values: { colorway: 'emerald_amazon', accentColor: '', bodyLength: 0.66, wingSpan: 1.04, crestStyle: 'none', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Royal Gold Macaw',
            values: { colorway: 'blue_gold_macaw', accentColor: '', bodyLength: 0.92, wingSpan: 1.56, crestStyle: 'royal_plume', nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Moonlit Canopy Scout',
            values: { colorway: 'blue_gold_macaw', accentColor: '#00E5FF', bodyLength: 0.80, wingSpan: 1.32, crestStyle: 'royal_plume', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Buccaneer Macaw',
            values: { colorway: 'scarlet_macaw', accentColor: '#FF9E2C', bodyLength: 0.82, wingSpan: 1.36, crestStyle: 'pirate_bandana', nightMode: false, scale: 1.02 }
        }
    },
    relatedAssets: ['tropical_toucan', 'pirate_wooden_perch', 'golden_compass_medallion', 'jungle_palm_canopy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, buildCreatureNeck, makeCreatureHeadLoft, evalCreatureHeadPoint,
        buildCreatureFacialFeatures, makeBackMountWingChain, buildAvianWingPlumage, makeFeatherGeo,
        buildCreatureTail, makeCurvedPatch, makeTaperedTube, makeSmoothBlob, makeLatheProfile, makeFaceted,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['scarlet_macaw', 'blue_gold_macaw', 'emerald_amazon'], 'scarlet_macaw');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.66, 0.92, 0.78);
    const wingSpan = clamp(options.wingSpan, 1.04, 1.56, 1.28);
    const crestStyle = pick(options.crestStyle, ['royal_plume', 'none', 'pirate_bandana'], 'royal_plume');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, wingSpan, crestStyle, nightMode, scale: S });

    const PALETTES = {
        scarlet_macaw: {
            primary: '#D9383A', covert: '#F2B729', tip: '#2667C9', belly: '#B82934',
            face: '#FFF6E5', beak: '#EDE0C2', beakDark: '#363C47', cloth: '#2B3E5E',
            brass: '#D4A24C', glow: '#00E5FF', iris: '#F5C542'
        },
        blue_gold_macaw: {
            primary: '#1E74C7', covert: '#F5B82E', tip: '#184A8C', belly: '#F2B229',
            face: '#FFF6E5', beak: '#363C47', beakDark: '#262B34', cloth: '#B8323F',
            brass: '#D4A24C', glow: '#00E5FF', iris: '#FFE169'
        },
        emerald_amazon: {
            primary: '#358E49', covert: '#EBC83B', tip: '#245FB8', belly: '#4EA655',
            face: '#F7E39C', beak: '#DEC9A2', beakDark: '#47423B', cloth: '#C93B4B',
            brass: '#D4A24C', glow: '#FF9E2C', iris: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.scarlet_macaw;
    const glowHex = resolveHex(accentColor, pal.glow);

    const chestRxVal = 0.175 * S;
    const wingReachVal = Math.max(0.28 * S, wingSpan * 0.5 * S - chestRxVal * 0.82);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: chestRxVal,
        chestRy: 0.195 * S,
        neckH: 0.145 * S,
        neckFwd: 0.085 * S,
        headLen: 0.27 * S,
        craniumW: 0.195 * S,
        craniumH: 0.190 * S,
        snoutW: 0.105 * S,
        snoutH: 0.105 * S,
        wingSpan: wingSpan * S,
        humerusLen: wingReachVal * 0.34,
        radiusLen: wingReachVal * 0.36,
        manusLen: wingReachVal * 0.30,
        tailBaseLen: 0.22 * S,
        tailPlumeLen: 0.56 * S
    });

    const matPrimary = makeMat('mat_parrot_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.60, metalness: 0.02, aoMode: 'warm'
    });
    const matCovert = makeMat('mat_parrot_covert', 'secondary_trim', {
        color: pal.covert, roughness: 0.54, metalness: 0.03, aoMode: 'warm'
    });
    const matTip = makeMat('mat_parrot_tip', 'secondary_trim', {
        color: pal.tip, roughness: 0.50, metalness: 0.05, aoMode: 'cool'
    });
    const matBelly = makeMat('mat_parrot_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.64, metalness: 0.02, aoMode: 'warm'
    });
    const matFace = makeMat('mat_parrot_face', 'organic_skin', {
        color: pal.face, roughness: 0.44, metalness: 0.02, aoMode: 'warm'
    });
    const matBeak = makeMat('mat_parrot_beak', 'secondary_trim', {
        color: pal.beak, roughness: 0.28, metalness: 0.06, microKind: 'horn_bone'
    });
    const matBeakDark = makeMat('mat_parrot_beak_dark', 'secondary_trim', {
        color: pal.beakDark, roughness: 0.34, metalness: 0.08, microKind: 'horn_bone'
    });
    const matCloth = makeMat('mat_parrot_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matParchment = makeMat('mat_parrot_parchment', 'wood_natural', {
        color: '#EBD9B4', roughness: 0.88, metalness: 0.01, microKind: 'cork'
    });
    const matBrass = makeMat('mat_parrot_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.86
    });
    const matGlow = makeMat('mat_parrot_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.scarlet_macaw;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_parrot_primary) matByName.mat_parrot_primary.color.set(p.primary);
        if (matByName.mat_parrot_covert) matByName.mat_parrot_covert.color.set(p.covert);
        if (matByName.mat_parrot_tip) matByName.mat_parrot_tip.color.set(p.tip);
        if (matByName.mat_parrot_belly) matByName.mat_parrot_belly.color.set(p.belly);
        if (matByName.mat_parrot_face) matByName.mat_parrot_face.color.set(p.face);
        if (matByName.mat_parrot_beak) matByName.mat_parrot_beak.color.set(p.beak);
        if (matByName.mat_parrot_beak_dark) matByName.mat_parrot_beak_dark.color.set(p.beakDark);
        if (matByName.mat_parrot_cloth) matByName.mat_parrot_cloth.color.set(p.cloth);
        if (matByName.mat_parrot_brass) matByName.mat_parrot_brass.color.set(p.brass);
        if (matByName.mat_parrot_glow) {
            matByName.mat_parrot_glow.color.set(g);
            setDayEmissive(matByName.mat_parrot_glow, g, 0.25);
            setNightEmissive(matByName.mat_parrot_glow, g, 1.65);
        }
    });

    // Root + Pitched Avian Flight Body Offset
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-30, 30] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.24, 0, 0], [0, 0, 0], { isPreview: false });

    // Teardrop Keel Torso
    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.74, 0.54, 0.025 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.19, bellyFlat: 0.04
    });
    bodyOffset.add(markNamedPart(makeMesh('parrot_torso', torsoSpec.makeTorsoGeo(), matPrimary)));

    // Breast Contour Patch
    const sMid = torsoSpec.evalAtZ(L.halfL * 0.18);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.24, L.len * 0.52, 0.010 * S, 1 / (sMid.rx * 1.02), 0, { oval: 0.88 });
    const bellyMesh = makeMesh('parrot_breast_patch', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, L.halfL * 0.12);
    bodyOffset.add(bellyMesh);
    bellyGeo.dispose();

    // Layered Dorsal Mantle Feathers (Back-3/4 & Top-Down Detail)
    const mantleConfigs = [
        { z: L.halfL * 0.34, x: 0, len: 0.20 * S, w: 0.095 * S, mat: matCovert, yOff: 0.004 * S },
        { z: L.halfL * 0.12, x: 0.045 * S, len: 0.22 * S, w: 0.088 * S, mat: matTip, yOff: 0.008 * S },
        { z: L.halfL * 0.12, x: -0.045 * S, len: 0.22 * S, w: 0.088 * S, mat: matTip, yOff: 0.008 * S }
    ];
    for (const [idx, cfg] of mantleConfigs.entries()) {
        const sTop = torsoSpec.evalAtZ(cfg.z);
        const fGeo = makeFeatherGeo(cfg.len, cfg.w, 0.010 * S, { droop: 0.015 * S, style: 'avian_organic' });
        const fMesh = makeMesh(`parrot_mantle_${idx}`, fGeo, cfg.mat);
        fMesh.rotation.order = 'YXZ';
        fMesh.rotation.set(-0.08, Math.PI + (cfg.x * 0.9), 0);
        fMesh.position.set(cfg.x, sTop.topY + cfg.yOff, cfg.z);
        bodyOffset.add(fMesh);
        fGeo.dispose();
    }

    // Skinned Neck + Collar Ruff Plumage
    const neckRes = buildCreatureNeck(torsoSpec, bodyOffset, matPrimary, {
        scale: S,
        zNeck: L.halfL * 0.80,
        embedChest: 0.05 * S,
        embedHead: 0.03 * S,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.56,
        rMid: L.chestRy * 0.44,
        rTip: L.chestRy * 0.36,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        boneCount: 3,
        name: 'parrot_neck'
    });
    markNamedPart(neckRes.neckPivot);

    const ruffAngles = [Math.PI, Math.PI * 0.72, -Math.PI * 0.72, Math.PI * 0.42, -Math.PI * 0.42];
    for (const [idx, ang] of ruffAngles.entries()) {
        const pt = neckRes.evalNeckSurfaceAt(0.32, ang, -0.004 * S);
        const ruffGeo = makeFeatherGeo(0.085 * S, 0.046 * S, 0.008 * S, { droop: 0.010 * S, style: 'avian_organic' });
        const ruffMesh = makeMesh(`parrot_collar_ruff_${idx}`, ruffGeo, idx === 0 ? matCovert : matPrimary);
        ruffMesh.rotation.order = 'YXZ';
        ruffMesh.rotation.set(0.38, Math.PI + (Math.sin(ang) * 0.42), 0);
        ruffMesh.position.set(pt.localPos[0], pt.localPos[1], pt.localPos[2]);
        pt.bone.add(ruffMesh);
        ruffGeo.dispose();
    }

    // Head + Avian Facial Features + Sculpted Macaw Hooked Beak
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, neckRes.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));
    const headSpec = {
        headProfile: 'avian_raptor',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.045 * S,
        browRidge: 0.014 * S,
        cheekFullness: 0.16
    };
    const headMesh = markNamedPart(makeMesh('parrot_head', makeCreatureHeadLoft(headSpec), matPrimary));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matPrimary, primary: matPrimary, trim: matBeak, horn: matBeak, trimDark: matBeakDark
    }, {
        archetypeRole: 'avian_raptor', irisColor: pal.iris, pupilShape: 'round', hasArticulatedJaw: true
    });

    // Iconic Cream Macaw Cheek Patches
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cPt = evalCreatureHeadPoint(headSpec, 0.46, sgn * 84, -0.008 * S);
        const cheekGeo = makeSmoothBlob(0.044 * S, { scaleX: 0.42, scaleY: 0.88, scaleZ: 1.28, amp: 0.02, seed: sgn > 0 ? 11 : 12 });
        const cheekMesh = makeMesh(`parrot_cheek_patch_${side}`, cheekGeo, matFace);
        cheekMesh.position.set(cPt[0], cPt[1] - 0.008 * S, cPt[2] + 0.006 * S);
        headPivot.add(cheekMesh);
        cheekGeo.dispose();
    }

    // Bold Curved Macaw Upper Beak Culmen + Cere
    const beakBase = evalCreatureHeadPoint(headSpec, 0.72, 0, -0.010 * S);
    const beakGeo = makeTaperedTube([
        [0, beakBase[1] + 0.010 * S, beakBase[2] - 0.018 * S],
        [0, beakBase[1] + 0.014 * S, beakBase[2] + 0.056 * S],
        [0, beakBase[1] - 0.024 * S, beakBase[2] + 0.104 * S],
        [0, beakBase[1] - 0.082 * S, beakBase[2] + 0.094 * S]
    ], [0.042 * S, 0.036 * S, 0.022 * S, 0.006 * S], 12, 8, { profile: 'd_trim', aspect: 1.22, normalHint: [0, 1, 0] });
    headPivot.add(markNamedPart(makeMesh('parrot_hooked_beak', beakGeo, matBeak)));
    beakGeo.dispose();

    const cereGeo = makeSmoothBlob(0.032 * S, { scaleX: 1.15, scaleY: 0.56, scaleZ: 0.72, amp: 0.03, seed: 23 });
    const cereMesh = makeMesh('parrot_beak_cere', cereGeo, matFace);
    cereMesh.position.set(0, beakBase[1] + 0.020 * S, beakBase[2] + 0.004 * S);
    headPivot.add(cereMesh);
    cereGeo.dispose();

    // Structure Knob: Crest Plume vs Pirate Bandana vs None
    if (crestStyle === 'royal_plume') {
        const crownPlumes = [
            { u: 0.54, yaw: 0, pitch: 0.68, len: 0.135 * S, w: 0.042 * S, mat: matCovert },
            { u: 0.44, yaw: 0.16, pitch: 0.56, len: 0.155 * S, w: 0.046 * S, mat: matPrimary },
            { u: 0.44, yaw: -0.14, pitch: 0.52, len: 0.148 * S, w: 0.044 * S, mat: matPrimary },
            { u: 0.34, yaw: 0.08, pitch: 0.36, len: 0.165 * S, w: 0.048 * S, mat: matTip },
            { u: 0.26, yaw: -0.05, pitch: 0.22, len: 0.140 * S, w: 0.044 * S, mat: matCovert }
        ];
        for (const [idx, pl] of crownPlumes.entries()) {
            const pPt = evalCreatureHeadPoint(headSpec, pl.u, 0, -0.012 * S);
            const pGeo = makeFeatherGeo(pl.len, pl.w, 0.008 * S, { droop: -0.018 * S, style: 'avian_organic' });
            const pMesh = makeMesh(`parrot_crest_plume_${idx}`, pGeo, pl.mat);
            pMesh.rotation.order = 'YXZ';
            pMesh.rotation.set(-pl.pitch, Math.PI + pl.yaw, 0);
            pMesh.position.set(pPt[0], pPt[1], pPt[2]);
            headPivot.add(pMesh);
            pGeo.dispose();
        }
        const beadPt = evalCreatureHeadPoint(headSpec, 0.56, 0, 0.006 * S);
        const crestBead = makeMesh('parrot_crest_gem', makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), matGlow, false);
        crestBead.position.set(beadPt[0], beadPt[1], beadPt[2]);
        headPivot.add(crestBead);
    } else if (crestStyle === 'pirate_bandana') {
        const bandPts = [];
        for (let i = 0; i < 12; i++) {
            const aDeg = (i / 12) * 360 - 180;
            const uBand = 0.52 - Math.abs(aDeg) / 180 * 0.22;
            const pt = evalCreatureHeadPoint(headSpec, uBand, aDeg, 0.006 * S);
            bandPts.push([pt[0], pt[1] + 0.018 * S, pt[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.018 * S, 16, 8, { closed: true, profile: 'strap', aspect: 1.55 });
        headPivot.add(markNamedPart(makeMesh('parrot_bandana_wrap', bandGeo, matCloth)));
        bandGeo.dispose();

        const knotPt = evalCreatureHeadPoint(headSpec, 0.26, -135, 0.012 * S);
        const knotGeo = makeSmoothBlob(0.024 * S, { scaleX: 1.1, scaleY: 0.9, scaleZ: 1.0, amp: 0.05, seed: 41 });
        const knotMesh = makeMesh('parrot_bandana_knot', knotGeo, matCloth);
        knotMesh.position.set(knotPt[0], knotPt[1] + 0.014 * S, knotPt[2]);
        headPivot.add(knotMesh);
        knotGeo.dispose();

        for (const [idx, sOff] of [-0.016 * S, 0.014 * S].entries()) {
            const ribGeo = makeTaperedTube([
                [knotPt[0], knotPt[1] + 0.014 * S, knotPt[2]],
                [knotPt[0] - 0.045 * S + sOff, knotPt[1] - 0.012 * S, knotPt[2] - 0.068 * S],
                [knotPt[0] - 0.072 * S + sOff * 1.4, knotPt[1] - 0.042 * S, knotPt[2] - 0.135 * S]
            ], [0.012 * S, 0.016 * S, 0.010 * S], 8, 6, { profile: 'ribbon', aspect: 0.35 });
            headPivot.add(makeMesh(`parrot_bandana_tail_${idx}`, ribGeo, matCloth));
            ribGeo.dispose();
        }

        const pinPt = evalCreatureHeadPoint(headSpec, 0.56, 22, 0.014 * S);
        const pinMesh = makeMesh('parrot_bandana_pin', makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), matGlow, false);
        pinMesh.position.set(pinPt[0], pinPt[1] + 0.016 * S, pinPt[2]);
        headPivot.add(pinMesh);
    }

    // 3-Stage Z-Fold Feathered Avian Wings (Left = +X, Right = -X)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapulaPos = [sgn * L.chestRx * 0.82, L.chestRy * 0.42, L.halfL * 0.28];
        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body',
            wingType: 'avian',
            scale: S,
            scapulaPos,
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount: 0.08
        });
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);

        buildAvianWingPlumage(chain, {
            primary: matPrimary,
            covert: matCovert,
            tip: matTip,
            frame: matBelly
        }, {
            scale: S,
            style: 'avian_organic',
            scapularCount: 4,
            secondaryCount: 7,
            primaryCount: 8,
            chordScale: 1.08
        });

        addCollider({
            name: `col_wing_${side}`,
            type: 'box',
            parentNode: chain.elbowPivot,
            center: [sgn * L.radiusLen * 0.52, 0, -0.05 * S],
            halfExtents: [L.radiusLen * 0.85, 0.038 * S, 0.135 * S],
            rot: [0, sgn * -0.18, 0],
            layer: 'creature'
        });
    }

    // Skinned Tail Base + Graduated Macaw Tail Plumes
    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matPrimary, {
        scale: S,
        style: 'terrestrial',
        name: 'parrot_tail_base',
        length: L.tailBaseLen,
        rBase: L.chestRx * 0.48,
        rMid: L.chestRx * 0.30,
        rTip: 0.024 * S,
        droopY: -0.03 * S,
        boneCount: 3,
        bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_steer', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-30, 30] } });
    }

    const tailPlumes = [
        { yaw: 0, len: L.tailPlumeLen, w: 0.068 * S, y: 0.010 * S, mat: matPrimary },
        { yaw: 0.11, len: L.tailPlumeLen * 0.88, w: 0.062 * S, y: 0.002 * S, mat: matTip },
        { yaw: -0.11, len: L.tailPlumeLen * 0.88, w: 0.062 * S, y: 0.002 * S, mat: matTip },
        { yaw: 0.22, len: L.tailPlumeLen * 0.72, w: 0.056 * S, y: -0.006 * S, mat: matCovert },
        { yaw: -0.22, len: L.tailPlumeLen * 0.72, w: 0.056 * S, y: -0.006 * S, mat: matCovert }
    ];
    for (const [idx, tp] of tailPlumes.entries()) {
        const tpGeo = makeFeatherGeo(tp.len, tp.w, 0.009 * S, { droop: 0.022 * S, style: 'avian_organic' });
        const tpMesh = makeMesh(`parrot_tail_plume_${idx}`, tpGeo, tp.mat);
        tpMesh.rotation.order = 'YXZ';
        tpMesh.rotation.set(0.06, Math.PI + tp.yaw, 0);
        tpMesh.position.set(0, tp.y, 0.028 * S);
        tailRes.tipBone.add(tpMesh);
        tpGeo.dispose();
    }

    // Tucked Zygodactyl Feet + Asymmetric Left Leg Brass Explorer Band & Message Scroll
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const legPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.16, sgn * (146 * Math.PI / 180), -0.015 * S);
        const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side}_pivot`, bodyOffset, legPt, {
            role: 'tucked_leg', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-15, 15] }
        }));

        const thighGeo = makeSmoothBlob(0.044 * S, { scaleX: 0.85, scaleY: 1.15, scaleZ: 0.95, amp: 0.04, seed: sgn > 0 ? 51 : 52 });
        const thighMesh = makeMesh(`parrot_thigh_${side}`, thighGeo, matBelly);
        thighMesh.position.set(0, -0.020 * S, 0);
        legPivot.add(thighMesh);
        thighGeo.dispose();

        const tarsusGeo = makeTaperedTube([
            [0, -0.032 * S, 0],
            [0, -0.088 * S, -0.016 * S],
            [0, -0.104 * S, 0.008 * S]
        ], [0.018 * S, 0.014 * S, 0.015 * S], 8, 6);
        legPivot.add(makeMesh(`parrot_tarsus_${side}`, tarsusGeo, matBeakDark));
        tarsusGeo.dispose();

        const toeDirs = [
            { x: -0.014 * S, z: 0.050 * S },
            { x: 0.016 * S, z: 0.052 * S },
            { x: -0.014 * S, z: -0.044 * S },
            { x: 0.014 * S, z: -0.042 * S }
        ];
        for (const [tIdx, td] of toeDirs.entries()) {
            const toeGeo = makeTaperedTube([
                [0, -0.102 * S, 0.008 * S],
                [td.x * 0.7, -0.114 * S, 0.008 * S + td.z * 0.65],
                [td.x, -0.132 * S, 0.008 * S + td.z]
            ], [0.008 * S, 0.006 * S, 0.0025 * S], 6, 5);
            legPivot.add(makeMesh(`parrot_toe_${side}_${tIdx}`, toeGeo, matBeakDark));
            toeGeo.dispose();
        }

        if (side === 'l') {
            const bandPts = [];
            const rBand = 0.019 * S;
            for (let i = 0; i < 8; i++) {
                const a = (i / 8) * Math.PI * 2;
                bandPts.push([Math.cos(a) * rBand, -0.070 * S, -0.010 * S + Math.sin(a) * rBand]);
            }
            const bandGeo = makeTaperedTube(bandPts, 0.0055 * S, 10, 6, { closed: true });
            legPivot.add(markNamedPart(makeMesh('parrot_explorer_ring_l', bandGeo, matBrass)));
            bandGeo.dispose();

            const ringStud = makeMesh('parrot_ring_stud_l', makeFaceted(new THREE.OctahedronGeometry(0.0085 * S, 0)), matGlow, false);
            ringStud.position.set(rBand + 0.004 * S, -0.070 * S, -0.010 * S);
            legPivot.add(ringStud);

            if (crestStyle === 'pirate_bandana') {
                const scrollGeo = makeLatheProfile([
                    [0, -0.032 * S], [0.010 * S, -0.032 * S], [0.010 * S, 0.032 * S], [0, 0.032 * S]
                ], 10);
                const scrollMesh = makeMesh('parrot_message_scroll_l', scrollGeo, matParchment);
                scrollMesh.rotation.x = Math.PI * 0.5;
                scrollMesh.position.set(rBand + 0.012 * S, -0.070 * S, -0.010 * S);
                legPivot.add(scrollMesh);
                scrollGeo.dispose();
            }
        }
    }

    // Standard Sockets & Primary Torso Collider
    addSocket('head_top', headPivot, [0, L.craniumH * 0.56, L.headLen * 0.14], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.03 * S, L.headLen * 0.78], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(bodyOffset, { name: 'col_parrot_body', type: 'capsule', axis: 'z', parentNode: bodyOffset, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(L.wingSpan.toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            tailLength: Number((L.tailBaseLen + L.tailPlumeLen).toFixed(4))
        }
    });
}