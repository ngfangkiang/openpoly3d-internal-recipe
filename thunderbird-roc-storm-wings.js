// Asset: thunderbird_roc_storm_wings | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Blueprint: Mythic Thunderbird Roc flying mount with 3-stage Z-Fold storm wings, feathered plumage, raptor talons, and tempest crown.
// Rig: aquatic_flyer (body_pivot -> body_offset -> neck/head/jaw, 3-stage wing_shoulder/elbow/wrist_l/r_pivot, tail_1..2_bone, leg_l/r_pivot).

export const meta = {
    id: 'thunderbird_roc_storm_wings',
    name: 'Thunderbird Roc with Z-Fold Storm Wings',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_mount', 'z_fold_wings', 'storm_crest'],
    sceneTags: ['thunderbird', 'roc', 'avian', 'flyer', 'mount', 'storm', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'storm_cobalt', options: ['storm_cobalt', 'solar_gold', 'obsidian_gale'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 2.80, min: 2.20, max: 3.40, step: 0.20 },
        wingFold: { type: 'number', group: 'proportion', default: 0.12, min: 0.0, max: 0.85, step: 0.05 },
        stormCrestTier: { type: 'select', group: 'structure', default: 'crowned', options: ['sleek', 'crowned', 'tempest_halo'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Storm Cobalt Roc',
            values: { colorway: 'storm_cobalt', accentColor: '', wingSpan: 2.80, wingFold: 0.12, stormCrestTier: 'crowned', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Z-Folded Perch Roc',
            values: { colorway: 'solar_gold', accentColor: '', wingSpan: 2.20, wingFold: 0.78, stormCrestTier: 'sleek', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Sovereign Tempest Roc',
            values: { colorway: 'obsidian_gale', accentColor: '', wingSpan: 3.40, wingFold: 0.04, stormCrestTier: 'tempest_halo', nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Midnight Lightning Strike',
            values: { colorway: 'storm_cobalt', accentColor: '#00E5FF', wingSpan: 2.90, wingFold: 0.08, stormCrestTier: 'tempest_halo', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Solar Dive Swoop',
            values: { colorway: 'solar_gold', accentColor: '#FF9E2C', wingSpan: 2.60, wingFold: 0.45, stormCrestTier: 'crowned', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['sky_rider_storm_harness', 'cloud_spire_aerie_perch', 'lightning_bolt_arc_vfx', 'aegis_thunder_greaves'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeGroup, makeBonePivot, makeBoneOffset,
        makeLatheProfile, makeRoundedBox, makeTaperedTube, makeCurvedPatch,
        makeFaceted, makeFeatherGeo, makeLightningBoltGeo, makeStrutBetween,
        createCreatureTorsoSpec, buildCreatureNeck, buildCreatureTail,
        makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        makeBackMountWingChain, buildAvianWingPlumage, makeConformedSaddlePad,
        makeSculptedPawOrHoof, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['storm_cobalt', 'solar_gold', 'obsidian_gale'], 'storm_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpanVal = clamp(options.wingSpan, 2.20, 3.40, 2.80);
    const wingFold = clamp(options.wingFold, 0.0, 0.85, 0.12);
    const stormCrestTier = pick(options.stormCrestTier, ['sleek', 'crowned', 'tempest_halo'], 'crowned');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({
        colorway, accentColor, wingSpan: wingSpanVal, wingFold, stormCrestTier, nightMode, scale: S
    });

    const PALETTES = {
        storm_cobalt: {
            body: '#26436E',
            belly: '#D8E3EE',
            primary: '#1B2E4E',
            covert: '#3B6BA5',
            beak: '#E0A83E',
            claw: '#363C47',
            brass: '#D4A24C',
            leather: '#5A3A22',
            glow: '#00E5FF'
        },
        solar_gold: {
            body: '#8C3E24',
            belly: '#F6E2C4',
            primary: '#662418',
            covert: '#C96A2B',
            beak: '#E8B84B',
            claw: '#3B302A',
            brass: '#DCA84A',
            leather: '#5E3824',
            glow: '#FF9E2C'
        },
        obsidian_gale: {
            body: '#2C313D',
            belly: '#9EA8B8',
            primary: '#1E222B',
            covert: '#495266',
            beak: '#D6B15C',
            claw: '#242830',
            brass: '#C99B4E',
            leather: '#473124',
            glow: '#B366FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.storm_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfWingReach = wingSpanVal * 0.5 * S;
    const L = strictLayout({
        S,
        bodyLen: 1.24 * S,
        halfL: 0.62 * S,
        chestRx: 0.27 * S,
        chestRy: 0.30 * S,
        neckH: 0.34 * S,
        neckFwd: 0.26 * S,
        headLen: 0.42 * S,
        craniumW: 0.25 * S,
        craniumH: 0.23 * S,
        tailLen: 0.76 * S,
        wingSpan: wingSpanVal * S,
        humerusLen: halfWingReach * 0.31,
        radiusLen: halfWingReach * 0.36,
        manusLen: halfWingReach * 0.33,
        foldedWidth: (0.64 + (1 - wingFold) * (wingSpanVal - 0.64)) * S,
        rThigh: 0.088 * S,
        rTarsus: 0.032 * S,
        rMedallion: 0.086 * S,
        isCrowned: stormCrestTier !== 'sleek',
        hasTempestHalo: stormCrestTier === 'tempest_halo'
    });

    const matBody = makeMat('mat_roc_body', 'organic_skin', {
        color: pal.body, roughness: 0.54, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matBelly = makeMat('mat_roc_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.64, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPrimary = makeMat('mat_roc_primary_feather', 'secondary_trim', {
        color: pal.primary, roughness: 0.44, metalness: 0.06, microKind: 'cloth_fold'
    });
    const matCovert = makeMat('mat_roc_covert_feather', 'cloth_accent', {
        color: pal.covert, roughness: 0.50, metalness: 0.05, microKind: 'cloth_fold'
    });
    const matBeak = makeMat('mat_roc_beak', 'organic_skin', {
        color: pal.beak, roughness: 0.32, metalness: 0.08, microKind: 'horn_bone'
    });
    const matClaw = makeMat('mat_roc_claw', 'secondary_trim', {
        color: pal.claw, roughness: 0.24, metalness: 0.14, microKind: 'horn_bone'
    });
    const matBrass = makeMat('mat_roc_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matLeather = makeMat('mat_roc_leather', 'wood_natural', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matGlow = makeMat('mat_roc_storm_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('mat_roc_storm_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.fillStyle = '#182438';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.moveTo(cx + w * 0.04, cy - h * 0.32);
        ctx.lineTo(cx - w * 0.15, cy + h * 0.02);
        ctx.lineTo(cx + w * 0.01, cy + h * 0.02);
        ctx.lineTo(cx - w * 0.06, cy + h * 0.32);
        ctx.lineTo(cx + w * 0.16, cy - h * 0.04);
        ctx.lineTo(cx + w * 0.00, cy - h * 0.04);
        ctx.closePath();
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.storm_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_roc_body) matByName.mat_roc_body.color.set(p.body);
        if (matByName.mat_roc_belly) matByName.mat_roc_belly.color.set(p.belly);
        if (matByName.mat_roc_primary_feather) matByName.mat_roc_primary_feather.color.set(p.primary);
        if (matByName.mat_roc_covert_feather) matByName.mat_roc_covert_feather.color.set(p.covert);
        if (matByName.mat_roc_beak) matByName.mat_roc_beak.color.set(p.beak);
        if (matByName.mat_roc_claw) matByName.mat_roc_claw.color.set(p.claw);
        if (matByName.mat_roc_brass) matByName.mat_roc_brass.color.set(p.brass);
        if (matByName.mat_roc_leather) matByName.mat_roc_leather.color.set(p.leather);
        if (matByName.mat_roc_storm_glow) {
            matByName.mat_roc_storm_glow.color.set(g);
            setDayEmissive(matByName.mat_roc_storm_glow, g, 0.42);
            setNightEmissive(matByName.mat_roc_storm_glow, g, 1.65);
        }
        if (matByName.mat_roc_storm_crest_decal) {
            setDayEmissive(matByName.mat_roc_storm_crest_decal, g, 0.20);
            setNightEmissive(matByName.mat_roc_storm_crest_decal, g, 1.15);
        }
    });

    // 1. Root & Pitched Avian Torso
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-30, 30] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.24, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.chestRx, L.chestRy, 0.74, 0.52, 0.04 * S, {
        dorsalRidge: 0.12, sternalKeel: 0.20, bellyFlat: 0.04
    });
    const torsoMesh = markNamedPart(makeMesh('roc_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 20, radialSeg: 18 }), matBody));
    bodyOffset.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.42);
    const sMid = torsoSpec.evalAtZ(0.0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.48);

    // Downy breast plumage & sternal keel ruff
    const breastGeo = makeCurvedPatch(sFront.rx * 1.42, L.bodyLen * 0.56, 0.014 * S, 1 / (sFront.rx * 0.95), 0.12, { oval: 0.88, segX: 10, segY: 8 });
    const breastMesh = makeMesh('roc_breast_plumage', breastGeo, matBelly);
    breastMesh.rotation.x = Math.PI * 0.5;
    breastMesh.position.set(0, sMid.botY + 0.012 * S, L.halfL * 0.10);
    bodyOffset.add(breastMesh);
    breastGeo.dispose();

    // Layered chest ruff feathers for rich front-3/4 silhouette
    for (let i = 0; i < 5; i++) {
        const azDeg = -46 + i * 23;
        const azRad = (180 + azDeg) * Math.PI / 180;
        const pt = torsoSpec.evalSurfaceAt(L.halfL * 0.54, azRad, -0.008 * S);
        const fGeo = makeFeatherGeo(0.22 * S, 0.072 * S, 0.014 * S, {
            segL: 4, ringPts: 6, droop: 0.04 * S, side: azDeg >= 0 ? 'l' : 'r', style: 'avian_organic'
        });
        const fMesh = makeMesh(`roc_chest_ruff_${i}`, fGeo, i === 2 ? matBelly : matCovert);
        fMesh.position.set(pt[0], pt[1], pt[2]);
        fMesh.rotation.set(Math.PI * 0.68, -azDeg * Math.PI / 180, (rand() - 0.5) * 0.08);
        bodyOffset.add(fMesh);
        fGeo.dispose();
    }

    // Saddle pad & storm crest medallion on dorsal back
    const saddleGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.28, L.halfL * 0.34, {
        segZ: 10, segA: 14, spanAngleDeg: 108, thickness: 0.018 * S, clearance: 0.006 * S
    });
    const saddleMesh = markNamedPart(makeMesh('roc_storm_saddle_pad', saddleGeo, matLeather));
    bodyOffset.add(saddleMesh);
    saddleGeo.dispose();

    const dorsalTopPt = torsoSpec.evalSurfaceAt(L.halfL * 0.06, 0, 0.020 * S);
    const bezelGeo = makeLatheProfile([
        [0, 0], [L.rMedallion * 1.12, 0], [L.rMedallion * 1.15, 0.014 * S],
        [L.rMedallion * 0.96, 0.024 * S], [0, 0.024 * S]
    ], 18);
    const bezelMesh = makeMesh('roc_dorsal_medallion', bezelGeo, matBrass);
    bezelMesh.position.set(dorsalTopPt[0], dorsalTopPt[1] - 0.008 * S, dorsalTopPt[2]);
    bodyOffset.add(bezelMesh);
    bezelGeo.dispose();
    mountSurfaceDecal('roc_dorsal_crest_decal', bezelMesh, decalCrest, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: bodyOffset
    });

    // Asymmetric hero focal accent: left-flank storm talisman strap & brass lightning charm
    const talismanTop = torsoSpec.evalSurfaceAt(L.halfL * 0.30, 32 * Math.PI / 180, 0.016 * S);
    const talismanSide = torsoSpec.evalSurfaceAt(L.halfL * 0.14, 96 * Math.PI / 180, 0.016 * S);
    const talismanBot = torsoSpec.evalSurfaceAt(-L.halfL * 0.04, 138 * Math.PI / 180, 0.012 * S);
    const strapGeo = makeTaperedTube([talismanTop, talismanSide, talismanBot], [0.014 * S, 0.016 * S, 0.013 * S], 10, 6, {
        profile: 'strap', normalHint: [1, 0, 0]
    });
    bodyOffset.add(makeMesh('roc_asymmetric_ward_strap', strapGeo, matLeather));
    strapGeo.dispose();
    const charmGeo = makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0));
    const charmMesh = makeMesh('roc_asymmetric_storm_charm', charmGeo, matGlow, false);
    charmMesh.position.set(talismanSide[0] + 0.018 * S, talismanSide[1] - 0.01 * S, talismanSide[2]);
    charmMesh.scale.set(0.65, 1.35, 0.65);
    bodyOffset.add(charmMesh);
    charmGeo.dispose();

    // 2. Muscular Avian Neck & Raptor Head
    const neckRes = buildCreatureNeck(torsoSpec, bodyOffset, matBody, {
        scale: S, zNeck: L.halfL * 0.80, embedChest: 0.06 * S, embedHead: 0.04 * S,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.56, rMid: L.chestRy * 0.40, rTip: L.chestRy * 0.30,
        craniumW: L.craniumW, craniumH: L.craniumH, boneCount: 3, name: 'roc_neck'
    });
    markNamedPart(neckRes.neckPivot);

    // Dorsal & ventral neck hackle feathers
    for (let i = 0; i < 3; i++) {
        const u = 0.25 + i * 0.26;
        const dorsalSample = neckRes.evalNeckAt(u, 0.008 * S);
        const dGeo = makeFeatherGeo((0.18 - i * 0.02) * S, 0.056 * S, 0.012 * S, {
            segL: 4, ringPts: 6, droop: 0.025 * S, style: 'plume_phoenix'
        });
        const dMesh = makeMesh(`roc_neck_dorsal_hackle_${i}`, dGeo, i === 1 ? matCovert : matPrimary);
        dMesh.position.set(dorsalSample.localPos[0], dorsalSample.localPos[1], dorsalSample.localPos[2]);
        dMesh.rotation.set(Math.PI * 0.82, 0, 0);
        dorsalSample.bone.add(dMesh);
        dGeo.dispose();

        const throatSample = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.006 * S);
        const tGeo = makeFeatherGeo(0.14 * S, 0.052 * S, 0.011 * S, {
            segL: 4, ringPts: 6, droop: 0.02 * S, style: 'avian_organic'
        });
        const tMesh = makeMesh(`roc_neck_throat_ruff_${i}`, tGeo, matBelly);
        tMesh.position.set(throatSample.localPos[0], throatSample.localPos[1], throatSample.localPos[2]);
        tMesh.rotation.set(Math.PI * 0.65, 0, 0);
        throatSample.bone.add(tMesh);
        tGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, neckRes.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));
    const headSpec = {
        headProfile: 'avian_raptor', headLen: L.headLen,
        craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: 0.13 * S, snoutH: 0.13 * S, snoutDrop: 0.042 * S, browRidge: 0.024 * S
    };
    const headMesh = markNamedPart(makeMesh('roc_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matBody, primary: matBeak, trim: matBeak, horn: matBeak
    }, {
        archetypeRole: 'avian_raptor', irisColor: glowHex, pupilShape: 'round', browFierceness: 0.85
    });

    // Sculpted raptor cere & hooked upper beak tip
    const cerePt = evalCreatureHeadPoint(headSpec, 0.62, 0, 0.006 * S);
    const cereGeo = makeRoundedBox(0.088 * S, 0.048 * S, 0.082 * S, 0.016 * S, { segments: 3, smoothness: 2.3 });
    const cereMesh = makeMesh('roc_beak_cere', cereGeo, matBeak);
    cereMesh.position.set(cerePt[0], cerePt[1] - 0.010 * S, cerePt[2]);
    headPivot.add(cereMesh);
    cereGeo.dispose();

    const tipPt = evalCreatureHeadPoint(headSpec, 0.92, 0, 0.004 * S);
    const hookGeo = makeTaperedTube([
        [0, 0.015 * S, -0.02 * S],
        [0, 0.002 * S, 0.045 * S],
        [0, -0.055 * S, 0.068 * S]
    ], [0.036 * S, 0.026 * S, 0.006 * S], 8, 6);
    const hookMesh = makeMesh('roc_beak_hook', hookGeo, matBeak);
    hookMesh.position.set(tipPt[0], tipPt[1] - 0.012 * S, tipPt[2]);
    headPivot.add(hookMesh);
    hookGeo.dispose();

    // Swept ear-tuft plumes (always present)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tuftPt = evalCreatureHeadPoint(headSpec, 0.34, sgn * 56, -0.006 * S);
        const tuftGeo = makeFeatherGeo(0.24 * S, 0.052 * S, 0.011 * S, {
            segL: 5, ringPts: 6, droop: 0.03 * S, curveX: sgn * 0.035 * S, side, style: 'plume_phoenix'
        });
        const tuftMesh = makeMesh(`roc_ear_tuft_${side}`, tuftGeo, matCovert);
        tuftMesh.position.set(tuftPt[0], tuftPt[1], tuftPt[2]);
        tuftMesh.rotation.set(Math.PI * 0.82, sgn * 0.32, sgn * 0.14);
        headPivot.add(tuftMesh);
        tuftGeo.dispose();
    }

    // Structure knob: Storm Crown & Tempest Halo
    if (L.isCrowned) {
        const browPt = evalCreatureHeadPoint(headSpec, 0.48, 0, 0.008 * S);
        const crownBandGeo = makeTaperedTube([
            [-0.095 * S, -0.018 * S, -0.045 * S],
            [0, 0.022 * S, 0.025 * S],
            [0.095 * S, -0.018 * S, -0.045 * S]
        ], [0.010 * S, 0.018 * S, 0.010 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
        const crownBand = markNamedPart(makeMesh('roc_storm_circlet', crownBandGeo, matBrass));
        crownBand.position.set(browPt[0], browPt[1] + 0.008 * S, browPt[2]);
        headPivot.add(crownBand);
        crownBandGeo.dispose();

        const crownGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0));
        const crownGem = makeMesh('roc_circlet_gem', crownGemGeo, matGlow, false);
        crownGem.position.set(browPt[0], browPt[1] + 0.032 * S, browPt[2] + 0.030 * S);
        crownGem.scale.set(0.75, 1.25, 0.65);
        headPivot.add(crownGem);
        crownGemGeo.dispose();

        const crownOffsets = [-0.38, -0.18, 0, 0.18, 0.38];
        for (let i = 0; i < crownOffsets.length; i++) {
            const ang = crownOffsets[i];
            const cPt = evalCreatureHeadPoint(headSpec, 0.36 - Math.abs(ang) * 0.15, ang * 70, -0.006 * S);
            const len = (0.30 - Math.abs(ang) * 0.16) * S;
            const cGeo = makeFeatherGeo(len, 0.048 * S, 0.010 * S, {
                segL: 5, ringPts: 6, droop: 0.03 * S, side: ang >= 0 ? 'l' : 'r', style: 'plume_phoenix'
            });
            const cMesh = makeMesh(`roc_crown_plume_${i}`, cGeo, i === 2 ? matGlow : matPrimary, i !== 2);
            cMesh.position.set(cPt[0], cPt[1] + 0.006 * S, cPt[2]);
            cMesh.rotation.set(Math.PI * 0.72 + Math.abs(ang) * 0.18, ang * 0.85, ang * 0.25);
            headPivot.add(cMesh);
            cGeo.dispose();
        }
    }

    // 3. 3-Stage Z-Fold Storm Wings (Left = +X, Right = -X under bodyOffset)
    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapPt = torsoSpec.evalSurfaceAt(L.halfL * 0.34, sgn * (62 * Math.PI / 180), -0.024 * S);
        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body',
            wingType: 'avian',
            scale: S,
            scapulaPos: scapPt,
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount: wingFold
        });
        wingChains[side] = chain;
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);

        buildAvianWingPlumage(chain, {
            primary: matPrimary,
            covert: matCovert,
            tip: matGlow,
            frame: matBrass
        }, {
            scale: S,
            style: 'plume_phoenix',
            scapularCount: 4,
            secondaryCount: 7,
            primaryCount: 8,
            featherThickness: 0.013 * S,
            chordScale: 1.06
        });

        // Brass storm-vane shoulder pauldron & elbow hinge cap
        const pauldronGeo = makeCurvedPatch(0.16 * S, 0.20 * S, 0.014 * S, 0.35, 0.22, { oval: 0.82, segX: 8, segY: 6 });
        const pauldronMesh = makeMesh(`roc_wing_pauldron_${side}`, pauldronGeo, matBrass);
        pauldronMesh.position.set(sgn * 0.07 * S, 0.032 * S, 0.01 * S);
        pauldronMesh.rotation.set(Math.PI * 0.45, sgn * 0.18, -sgn * 0.28);
        chain.shoulderHost.add(pauldronMesh);
        pauldronGeo.dispose();

        const elbowCapGeo = makeRoundedBox(0.085 * S, 0.048 * S, 0.095 * S, 0.016 * S, { segments: 3, smoothness: 2.3 });
        const elbowCap = makeMesh(`roc_wing_elbow_guard_${side}`, elbowCapGeo, matBrass);
        elbowCap.position.set(0, 0.012 * S, 0.022 * S);
        chain.elbowHost.add(elbowCap);
        elbowCapGeo.dispose();

        const wristCrystalGeo = makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0));
        const wristCrystal = makeMesh(`roc_wing_wrist_node_${side}`, wristCrystalGeo, matGlow, false);
        wristCrystal.position.set(sgn * 0.03 * S, 0.016 * S, 0.024 * S);
        wristCrystal.scale.set(0.75, 0.75, 1.45);
        chain.wristHost.add(wristCrystal);
        wristCrystalGeo.dispose();

        addCollider({
            name: `col_roc_wing_${side}`,
            type: 'box',
            parentNode: chain.elbowPivot,
            center: [sgn * L.radiusLen * 0.45, 0, -0.14 * S],
            halfExtents: [L.radiusLen * 0.55, 0.08 * S, 0.26 * S],
            layer: 'creature'
        });
    }

    // Structure knob: Tempest Halo dorsal conductor arch + crackling lightning arcs
    if (L.hasTempestHalo) {
        const haloPylonL = torsoSpec.evalSurfaceAt(L.halfL * 0.18, 42 * Math.PI / 180, -0.012 * S);
        const haloPylonR = torsoSpec.evalSurfaceAt(L.halfL * 0.18, -42 * Math.PI / 180, -0.012 * S);
        const haloApex = [0, sFront.topY + 0.34 * S, L.halfL * 0.04];
        const archPts = [
            haloPylonL,
            [haloPylonL[0] * 1.42, sFront.topY + 0.22 * S, L.halfL * 0.10],
            haloApex,
            [haloPylonR[0] * 1.42, sFront.topY + 0.22 * S, L.halfL * 0.10],
            haloPylonR
        ];
        const archGeo = makeTaperedTube(archPts, [0.016 * S, 0.014 * S, 0.018 * S, 0.014 * S, 0.016 * S], 18, 8);
        bodyOffset.add(markNamedPart(makeMesh('roc_tempest_arch', archGeo, matBrass)));
        archGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const nodePt = [sgn * L.chestRx * 0.96, sFront.topY + 0.18 * S, L.halfL * 0.10];
            const boltGeo = makeLightningBoltGeo(haloApex, nodePt, {
                segments: 7, jaggedness: 0.045 * S, radius: 0.010 * S, branches: 1, seed: side === 'l' ? 17 : 31
            });
            bodyOffset.add(makeMesh(`roc_tempest_arc_${side}`, boltGeo, matGlow, false));
            boltGeo.dispose();
        }
    }

    // 4. Skinned Avian Tail Base & 7-Feather Fanned Storm Rectrices
    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matBody, {
        scale: S, style: 'terrestrial', name: 'roc_tail_base',
        zAttach: -L.halfL * 0.78, length: L.tailLen * 0.42, droopY: -0.03 * S,
        rBase: L.chestRx * 0.44, rMid: L.chestRx * 0.26, rTip: 0.038 * S,
        boneCount: 2, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_rudder', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-30, 25], y: [-35, 35] }
        });
    }

    const tailFanGroup = makeGroup('roc_tail_fan');
    tailFanGroup.position.set(tailRes.caudalAnchorLocal[0], tailRes.caudalAnchorLocal[1], tailRes.caudalAnchorLocal[2]);
    tailRes.tipBone.add(tailFanGroup);

    const rectrixCount = 7;
    for (let i = 0; i < rectrixCount; i++) {
        const u = (i / (rectrixCount - 1)) * 2 - 1;
        const yaw = u * 0.62;
        const len = L.tailLen * (0.96 - Math.abs(u) * 0.22);
        const rGeo = makeFeatherGeo(len, 0.088 * S, 0.013 * S, {
            segL: 5, ringPts: 6, droop: 0.04 * S, side: u >= 0 ? 'l' : 'r', style: 'plume_phoenix'
        });
        const useGlowTip = i === 0 || i === 3 || i === 6;
        const rMesh = makeMesh(`roc_tail_rectrix_${i}`, rGeo, useGlowTip ? matCovert : matPrimary);
        rMesh.position.set(u * 0.025 * S, (i % 2 === 0 ? 0.008 : -0.008) * S, 0.02 * S);
        rMesh.rotation.set(0.06, Math.PI + yaw, -u * 0.08);
        tailFanGroup.add(rMesh);
        rGeo.dispose();

        if (useGlowTip) {
            const tipGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0));
            const tipGem = makeMesh(`roc_tail_spark_${i}`, tipGemGeo, matGlow, false);
            tipGem.position.set(Math.sin(yaw) * len * 0.86, -0.02 * S, -Math.cos(yaw) * len * 0.86);
            tipGem.scale.set(0.7, 0.45, 1.5);
            tailFanGroup.add(tipGem);
            tipGemGeo.dispose();
        }
    }

    // Upper tail coverts for clean top-down & back-3/4 transition
    for (let i = -1; i <= 1; i++) {
        const covGeo = makeFeatherGeo(0.28 * S, 0.078 * S, 0.012 * S, {
            segL: 4, ringPts: 6, droop: 0.025 * S, side: i >= 0 ? 'l' : 'r', style: 'avian_organic'
        });
        const covMesh = makeMesh(`roc_tail_covert_${i + 1}`, covGeo, matCovert);
        covMesh.position.set(i * 0.042 * S, 0.026 * S, 0.04 * S);
        covMesh.rotation.set(0.14, Math.PI + i * 0.28, -i * 0.06);
        tailFanGroup.add(covMesh);
        covGeo.dispose();
    }

    // 5. Tucked Raptor Legs & Talons
    const legPitch = 0.52 - wingFold * 0.42;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hipPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.14, sgn * (138 * Math.PI / 180), -0.025 * S);
        const legPivot = markNamedPart(makeBonePivot(`leg_${side}_pivot`, bodyOffset, hipPt, {
            role: 'raptor_leg', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 55], z: [-20, 20] }
        }));
        const legOffset = makeBoneOffset(legPivot, `leg_${side}_offset`, [legPitch, 0, sgn * 0.12], [0, 0, 0], { isPreview: false });

        const thighGeo = makeLatheProfile([
            [0, 0.02 * S],
            [L.rThigh * 0.85, 0.01 * S],
            [L.rThigh, -0.07 * S],
            [L.rThigh * 0.72, -0.17 * S],
            [L.rTarsus * 1.15, -0.22 * S],
            [0, -0.22 * S]
        ], 14);
        legOffset.add(makeMesh(`roc_thigh_${side}`, thighGeo, matBody));
        thighGeo.dispose();

        const tarsusPts = [
            [0, -0.19 * S, 0],
            [0, -0.28 * S, 0.02 * S],
            [0, -0.37 * S, 0.07 * S]
        ];
        const tarsusGeo = makeTaperedTube(tarsusPts, [L.rTarsus * 1.05, L.rTarsus * 0.88, L.rTarsus * 0.95], 8, 8);
        legOffset.add(makeMesh(`roc_tarsus_${side}`, tarsusGeo, matBeak));
        tarsusGeo.dispose();

        // Asymmetric brass storm anklet on left leg
        if (side === 'l') {
            const ankletGeo = makeLatheProfile([
                [0, -0.018 * S], [L.rTarsus * 1.32, -0.018 * S],
                [L.rTarsus * 1.38, 0], [L.rTarsus * 1.32, 0.018 * S], [0, 0.018 * S]
            ], 12);
            const anklet = makeMesh('roc_asymmetric_anklet_l', ankletGeo, matBrass);
            anklet.position.set(0, -0.30 * S, 0.032 * S);
            anklet.rotation.x = 0.42;
            legOffset.add(anklet);
            ankletGeo.dispose();
        }

        const talon = makeSculptedPawOrHoof(`roc_talon_${side}`, 'reptile_talon', {
            primary: matBeak, claw: matClaw, trim: matBrass
        }, { scale: S * 1.12 });
        talon.position.set(0, -0.37 * S, 0.075 * S);
        talon.rotation.set(0.35 - wingFold * 0.25, 0, 0);
        legOffset.add(talon);
    }

    // 6. Standard Sockets & Colliders
    addSocket('head_top', headPivot, [0, L.craniumH * 0.65, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.04 * S, L.headLen * 0.72], [0, 0, 0], {
        accepts: ['vfx_breath']
    });
    addSocket('rider_seat', bodyOffset, [0, sMid.topY + 0.025 * S, L.halfL * 0.04], [0, 0, 0], {
        accepts: ['character_rider']
    });

    addAutoCollider(torsoMesh, {
        name: 'col_roc_torso', type: 'capsule', axis: 'z', parentNode: bodyOffset, layer: 'creature'
    });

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
            foldedWidth: Number(L.foldedWidth.toFixed(4))
        }
    });
}