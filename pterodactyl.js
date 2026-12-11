// Asset: pterodactyl | Pack: dinosaur | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (02c_aquatic_flyer) | Rig: aquatic_flyer | Vinyl-Chibi Stylized Pterosaur
export const meta = {
    id: 'pterodactyl',
    name: 'Crested Pterodactyl',
    pack: 'dinosaur',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'aerial_mount', 'winged_predator'],
    sceneTags: ['dinosaur', 'pterodactyl', 'pterosaur', 'prehistoric', 'flyer', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cretaceous_ochre', options: ['cretaceous_ochre', 'volcanic_crimson', 'jungle_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 2.20, min: 1.75, max: 2.75, step: 0.10 },
        crestStyle: { type: 'select', group: 'structure', default: 'blade_crest', options: ['blade_crest', 'twin_fin', 'crown_horn'] },
        hasTailVane: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sky Sovereign', values: { colorway: 'cretaceous_ochre', accentColor: '', wingSpan: 2.20, crestStyle: 'blade_crest', hasTailVane: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Juvenile Glider', values: { colorway: 'jungle_emerald', accentColor: '', wingSpan: 1.75, crestStyle: 'blade_crest', hasTailVane: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Quetzal', values: { colorway: 'volcanic_crimson', accentColor: '', wingSpan: 2.75, crestStyle: 'crown_horn', hasTailVane: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Obsidian Nightwing', values: { colorway: 'volcanic_crimson', accentColor: '#FF9E2C', wingSpan: 2.30, crestStyle: 'twin_fin', hasTailVane: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Canopy Crestwing', values: { colorway: 'jungle_emerald', accentColor: '#00E5FF', wingSpan: 2.05, crestStyle: 'twin_fin', hasTailVane: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['tyrannosaurus_rex', 'triceratops', 'velociraptor', 'stegosaurus'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal, makeOffsetGroup,
        makeStrutBetween, makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeCurvedPatch,
        makeSmoothBlob, makeFaceted,
        createCreatureTorsoSpec, buildCreatureNeck, buildCreatureTail,
        makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        makeBackMountWingChain, makeSkinnedWingMembrane, makeSculptedPawOrHoof,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cretaceous_ochre', 'volcanic_crimson', 'jungle_emerald'], 'cretaceous_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpanRaw = clamp(options.wingSpan, 1.75, 2.75, 2.20);
    const crestStyle = pick(options.crestStyle, ['blade_crest', 'twin_fin', 'crown_horn'], 'blade_crest');
    const hasTailVane = options.hasTailVane !== undefined ? Boolean(options.hasTailVane) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan: wingSpanRaw, crestStyle, hasTailVane, nightMode, scale: S });

    const PALETTES = {
        cretaceous_ochre: { body: '#C46835', belly: '#F2D6A7', membrane: '#D98E54', beak: '#E6B34C', crest: '#A83232', glow: '#FF9E2C' },
        volcanic_crimson: { body: '#8C2D36', belly: '#DFB69C', membrane: '#B84A44', beak: '#463F48', crest: '#E06438', glow: '#FF3B6B' },
        jungle_emerald: { body: '#2F7D56', belly: '#D8E3B8', membrane: '#6EA864', beak: '#D9A74A', crest: '#1F5C6E', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.cretaceous_ochre;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfSpan = wingSpanRaw * 0.5 * S;
    const L = strictLayout({
        S,
        bodyLen: 0.86 * S,
        halfL: 0.43 * S,
        chestRx: 0.165 * S,
        chestRy: 0.185 * S,
        wingSpan: wingSpanRaw * S,
        humerusLen: halfSpan * 0.25,
        radiusLen: halfSpan * 0.34,
        manusLen: halfSpan * 0.41,
        neckH: 0.20 * S,
        neckFwd: 0.24 * S,
        headLen: 0.34 * S,
        craniumW: 0.175 * S,
        craniumH: 0.165 * S,
        beakLen: 0.38 * S,
        tailLen: (hasTailVane ? 0.62 : 0.26) * S,
        rShoulderBoss: 0.046 * S,
        rElbowBoss: 0.036 * S,
        rWristBoss: 0.030 * S
    });

    const matBody = makeMat('mat_ptero_body', 'organic_skin', { color: pal.body, roughness: 0.44, metalness: 0.04, microKind: 'scales' });
    const matBelly = makeMat('mat_ptero_belly', 'organic_skin', { color: pal.belly, roughness: 0.50, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matMembrane = makeMat('mat_ptero_membrane', 'cloth_accent', { color: pal.membrane, roughness: 0.68, metalness: 0.02, side: THREE.DoubleSide, microKind: 'hide_wrinkle' });
    const matBeak = makeMat('mat_ptero_beak', 'secondary_trim', { color: pal.beak, roughness: 0.34, metalness: 0.06, microKind: 'horn_bone' });
    const matCrest = makeMat('mat_ptero_crest', 'secondary_trim', { color: pal.crest, roughness: 0.38, metalness: 0.05, microKind: 'horn_bone' });
    const matClaw = makeMat('mat_ptero_claw', 'stone_mineral', { color: '#3B3430', roughness: 0.30, metalness: 0.08, microKind: 'horn_bone' });
    const matBrass = makeMat('mat_ptero_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_ptero_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cretaceous_ochre;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ptero_body) matByName.mat_ptero_body.color.set(p.body);
        if (matByName.mat_ptero_belly) matByName.mat_ptero_belly.color.set(p.belly);
        if (matByName.mat_ptero_membrane) matByName.mat_ptero_membrane.color.set(p.membrane);
        if (matByName.mat_ptero_beak) matByName.mat_ptero_beak.color.set(p.beak);
        if (matByName.mat_ptero_crest) matByName.mat_ptero_crest.color.set(p.crest);
        if (matByName.mat_ptero_glow) {
            matByName.mat_ptero_glow.color.set(g);
            setDayEmissive(matByName.mat_ptero_glow, g, 0.35);
            setNightEmissive(matByName.mat_ptero_glow, g, 1.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-30, 30] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.24, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.chestRx, L.chestRy, 0.74, 0.52, 0.025 * S, {
        dorsalRidge: 0.14, sternalKeel: 0.20, bellyFlat: 0.08
    });
    bodyOffset.add(markNamedPart(makeMesh('ptero_torso', torsoSpec.makeTorsoGeo(), matBody)));

    const sMid = torsoSpec.evalAtZ(0.02 * S);
    const bellyPatch = makeMesh(
        'ptero_belly_keel',
        makeCurvedPatch(sMid.rx * 1.24, L.bodyLen * 0.62, 0.012 * S, 1 / (sMid.rx * 0.96), 0, { oval: 0.88 }),
        matBelly
    );
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.008 * S, 0.02 * S);
    bodyOffset.add(bellyPatch);

    for (let i = 0; i < 5; i++) {
        const zPos = L.halfL * (0.58 - i * 0.28);
        const dorsalPt = torsoSpec.evalSurfaceAt(zPos, 0, -0.006 * S);
        const stud = makeMesh(
            `ptero_dorsal_ridge_${i}`,
            makeBeveledExtrude([[-0.032 * S, -0.010 * S], [0.024 * S, -0.010 * S], [0.002 * S, 0.036 * S]], 0.024 * S, 0.005 * S, { axis: 'x' }),
            matCrest
        );
        stud.position.set(dorsalPt[0], dorsalPt[1], dorsalPt[2]);
        bodyOffset.add(stud);
    }

    const neck = buildCreatureNeck(torsoSpec, bodyOffset, matBody, {
        scale: S, zNeck: L.halfL * 0.80, neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.54, rMid: 0.074 * S, rTip: 0.062 * S,
        craniumW: L.craniumW, craniumH: L.craniumH, boneCount: 3
    });
    markNamedPart(neck.neckPivot);
    for (const b of neck.bones) {
        registerJoint(b, { role: 'neck_bend', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-22, 22], y: [-30, 30], z: [-15, 15] } });
    }

    for (let i = 0; i < 3; i++) {
        const u = 0.24 + i * 0.26;
        const throat = neck.evalNeckSurfaceAt(u, Math.PI, 0.004 * S);
        const scute = makeMesh(`ptero_throat_scute_${i}`, makeRoundedBox(0.068 * S, 0.024 * S, 0.056 * S, 0.009 * S, 2), matBelly);
        scute.position.set(throat.localPos[0], throat.localPos[1], throat.localPos[2]);
        scute.rotation.x = throat.rotX;
        throat.bone.add(scute);

        const nape = neck.evalNeckAt(u, 0.006 * S);
        const napeFin = makeMesh(`ptero_nape_spine_${i}`, makeBeveledExtrude([[-0.024 * S, -0.008 * S], [0.018 * S, -0.008 * S], [-0.008 * S, 0.028 * S]], 0.016 * S, 0.004 * S, { axis: 'x' }), matCrest);
        napeFin.position.set(nape.localPos[0], nape.localPos[1], nape.localPos[2]);
        nape.bone.add(napeFin);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neck.tipBone, neck.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 28], y: [-45, 45], z: [-20, 20] }
    }));
    const headSpec = {
        headProfile: 'avian_raptor', headLen: L.headLen,
        craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: 0.095 * S, snoutH: 0.088 * S, snoutDrop: 0.016 * S,
        browRidge: 0.14, orbitIndent: 0.12
    };
    const headMesh = markNamedPart(makeMesh('ptero_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);
    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matBody, trim: matBeak, horn: matBeak, teeth: matClaw
    }, { archetypeRole: 'avian_raptor', irisColor: glowHex, pupilShape: 'slit', hasArticulatedJaw: true, jawOpenRatio: 0.18 });

    const upperBeak = makeMesh(
        'ptero_beak_upper',
        makeBeveledExtrude([
            [0.08 * S, -0.014 * S],
            [0.14 * S, 0.056 * S],
            [0.34 * S, 0.028 * S],
            [0.24 * S + L.beakLen, -0.012 * S],
            [0.18 * S, -0.022 * S]
        ], 0.064 * S, 0.012 * S, { axis: 'x', bevelSegments: 2 }),
        matBeak
    );
    upperBeak.position.set(0, -0.005 * S, 0);
    headPivot.add(upperBeak);

    const beakRidge = makeMesh(
        'ptero_beak_keel',
        makeTaperedTube([[0, 0.044 * S, 0.18 * S], [0, 0.016 * S, 0.42 * S], [0, -0.006 * S, 0.22 * S + L.beakLen]], [0.016 * S, 0.011 * S, 0.005 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0] }),
        matCrest
    );
    headPivot.add(beakRidge);

    const jawHost = face?.jawHost || face?.jawPivot || headPivot;
    const lowerBeak = makeMesh(
        'ptero_beak_lower',
        makeBeveledExtrude([
            [0.02 * S, -0.036 * S],
            [0.12 * S, -0.008 * S],
            [0.16 * S + L.beakLen * 0.88, -0.012 * S],
            [0.18 * S, -0.044 * S]
        ], 0.048 * S, 0.009 * S, { axis: 'x', bevelSegments: 2 }),
        matBeak
    );
    lowerBeak.position.set(0, -0.004 * S, 0.02 * S);
    jawHost.add(lowerBeak);

    const crestRoot = evalCreatureHeadPoint(headSpec, 0.16, 0, -0.022 * S);
    if (crestStyle === 'blade_crest') {
        const bladeMain = makeMesh(
            'ptero_crest_blade',
            makeBeveledExtrude([
                [0.10 * S, -0.02 * S],
                [0.16 * S, 0.05 * S],
                [-0.14 * S, 0.14 * S],
                [-0.44 * S, 0.24 * S],
                [-0.36 * S, 0.10 * S],
                [-0.08 * S, 0.01 * S]
            ], 0.036 * S, 0.010 * S, { axis: 'x', bevelSegments: 2 }),
            matCrest
        );
        bladeMain.position.set(0, crestRoot[1] - 0.02 * S, crestRoot[2]);
        headPivot.add(bladeMain);

        const bladeTrim = makeMesh(
            'ptero_crest_stripe',
            makeTaperedTube([[0, 0.04 * S, 0.08 * S], [0, 0.13 * S, -0.14 * S], [0, 0.22 * S, -0.40 * S]], [0.018 * S, 0.014 * S, 0.006 * S], 10, 6),
            matBeak
        );
        bladeTrim.position.set(0, crestRoot[1] - 0.02 * S, crestRoot[2]);
        headPivot.add(bladeTrim);
    } else if (crestStyle === 'twin_fin') {
        for (const sgn of [-1, 1]) {
            const fin = makeMesh(
                `ptero_crest_fin_${sgn > 0 ? 'l' : 'r'}`,
                makeBeveledExtrude([
                    [0.12 * S, -0.01 * S],
                    [0.06 * S, 0.14 * S],
                    [-0.24 * S, 0.26 * S],
                    [-0.30 * S, 0.12 * S],
                    [-0.06 * S, 0.01 * S]
                ], 0.022 * S, 0.006 * S, { axis: 'x', bevelSegments: 2 }),
                matCrest
            );
            fin.position.set(sgn * 0.026 * S, crestRoot[1] - 0.015 * S, crestRoot[2]);
            fin.rotation.z = -sgn * 0.22;
            headPivot.add(fin);
        }
        const nasalSail = makeMesh(
            'ptero_nasal_sail',
            makeBeveledExtrude([[0.12 * S, 0.01 * S], [0.22 * S, 0.14 * S], [0.36 * S, 0.02 * S]], 0.020 * S, 0.005 * S, { axis: 'x', bevelSegments: 2 }),
            matBeak
        );
        nasalSail.position.set(0, 0.025 * S, 0.02 * S);
        headPivot.add(nasalSail);
    } else {
        const crownCore = makeMesh(
            'ptero_crest_crown',
            makeBeveledExtrude([
                [0.10 * S, -0.02 * S],
                [0.14 * S, 0.10 * S],
                [-0.08 * S, 0.22 * S],
                [-0.36 * S, 0.28 * S],
                [-0.32 * S, 0.14 * S],
                [-0.10 * S, 0.02 * S]
            ], 0.052 * S, 0.012 * S, { axis: 'x', bevelSegments: 2 }),
            matCrest
        );
        crownCore.position.set(0, crestRoot[1] - 0.02 * S, crestRoot[2]);
        headPivot.add(crownCore);

        for (const sgn of [-1, 1]) {
            const horn = makeMesh(
                `ptero_brow_horn_${sgn > 0 ? 'l' : 'r'}`,
                makeTaperedTube([[sgn * 0.055 * S, 0.055 * S, 0.08 * S], [sgn * 0.10 * S, 0.10 * S, -0.02 * S], [sgn * 0.12 * S, 0.14 * S, -0.14 * S]], [0.020 * S, 0.014 * S, 0.005 * S], 10, 6),
                matBeak
            );
            headPivot.add(horn);
        }
    }

    const crestRing = makeMesh('ptero_crest_brass_ring', new THREE.TorusGeometry(0.032 * S, 0.007 * S, 8, 16), matBrass);
    crestRing.position.set(-0.018 * S, crestRoot[1] + 0.11 * S, crestRoot[2] - 0.20 * S);
    crestRing.rotation.set(0.35, 0.45, 0.20);
    headPivot.add(crestRing);

    for (const sgn of [-1, 1]) {
        const gem = makeMesh(`ptero_crest_gem_${sgn > 0 ? 'l' : 'r'}`, makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), matGlow, false);
        gem.position.set(sgn * 0.024 * S, crestRoot[1] + 0.055 * S, crestRoot[2] - 0.04 * S);
        headPivot.add(gem);
    }

    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapPt = torsoSpec.evalSurfaceAt(L.halfL * 0.46, sgn * (72 * Math.PI / 180), -0.015 * S);
        const flankPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.48, sgn * (102 * Math.PI / 180), -0.012 * S);

        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body',
            wingType: 'bat_dragon',
            scale: S,
            scapulaPos: scapPt,
            flankAnchorInHub: flankPt,
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount: 0.10
        });
        wingChains[side] = chain;
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);

        const shBoss = makeMesh(`ptero_shoulder_boss_${side}`, makeSmoothBlob(L.rShoulderBoss, { scaleX: 1.15, scaleY: 0.92, scaleZ: 1.10 }), matBody);
        chain.shoulderHost.add(shBoss);
        makeStrutBetween(`ptero_humerus_${side}`, [0, 0, 0], chain.humerusEndLocal, [0.036 * S, 0.026 * S], matBody, { parent: chain.shoulderHost, embed: 0.014 * S });

        if (side === 'l') {
            const bandPos = [chain.humerusEndLocal[0] * 0.52, chain.humerusEndLocal[1] * 0.52, chain.humerusEndLocal[2] * 0.52];
            const wingBand = makeMesh('ptero_scout_wing_band_l', makeRoundedBox(0.052 * S, 0.068 * S, 0.068 * S, 0.014 * S, 2), matBrass);
            wingBand.position.set(bandPos[0], bandPos[1], bandPos[2]);
            chain.shoulderHost.add(wingBand);
        }

        const elBoss = makeMesh(`ptero_elbow_boss_${side}`, makeSmoothBlob(L.rElbowBoss, { scaleX: 1.05, scaleY: 0.90, scaleZ: 1.05 }), matBody);
        chain.elbowHost.add(elBoss);
        makeStrutBetween(`ptero_radius_${side}`, [0, 0, 0], chain.radiusEndLocal, [0.028 * S, 0.020 * S], matBody, { parent: chain.elbowHost, embed: 0.012 * S });

        const wrBoss = makeMesh(`ptero_wrist_boss_${side}`, makeSmoothBlob(L.rWristBoss, { scaleX: 1.0, scaleY: 0.85, scaleZ: 1.12 }), matBody);
        chain.wristHost.add(wrBoss);
        makeStrutBetween(`ptero_manus_${side}`, [0, 0, 0], chain.manusEndLocal, [0.022 * S, 0.008 * S], matBody, { parent: chain.wristHost, embed: 0.010 * S });

        for (let fi = 0; fi < chain.fingerSparsInWrist.length; fi++) {
            const spar = chain.fingerSparsInWrist[fi];
            if (spar.isLeadingEdge) continue;
            makeStrutBetween(`ptero_finger_spar_${side}_${fi}`, spar.start, spar.end, [0.012 * S, 0.005 * S], matBeak, { parent: chain.wristHost, embed: 0.008 * S });
        }

        for (let ci = 0; ci < 3; ci++) {
            const spread = (ci - 1) * 0.018 * S;
            const claw = makeMesh(
                `ptero_wrist_claw_${side}_${ci}`,
                makeTaperedTube([
                    [spread, 0, 0.006 * S],
                    [spread + sgn * 0.006 * S, 0.010 * S, 0.048 * S],
                    [spread + sgn * 0.010 * S, -0.012 * S, 0.078 * S]
                ], [0.009 * S, 0.006 * S, 0.002 * S], 8, 5),
                matClaw
            );
            chain.wristHost.add(claw);
        }

        makeSkinnedWingMembrane(`ptero_wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matMembrane, {
            parent: bodyOffset,
            weightMode: 'span',
            scallopDepth: 0.22,
            camber: 0.032 * S,
            billow: 0.016 * S,
            segU: 10,
            segV: 6,
            receiveShadow: false
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hipPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.56, sgn * (132 * Math.PI / 180), -0.018 * S);
        const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side}_pivot`, bodyOffset, hipPt, {
            role: 'hind_leg', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-25, 25] }
        }));
        const legOff = makeOffsetGroup(legPivot, `leg_${side}_offset`, { rot: [0.85, 0, sgn * 0.14], pos: [0, 0, 0] });
        const thigh = makeMesh(
            `ptero_thigh_${side}`,
            makeTaperedTube([[0, 0.012 * S, 0], [sgn * 0.010 * S, -0.14 * S, -0.018 * S], [sgn * 0.006 * S, -0.26 * S, -0.008 * S]], [0.044 * S, 0.028 * S, 0.018 * S], 10, 7),
            matBody
        );
        legOff.add(thigh);

        const talon = makeSculptedPawOrHoof(`ptero_talon_${side}`, 'reptile_talon', {
            primary: matBody, claw: matClaw, pad: matBelly
        }, { scale: S * 0.58 });
        talon.position.set(sgn * 0.006 * S, -0.265 * S, -0.008 * S);
        talon.rotation.x = 0.55;
        legOff.add(talon);
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matBody, {
        scale: S, style: 'terrestrial', name: 'ptero_tail',
        length: L.tailLen, rMid: hasTailVane ? 0.024 * S : 0.032 * S, rTip: 0.010 * S,
        boneCount: hasTailVane ? 3 : 2, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_rudder', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 20], y: [-35, 35] } });
    }

    if (hasTailVane) {
        const vane = makeMesh(
            'ptero_tail_vane',
            makeBeveledExtrude([
                [0, 0.02 * S],
                [0.095 * S, -0.08 * S],
                [0, -0.21 * S],
                [-0.095 * S, -0.08 * S]
            ], 0.014 * S, 0.004 * S, { axis: 'y', bevelSegments: 2 }),
            matCrest
        );
        vane.position.set(0, 0, -0.01 * S);
        tailRes.tipBone.add(vane);

        const vaneGlow = makeMesh('ptero_tail_vane_core', makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), matGlow, false);
        vaneGlow.position.set(0, 0.006 * S, -0.08 * S);
        tailRes.tipBone.add(vaneGlow);
    }

    addSocket('head_top', headPivot, [0, 0.14 * S, 0.06 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.02 * S, 0.24 * S + L.beakLen], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('saddle_seat', bodyOffset, [0, sMid.topY + 0.018 * S, 0.04 * S], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider(bodyOffset, { name: 'col_ptero_body', type: 'capsule', axis: 'z', parentNode: bodyOffset, layer: 'creature' });
    addAutoCollider(wingChains.l.elbowPivot, { name: 'col_ptero_wing_l', type: 'box', parentNode: wingChains.l.elbowPivot, layer: 'creature' });
    addAutoCollider(wingChains.r.elbowPivot, { name: 'col_ptero_wing_r', type: 'box', parentNode: wingChains.r.elbowPivot, layer: 'creature' });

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
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}