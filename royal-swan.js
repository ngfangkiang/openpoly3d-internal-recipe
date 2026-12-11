// Asset: royal_swan | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 02c_aquatic_flyer (Avian Waterbird · 3-Stage Z-Fold Feathered Wings)
// Rig: aquatic_flyer | Pivot: center (locked) | Shading: hybrid

export const meta = {
    id: 'royal_swan',
    name: 'Royal Swan',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_bird', 'swimming_waterfowl', 'articulated_wings'],
    sceneTags: ['swan', 'bird', 'avian', 'waterfowl', 'lake', 'royal', 'animal_wild', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ivory_mute', options: ['ivory_mute', 'black_swan', 'golden_cygnus'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.22, step: 0.05 },
        wingFold: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 0.75, step: 0.05 },
        hasRoyalCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Lake Swan', values: { colorway: 'ivory_mute', accentColor: '', wingSpan: 1.0, wingFold: 0.25, hasRoyalCrown: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cygnet Glider', values: { colorway: 'ivory_mute', accentColor: '', wingSpan: 0.85, wingFold: 0.65, hasRoyalCrown: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Sovereign Cygnus', values: { colorway: 'golden_cygnus', accentColor: '', wingSpan: 1.20, wingFold: 0.05, hasRoyalCrown: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Moonlit Black Swan', values: { colorway: 'black_swan', accentColor: '#FF3B6B', wingSpan: 1.05, wingFold: 0.20, hasRoyalCrown: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild Flight Swan', values: { colorway: 'black_swan', accentColor: '', wingSpan: 1.12, wingFold: 0.0, hasRoyalCrown: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mallard_duck', 'white_heron', 'lily_pad_pond', 'wooden_lake_dock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal, makeStrutBetween,
        createCreatureTorsoSpec, buildCreatureNeck, buildCreatureTail,
        makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        makeBackMountWingChain, buildAvianWingPlumage, makeFeatherGeo,
        makeLoftSurface, makeCurvedPatch, makeSmoothBlob, makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeFaceted,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ivory_mute', 'black_swan', 'golden_cygnus'], 'ivory_mute');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpanMult = clamp(options.wingSpan, 0.85, 1.22, 1.0);
    const wingFold = clamp(options.wingFold, 0.0, 0.75, 0.25);
    const hasRoyalCrown = options.hasRoyalCrown !== undefined ? Boolean(options.hasRoyalCrown) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan: wingSpanMult, wingFold, hasRoyalCrown, nightMode, scale: S });

    const PALETTES = {
        ivory_mute: {
            plumage: '#F7F3EA', covert: '#E9E1D2', tip: '#DFD2BC',
            beak: '#E86F2C', lore: '#272B33', feet: '#343A44',
            ribbon: '#2F6FD6', gold: '#D4A24C', eye: '#5C3324', glow: '#FF9E2C'
        },
        black_swan: {
            plumage: '#2B303A', covert: '#3E4554', tip: '#F3F1EB',
            beak: '#D63E4A', lore: '#1C1F26', feet: '#252932',
            ribbon: '#C93B4B', gold: '#D4A24C', eye: '#C93B4B', glow: '#FF3B6B'
        },
        golden_cygnus: {
            plumage: '#F6EBD2', covert: '#E4C88E', tip: '#FFF9EC',
            beak: '#DF8B2B', lore: '#453629', feet: '#4B453D',
            ribbon: '#3B8C5A', gold: '#E6B84C', eye: '#2F6FD6', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ivory_mute;
    const ribbonHex = resolveHex(accentColor, pal.ribbon);
    const glowHex = resolveHex(accentColor, pal.glow);

    const humerusLength = 0.34 * wingSpanMult * S;
    const radiusLength = 0.40 * wingSpanMult * S;
    const manusLength = 0.38 * wingSpanMult * S;
    const fullWingSpan = (0.20 * S + humerusLength + radiusLength + manusLength) * 2;
    const foldedWidth = (0.28 + (1 - wingFold) * 0.65) * wingSpanMult * S;

    const L = strictLayout({
        S,
        len: 0.92 * S,
        halfL: 0.46 * S,
        chestRx: 0.21 * S,
        chestRy: 0.22 * S,
        neckH: 0.50 * S,
        neckFwd: 0.14 * S,
        headLen: 0.24 * S,
        craniumW: 0.13 * S,
        craniumH: 0.125 * S,
        billLen: 0.155 * S,
        tailLen: 0.22 * S,
        humerusLength,
        radiusLength,
        manusLength,
        fullWingSpan,
        foldedWidth
    });

    const matPlumage = makeMat('mat_swan_plumage', 'primary_surface', { color: pal.plumage, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matCovert = makeMat('mat_swan_covert', 'secondary_trim', { color: pal.covert, roughness: 0.72, metalness: 0.03, microKind: 'cloth_fold' });
    const matTip = makeMat('mat_swan_tip', 'cloth_accent', { color: pal.tip, roughness: 0.66, metalness: 0.04 });
    const matBeak = makeMat('mat_swan_beak', 'organic_skin', { color: pal.beak, roughness: 0.32, metalness: 0.06 });
    const matLore = makeMat('mat_swan_lore', 'secondary_trim', { color: pal.lore, roughness: 0.46, metalness: 0.04 });
    const matFeet = makeMat('mat_swan_feet', 'organic_skin', { color: pal.feet, roughness: 0.54, metalness: 0.03, microKind: 'leather' });
    const matRibbon = makeMat('mat_swan_ribbon', 'cloth_accent', { color: ribbonHex, roughness: 0.56, metalness: 0.05, microKind: 'cloth' });
    const matGold = makeMat('mat_swan_gold', 'metal_hardware', { color: pal.gold, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_swan_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ivory_mute;
        const r = rHex(applied.accentColor, p.ribbon);
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_swan_plumage) matByName.mat_swan_plumage.color.set(p.plumage);
        if (matByName.mat_swan_covert) matByName.mat_swan_covert.color.set(p.covert);
        if (matByName.mat_swan_tip) matByName.mat_swan_tip.color.set(p.tip);
        if (matByName.mat_swan_beak) matByName.mat_swan_beak.color.set(p.beak);
        if (matByName.mat_swan_lore) matByName.mat_swan_lore.color.set(p.lore);
        if (matByName.mat_swan_feet) matByName.mat_swan_feet.color.set(p.feet);
        if (matByName.mat_swan_ribbon) matByName.mat_swan_ribbon.color.set(r);
        if (matByName.mat_swan_gold) matByName.mat_swan_gold.color.set(p.gold);
        if (matByName.mat_swan_glow) {
            matByName.mat_swan_glow.color.set(g);
            setDayEmissive(matByName.mat_swan_glow, g, 0.38);
            setNightEmissive(matByName.mat_swan_glow, g, 1.65);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-25, 25] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.22, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.76, 0.56, 0.025 * S, {
        dorsalRidge: 0.06, sternalKeel: 0.18, bellyFlat: 0.14
    });
    const torsoMesh = markNamedPart(makeMesh('swan_torso', torsoSpec.makeTorsoGeo({ tubularSeg: lodSeg(22, 12), radialSeg: lodSeg(16, 10) }), matPlumage));
    bodyOffset.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.45);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.42);

    const breastGeo = makeCurvedPatch(sFront.rx * 1.32, L.len * 0.44, 0.012 * S, 1 / (sFront.rx * 0.98), 0.35, { oval: 0.88 });
    const breastMesh = makeMesh('swan_breast_plumage', breastGeo, matCovert);
    breastMesh.rotation.x = Math.PI * 0.46;
    breastMesh.position.set(0, sFront.botY + 0.010 * S, L.halfL * 0.24);
    bodyOffset.add(breastMesh);
    breastGeo.dispose();

    const mantleGeo = makeCurvedPatch(sMid.rx * 1.24, L.len * 0.48, 0.010 * S, 1 / (sMid.rx * 1.12), 0.15, { oval: 0.82 });
    const mantleMesh = makeMesh('swan_back_mantle', mantleGeo, matCovert);
    mantleMesh.rotation.x = -Math.PI * 0.5;
    mantleMesh.position.set(0, sMid.topY + 0.008 * S, -0.02 * S);
    bodyOffset.add(mantleMesh);
    mantleGeo.dispose();

    const webFootPts = [
        [-0.018 * S, 0], [0.018 * S, 0], [0.056 * S, 0.092 * S],
        [0.026 * S, 0.084 * S], [0, 0.105 * S], [-0.026 * S, 0.084 * S], [-0.056 * S, 0.092 * S]
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hipPt = [sgn * sRear.rx * 0.52, sRear.botY + 0.025 * S, -L.halfL * 0.32];
        const footPivot = markNamedPart(mountPivotAtLocal(`foot_${side}_pivot`, bodyOffset, hipPt, {
            role: 'paddle_foot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 35], z: [-15, 15] }
        }));
        makeStrutBetween(`swan_tarsus_${side}`, [0, 0.02 * S, 0], [0, -0.085 * S, -0.045 * S], [0.016 * S, 0.012 * S], matFeet, { embed: 0.015 * S, parent: footPivot });
        const padGeo = makeBeveledExtrude(webFootPts, 0.012 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.004 * S });
        const padMesh = makeMesh(`swan_webbed_foot_${side}`, padGeo, matFeet);
        padMesh.position.set(0, -0.085 * S, -0.045 * S);
        padMesh.rotation.x = Math.PI * 0.32;
        padMesh.rotation.y = Math.PI;
        footPivot.add(padMesh);
        padGeo.dispose();
    }

    const neck = buildCreatureNeck(torsoSpec, bodyOffset, matPlumage, {
        scale: S,
        zNeck: L.halfL * 0.80,
        embedChest: 0.055 * S,
        embedHead: 0.028 * S,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.50,
        rMid: 0.064 * S,
        rTip: 0.052 * S,
        aspect: 1.06,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        boneCount: 3,
        name: 'swan_neck',
        pivotName: 'neck_pivot',
        bonePrefix: 'neck',
        limitsDeg: { x: [-30, 35], y: [-45, 45], z: [-20, 20] }
    });
    markNamedPart(neck.neckPivot);

    const collarInfo = neck.evalNeckSurfaceAt(0.26, Math.PI, 0.006 * S);
    const collarGeo = new THREE.TorusGeometry(collarInfo.radius * 1.12, 0.012 * S, 8, lodSeg(18, 12));
    const collarMesh = makeMesh('swan_neck_ribbon', collarGeo, matRibbon);
    collarMesh.position.set(collarInfo.localPos[0], collarInfo.localPos[1], collarInfo.localPos[2] - collarInfo.radius * 0.92);
    collarMesh.rotation.x = Math.PI * 0.44;
    collarInfo.bone.add(collarMesh);
    collarGeo.dispose();

    const bowAnchor = neck.evalNeckSurfaceAt(0.26, 115 * Math.PI / 180, 0.008 * S);
    for (const sgn of [-1, 1]) {
        const tailGeo = makeTaperedTube(
            [[0, 0, 0], [0.028 * S, -0.045 * S, sgn * 0.024 * S], [0.042 * S, -0.095 * S, sgn * 0.036 * S]],
            [0.011 * S, 0.014 * S, 0.009 * S], 8, 6, { profile: 'ribbon', aspect: 0.35, normalHint: [1, 0, 0] }
        );
        const tailMesh = makeMesh(`swan_ribbon_tail_${sgn > 0 ? 'a' : 'b'}`, tailGeo, matRibbon);
        tailMesh.position.set(bowAnchor.localPos[0], bowAnchor.localPos[1], bowAnchor.localPos[2]);
        bowAnchor.bone.add(tailMesh);
        tailGeo.dispose();
    }
    const knotMesh = makeMesh('swan_ribbon_knot', makeSmoothBlob(0.018 * S, { scaleX: 0.85, scaleY: 0.95, scaleZ: 1.25 }), matRibbon);
    knotMesh.position.set(bowAnchor.localPos[0], bowAnchor.localPos[1], bowAnchor.localPos[2]);
    bowAnchor.bone.add(knotMesh);

    if (hasRoyalCrown) {
        const broochPt = neck.evalNeckSurfaceAt(0.26, Math.PI, 0.012 * S);
        const bezelGeo = makeLatheProfile([[0, -0.006 * S], [0.024 * S, -0.004 * S], [0.026 * S, 0.006 * S], [0.018 * S, 0.010 * S], [0, 0.010 * S]], 12);
        const bezel = makeMesh('swan_neck_brooch', bezelGeo, matGold);
        bezel.position.set(broochPt.localPos[0], broochPt.localPos[1], broochPt.localPos[2]);
        bezel.rotation.x = Math.PI * 0.5;
        broochPt.bone.add(bezel);
        bezelGeo.dispose();
        const broochGem = makeMesh('swan_brooch_gem', makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), matGlow, false);
        broochGem.position.set(broochPt.localPos[0], broochPt.localPos[1], broochPt.localPos[2] + 0.008 * S);
        broochPt.bone.add(broochGem);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neck.tipBone, neck.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-40, 40], z: [-20, 20] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_offset', [0.22, 0, 0], [0, 0, 0], { isPreview: false });

    const headSpec = {
        headProfile: 'avian_raptor',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: 0.070 * S,
        snoutH: 0.060 * S,
        snoutDrop: 0.012 * S
    };
    const headMesh = markNamedPart(makeMesh('swan_head', makeCreatureHeadLoft(headSpec), matPlumage));
    headOffset.add(headMesh);
    const face = buildCreatureFacialFeatures(headSpec, headMesh, headOffset, {
        skin: matPlumage, trim: matBeak, trimDark: matLore, horn: matBeak
    }, { faceHost: headOffset, archetypeRole: 'avian_raptor', irisColor: pal.eye, eyeRadius: 0.022 * S });

    const billPath = [[0, -0.002 * S, L.headLen * 0.42], [0, -0.010 * S, L.headLen * 0.72], [0, -0.020 * S, L.headLen * 0.42 + L.billLen]];
    const billStations = [
        { t: 0.0, profile: 'd_trim', scaleX: 0.036 * S, scaleY: 0.042 * S },
        { t: 0.55, profile: 'd_trim', scaleX: 0.030 * S, scaleY: 0.038 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.016 * S, scaleY: 0.028 * S }
    ];
    const billGeo = makeLoftSurface(billPath, billStations, { tubularSeg: 10, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] });
    headOffset.add(markNamedPart(makeMesh('swan_upper_bill', billGeo, matBeak)));
    billGeo.dispose();

    const nailGeo = makeSmoothBlob(0.018 * S, { scaleX: 1.05, scaleY: 0.65, scaleZ: 1.25 });
    const nailMesh = makeMesh('swan_bill_nail', nailGeo, matLore);
    nailMesh.position.set(0, -0.022 * S, L.headLen * 0.42 + L.billLen - 0.008 * S);
    headOffset.add(nailMesh);
    nailGeo.dispose();

    const knobGeo = makeSmoothBlob(0.026 * S, { scaleX: 0.92, scaleY: 1.08, scaleZ: 1.25 });
    const knobMesh = makeMesh('swan_basal_knob', knobGeo, matLore);
    knobMesh.position.set(0, 0.020 * S, L.headLen * 0.46);
    headOffset.add(knobMesh);
    knobGeo.dispose();

    for (const sgn of [-1, 1]) {
        const loreGeo = makeTaperedTube(
            [[sgn * 0.026 * S, 0.012 * S, L.headLen * 0.45], [sgn * 0.048 * S, 0.010 * S, L.headLen * 0.30]],
            [0.014 * S, 0.011 * S], 6, 6
        );
        headOffset.add(makeMesh(`swan_lore_mask_${sgn > 0 ? 'l' : 'r'}`, loreGeo, matLore));
        loreGeo.dispose();
    }

    if (hasRoyalCrown) {
        const crownPt = evalCreatureHeadPoint(headSpec, 0.30, 0, -0.006 * S);
        const crownGroup = new THREE.Group();
        crownGroup.name = 'swan_royal_crown_grp';
        crownGroup.position.set(crownPt[0], crownPt[1], crownPt[2]);
        crownGroup.rotation.set(-0.08, 0, 0.05);
        headOffset.add(crownGroup);

        const rBand = 0.044 * S;
        const bandGeo = makeLatheProfile([
            [rBand * 0.88, 0], [rBand * 1.02, 0.004 * S], [rBand * 1.08, 0.022 * S],
            [rBand * 0.92, 0.024 * S], [rBand * 0.86, 0.006 * S], [rBand * 0.88, 0]
        ], lodSeg(16, 10));
        crownGroup.add(markNamedPart(makeMesh('swan_crown_band', bandGeo, matGold)));
        bandGeo.dispose();

        for (let i = 0; i < 5; i++) {
            const ang = (i / 5) * Math.PI * 2;
            const isFront = i === 0;
            const spireH = (isFront ? 0.048 : 0.032) * S;
            const spireGeo = makeLatheProfile([[0, 0], [0.009 * S, 0.004 * S], [0.004 * S, spireH * 0.72], [0.007 * S, spireH * 0.88], [0, spireH]], 8);
            const spire = makeMesh(`swan_crown_spire_${i}`, spireGeo, matGold);
            spire.position.set(Math.sin(ang) * rBand * 0.96, 0.018 * S, Math.cos(ang) * rBand * 0.96);
            crownGroup.add(spire);
            spireGeo.dispose();
        }
        const crownGem = makeMesh('swan_crown_gem', makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), matGlow, false);
        crownGem.position.set(0, 0.028 * S, rBand * 1.05);
        crownGroup.add(crownGem);
    }

    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapPt = torsoSpec.evalSurfaceAt(L.halfL * 0.26, sgn * (66 * Math.PI / 180), -0.016 * S);
        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body',
            wingType: 'avian',
            scale: S,
            scapulaPos: scapPt,
            humerusLength: L.humerusLength,
            radiusLength: L.radiusLength,
            manusLength: L.manusLength,
            foldAmount: wingFold
        });
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);
        buildAvianWingPlumage(chain, {
            primary: matPlumage,
            covert: matCovert,
            tip: matTip,
            frame: matCovert
        }, {
            scale: S,
            style: 'avian_organic',
            scapularCount: 5,
            secondaryCount: 7,
            primaryCount: 8,
            chordScale: 1.05
        });
        wingChains[side] = chain;
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matPlumage, {
        scale: S,
        style: 'terrestrial',
        name: 'swan_tail_base',
        zAttach: -L.halfL * 0.76,
        length: L.tailLen,
        droopY: -0.02 * S,
        rMid: 0.064 * S,
        rTip: 0.026 * S,
        boneCount: 2,
        bonePrefix: 'tail',
        limitsDeg: { x: [-25, 30], y: [-30, 30] }
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 25], y: [-25, 25] } });
    }

    const tailFeatherCount = 7;
    for (let i = 0; i < tailFeatherCount; i++) {
        const frac = (i / (tailFeatherCount - 1)) * 2 - 1;
        const fLen = (0.24 - Math.abs(frac) * 0.055) * S;
        const fGeo = makeFeatherGeo(fLen, 0.056 * S, 0.008 * S, {
            side: frac >= 0 ? 'l' : 'r',
            droop: -0.04 * S,
            style: 'avian_organic'
        });
        const fMesh = makeMesh(`swan_tail_feather_${i}`, fGeo, Math.abs(frac) > 0.6 ? matTip : matPlumage);
        fMesh.position.set(frac * 0.025 * S, 0.006 * S + (1 - Math.abs(frac)) * 0.010 * S, -0.015 * S);
        fMesh.rotation.set(0.24, Math.PI + frac * 0.42, frac * 0.08);
        tailRes.tipBone.add(fMesh);
        fGeo.dispose();
    }

    if (hasRoyalCrown) {
        for (const sgn of [-1, 1]) {
            const plumeGeo = makeFeatherGeo(0.22 * S, 0.044 * S, 0.007 * S, {
                side: sgn > 0 ? 'l' : 'r',
                droop: -0.06 * S,
                curveX: sgn * 0.04 * S,
                style: 'plume_phoenix'
            });
            const plume = makeMesh(`swan_royal_tail_plume_${sgn > 0 ? 'l' : 'r'}`, plumeGeo, matCovert);
            plume.position.set(sgn * 0.032 * S, 0.028 * S, -0.01 * S);
            plume.rotation.set(0.38, Math.PI + sgn * 0.28, sgn * 0.14);
            tailRes.bones[0].add(plume);
            plumeGeo.dispose();
        }
    }

    addSocket('head_top', headOffset, [0, L.craniumH * 0.62, 0.02 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headOffset, [0, -0.02 * S, L.headLen * 0.42 + L.billLen], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(bodyOffset, { name: 'col_swan_body', type: 'capsule', axis: 'z', parentNode: bodyOffset, layer: 'creature' });
    addAutoCollider(wingChains.l.elbowPivot, { name: 'col_swan_wing_l', type: 'box', parentNode: wingChains.l.elbowPivot, layer: 'creature' });
    addAutoCollider(wingChains.r.elbowPivot, { name: 'col_swan_wing_r', type: 'box', parentNode: wingChains.r.elbowPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(L.fullWingSpan.toFixed(4)),
            humerusLength: Number(L.humerusLength.toFixed(4)),
            radiusLength: Number(L.radiusLength.toFixed(4)),
            manusLength: Number(L.manusLength.toFixed(4)),
            foldedWidth: Number(L.foldedWidth.toFixed(4))
        }
    });
}