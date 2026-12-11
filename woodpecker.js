// Asset: woodpecker | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2C aquatic_flyer) | Rig: aquatic_flyer | Pivot: center
// Vinyl-Chibi Woodland Woodpecker with 3-stage Z-fold plumage, chisel beak, wedge tail & asymmetric ranger leg-band.

export const meta = {
    id: 'woodpecker',
    name: 'Woodland Woodpecker',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 0.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'perching_bird', 'woodland_scout'],
    sceneTags: ['bird', 'woodpecker', 'avian', 'forest', 'wildlife', 'flyer', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pileated_crimson', options: ['pileated_crimson', 'spotted_pied', 'emerald_yaffle'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 1.25, min: 0.95, max: 1.55, step: 0.15 },
        foldAmount: { type: 'number', group: 'state', default: 0.18, min: 0.0, max: 0.85, step: 0.05 },
        crestStyle: { type: 'select', group: 'structure', default: 'swept_plume', options: ['swept_plume', 'royal_tuft', 'sleek_cap'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pileated Glider', values: { colorway: 'pileated_crimson', accentColor: '', wingSpan: 1.25, foldAmount: 0.18, crestStyle: 'swept_plume', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Spotted Dart', values: { colorway: 'spotted_pied', accentColor: '', wingSpan: 0.95, foldAmount: 0.65, crestStyle: 'sleek_cap', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Royal Canopy Scout', values: { colorway: 'pileated_crimson', accentColor: '', wingSpan: 1.55, foldAmount: 0.08, crestStyle: 'royal_tuft', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Moonlit Yaffle', values: { colorway: 'emerald_yaffle', accentColor: '#00E5FF', wingSpan: 1.25, foldAmount: 0.22, crestStyle: 'royal_tuft', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Swooping Tuck', values: { colorway: 'emerald_yaffle', accentColor: '#FF9E2C', wingSpan: 1.40, foldAmount: 0.78, crestStyle: 'swept_plume', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['woodland_owl', 'forest_red_fox', 'acorn_squirrel', 'hollow_oak_stump'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, buildCreatureNeck, buildCreatureTail,
        makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        makeBackMountWingChain, buildAvianWingPlumage, makeFeatherGeo,
        makeTaperedTube, makeCurvedPatch, makeLatheProfile, makeFaceted,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pileated_crimson', 'spotted_pied', 'emerald_yaffle'], 'pileated_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpanKnob = clamp(options.wingSpan, 0.95, 1.55, 1.25);
    const foldAmount = clamp(options.foldAmount, 0.0, 0.85, 0.18);
    const crestStyle = pick(options.crestStyle, ['swept_plume', 'royal_tuft', 'sleek_cap'], 'swept_plume');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan: wingSpanKnob, foldAmount, crestStyle, nightMode, scale: S });

    const PALETTES = {
        pileated_crimson: {
            body: '#262A30', belly: '#F5EFE4', covert: '#3E454F', crest: '#C93B4B',
            tip: '#F0E8DA', beak: '#585E68', feet: '#4B4F56', iris: '#E6A835', glow: '#FF9E2C'
        },
        spotted_pied: {
            body: '#2B3240', belly: '#FFF6E5', covert: '#4B5668', crest: '#D93848',
            tip: '#FFF6E5', beak: '#525964', feet: '#565D66', iris: '#D47B38', glow: '#FF3B6B'
        },
        emerald_yaffle: {
            body: '#3B8C5A', belly: '#F2E5B8', covert: '#2E6F40', crest: '#C93B4B',
            tip: '#253D2C', beak: '#6E685C', feet: '#5E6659', iris: '#E2C258', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.pileated_crimson;
    const crestHex = resolveHex(accentColor, pal.crest);
    const glowHex = resolveHex(accentColor, pal.glow);

    const wingHalf = wingSpanKnob * 0.5 * S;
    const L = strictLayout({
        S,
        len: 0.56 * S,
        halfL: 0.28 * S,
        chestRx: 0.135 * S,
        chestRy: 0.155 * S,
        neckH: 0.115 * S,
        neckFwd: 0.088 * S,
        headLen: 0.22 * S,
        craniumW: 0.155 * S,
        craniumH: 0.148 * S,
        beakLen: 0.175 * S,
        wingSpan: wingSpanKnob * S,
        humerusLen: wingHalf * 0.27,
        radiusLen: wingHalf * 0.35,
        manusLen: wingHalf * 0.38,
        tailBaseLen: 0.19 * S,
        tailFeatherLen: 0.27 * S
    });

    const matBody = makeMat('mat_wp_body', 'organic_skin', { color: pal.body, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold' });
    const matBelly = makeMat('mat_wp_belly', 'organic_skin', { color: pal.belly, roughness: 0.78, metalness: 0.02 });
    const matCovert = makeMat('mat_wp_covert', 'secondary_trim', { color: pal.covert, roughness: 0.62, metalness: 0.04, microKind: 'cloth_fold' });
    const matCrest = makeMat('mat_wp_crest', 'cloth_accent', { color: crestHex, roughness: 0.56, metalness: 0.04 });
    const matTip = makeMat('mat_wp_tip', 'secondary_trim', { color: pal.tip, roughness: 0.58, metalness: 0.04 });
    const matBeak = makeMat('mat_wp_beak', 'primary_surface', { color: pal.beak, roughness: 0.34, metalness: 0.08, microKind: 'horn_bone' });
    const matFeet = makeMat('mat_wp_feet', 'secondary_trim', { color: pal.feet, roughness: 0.66, metalness: 0.03, microKind: 'scales' });
    const matBrass = makeMat('mat_wp_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_wp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pileated_crimson;
        const cHex = rHex(applied.accentColor, p.crest);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wp_body) matByName.mat_wp_body.color.set(p.body);
        if (matByName.mat_wp_belly) matByName.mat_wp_belly.color.set(p.belly);
        if (matByName.mat_wp_covert) matByName.mat_wp_covert.color.set(p.covert);
        if (matByName.mat_wp_crest) matByName.mat_wp_crest.color.set(cHex);
        if (matByName.mat_wp_tip) matByName.mat_wp_tip.color.set(p.tip);
        if (matByName.mat_wp_beak) matByName.mat_wp_beak.color.set(p.beak);
        if (matByName.mat_wp_feet) matByName.mat_wp_feet.color.set(p.feet);
        if (matByName.mat_wp_glow) {
            matByName.mat_wp_glow.color.set(gHex);
            setDayEmissive(matByName.mat_wp_glow, gHex, 0.25);
            setNightEmissive(matByName.mat_wp_glow, gHex, 1.65);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-25, 25] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.24, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.75, 0.54, 0.024 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.19
    });
    bodyOffset.add(markNamedPart(makeMesh('woodpecker_torso', torsoSpec.makeTorsoGeo(), matBody)));

    const sMid = torsoSpec.evalAtZ(0.02 * S);
    const bellyBib = makeMesh(
        'woodpecker_belly_bib',
        makeCurvedPatch(sMid.rx * 1.48, L.len * 0.62, 0.008 * S, 1 / (sMid.rx * 1.02), 0, { oval: 0.88 }),
        matBelly
    );
    bellyBib.rotation.x = Math.PI * 0.5;
    bellyBib.position.set(0, sMid.botY + 0.004 * S, 0.025 * S);
    bodyOffset.add(bellyBib);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pFwd = torsoSpec.evalSurfaceAt(L.halfL * 0.62, sgn * (68 * Math.PI / 180), 0.003 * S);
        const pMid = torsoSpec.evalSurfaceAt(0.02 * S, sgn * (58 * Math.PI / 180), 0.004 * S);
        const pRear = torsoSpec.evalSurfaceAt(-L.halfL * 0.45, sgn * (50 * Math.PI / 180), 0.003 * S);
        const stripe = makeMesh(
            `woodpecker_back_stripe_${side}`,
            makeTaperedTube([pFwd, pMid, pRear], [0.011 * S, 0.015 * S, 0.008 * S], 10, 6, {
                profile: 'd_trim', normalHint: [sgn * 0.8, 0.6, 0]
            }),
            matBelly
        );
        bodyOffset.add(stripe);
    }

    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.62);
    const ventPatch = makeMesh(
        'woodpecker_undertail_covert',
        makeCurvedPatch(sRear.rx * 1.05, L.len * 0.24, 0.007 * S, 1 / (sRear.rx * 0.95), 0, { oval: 0.92 }),
        matCrest
    );
    ventPatch.rotation.x = Math.PI * 0.52;
    ventPatch.position.set(0, sRear.botY + 0.003 * S, -L.halfL * 0.60);
    bodyOffset.add(ventPatch);

    const neckRes = buildCreatureNeck(torsoSpec, bodyOffset, matBody, {
        scale: S, zNeck: L.halfL * 0.80, embedChest: 0.045 * S, embedHead: 0.025 * S,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: Math.max(L.chestRy * 0.50, 0.078 * S), rMid: 0.064 * S, rTip: 0.056 * S,
        craniumW: L.craniumW, craniumH: L.craniumH, boneCount: 3, name: 'woodpecker_neck'
    });
    if (neckRes) {
        markNamedPart(neckRes.neckPivot);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const n0 = neckRes.evalNeckSurfaceAt(0.18, sgn * Math.PI * 0.48, 0.002 * S);
            const n1 = neckRes.evalNeckSurfaceAt(0.55, sgn * Math.PI * 0.48, 0.002 * S);
            const n2 = neckRes.evalNeckSurfaceAt(0.88, sgn * Math.PI * 0.48, 0.002 * S);
            const neckStripe = makeMesh(
                `woodpecker_neck_stripe_${side}`,
                makeTaperedTube([n0.inPivotPos, n1.inPivotPos, n2.inPivotPos], [0.011 * S, 0.012 * S, 0.010 * S], 8, 6, {
                    profile: 'd_trim', normalHint: [sgn, 0.15, 0.1]
                }),
                matBelly
            );
            neckRes.neckPivot.add(neckStripe);
        }
        const t0 = neckRes.evalNeckSurfaceAt(0.15, Math.PI, 0.003 * S);
        const t1 = neckRes.evalNeckSurfaceAt(0.52, Math.PI, 0.003 * S);
        const t2 = neckRes.evalNeckSurfaceAt(0.84, Math.PI, 0.002 * S);
        const throatBib = makeMesh(
            'woodpecker_throat_bib',
            makeTaperedTube([t0.inPivotPos, t1.inPivotPos, t2.inPivotPos], [0.028 * S, 0.024 * S, 0.018 * S], 8, 6, {
                profile: 'd_trim', normalHint: [0, -0.45, 0.88]
            }),
            matBelly
        );
        neckRes.neckPivot.add(throatBib);
    }

    const headParent = neckRes ? neckRes.tipBone : bodyOffset;
    const headAnchor = neckRes ? neckRes.headAnchorLocal : [0, L.chestRy * 0.42, L.halfL * 0.92];
    const headPivot = markNamedPart(makeBonePivot('head_pivot', headParent, headAnchor, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 25], y: [-45, 45], z: [-20, 20] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_offset', [0.20, 0, 0], [0, 0, 0], { isPreview: false });

    const headSpec = {
        headProfile: 'avian_raptor', headLen: L.headLen,
        craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: 0.072 * S, snoutH: 0.068 * S, snoutDrop: 0.004 * S
    };
    const headMesh = markNamedPart(makeMesh('woodpecker_head', makeCreatureHeadLoft(headSpec), matBody));
    headOffset.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headOffset, {
        skin: matBody, trim: matBelly, horn: matBeak
    }, {
        archetypeRole: 'avian_raptor', irisColor: pal.iris, eyeRadius: 0.024 * S, hasArticulatedJaw: true
    });

    const beakBasePt = evalCreatureHeadPoint(headSpec, 0.78, 0, -0.016 * S);
    const upperBeakGeo = makeFaceted(makeLatheProfile([
        [0, 0],
        [0.026 * S, 0.012 * S],
        [0.021 * S, L.beakLen * 0.36],
        [0.012 * S, L.beakLen * 0.76],
        [0.003 * S, L.beakLen],
        [0, L.beakLen]
    ], 6, [0.76, 1.0, 1.08]));
    const upperBeak = markNamedPart(makeMesh('woodpecker_beak_upper', upperBeakGeo, matBeak));
    upperBeak.rotation.x = Math.PI * 0.5;
    upperBeak.position.set(0, beakBasePt[1] - 0.018 * S, beakBasePt[2] - 0.014 * S);
    headOffset.add(upperBeak);

    const jawTarget = face?.jawHost || face?.jawPivot || headOffset;
    const lowerBeakGeo = makeFaceted(makeLatheProfile([
        [0, 0],
        [0.020 * S, 0.010 * S],
        [0.014 * S, L.beakLen * 0.42],
        [0.007 * S, L.beakLen * 0.78],
        [0.002 * S, L.beakLen * 0.92],
        [0, L.beakLen * 0.92]
    ], 6, [0.70, 1.0, 0.84]));
    const lowerBeak = makeMesh('woodpecker_beak_lower', lowerBeakGeo, matBeak);
    lowerBeak.rotation.x = Math.PI * 0.5 + 0.04;
    if (face?.jawHost || face?.jawPivot) {
        lowerBeak.position.set(0, -0.014 * S, L.headLen * 0.48);
    } else {
        lowerBeak.position.set(0, beakBasePt[1] - 0.038 * S, beakBasePt[2] - 0.016 * S);
    }
    jawTarget.add(lowerBeak);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheek0 = evalCreatureHeadPoint(headSpec, 0.74, sgn * 102, 0.002 * S);
        const cheek1 = evalCreatureHeadPoint(headSpec, 0.46, sgn * 106, 0.003 * S);
        const cheek2 = evalCreatureHeadPoint(headSpec, 0.16, sgn * 96, 0.002 * S);
        const malar = makeMesh(
            `woodpecker_cheek_stripe_${side}`,
            makeTaperedTube([cheek0, cheek1, cheek2], [0.008 * S, 0.014 * S, 0.011 * S], 8, 6, {
                profile: 'd_trim', normalHint: [sgn, -0.15, 0.1]
            }),
            matBelly
        );
        headOffset.add(malar);

        const bristlePt = evalCreatureHeadPoint(headSpec, 0.80, sgn * 48, 0.001 * S);
        const bristle = makeMesh(
            `woodpecker_nasal_tuft_${side}`,
            makeFeatherGeo(0.036 * S, 0.014 * S, 0.006 * S, { segL: 4, ringPts: 6, side, droop: 0.004 * S }),
            matBelly
        );
        bristle.position.set(bristlePt[0], bristlePt[1] - 0.006 * S, bristlePt[2] - 0.008 * S);
        bristle.rotation.set(-0.08, sgn * 0.18, 0);
        headOffset.add(bristle);
    }

    const crownPt = evalCreatureHeadPoint(headSpec, 0.46, 0, -0.006 * S);
    const crownCap = makeMesh(
        'woodpecker_crown_cap',
        makeCurvedPatch(L.craniumW * 0.62, L.headLen * 0.56, 0.010 * S, 1 / (L.craniumW * 0.48), 0, { oval: 0.90 }),
        matCrest
    );
    crownCap.rotation.x = -Math.PI * 0.5;
    crownCap.position.set(0, crownPt[1] + 0.004 * S, crownPt[2] - 0.010 * S);
    headOffset.add(crownCap);

    if (crestStyle === 'swept_plume' || crestStyle === 'royal_tuft') {
        const plumeSpecs = crestStyle === 'royal_tuft'
            ? [
                { u: 0.62, xOff: 0, len: 0.125 * S, w: 0.034 * S, pitch: 0.68, yaw: 0 },
                { u: 0.44, xOff: 0, len: 0.165 * S, w: 0.042 * S, pitch: 0.52, yaw: 0 },
                { u: 0.30, xOff: 0.016 * S, len: 0.138 * S, w: 0.032 * S, pitch: 0.40, yaw: 0.18 },
                { u: 0.30, xOff: -0.016 * S, len: 0.138 * S, w: 0.032 * S, pitch: 0.40, yaw: -0.18 },
                { u: 0.18, xOff: 0, len: 0.115 * S, w: 0.036 * S, pitch: 0.24, yaw: 0 }
            ]
            : [
                { u: 0.56, xOff: 0, len: 0.105 * S, w: 0.032 * S, pitch: 0.54, yaw: 0 },
                { u: 0.36, xOff: 0, len: 0.135 * S, w: 0.038 * S, pitch: 0.38, yaw: 0 },
                { u: 0.22, xOff: 0.012 * S, len: 0.102 * S, w: 0.028 * S, pitch: 0.26, yaw: 0.14 },
                { u: 0.22, xOff: -0.012 * S, len: 0.102 * S, w: 0.028 * S, pitch: 0.26, yaw: -0.14 }
            ];
        for (const [idx, ps] of plumeSpecs.entries()) {
            const anchor = evalCreatureHeadPoint(headSpec, ps.u, 0, -0.010 * S);
            const plume = makeMesh(
                `woodpecker_crest_plume_${idx}`,
                makeFeatherGeo(ps.len, ps.w, 0.010 * S, { segL: 5, ringPts: 6, droop: 0.014 * S, tipSharpness: 0.88 }),
                matCrest
            );
            plume.position.set(anchor[0] + ps.xOff, anchor[1], anchor[2]);
            plume.rotation.set(ps.pitch, Math.PI + ps.yaw, 0);
            headOffset.add(plume);
        }
        if (crestStyle === 'royal_tuft') {
            const tipAnchor = evalCreatureHeadPoint(headSpec, 0.44, 0, 0.008 * S);
            const dewGem = makeMesh('woodpecker_crest_dew_gem', makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)), matGlow, false);
            dewGem.position.set(tipAnchor[0], tipAnchor[1] + 0.078 * S, tipAnchor[2] - 0.118 * S);
            headOffset.add(dewGem);
        }
    }

    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapulaPos = [sgn * (L.chestRx * 0.78), L.chestRy * 0.26, L.halfL * 0.24];
        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body',
            wingType: 'avian',
            scale: S,
            scapulaPos,
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount
        });
        wingChains[side] = chain;
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);

        buildAvianWingPlumage(chain, {
            primary: matBody,
            covert: matCovert,
            tip: matTip,
            frame: matBody
        }, {
            scale: S,
            style: 'avian_organic',
            scapularCount: 4,
            secondaryCount: 6,
            primaryCount: 7,
            chordScale: 0.92
        });

        const barPatch = makeMesh(
            `woodpecker_wing_bar_${side}`,
            makeFeatherGeo(L.radiusLen * 0.82, 0.042 * S, 0.010 * S, { segL: 4, ringPts: 6, side }),
            matBelly
        );
        barPatch.position.set(sgn * L.radiusLen * 0.22, 0.018 * S, -0.042 * S);
        barPatch.rotation.set(0.06, sgn * (Math.PI * 0.46), 0);
        chain.elbowHost.add(barPatch);

        addCollider({
            name: `col_woodpecker_wing_${side}`,
            type: 'box',
            parentNode: chain.elbowPivot,
            center: [sgn * (L.radiusLen * 0.55), 0, -0.06 * S],
            halfExtents: [L.radiusLen * 0.72, 0.045 * S, 0.13 * S],
            rot: [0, sgn * 0.12, 0],
            layer: 'creature'
        });
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matBody, {
        scale: S, style: 'terrestrial', name: 'woodpecker_tail_base',
        zAttach: -L.halfL * 0.76, length: L.tailBaseLen,
        rBase: 0.062 * S, rMid: 0.044 * S, rTip: 0.024 * S,
        boneCount: 3, bonePrefix: 'tail'
    });
    if (tailRes) {
        markNamedPart(tailRes.tailPivot);
        for (const b of tailRes.bones) {
            registerJoint(b, { role: 'tail_steer', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-22, 22] } });
        }
        const rectrices = [
            { yaw: -0.26, len: L.tailFeatherLen * 0.76, w: 0.044 * S, yOff: -0.004 * S, mat: matTip },
            { yaw: -0.13, len: L.tailFeatherLen * 0.90, w: 0.048 * S, yOff: -0.002 * S, mat: matCovert },
            { yaw: 0, len: L.tailFeatherLen, w: 0.052 * S, yOff: 0, mat: matBody },
            { yaw: 0.13, len: L.tailFeatherLen * 0.90, w: 0.048 * S, yOff: -0.002 * S, mat: matCovert },
            { yaw: 0.26, len: L.tailFeatherLen * 0.76, w: 0.044 * S, yOff: -0.004 * S, mat: matTip }
        ];
        for (const [idx, rf] of rectrices.entries()) {
            const fMesh = makeMesh(
                `woodpecker_tail_rectrix_${idx}`,
                makeFeatherGeo(rf.len, rf.w, 0.009 * S, { segL: 5, ringPts: 6, droop: 0.012 * S, tipSharpness: 0.94 }),
                rf.mat
            );
            fMesh.position.set(0, rf.yOff, 0.028 * S);
            fMesh.rotation.set(-0.08, Math.PI + rf.yaw, 0);
            tailRes.tipBone.add(fMesh);
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side}_pivot`, bodyOffset, [sgn * 0.062 * S, -L.chestRy * 0.74, -L.halfL * 0.14], {
            role: 'tucked_leg', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-15, 15] }
        }));
        const thigh = makeMesh(
            `woodpecker_thigh_${side}`,
            makeTaperedTube([[0, 0.020 * S, 0], [sgn * 0.006 * S, -0.048 * S, -0.018 * S]], [0.026 * S, 0.016 * S], 6, 6),
            matBody
        );
        legPivot.add(thigh);

        const tarsus = makeMesh(
            `woodpecker_tarsus_${side}`,
            makeTaperedTube([[sgn * 0.006 * S, -0.040 * S, -0.016 * S], [sgn * 0.008 * S, -0.095 * S, -0.046 * S]], [0.011 * S, 0.009 * S], 6, 6),
            matFeet
        );
        legPivot.add(tarsus);

        const toeDirs = [
            { dz: 0.048 * S, dx: -0.012 * S, dy: -0.014 * S },
            { dz: 0.052 * S, dx: 0.012 * S, dy: -0.016 * S },
            { dz: -0.042 * S, dx: -0.010 * S, dy: -0.012 * S },
            { dz: -0.038 * S, dx: 0.010 * S, dy: -0.012 * S }
        ];
        for (const [tIdx, td] of toeDirs.entries()) {
            const toeStart = [sgn * 0.008 * S, -0.092 * S, -0.045 * S];
            const toeMid = [toeStart[0] + td.dx * 0.6, toeStart[1] + td.dy * 0.4, toeStart[2] + td.dz * 0.6];
            const toeTip = [toeStart[0] + td.dx, toeStart[1] + td.dy, toeStart[2] + td.dz];
            const toeMesh = makeMesh(
                `woodpecker_toe_${side}_${tIdx}`,
                makeTaperedTube([toeStart, toeMid, toeTip], [0.006 * S, 0.005 * S, 0.002 * S], 6, 5),
                matFeet
            );
            legPivot.add(toeMesh);
        }

        if (side === 'l') {
            const bandGeo = makeLatheProfile([
                [0.010 * S, -0.011 * S],
                [0.015 * S, -0.009 * S],
                [0.015 * S, 0.009 * S],
                [0.010 * S, 0.011 * S]
            ], 10);
            const legBand = makeMesh('woodpecker_ranger_band_l', bandGeo, matBrass);
            legBand.position.set(0.007 * S, -0.072 * S, -0.034 * S);
            legBand.rotation.x = 0.45;
            legPivot.add(legBand);

            const charm = makeMesh('woodpecker_ranger_charm_l', makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)), matGlow, false);
            charm.position.set(0.022 * S, -0.078 * S, -0.028 * S);
            legPivot.add(charm);
        }
    }

    addSocket('head_top', headOffset, [0, L.craniumH * 0.56, 0.02 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headOffset, [0, -0.012 * S, L.headLen * 1.16], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(bodyPivot, { name: 'col_woodpecker_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'creature' });

    const foldedWidth = L.chestRx * 2 + (1 - foldAmount) * L.wingSpan * 0.72 + foldAmount * 0.14 * S;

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
            foldedWidth: Number(foldedWidth.toFixed(4))
        }
    });
}