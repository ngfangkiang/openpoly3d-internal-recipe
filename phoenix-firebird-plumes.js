// Asset: phoenix_firebird_plumes | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Mythical Phoenix Firebird with 3-stage Z-fold avian plumage wings and 3-tier layered tail plumes.
// Rig: aquatic_flyer | Pivot: center (locked) | 4-view vinyl_chibi craftsmanship.

export const meta = {
    id: 'phoenix_firebird_plumes',
    name: 'Phoenix Firebird with Layered Tail Plumes',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'avian_wings', 'emissive_plumes'],
    sceneTags: ['phoenix', 'firebird', 'avian', 'bird', 'mythical', 'flyer', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'solar_crimson', options: ['solar_crimson', 'azure_ember', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        wingFold: { type: 'number', group: 'proportion', default: 0.1, min: 0.0, max: 0.7, step: 0.05 },
        tailPlumeLayers: { type: 'select', group: 'structure', default: 'triple', options: ['single', 'double', 'triple'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Solar Phoenix Hero',
            values: { colorway: 'solar_crimson', accentColor: '', wingSpan: 1.0, wingFold: 0.1, tailPlumeLayers: 'triple', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Tucked Ember Fledgling',
            values: { colorway: 'solar_crimson', accentColor: '#FFB347', wingSpan: 0.85, wingFold: 0.55, tailPlumeLayers: 'single', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Imperial Obsidian Sovereign',
            values: { colorway: 'obsidian_gold', accentColor: '#FF6B1A', wingSpan: 1.2, wingFold: 0.0, tailPlumeLayers: 'triple', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Azure Soulfire Flight',
            values: { colorway: 'azure_ember', accentColor: '#00E5FF', wingSpan: 1.05, wingFold: 0.15, tailPlumeLayers: 'triple', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Diving Falcon Plume',
            values: { colorway: 'azure_ember', accentColor: '#FF9E2C', wingSpan: 1.1, wingFold: 0.3, tailPlumeLayers: 'double', nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['volcanic_phoenix_perch', 'solar_ember_crest_wings', 'firebird_feather_staff', 'ember_orb_familiar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, buildCreatureNeck, buildCreatureTail,
        makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        makeBackMountWingChain, buildAvianWingPlumage, makeFeatherGeo,
        makeSculptedPawOrHoof, makeCurvedPatch, makeTaperedTube, makeLatheProfile, makeFaceted,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['solar_crimson', 'azure_ember', 'obsidian_gold'], 'solar_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 0.85, 1.2, 1.0);
    const wingFold = clamp(options.wingFold, 0.0, 0.7, 0.1);
    const tailPlumeLayers = pick(options.tailPlumeLayers, ['single', 'double', 'triple'], 'triple');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, wingFold, tailPlumeLayers, nightMode, scale: S });

    const PALETTES = {
        solar_crimson: { primary: '#C9342B', covert: '#F08A24', belly: '#FFF0D4', dark: '#4A1A1A', metal: '#D9A441', glow: '#FF9E2C' },
        azure_ember: { primary: '#2466B8', covert: '#47B5E8', belly: '#E8F7FF', dark: '#1A2740', metal: '#C8D4E0', glow: '#00E5FF' },
        obsidian_gold: { primary: '#2F2A33', covert: '#B84226', belly: '#52444B', dark: '#1B171E', metal: '#E0AD42', glow: '#FF6B1A' }
    };
    const pal = PALETTES[colorway] || PALETTES.solar_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bodyLen: 0.84 * S,
        halfL: 0.42 * S,
        chestRx: 0.19 * S,
        chestRy: 0.22 * S,
        headLen: 0.34 * S,
        craniumW: 0.21 * S,
        craniumH: 0.19 * S,
        neckH: 0.26 * S,
        neckFwd: 0.15 * S,
        humerusLen: 0.34 * wingSpan * S,
        radiusLen: 0.40 * wingSpan * S,
        manusLen: 0.46 * wingSpan * S,
        tailCoreLen: 0.36 * S,
        hasMidPlumes: tailPlumeLayers === 'double' || tailPlumeLayers === 'triple' ? 1 : 0,
        hasGrandPlumes: tailPlumeLayers === 'triple' ? 1 : 0
    });

    const matPrimary = makeMat('mat_phoenix_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.54, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matCovert = makeMat('mat_phoenix_covert', 'secondary_trim', {
        color: pal.covert, roughness: 0.44, metalness: 0.06
    });
    const matBelly = makeMat('mat_phoenix_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.62, metalness: 0.02
    });
    const matDark = makeMat('mat_phoenix_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.68, metalness: 0.04, microKind: 'horn_bone'
    });
    const matGold = makeMat('mat_phoenix_gold', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.86
    });
    const matGlow = makeMat('mat_phoenix_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.solar_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_phoenix_primary) matByName.mat_phoenix_primary.color.set(p.primary);
        if (matByName.mat_phoenix_covert) matByName.mat_phoenix_covert.color.set(p.covert);
        if (matByName.mat_phoenix_belly) matByName.mat_phoenix_belly.color.set(p.belly);
        if (matByName.mat_phoenix_dark) matByName.mat_phoenix_dark.color.set(p.dark);
        if (matByName.mat_phoenix_gold) matByName.mat_phoenix_gold.color.set(p.metal);
        if (matByName.mat_phoenix_glow) {
            matByName.mat_phoenix_glow.color.set(g);
            setDayEmissive(matByName.mat_phoenix_glow, g, 0.35);
            setNightEmissive(matByName.mat_phoenix_glow, g, 1.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-30, 30] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.26, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.chestRx, L.chestRy, 0.74, 0.54, 0.04 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.20
    });
    const torsoMesh = markNamedPart(makeMesh('phoenix_torso', torsoSpec.makeTorsoGeo(), matPrimary));
    bodyOffset.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0.06 * S);
    const breastGeo = makeCurvedPatch(sMid.rx * 1.24, L.bodyLen * 0.54, 0.010 * S, 1 / (sMid.rx * 0.98), 0, { oval: 0.88 });
    const breastMesh = makeMesh('phoenix_breast_plume', breastGeo, matBelly);
    breastMesh.rotation.x = Math.PI * 0.5;
    breastMesh.position.set(0, sMid.botY + 0.005 * S, 0.06 * S);
    bodyOffset.add(breastMesh);
    breastGeo.dispose();

    const mantlePts = [
        torsoSpec.evalSurfaceAt(L.halfL * 0.62, 0, 0.005 * S),
        torsoSpec.evalSurfaceAt(L.halfL * 0.15, 0, 0.008 * S),
        torsoSpec.evalSurfaceAt(-L.halfL * 0.35, 0, 0.006 * S),
        torsoSpec.evalSurfaceAt(-L.halfL * 0.72, 0, 0.003 * S)
    ];
    const mantleGeo = makeTaperedTube(mantlePts, [0.046 * S, 0.056 * S, 0.044 * S, 0.026 * S], 12, 8, {
        profile: 'd_trim', normalHint: [0, 1, 0]
    });
    bodyOffset.add(makeMesh('phoenix_dorsal_mantle', mantleGeo, matCovert));
    mantleGeo.dispose();

    const ruffAngles = [-1.05, -0.68, -0.34, 0, 0.34, 0.68, 1.05];
    for (const [i, ang] of ruffAngles.entries()) {
        const pt = torsoSpec.evalSurfaceAt(L.halfL * 0.64, ang + Math.PI, -0.006 * S);
        const fGeo = makeFeatherGeo(0.14 * S, 0.052 * S, 0.010 * S, {
            segL: 5, ringPts: 6, droop: 0.14, style: 'plume_phoenix', side: ang >= 0 ? 'l' : 'r'
        });
        const ruff = makeMesh(`phoenix_chest_ruff_${i}`, fGeo, i % 2 === 0 ? matCovert : matPrimary);
        ruff.rotation.order = 'YXZ';
        ruff.rotation.set(0.45, Math.PI - ang * 0.45, 0);
        ruff.position.set(pt[0], pt[1], pt[2]);
        bodyOffset.add(ruff);
        fGeo.dispose();
    }

    const neck = buildCreatureNeck(torsoSpec, bodyOffset, matPrimary, {
        scale: S, zNeck: L.halfL * 0.80, neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.52, rMid: L.chestRy * 0.38, rTip: L.chestRy * 0.30,
        craniumW: L.craniumW, craniumH: L.craniumH, boneCount: 3,
        name: 'phoenix_neck', pivotName: 'neck_pivot', bonePrefix: 'neck',
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-18, 18] }
    });
    markNamedPart(neck.neckPivot);
    for (const b of neck.bones) {
        registerJoint(b, { role: 'neck_chain', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-18, 18], y: [-24, 24], z: [-12, 12] } });
    }

    const throatUs = [0.22, 0.48, 0.74];
    for (const [i, u] of throatUs.entries()) {
        const th = neck.evalNeckSurfaceAt(u, Math.PI, 0.003 * S);
        const scuteGeo = makeFeatherGeo(0.085 * S, 0.044 * S, 0.009 * S, { segL: 4, ringPts: 6, droop: 0.18, style: 'plume_phoenix' });
        const scute = makeMesh(`phoenix_throat_plume_${i}`, scuteGeo, matBelly);
        scute.rotation.order = 'YXZ';
        scute.rotation.set(0.95, Math.PI, 0);
        scute.position.set(th.localPos[0], th.localPos[1], th.localPos[2]);
        th.bone.add(scute);
        scuteGeo.dispose();

        const hk = neck.evalNeckAt(u, 0.004 * S);
        const hackleGeo = makeFeatherGeo(0.125 * S, 0.036 * S, 0.008 * S, { segL: 4, ringPts: 6, droop: 0.12, style: 'plume_phoenix' });
        const hackle = makeMesh(`phoenix_neck_hackle_${i}`, hackleGeo, matCovert);
        hackle.rotation.order = 'YXZ';
        hackle.rotation.set(-0.32, Math.PI, 0);
        hackle.position.set(hk.localPos[0], hk.localPos[1], hk.localPos[2]);
        hk.bone.add(hackle);
        hackleGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neck.tipBone, neck.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-40, 40], z: [-20, 20] }
    }));
    const headSpec = {
        headProfile: 'avian_raptor', headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: 0.105 * S, snoutH: 0.115 * S, snoutDrop: 0.038 * S, browRidge: 0.018 * S
    };
    const headMesh = markNamedPart(makeMesh('phoenix_head', makeCreatureHeadLoft(headSpec), matPrimary));
    headPivot.add(headMesh);
    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matPrimary, primary: matPrimary, trim: matGold, horn: matGold, trimDark: matDark
    }, { archetypeRole: 'avian_raptor', irisColor: glowHex, pupilShape: 'round' });

    const crestSpecs = [
        { u: 0.42, len: 0.24 * S, w: 0.044 * S, pitch: 0.56, yaw: 0, mat: matCovert },
        { u: 0.32, len: 0.30 * S, w: 0.050 * S, pitch: 0.38, yaw: 0, mat: matPrimary },
        { u: 0.22, len: 0.26 * S, w: 0.042 * S, pitch: 0.18, yaw: 0, mat: matCovert }
    ];
    for (const [i, cs] of crestSpecs.entries()) {
        const pt = evalCreatureHeadPoint(headSpec, cs.u, 0, -0.012 * S);
        const cGeo = makeFeatherGeo(cs.len, cs.w, 0.009 * S, { segL: 5, ringPts: 6, droop: 0.20, style: 'plume_phoenix' });
        const crestMesh = makeMesh(`phoenix_crown_crest_${i}`, cGeo, cs.mat);
        crestMesh.rotation.order = 'YXZ';
        crestMesh.rotation.set(-cs.pitch, Math.PI + cs.yaw, 0);
        crestMesh.position.set(pt[0], pt[1], pt[2]);
        headPivot.add(crestMesh);
        cGeo.dispose();
    }

    const gemPt = evalCreatureHeadPoint(headSpec, 0.56, 0, 0.004 * S);
    const bezelGeo = makeLatheProfile([[0, -0.008 * S], [0.024 * S, -0.006 * S], [0.026 * S, 0.006 * S], [0, 0.008 * S]], 10);
    const bezel = makeMesh('phoenix_crown_bezel', bezelGeo, matGold);
    bezel.rotation.x = Math.PI * 0.42;
    bezel.position.set(gemPt[0], gemPt[1], gemPt[2]);
    headPivot.add(bezel);
    bezelGeo.dispose();
    const crownGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
    const crownGem = makeMesh('phoenix_crown_gem', crownGemGeo, matGlow, false);
    crownGem.scale.set(0.85, 1.35, 0.72);
    crownGem.position.set(gemPt[0], gemPt[1] + 0.003 * S, gemPt[2] + 0.009 * S);
    headPivot.add(crownGem);
    crownGemGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalCreatureHeadPoint(headSpec, 0.36, sgn * 72, -0.010 * S);
        const tuftLen = side === 'l' ? 0.26 * S : 0.17 * S;
        const eGeo = makeFeatherGeo(tuftLen, 0.038 * S, 0.008 * S, { segL: 5, ringPts: 6, droop: 0.22, style: 'plume_phoenix', side });
        const tuft = makeMesh(`phoenix_cheek_plume_${side}`, eGeo, side === 'l' ? matCovert : matPrimary);
        tuft.rotation.order = 'YXZ';
        tuft.rotation.set(-0.22, Math.PI - sgn * 0.36, 0);
        tuft.position.set(earPt[0], earPt[1], earPt[2]);
        headPivot.add(tuft);
        eGeo.dispose();
    }

    const wingChains = {};
    let scapulaHalfW = 0.16 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapPt = torsoSpec.evalSurfaceAt(L.halfL * 0.34, sgn * (64 * Math.PI / 180), -0.016 * S);
        if (side === 'l') scapulaHalfW = Math.abs(scapPt[0]);
        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body', wingType: 'avian', scale: S,
            scapulaPos: scapPt, humerusLength: L.humerusLen, radiusLength: L.radiusLen,
            manusLength: L.manusLen, foldAmount: wingFold
        });
        wingChains[side] = chain;
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);

        buildAvianWingPlumage(chain, {
            primary: matPrimary, covert: matCovert, tip: matGlow, frame: matDark
        }, {
            scale: S, style: 'plume_phoenix',
            scapularCount: 5, secondaryCount: 7, primaryCount: 8, chordScale: 1.08
        });

        const alulaGeo = makeFeatherGeo(0.14 * wingSpan * S, 0.036 * S, 0.008 * S, {
            segL: 4, ringPts: 6, droop: 0.10, style: 'plume_phoenix', side
        });
        const alula = makeMesh(`phoenix_wing_alula_${side}`, alulaGeo, matGold);
        alula.rotation.order = 'YXZ';
        alula.rotation.set(-0.18, sgn * 1.18, 0);
        alula.position.set(0, 0.014 * S, 0.025 * S);
        chain.wristHost.add(alula);
        alulaGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hipPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.24, sgn * (142 * Math.PI / 180), -0.018 * S);
        const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side}_pivot`, bodyOffset, hipPt, {
            role: 'avian_tuck_leg', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 45], z: [-15, 15] }
        }));
        const legOff = makeOffsetGroup(legPivot, `leg_${side}_offset`, { rot: [0.68, 0, sgn * 0.08] });

        const thighGeo = makeLatheProfile([
            [0, 0.02 * S], [0.056 * S, 0.0], [0.050 * S, -0.07 * S], [0.026 * S, -0.14 * S], [0, -0.15 * S]
        ], 10);
        legOff.add(makeMesh(`phoenix_thigh_${side}`, thighGeo, matPrimary));
        thighGeo.dispose();

        const tarsusGeo = makeTaperedTube([[0, -0.12 * S, 0], [0, -0.23 * S, 0.015 * S]], [0.020 * S, 0.015 * S], 6, 8);
        legOff.add(makeMesh(`phoenix_tarsus_${side}`, tarsusGeo, matGold));
        tarsusGeo.dispose();

        if (side === 'l') {
            const bandGeo = makeLatheProfile([
                [0.018 * S, -0.175 * S], [0.028 * S, -0.175 * S], [0.028 * S, -0.198 * S], [0.018 * S, -0.198 * S], [0.018 * S, -0.175 * S]
            ], 10);
            legOff.add(makeMesh('phoenix_talisman_band_l', bandGeo, matGold));
            bandGeo.dispose();
            const charmGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
            const charm = makeMesh('phoenix_talisman_gem_l', charmGeo, matGlow, false);
            charm.position.set(0.028 * S, -0.186 * S, 0.012 * S);
            legOff.add(charm);
            charmGeo.dispose();
        }

        const talon = makeSculptedPawOrHoof(`phoenix_talon_${side}`, 'reptile_talon', {
            primary: matGold, claw: matDark, trim: matDark
        }, { scale: 0.68 * S });
        talon.position.set(0, -0.23 * S, 0.018 * S);
        talon.rotation.x = 0.25;
        legOff.add(talon);
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matPrimary, {
        scale: S, style: 'ribbon_vertical', name: 'phoenix_tail_core',
        length: L.tailCoreLen, rBase: 0.066 * S, rMid: 0.042 * S, rTip: 0.018 * S,
        droopY: -0.04 * S, boneCount: 3, bonePrefix: 'tail', pivotName: 'tail_pivot'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_plume', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-28, 28], y: [-35, 35] } });
    }

    const baseFanAngles = [-0.58, -0.29, 0, 0.29, 0.58];
    for (const [i, yaw] of baseFanAngles.entries()) {
        const len = (0.36 - Math.abs(yaw) * 0.08) * S;
        const fGeo = makeFeatherGeo(len, 0.072 * S, 0.010 * S, {
            segL: 5, ringPts: 6, droop: 0.16, style: 'plume_phoenix', side: yaw >= 0 ? 'r' : 'l'
        });
        const plume = makeMesh(`phoenix_tail_tier1_${i}`, fGeo, matCovert);
        plume.rotation.order = 'YXZ';
        plume.rotation.set(-0.18, Math.PI + yaw, 0);
        plume.position.set(-Math.sin(yaw) * 0.02 * S, 0.022 * S, 0.02 * S);
        tailRes.bones[0].add(plume);
        fGeo.dispose();
    }

    if (L.hasMidPlumes) {
        const midFanAngles = [-0.74, -0.49, -0.24, 0, 0.24, 0.49, 0.74];
        for (const [i, yaw] of midFanAngles.entries()) {
            const len = (0.62 - Math.abs(yaw) * 0.14) * S;
            const fGeo = makeFeatherGeo(len, 0.082 * S, 0.011 * S, {
                segL: 6, ringPts: 6, droop: 0.24, style: 'plume_phoenix', side: yaw >= 0 ? 'r' : 'l'
            });
            const plume = makeMesh(`phoenix_tail_tier2_${i}`, fGeo, i % 2 === 0 ? matPrimary : matCovert);
            plume.rotation.order = 'YXZ';
            plume.rotation.set(-0.04, Math.PI + yaw, 0);
            plume.position.set(-Math.sin(yaw) * 0.025 * S, -0.010 * S, 0.025 * S);
            tailRes.bones[1].add(plume);
            fGeo.dispose();
        }
    }

    if (L.hasGrandPlumes) {
        const grandSpecs = [
            { yaw: -0.34, len: 0.88 * S, yOff: -0.032 * S, pitch: 0.10, side: 'l' },
            { yaw: 0.0, len: 1.06 * S, yOff: -0.022 * S, pitch: 0.06, side: 'l' },
            { yaw: 0.34, len: 0.88 * S, yOff: -0.032 * S, pitch: 0.10, side: 'r' }
        ];
        for (const [i, gs] of grandSpecs.entries()) {
            const gGeo = makeFeatherGeo(gs.len, 0.095 * S, 0.011 * S, {
                segL: 7, ringPts: 6, droop: 0.32, style: 'plume_phoenix', side: gs.side
            });
            const grandPlume = makeMesh(`phoenix_tail_tier3_${i}`, gGeo, i === 1 ? matCovert : matPrimary);
            grandPlume.rotation.order = 'YXZ';
            grandPlume.rotation.set(gs.pitch, Math.PI + gs.yaw, 0);
            grandPlume.position.set(-Math.sin(gs.yaw) * 0.02 * S, gs.yOff, 0.03 * S);
            tailRes.tipBone.add(grandPlume);
            gGeo.dispose();

            const tipDist = gs.len * 0.86;
            const ocellusHolder = new THREE.Group();
            ocellusHolder.name = `phoenix_ocellus_holder_${i}`;
            ocellusHolder.rotation.order = 'YXZ';
            ocellusHolder.rotation.set(gs.pitch, Math.PI + gs.yaw, 0);
            ocellusHolder.position.set(-Math.sin(gs.yaw) * 0.02 * S, gs.yOff, 0.03 * S);
            tailRes.tipBone.add(ocellusHolder);

            const ringGeo = makeLatheProfile([
                [0, -0.007 * S], [0.044 * S, -0.005 * S], [0.048 * S, 0.005 * S], [0, 0.007 * S]
            ], 12);
            const ring = makeMesh(`phoenix_ocellus_ring_${i}`, ringGeo, matGold);
            ring.scale.set(0.85, 1.0, 1.38);
            ring.position.set(0, -tipDist * 0.16, tipDist);
            ocellusHolder.add(ring);
            ringGeo.dispose();

            const eyeGeo = makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0));
            const eye = makeMesh(`phoenix_ocellus_ember_${i}`, eyeGeo, matGlow, false);
            eye.scale.set(0.82, 0.42, 1.35);
            eye.position.set(0, -tipDist * 0.16 + 0.009 * S, tipDist);
            ocellusHolder.add(eye);
            eyeGeo.dispose();
        }
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.56, L.headLen * 0.14], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.02 * S, L.headLen * 0.80], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('tail_fx', tailRes.tipBone, [0, -0.04 * S, -0.45 * S], [0, Math.PI, 0], { accepts: ['vfx_trail'] });

    addAutoCollider(bodyPivot, { name: 'col_phoenix_body', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(wingChains.l.elbowPivot, { name: 'col_phoenix_wing_l', type: 'box', parentNode: wingChains.l.elbowPivot, layer: 'creature' });
    addAutoCollider(wingChains.r.elbowPivot, { name: 'col_phoenix_wing_r', type: 'box', parentNode: wingChains.r.elbowPivot, layer: 'creature' });

    const totalWingSpan = 2 * (scapulaHalfW + L.humerusLen + L.radiusLen + L.manusLen);
    const totalTailLen = L.tailCoreLen + (L.hasGrandPlumes ? 1.02 * S : L.hasMidPlumes ? 0.58 * S : 0.34 * S);

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(totalWingSpan.toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            tailLength: Number(totalTailLen.toFixed(4))
        }
    });
}