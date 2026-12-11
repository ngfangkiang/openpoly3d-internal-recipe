// Asset: cockatoo | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 2C aquatic_flyer (Avian) | 3-Stage Z-Fold Feathered Wings + Articulated Crest
export const meta = {
    id: 'cockatoo',
    name: 'Sulphur-Crested Cockatoo',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'articulated_wings', 'expressive_crest'],
    sceneTags: ['bird', 'cockatoo', 'parrot', 'avian', 'tropical', 'wildlife', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sulphur_white', options: ['sulphur_white', 'galah_rose', 'major_mitchell', 'palm_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 1.28, min: 1.00, max: 1.56, step: 0.08 },
        wingFold: { type: 'number', group: 'proportion', default: 0.15, min: 0.0, max: 0.75, step: 0.15 },
        crestStyle: { type: 'select', group: 'structure', default: 'royal_fan', options: ['royal_fan', 'swept_plume', 'sleek_tuft'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sulphur-Crested Hero', values: { colorway: 'sulphur_white', accentColor: '', wingSpan: 1.28, wingFold: 0.15, crestStyle: 'royal_fan', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Perched Galah', values: { colorway: 'galah_rose', accentColor: '', wingSpan: 1.00, wingFold: 0.60, crestStyle: 'sleek_tuft', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Major Mitchell Soar', values: { colorway: 'major_mitchell', accentColor: '', wingSpan: 1.56, wingFold: 0.0, crestStyle: 'royal_fan', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Starlight Palm Cockatoo', values: { colorway: 'palm_obsidian', accentColor: '#00E5FF', wingSpan: 1.36, wingFold: 0.15, crestStyle: 'royal_fan', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Galah Canopy Glide', values: { colorway: 'galah_rose', accentColor: '#FF9E2C', wingSpan: 1.20, wingFold: 0.45, crestStyle: 'swept_plume', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['scarlet_macaw', 'toucan_canopy', 'tropical_perch_branch', 'wooden_birdhouse_prop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, buildCreatureNeck, makeCreatureHeadLoft, evalCreatureHeadPoint,
        buildCreatureFacialFeatures, makeBackMountWingChain, buildAvianWingPlumage, makeFeatherGeo,
        buildCreatureTail, makeCurvedPatch, makeTaperedTube, makeLatheProfile, makeSmoothBlob, makeFaceted,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sulphur_white', 'galah_rose', 'major_mitchell', 'palm_obsidian'], 'sulphur_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpanVal = clamp(options.wingSpan, 1.00, 1.56, 1.28);
    const wingFold = clamp(options.wingFold, 0.0, 0.75, 0.15);
    const crestStyle = pick(options.crestStyle, ['royal_fan', 'swept_plume', 'sleek_tuft'], 'royal_fan');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan: wingSpanVal, wingFold, crestStyle, nightMode, scale: S });

    const PALETTES = {
        sulphur_white: { body: '#F7F5EE', primary: '#FFFFFF', covert: '#EDE7D5', crest: '#FFD426', cheek: '#FFE88A', beak: '#2E333B', feet: '#5C6470', iris: '#241812', glow: '#FFE066' },
        galah_rose: { body: '#E57A93', primary: '#C6CCD4', covert: '#A8B1BD', crest: '#F9C5D1', cheek: '#F49BB0', beak: '#D8CFC2', feet: '#6E747E', iris: '#3A1D24', glow: '#FF85A1' },
        major_mitchell: { body: '#FFF1E6', primary: '#FBE4D8', covert: '#F3C5B5', crest: '#FF6B5B', cheek: '#FF9E8A', beak: '#E3D5C5', feet: '#7C7A78', iris: '#382018', glow: '#FF9E2C' },
        palm_obsidian: { body: '#2C3038', primary: '#1F232A', covert: '#3D434F', crest: '#D93B4E', cheek: '#E84A5F', beak: '#171A20', feet: '#464C56', iris: '#FF5A6E', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.sulphur_white;
    const crestHex = resolveHex(accentColor, pal.crest);
    const glowHex = resolveHex(accentColor, pal.glow);

    const chestRx = 0.145 * S;
    const scapulaX = chestRx * 0.80;
    const wingSpanMeters = wingSpanVal * S;
    const wingArmTotal = Math.max(0.28 * S, wingSpanMeters * 0.5 - scapulaX);
    const humerusLen = wingArmTotal * 0.34;
    const radiusLen = wingArmTotal * 0.36;
    const manusLen = wingArmTotal * 0.30;

    const L = strictLayout({
        S,
        bodyLen: 0.54 * S,
        halfL: 0.27 * S,
        chestRx,
        chestRy: 0.172 * S,
        scapulaX,
        wingSpan: wingSpanMeters,
        humerusLen,
        radiusLen,
        manusLen,
        foldedWidth: scapulaX * 2 + humerusLen * (1 - wingFold * 0.55) * 0.72,
        neckH: 0.135 * S,
        neckFwd: 0.072 * S,
        headLen: 0.235 * S,
        craniumW: 0.172 * S,
        craniumH: 0.162 * S,
        snoutW: 0.088 * S,
        snoutH: 0.102 * S,
        snoutDrop: 0.030 * S,
        tailLen: 0.34 * S,
        hasExplorerBand: crestStyle !== 'sleek_tuft'
    });

    const matBody = makeMat('mat_cockatoo_body', 'organic_skin', { color: pal.body, roughness: 0.56, metalness: 0.02, microKind: 'cloth_fold' });
    const matPrimary = makeMat('mat_cockatoo_primary', 'primary_surface', { color: pal.primary, roughness: 0.50, metalness: 0.03, microKind: 'cloth_fold' });
    const matCovert = makeMat('mat_cockatoo_covert', 'secondary_trim', { color: pal.covert, roughness: 0.46, metalness: 0.04 });
    const matCrest = makeMat('mat_cockatoo_crest', 'cloth_accent', { color: crestHex, roughness: 0.42, metalness: 0.04 });
    const matCheek = makeMat('mat_cockatoo_cheek', 'organic_skin', { color: pal.cheek, roughness: 0.44, metalness: 0.02 });
    const matBeak = makeMat('mat_cockatoo_beak', 'stone_mineral', { color: pal.beak, roughness: 0.24, metalness: 0.08, microKind: 'horn_bone' });
    const matFeet = makeMat('mat_cockatoo_feet', 'organic_skin', { color: pal.feet, roughness: 0.72, metalness: 0.02, microKind: 'scales' });
    const matBrass = makeMat('mat_cockatoo_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_cockatoo_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sulphur_white;
        const cHex = rHex(applied.accentColor, p.crest);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cockatoo_body) matByName.mat_cockatoo_body.color.set(p.body);
        if (matByName.mat_cockatoo_primary) matByName.mat_cockatoo_primary.color.set(p.primary);
        if (matByName.mat_cockatoo_covert) matByName.mat_cockatoo_covert.color.set(p.covert);
        if (matByName.mat_cockatoo_crest) matByName.mat_cockatoo_crest.color.set(cHex);
        if (matByName.mat_cockatoo_cheek) matByName.mat_cockatoo_cheek.color.set(p.cheek);
        if (matByName.mat_cockatoo_beak) matByName.mat_cockatoo_beak.color.set(p.beak);
        if (matByName.mat_cockatoo_feet) matByName.mat_cockatoo_feet.color.set(p.feet);
        if (matByName.mat_cockatoo_glow) {
            matByName.mat_cockatoo_glow.color.set(gHex);
            setDayEmissive(matByName.mat_cockatoo_glow, gHex, 0.20);
            setNightEmissive(matByName.mat_cockatoo_glow, gHex, 1.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-40, 40], z: [-30, 30] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.26, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.chestRx, L.chestRy, 0.76, 0.54, 0.024 * S, {
        dorsalRidge: 0.05, sternalKeel: 0.19, bellyFlat: 0.06
    });
    const torsoMesh = markNamedPart(makeMesh('cockatoo_torso', torsoSpec.makeTorsoGeo(), matBody));
    bodyOffset.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.36);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.45);

    const breastGeo = makeCurvedPatch(sFront.rx * 1.32, L.bodyLen * 0.56, 0.012 * S, 1 / (sFront.rx * 1.1), 0.18, { oval: 0.88 });
    const breastMesh = makeMesh('cockatoo_breast_down', breastGeo, matCovert);
    breastMesh.rotation.x = Math.PI * 0.5;
    breastMesh.position.set(0, sMid.botY + 0.008 * S, 0.02 * S);
    bodyOffset.add(breastMesh);
    breastGeo.dispose();

    const mantleGeo = makeCurvedPatch(sMid.rx * 1.24, L.bodyLen * 0.52, 0.012 * S, 1 / (sMid.rx * 1.05), 0.12, { oval: 0.84 });
    const mantleMesh = makeMesh('cockatoo_dorsal_mantle', mantleGeo, matCovert);
    mantleMesh.rotation.x = -Math.PI * 0.5;
    mantleMesh.position.set(0, sMid.topY - 0.006 * S, -0.02 * S);
    bodyOffset.add(mantleMesh);
    mantleGeo.dispose();

    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body',
            wingType: 'avian',
            scale: S,
            scapulaPos: [sgn * L.scapulaX, sFront.topY - 0.036 * S, L.halfL * 0.22],
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount: wingFold
        });
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);
        buildAvianWingPlumage(chain, {
            primary: matPrimary,
            covert: matCovert,
            tip: matCrest,
            frame: matBody
        }, {
            scale: S,
            style: 'avian_organic',
            scapularCount: 4,
            secondaryCount: 6,
            primaryCount: 7,
            chordScale: 1.04
        });
        wingChains[side] = chain;
    }

    const neck = buildCreatureNeck(torsoSpec, bodyOffset, matBody, {
        scale: S,
        zNeck: L.halfL * 0.80,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.56,
        rMid: L.chestRy * 0.48,
        rTip: L.chestRy * 0.42,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        boneCount: 3,
        pivotName: 'neck_pivot',
        bonePrefix: 'neck',
        name: 'cockatoo_neck'
    });
    markNamedPart(neck.neckPivot);

    const throatAnchor = neck.evalNeckSurfaceAt(0.42, Math.PI, -0.008 * S);
    const throatBibGeo = makeSmoothBlob(0.052 * S, { scaleX: 1.18, scaleY: 0.78, scaleZ: 0.85, amp: 0.06, freq: 3 });
    const throatBib = makeMesh('cockatoo_throat_ruff', throatBibGeo, matBody);
    throatBib.position.set(throatAnchor.localPos[0], throatAnchor.localPos[1], throatAnchor.localPos[2]);
    throatAnchor.bone.add(throatBib);
    throatBibGeo.dispose();

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neck.tipBone, neck.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 30], y: [-55, 55], z: [-22, 22] }
    }));

    const headSpec = {
        headProfile: 'avian_raptor',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: L.snoutDrop
    };
    const headMesh = markNamedPart(makeMesh('cockatoo_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matBody, primary: matBody, trim: matBeak, horn: matBeak, trimDark: matBeak
    }, {
        archetypeRole: 'avian_raptor',
        irisColor: pal.iris,
        pupilShape: 'round',
        eyeRadius: 0.026 * S,
        hasArticulatedJaw: true
    });

    const cerePt = evalCreatureHeadPoint(headSpec, 0.70, 0, 0.002 * S);
    const cereGeo = makeSmoothBlob(0.024 * S, { scaleX: 1.35, scaleY: 0.55, scaleZ: 0.75, amp: 0.04 });
    const cereMesh = makeMesh('cockatoo_beak_cere', cereGeo, matFeet);
    cereMesh.position.set(cerePt[0], cerePt[1], cerePt[2]);
    headPivot.add(cereMesh);
    cereGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheekPt = evalCreatureHeadPoint(headSpec, 0.48, sgn * 84, -0.006 * S);
        const cheekGeo = makeSmoothBlob(0.036 * S, { scaleX: 0.52, scaleY: 0.92, scaleZ: 1.12, amp: 0.05, freq: 2 });
        const cheekMesh = makeMesh(`cockatoo_cheek_${side}`, cheekGeo, matCheek);
        cheekMesh.position.set(cheekPt[0], cheekPt[1], cheekPt[2]);
        headPivot.add(cheekMesh);
        cheekGeo.dispose();

        const jowlPt = evalCreatureHeadPoint(headSpec, 0.42, sgn * 108, -0.010 * S);
        const jowlGeo = makeFeatherGeo(0.072 * S, 0.028 * S, 0.010 * S, { segL: 4, ringPts: 6, droop: 0.014 * S, side });
        const jowlMesh = makeMesh(`cockatoo_jowl_tuft_${side}`, jowlGeo, matBody);
        jowlMesh.position.set(jowlPt[0], jowlPt[1], jowlPt[2]);
        jowlMesh.rotation.set(0.28, Math.PI + sgn * 0.48, sgn * 0.22);
        headPivot.add(jowlMesh);
        jowlGeo.dispose();
    }

    const crestOrigin = evalCreatureHeadPoint(headSpec, 0.36, 0, -0.016 * S);
    const crestPivot = markNamedPart(mountPivotAtLocal('crest_pivot', headPivot, crestOrigin, {
        role: 'crest_fan', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-40, 35] }
    }));
    const crestBasePitch = crestStyle === 'royal_fan' ? 0.14 : (crestStyle === 'swept_plume' ? -0.18 : -0.44);
    const crestOffset = makeOffsetGroup(crestPivot, 'crest_offset', { rot: [crestBasePitch, 0, 0] });

    const crestCount = crestStyle === 'royal_fan' ? 7 : (crestStyle === 'swept_plume' ? 4 : 2);
    for (let i = 0; i < crestCount; i++) {
        const t = crestCount > 1 ? i / (crestCount - 1) : 0.5;
        const plumeLen = (crestStyle === 'royal_fan' ? (0.24 - t * 0.085) : (crestStyle === 'swept_plume' ? (0.20 - t * 0.05) : (0.12 - t * 0.025))) * S;
        const plumeW = (0.032 - t * 0.008) * S;
        const plumeGeo = makeFeatherGeo(plumeLen, plumeW, 0.009 * S, {
            segL: 5, ringPts: 6, droop: -0.042 * S * (1 - t * 0.35), curveX: (i === 0 ? 0.012 : 0) * S, style: 'plume_phoenix'
        });
        const plumeMesh = makeMesh(`cockatoo_crest_plume_${i + 1}`, plumeGeo, matCrest);
        const pitchAng = -0.92 + t * (crestStyle === 'royal_fan' ? 0.96 : 0.56);
        const yawSpread = (i % 2 === 0 ? 1 : -1) * (0.04 + t * 0.06);
        plumeMesh.position.set(0, -t * 0.014 * S, -t * 0.036 * S);
        plumeMesh.rotation.set(pitchAng, Math.PI + yawSpread, 0);
        crestOffset.add(plumeMesh);
        plumeGeo.dispose();
    }

    const crestGem = makeMesh('cockatoo_crest_spark', makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), matGlow, false);
    crestGem.position.set(0, 0.135 * S, 0.012 * S);
    crestOffset.add(crestGem);

    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matBody, {
        scale: S,
        style: 'terrestrial',
        name: 'cockatoo_tail_base',
        length: L.tailLen * 0.38,
        rMid: 0.046 * S,
        rTip: 0.026 * S,
        boneCount: 3,
        bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_fan', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-22, 22] } });
    }

    const tailAngles = [-0.34, -0.17, 0, 0.17, 0.34];
    for (const [idx, yaw] of tailAngles.entries()) {
        const edgeRatio = Math.abs(yaw) / 0.34;
        const rectLen = L.tailLen * (0.86 - edgeRatio * 0.12);
        const rectGeo = makeFeatherGeo(rectLen, 0.056 * S, 0.009 * S, {
            segL: 5, ringPts: 6, droop: 0.018 * S, side: yaw >= 0 ? 'l' : 'r'
        });
        const rectMesh = makeMesh(`cockatoo_tail_feather_${idx + 1}`, rectGeo, idx === 2 ? matPrimary : matCovert);
        rectMesh.position.set(Math.sin(yaw) * 0.012 * S, -edgeRatio * 0.006 * S, 0.026 * S);
        rectMesh.rotation.set(0.06, Math.PI + yaw, 0);
        tailRes.tipBone.add(rectMesh);
        rectGeo.dispose();
    }

    const underTailGeo = makeFeatherGeo(L.tailLen * 0.50, 0.072 * S, 0.012 * S, { segL: 4, ringPts: 6, droop: 0.012 * S });
    const underTail = makeMesh('cockatoo_undertail_covert', underTailGeo, matCrest);
    underTail.position.set(0, -0.016 * S, 0.024 * S);
    underTail.rotation.set(0.14, Math.PI, 0);
    tailRes.tipBone.add(underTail);
    underTailGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const footAnchor = torsoSpec.evalSurfaceAt(-L.halfL * 0.18, sgn * (148 * Math.PI / 180), -0.022 * S);
        const footPivot = markNamedPart(mountPivotAtLocal(`foot_${side}_pivot`, bodyOffset, footAnchor, {
            role: 'bird_foot', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 35], z: [-15, 15] }
        }));
        const footOffset = makeOffsetGroup(footPivot, `foot_${side}_offset`, { rot: [0.42, 0, sgn * 0.06] });

        const thighGeo = makeLatheProfile([
            [0, 0.022 * S], [0.036 * S, 0.016 * S], [0.034 * S, -0.020 * S],
            [0.022 * S, -0.052 * S], [0, -0.056 * S]
        ], 10);
        footOffset.add(makeMesh(`cockatoo_thigh_${side}`, thighGeo, matBody));
        thighGeo.dispose();

        const tarsusGeo = makeTaperedTube([
            [0, -0.044 * S, 0], [0, -0.088 * S, -0.012 * S], [0, -0.118 * S, 0.004 * S]
        ], [0.014 * S, 0.011 * S, 0.013 * S], 6, 8);
        footOffset.add(makeMesh(`cockatoo_tarsus_${side}`, tarsusGeo, matFeet));
        tarsusGeo.dispose();

        const toeDirs = [[0.24, 1], [-0.24, 1], [0.20, -1], [-0.20, -1]];
        for (const [tIdx, [spread, dirZ]] of toeDirs.entries()) {
            const toeLen = (dirZ > 0 ? 0.052 : 0.042) * S;
            const toeGeo = makeTaperedTube([
                [0, -0.116 * S, 0.004 * S],
                [spread * 0.045 * S, -0.124 * S, 0.004 * S + dirZ * toeLen * 0.55],
                [spread * 0.070 * S, -0.138 * S, 0.004 * S + dirZ * toeLen]
            ], [0.009 * S, 0.0075 * S, 0.005 * S], 5, 6);
            footOffset.add(makeMesh(`cockatoo_toe_${side}_${tIdx + 1}`, toeGeo, matFeet));
            toeGeo.dispose();

            const talonGeo = makeTaperedTube([
                [spread * 0.066 * S, -0.135 * S, 0.004 * S + dirZ * toeLen * 0.92],
                [spread * 0.074 * S, -0.150 * S, 0.004 * S + dirZ * (toeLen + 0.016 * S)]
            ], [0.005 * S, 0.0015 * S], 4, 6);
            footOffset.add(makeMesh(`cockatoo_talon_${side}_${tIdx + 1}`, talonGeo, matBeak));
            talonGeo.dispose();
        }

        if (side === 'l' && L.hasExplorerBand) {
            const bandGeo = makeLatheProfile([
                [0, -0.068 * S], [0.0175 * S, -0.068 * S], [0.0195 * S, -0.074 * S],
                [0.0195 * S, -0.090 * S], [0.0175 * S, -0.096 * S], [0, -0.096 * S]
            ], 12);
            const bandMesh = makeMesh('cockatoo_leg_band_l', bandGeo, matBrass);
            bandMesh.position.set(0, 0, -0.006 * S);
            footOffset.add(bandMesh);
            bandGeo.dispose();

            const charmGem = makeMesh('cockatoo_band_charm_l', makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)), matGlow, false);
            charmGem.position.set(0.022 * S, -0.088 * S, 0.002 * S);
            footOffset.add(charmGem);
        }
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.56, L.headLen * 0.22], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.02 * S, L.headLen * 0.78], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(bodyOffset, { name: 'col_cockatoo_body', type: 'capsule', axis: 'z', parentNode: bodyOffset, layer: 'creature' });
    addAutoCollider(wingChains.l.elbowPivot, { name: 'col_wing_l', type: 'box', parentNode: wingChains.l.elbowPivot, layer: 'creature' });
    addAutoCollider(wingChains.r.elbowPivot, { name: 'col_wing_r', type: 'box', parentNode: wingChains.r.elbowPivot, layer: 'creature' });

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