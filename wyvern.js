// Asset: wyvern | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 2C aquatic_flyer (Winged Draconic Mount · 3-Stage Z-Fold Bat-Dragon Wings)
// Rig: body_pivot -> body_offset -> neck/head/jaw, 3-stage wings L/R, hind legs L/R, 4-bone tail

export const meta = {
    id: 'wyvern',
    name: 'Storm Wyvern',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_mount', 'wing_flap', 'breath_attack'],
    sceneTags: ['wyvern', 'dragon', 'mount', 'flyer', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_drake', options: ['crimson_drake', 'emerald_storm', 'obsidian_ember'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 },
        foldAmount: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 0.85, step: 0.05 },
        hasSaddleAndArmor: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson War Wyvern',
            values: { colorway: 'crimson_drake', accentColor: '', wingSpan: 1.0, foldAmount: 0.15, hasSaddleAndArmor: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Feral Youngling',
            values: { colorway: 'emerald_storm', accentColor: '', wingSpan: 0.85, foldAmount: 0.45, hasSaddleAndArmor: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Elder Dreadwing',
            values: { colorway: 'obsidian_ember', accentColor: '', wingSpan: 1.2, foldAmount: 0.05, hasSaddleAndArmor: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Ember Nightflight',
            values: { colorway: 'obsidian_ember', accentColor: '#FF9E2C', wingSpan: 1.05, foldAmount: 0.10, hasSaddleAndArmor: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Dive-Folded Stalker',
            values: { colorway: 'emerald_storm', accentColor: '#00E5FF', wingSpan: 1.1, foldAmount: 0.70, hasSaddleAndArmor: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['sky_knight_rider', 'dragon_saddle_pack', 'fireball_breath_vfx', 'wyvern_perch_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeStrutBetween,
        makeBonePivot, makeBoneOffset,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeFaceted,
        createCreatureTorsoSpec, buildCreatureNeck, buildCreatureTail,
        makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll,
        makeBackMountWingChain, makeSkinnedWingMembrane, makeSkinnedLimb, makeSculptedPawOrHoof,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_drake', 'emerald_storm', 'obsidian_ember'], 'crimson_drake');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpanMult = clamp(options.wingSpan, 0.8, 1.2, 1.0);
    const foldAmount = clamp(options.foldAmount, 0.0, 0.85, 0.15);
    const hasSaddleAndArmor = options.hasSaddleAndArmor !== undefined ? Boolean(options.hasSaddleAndArmor) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({
        colorway, accentColor, wingSpan: wingSpanMult, foldAmount, hasSaddleAndArmor, nightMode, scale: S
    });

    const PALETTES = {
        crimson_drake: {
            scale: '#9E2A2B', belly: '#E6C29F', membrane: '#5E1B24', horn: '#E8DEC8',
            leather: '#4E311E', metal: '#D4A24C', cloth: '#2F6FD6', glow: '#FF9E2C'
        },
        emerald_storm: {
            scale: '#246B52', belly: '#D6D9B8', membrane: '#1B423D', horn: '#DFD8C4',
            leather: '#4A3423', metal: '#B8C4D0', cloth: '#C93B4B', glow: '#00E5FF'
        },
        obsidian_ember: {
            scale: '#2D303B', belly: '#6E6978', membrane: '#4A1F2D', horn: '#CFC6B8',
            leather: '#3B2820', metal: '#C8923E', cloth: '#8E283B', glow: '#FF5722'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_drake;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: 1.48 * S,
        halfL: 0.74 * S,
        chestRx: 0.25 * S,
        chestRy: 0.27 * S,
        headLen: 0.44 * S,
        craniumW: 0.25 * S,
        craniumH: 0.23 * S,
        neckH: 0.34 * S,
        neckFwd: 0.32 * S,
        tailLen: 1.22 * S,
        humerusLen: 0.56 * S * wingSpanMult,
        radiusLen: 0.68 * S * wingSpanMult,
        manusLen: 0.82 * S * wingSpanMult,
        upperLegLen: 0.30 * S,
        lowerLegLen: 0.26 * S,
        hasSaddleAndArmor: hasSaddleAndArmor ? 1 : 0
    });

    const matScale = makeMat('mat_wyvern_scale', 'organic_skin', {
        color: pal.scale, roughness: 0.44, metalness: 0.06, microKind: 'scales'
    });
    const matBelly = makeMat('mat_wyvern_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.50, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matMembrane = makeMat('mat_wyvern_membrane', 'cloth_accent', {
        color: pal.membrane, roughness: 0.62, metalness: 0.02, side: THREE.DoubleSide, microKind: 'leather'
    });
    const matHorn = makeMat('mat_wyvern_horn', 'secondary_trim', {
        color: pal.horn, roughness: 0.34, metalness: 0.04, microKind: 'horn_bone'
    });
    const matLeather = makeMat('mat_wyvern_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matMetal = makeMat('mat_wyvern_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCloth = makeMat('mat_wyvern_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGum = makeMat('mat_wyvern_gum', 'organic_skin', {
        color: '#4A1923', roughness: 0.54, metalness: 0.02
    });
    const matGlow = makeMat('mat_wyvern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_drake;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wyvern_scale) matByName.mat_wyvern_scale.color.set(p.scale);
        if (matByName.mat_wyvern_belly) matByName.mat_wyvern_belly.color.set(p.belly);
        if (matByName.mat_wyvern_membrane) matByName.mat_wyvern_membrane.color.set(p.membrane);
        if (matByName.mat_wyvern_horn) matByName.mat_wyvern_horn.color.set(p.horn);
        if (matByName.mat_wyvern_leather) matByName.mat_wyvern_leather.color.set(p.leather);
        if (matByName.mat_wyvern_metal) matByName.mat_wyvern_metal.color.set(p.metal);
        if (matByName.mat_wyvern_cloth) matByName.mat_wyvern_cloth.color.set(p.cloth);
        if (matByName.mat_wyvern_glow) {
            matByName.mat_wyvern_glow.color.set(g);
            setDayEmissive(matByName.mat_wyvern_glow, g, 0.38);
            setNightEmissive(matByName.mat_wyvern_glow, g, 1.75);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-30, 30] }
    }));

    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.24, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.74, 0.54, 0.04 * S, {
        dorsalRidge: 0.16,
        sternalKeel: 0.18,
        bellyFlat: 0.08,
        muscleProfile: { pectoralBulge: 0.16, ribFluting: 0.08, flankTuck: 0.12, haunchFlare: 0.14 }
    });
    const torsoGeo = torsoSpec.makeTorsoGeo({ tubularSeg: lodSeg(16, 10), radialSeg: lodSeg(14, 10) });
    const torsoMesh = markNamedPart(makeMesh('wyvern_torso', torsoGeo, matScale));
    bodyOffset.add(torsoMesh);

    const scuteZs = [0.46, 0.22, -0.02, -0.24, -0.44];
    for (let i = 0; i < scuteZs.length; i++) {
        const zVal = scuteZs[i] * S;
        const sl = torsoSpec.evalAtZ(zVal);
        const fr = torsoSpec.evalSurfaceFrameAt(zVal, Math.PI, 0.006 * S);
        const wScute = sl.rx * 1.24;
        const hScute = 0.21 * S;
        const scGeo = makeCurvedPatch(wScute, hScute, 0.014 * S, 1.0 / (sl.rx * 1.08), 0, { segX: 6, segY: 3, oval: 0.68 });
        const scMesh = makeMesh(`wyvern_belly_scute_${i}`, scGeo, matBelly);
        scMesh.position.set(fr.pos[0], fr.pos[1], fr.pos[2]);
        scMesh.rotation.set(Math.PI * 0.5 + 0.06, 0, 0);
        bodyOffset.add(scMesh);
        scGeo.dispose();
    }

    const dorsalZs = [0.46, 0.26, 0.06, -0.16, -0.38, -0.56];
    for (let i = 0; i < dorsalZs.length; i++) {
        const zVal = dorsalZs[i] * S;
        if (hasSaddleAndArmor && i >= 1 && i <= 3) continue;
        const fr = torsoSpec.evalSurfaceFrameAt(zVal, 0, -0.014 * S);
        const hSp = (0.115 - i * 0.008) * S;
        const spPts = [
            [-0.045 * S, 0],
            [0.052 * S, 0],
            [0.018 * S, hSp * 0.62],
            [-0.065 * S, hSp],
            [-0.055 * S, hSp * 0.42]
        ];
        const spGeo = makeBeveledExtrude(spPts, 0.026 * S, 0.006 * S, { axis: 'x', bevelSegments: 2 });
        const spMesh = makeMesh(`wyvern_dorsal_spine_${i}`, spGeo, matHorn);
        spMesh.position.set(fr.pos[0], fr.pos[1], fr.pos[2]);
        bodyOffset.add(spMesh);
        spGeo.dispose();
    }

    const neck = buildCreatureNeck(torsoSpec, bodyOffset, matScale, {
        scale: S,
        zNeck: L.halfL * 0.80,
        embedChest: 0.06 * S,
        embedHead: 0.03 * S,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.52,
        rMid: 0.125 * S,
        rTip: 0.105 * S,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        boneCount: 3,
        name: 'wyvern_neck',
        pivotName: 'neck_pivot',
        bonePrefix: 'neck'
    });
    markNamedPart(neck.neckPivot);
    for (const nb of neck.bones) {
        registerJoint(nb, {
            role: 'neck_bend', kind: 'skinned_bone', order: 'YXZ',
            axes: ['x', 'y', 'z'], limitsDeg: { x: [-22, 22], y: [-28, 28], z: [-15, 15] }
        });
    }

    for (let i = 0; i < 3; i++) {
        const u = 0.24 + i * 0.26;
        const nDorsal = neck.evalNeckAt(u, -0.012 * S);
        const nsPts = [
            [-0.032 * S, 0],
            [0.038 * S, 0],
            [0.008 * S, 0.062 * S],
            [-0.052 * S, 0.095 * S],
            [-0.042 * S, 0.035 * S]
        ];
        const nsGeo = makeBeveledExtrude(nsPts, 0.020 * S, 0.005 * S, { axis: 'x', bevelSegments: 2 });
        const nsMesh = makeMesh(`wyvern_neck_spine_${i}`, nsGeo, matHorn);
        nsMesh.position.set(nDorsal.localPos[0], nDorsal.localPos[1], nDorsal.localPos[2]);
        nDorsal.bone.add(nsMesh);
        nsGeo.dispose();

        const nVentral = neck.evalNeckSurfaceAt(u, Math.PI, 0.004 * S);
        const vsGeo = makeRoundedBox(nVentral.radius * 1.15, 0.026 * S, 0.088 * S, 0.008 * S, 2);
        const vsMesh = makeMesh(`wyvern_throat_scute_${i}`, vsGeo, matBelly);
        vsMesh.position.set(nVentral.localPos[0], nVentral.localPos[1], nVentral.localPos[2]);
        vsMesh.rotation.x = nVentral.rotX;
        nVentral.bone.add(vsMesh);
        vsGeo.dispose();
    }

    const throatCore = neck.evalNeckSurfaceAt(0.50, Math.PI, 0.012 * S);
    const runeGeo = makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0));
    const runeMesh = makeMesh('wyvern_throat_ember', runeGeo, matGlow, false);
    runeMesh.position.set(throatCore.localPos[0], throatCore.localPos[1], throatCore.localPos[2]);
    runeMesh.scale.set(0.75, 1.35, 0.55);
    throatCore.bone.add(runeMesh);

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neck.tipBone, neck.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 28], y: [-40, 40], z: [-18, 18] }
    }));

    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: 0.165 * S,
        snoutH: 0.135 * S,
        snoutDrop: 0.024 * S,
        browRidge: 0.18,
        orbitIndent: 0.14,
        cheekboneFlare: 0.16
    };
    const headMesh = markNamedPart(makeMesh('wyvern_head', makeCreatureHeadLoft(headSpec), matScale));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(
        headSpec,
        headMesh,
        headPivot,
        { skin: matScale, trim: matHorn, horn: matHorn, gum: matGum, teeth: matHorn },
        { archetypeRole: 'draconic', irisColor: glowHex, pupilShape: 'slit', fangPairs: 3, jawOpenRatio: 0.18 }
    );

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hRoot = evalCreatureHeadPoint(headSpec, 0.22, sgn * 36, -0.018 * S);
        const hLenMult = side === 'l' ? 1.0 : 0.92;
        const hornPts = [
            hRoot,
            [hRoot[0] + sgn * 0.065 * S, hRoot[1] + 0.075 * S, hRoot[2] - 0.11 * S],
            [hRoot[0] + sgn * 0.115 * S, hRoot[1] + 0.135 * S * hLenMult, hRoot[2] - 0.25 * S * hLenMult],
            [hRoot[0] + sgn * 0.095 * S, hRoot[1] + 0.195 * S * hLenMult, hRoot[2] - 0.36 * S * hLenMult]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.036 * S, 0.028 * S, 0.017 * S, 0.005 * S], 10, 7);
        headPivot.add(makeMesh(`wyvern_horn_main_${side}`, hornGeo, matHorn));
        hornGeo.dispose();

        const cheekRoot = evalCreatureHeadPoint(headSpec, 0.36, sgn * 84, -0.012 * S);
        const ckPts = [
            cheekRoot,
            [cheekRoot[0] + sgn * 0.055 * S, cheekRoot[1] - 0.018 * S, cheekRoot[2] - 0.075 * S],
            [cheekRoot[0] + sgn * 0.082 * S, cheekRoot[1] - 0.032 * S, cheekRoot[2] - 0.145 * S]
        ];
        const ckGeo = makeTaperedTube(ckPts, [0.022 * S, 0.014 * S, 0.004 * S], 7, 6);
        headPivot.add(makeMesh(`wyvern_cheek_spike_${side}`, ckGeo, matHorn));
        ckGeo.dispose();
    }

    const leftHornRingPt = evalCreatureHeadPoint(headSpec, 0.22, 36, -0.018 * S);
    const bandGeo = makeLatheProfile([
        [0.026 * S, -0.014 * S], [0.036 * S, -0.014 * S], [0.038 * S, 0],
        [0.036 * S, 0.014 * S], [0.026 * S, 0.014 * S]
    ], 10);
    const bandMesh = makeMesh('wyvern_horn_ring_l', bandGeo, matMetal);
    bandMesh.position.set(leftHornRingPt[0] + 0.065 * S, leftHornRingPt[1] + 0.075 * S, leftHornRingPt[2] - 0.11 * S);
    bandMesh.rotation.set(-0.75, 0.35, -0.42);
    headPivot.add(bandMesh);
    bandGeo.dispose();

    const snoutHornPt = evalCreatureHeadPoint(headSpec, 0.80, 0, -0.010 * S);
    const snGeo = makeTaperedTube([
        snoutHornPt,
        [snoutHornPt[0], snoutHornPt[1] + 0.042 * S, snoutHornPt[2] + 0.022 * S],
        [snoutHornPt[0], snoutHornPt[1] + 0.068 * S, snoutHornPt[2] - 0.006 * S]
    ], [0.020 * S, 0.012 * S, 0.004 * S], 6, 6);
    headPivot.add(makeMesh('wyvern_nasal_horn', snGeo, matHorn));
    snGeo.dispose();

    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapPt = torsoSpec.evalSurfaceAt(L.halfL * 0.40, sgn * (64 * Math.PI / 180), -0.025 * S);
        const flankPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.44, sgn * (96 * Math.PI / 180), -0.020 * S);

        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body',
            wingType: 'bat_dragon',
            scale: S,
            scapulaPos: scapPt,
            flankAnchorInHub: flankPt,
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount
        });
        wingChains[side] = chain;
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);

        const shCapGeo = makeRoundedBox(0.14 * S, 0.11 * S, 0.16 * S, 0.032 * S, 2);
        const shCap = makeMesh(`wyvern_wing_shoulder_cap_${side}`, shCapGeo, matScale);
        shCap.position.set(sgn * 0.02 * S, 0.01 * S, 0);
        chain.shoulderHost.add(shCap);
        shCapGeo.dispose();

        const humMid = [
            chain.humerusEndLocal[0] * 0.5,
            chain.humerusEndLocal[1] * 0.5 + 0.025 * S,
            chain.humerusEndLocal[2] * 0.5 + 0.015 * S
        ];
        const humGeo = makeTaperedTube([[0, 0, 0], humMid, chain.humerusEndLocal], [0.068 * S, 0.056 * S, 0.044 * S], 8, 7);
        chain.shoulderHost.add(makeMesh(`wyvern_wing_humerus_${side}`, humGeo, matScale));
        humGeo.dispose();

        const radMid = [
            chain.radiusEndLocal[0] * 0.5,
            chain.radiusEndLocal[1] * 0.5 + 0.018 * S,
            chain.radiusEndLocal[2] * 0.5 + 0.020 * S
        ];
        const radGeo = makeTaperedTube([[0, 0, 0], radMid, chain.radiusEndLocal], [0.046 * S, 0.036 * S, 0.028 * S], 8, 7);
        chain.elbowHost.add(makeMesh(`wyvern_wing_radius_${side}`, radGeo, matScale));
        radGeo.dispose();

        const thumbPts = [
            [0, 0, 0],
            [sgn * 0.028 * S, 0.048 * S, 0.068 * S],
            [sgn * 0.040 * S, 0.032 * S, 0.132 * S]
        ];
        const thumbGeo = makeTaperedTube(thumbPts, [0.024 * S, 0.016 * S, 0.004 * S], 7, 6);
        chain.wristHost.add(makeMesh(`wyvern_wing_claw_${side}`, thumbGeo, matHorn));
        thumbGeo.dispose();

        const manusGeo = makeTaperedTube([[0, 0, 0], chain.manusEndLocal], [0.028 * S, 0.010 * S], 8, 6);
        chain.wristHost.add(makeMesh(`wyvern_wing_manus_${side}`, manusGeo, matScale));
        manusGeo.dispose();

        for (let fi = 0; fi < chain.fingerSparsInWrist.length; fi++) {
            const spar = chain.fingerSparsInWrist[fi];
            if (spar.isLeadingEdge) continue;
            const fMid = [
                (spar.start[0] + spar.end[0]) * 0.5,
                (spar.start[1] + spar.end[1]) * 0.5 + 0.015 * S,
                (spar.start[2] + spar.end[2]) * 0.5
            ];
            const fGeo = makeTaperedTube([spar.start, fMid, spar.end], [0.020 * S, 0.013 * S, 0.006 * S], 7, 6);
            chain.wristHost.add(makeMesh(`wyvern_wing_finger_${side}_${fi}`, fGeo, matHorn));
            fGeo.dispose();
        }

        makeSkinnedWingMembrane(`wyvern_wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matMembrane, {
            parent: bodyOffset,
            segU: lodSeg(14, 10),
            segV: lodSeg(8, 6),
            scallopDepth: 0.22,
            camber: 0.045 * S,
            expectedNormal: chain.wingPlaneNormal,
            curvesInRootBoneSpace: true,
            shadow: true,
            receiveShadow: false
        });

        addCollider({
            name: `col_wyvern_wing_${side}`,
            type: 'box',
            parentNode: chain.elbowPivot,
            center: [chain.radiusEndLocal[0] * 0.65, chain.radiusEndLocal[1] * 0.45, chain.radiusEndLocal[2] * 0.45 - 0.14 * S],
            halfExtents: [L.radiusLen * 0.58, 0.09 * S, 0.34 * S],
            rot: [0, sgn * -0.18, sgn * 0.14],
            layer: 'creature'
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hipPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.42, sgn * (124 * Math.PI / 180), -0.025 * S);
        const leg = makeSkinnedLimb(`wyvern_hind_leg_${side}`, matScale, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: 0.095 * S,
            rJoint: 0.062 * S,
            rEnd: 0.044 * S,
            radialSeg: 8,
            rings: 10,
            origin: hipPt,
            restAngleXDeg: 34,
            restAngleZDeg: sgn * 10,
            lowerBendXDeg: 44,
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            isLeg: true,
            profile: 'anatomical_leg',
            parent: bodyOffset
        });
        markNamedPart(leg.upperBone);
        markNamedPart(leg.lowerBone);
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const talon = makeSculptedPawOrHoof(`wyvern_talon_${side}`, 'reptile_talon', {
            primary: matScale, claw: matHorn, pad: matBelly
        }, { scale: S * 1.18 });
        talon.position.set(leg.endInAttachFrame[0], leg.endInAttachFrame[1], leg.endInAttachFrame[2]);
        talon.rotation.set(-0.35, 0, 0);
        leg.lowerAttachFrame.add(talon);

        const spurGeo = makeTaperedTube([
            [0, -L.lowerLegLen * 0.45, -0.022 * S],
            [0, -L.lowerLegLen * 0.52, -0.095 * S],
            [0, -L.lowerLegLen * 0.62, -0.135 * S]
        ], [0.018 * S, 0.011 * S, 0.004 * S], 6, 5);
        leg.lowerAttachFrame.add(makeMesh(`wyvern_ankle_spur_${side}`, spurGeo, matHorn));
        spurGeo.dispose();
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matScale, {
        scale: S,
        style: 'terrestrial',
        name: 'wyvern_tail',
        length: L.tailLen,
        droopY: -0.08 * S,
        rMid: 0.062 * S,
        rTip: 0.022 * S,
        boneCount: 4,
        bonePrefix: 'tail',
        tubularSeg: lodSeg(16, 10),
        radialSeg: lodSeg(8, 6)
    });
    markNamedPart(tailRes.tailPivot);
    for (const tb of tailRes.bones) {
        registerJoint(tb, {
            role: 'tail_whip', kind: 'skinned_bone', order: 'YXZ',
            axes: ['x', 'y'], limitsDeg: { x: [-24, 24], y: [-35, 35] }
        });
    }

    for (let i = 0; i < 3; i++) {
        const tb = tailRes.bones[i];
        const tsPts = [
            [-0.026 * S, 0], [0.028 * S, 0], [0.005 * S, 0.044 * S], [-0.040 * S, 0.068 * S]
        ];
        const tsGeo = makeBeveledExtrude(tsPts, 0.016 * S, 0.004 * S, { axis: 'x', bevelSegments: 2 });
        const tsMesh = makeMesh(`wyvern_tail_spine_${i}`, tsGeo, matHorn);
        tsMesh.position.set(0, (0.044 - i * 0.008) * S, -0.08 * S);
        tb.add(tsMesh);
        tsGeo.dispose();
    }

    const spadePts = [
        [0, 0.03 * S],
        [0.105 * S, -0.05 * S],
        [0.072 * S, -0.15 * S],
        [0, -0.28 * S],
        [-0.072 * S, -0.15 * S],
        [-0.105 * S, -0.05 * S]
    ];
    const spadeGeo = makeBeveledExtrude(spadePts, 0.022 * S, 0.006 * S, { axis: 'y', bevelSegments: 2 });
    const spadeMesh = makeMesh('wyvern_tail_spade', spadeGeo, matHorn);
    spadeMesh.position.set(0, 0, 0.025 * S);
    tailRes.tipBone.add(spadeMesh);
    spadeGeo.dispose();

    const tailCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0));
    const tailCore = makeMesh('wyvern_tail_ember', tailCoreGeo, matGlow, false);
    tailCore.position.set(0, 0.014 * S, -0.08 * S);
    tailCore.scale.set(0.75, 0.45, 1.35);
    tailRes.tipBone.add(tailCore);

    const sMid = torsoSpec.evalAtZ(0.04 * S);
    const riderSeatY = sMid.topY + (hasSaddleAndArmor ? 0.062 * S : 0.025 * S);

    if (hasSaddleAndArmor) {
        const helmGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.14, tEnd: 0.72, segZ: 8, segA: 10, spanAngleDeg: 128,
            thickness: 0.016 * S, clearance: 0.006 * S, crestHeight: 0.036 * S
        });
        headPivot.add(makeMesh('wyvern_head_chamfron', helmGeo, matMetal));
        helmGeo.dispose();

        const padGeo = makeConformedSaddlePad(torsoSpec, -0.24 * S, 0.24 * S, {
            segZ: 10, segA: 12, spanAngleDeg: 138, thickness: 0.024 * S, clearance: 0.008 * S
        });
        bodyOffset.add(makeMesh('wyvern_saddle_pad', padGeo, matLeather));
        padGeo.dispose();

        const pomPt = torsoSpec.evalSurfaceAt(0.20 * S, 0, 0.020 * S);
        const pomGeo = makeRoundedBox(0.24 * S, 0.095 * S, 0.058 * S, 0.016 * S, 2);
        const pomMesh = makeMesh('wyvern_saddle_pommel', pomGeo, matMetal);
        pomMesh.position.set(0, pomPt[1] + 0.035 * S, pomPt[2]);
        pomMesh.rotation.x = 0.22;
        bodyOffset.add(pomMesh);
        pomGeo.dispose();

        const cantPt = torsoSpec.evalSurfaceAt(-0.20 * S, 0, 0.020 * S);
        const cantGeo = makeRoundedBox(0.26 * S, 0.115 * S, 0.062 * S, 0.018 * S, 2);
        const cantMesh = makeMesh('wyvern_saddle_cantle', cantGeo, matLeather);
        cantMesh.position.set(0, cantPt[1] + 0.045 * S, cantPt[2]);
        cantMesh.rotation.x = -0.28;
        bodyOffset.add(cantMesh);
        cantGeo.dispose();

        const girthPts = [];
        for (let k = 0; k <= 12; k++) {
            const ang = (k / 12) * Math.PI * 2;
            girthPts.push(torsoSpec.evalSurfaceAt(0.02 * S, ang, 0.012 * S));
        }
        const girthGeo = makeTaperedTube(girthPts, 0.018 * S, 16, 6, { profile: 'strap', closed: true });
        bodyOffset.add(makeMesh('wyvern_saddle_girth', girthGeo, matLeather));
        girthGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const stTop = torsoSpec.evalSurfaceAt(0.05 * S, sgn * (68 * Math.PI / 180), 0.028 * S);
            const stBot = [stTop[0] + sgn * 0.045 * S, stTop[1] - 0.19 * S, stTop[2] - 0.02 * S];
            makeStrutBetween(`wyvern_stirrup_strap_${side}`, stTop, stBot, [0.009 * S, 0.009 * S], matLeather, { parent: bodyOffset, embed: 0.012 * S });
            const stGeo = makeRoundedBox(0.042 * S, 0.056 * S, 0.068 * S, 0.010 * S, 2);
            const stMesh = makeMesh(`wyvern_stirrup_${side}`, stGeo, matMetal);
            stMesh.position.set(stBot[0], stBot[1] - 0.02 * S, stBot[2]);
            bodyOffset.add(stMesh);
            stGeo.dispose();
        }

        buildSaddleBedroll('wyvern_saddle_bedroll', torsoSpec, {
            cloth: matCloth, strap: matLeather, buckle: matMetal
        }, {
            scale: S,
            placement: 'flank_longitudinal',
            side: 'r',
            zCenter: -0.26 * S,
            angRad: -1.12,
            radius: 0.048 * S,
            length: 0.25 * S,
            parent: bodyOffset
        });

        const lanternMount = torsoSpec.evalSurfaceAt(-0.18 * S, 76 * Math.PI / 180, 0.022 * S);
        const lanternEnd = [lanternMount[0] + 0.065 * S, lanternMount[1] - 0.055 * S, lanternMount[2] - 0.02 * S];
        makeStrutBetween('wyvern_lantern_bracket', lanternMount, lanternEnd, [0.010 * S, 0.008 * S], matMetal, { parent: bodyOffset, embed: 0.015 * S });
        const lanCapGeo = makeLatheProfile([[0, 0], [0.036 * S, 0.006 * S], [0.024 * S, 0.034 * S], [0, 0.040 * S]], 8);
        const lanCap = makeMesh('wyvern_lantern_cap', lanCapGeo, matMetal);
        lanCap.position.set(lanternEnd[0], lanternEnd[1], lanternEnd[2]);
        bodyOffset.add(lanCap);
        lanCapGeo.dispose();

        const lanCore = makeMesh('wyvern_lantern_core', makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)), matGlow, false);
        lanCore.position.set(lanternEnd[0], lanternEnd[1] - 0.032 * S, lanternEnd[2]);
        bodyOffset.add(lanCore);
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.62, 0.06 * S], [0, 0, 0], { accepts: ['hat', 'helmet', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.04 * S, L.headLen * 0.78], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('rider_seat', bodyOffset, [0, riderSeatY, 0.04 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('reins_l', headPivot, evalCreatureHeadPoint(headSpec, 0.65, 92, 0.015 * S), [0, 0, 0], { accepts: ['reins_anchor'] });
    addSocket('reins_r', headPivot, evalCreatureHeadPoint(headSpec, 0.65, -92, 0.015 * S), [0, 0, 0], { accepts: ['reins_anchor'] });

    addAutoCollider(torsoMesh, { name: 'col_wyvern_body', type: 'capsule', axis: 'z', parentNode: bodyOffset, layer: 'creature' });

    const totalWingSpan = Number((2 * (L.chestRx + L.humerusLen + L.radiusLen + L.manusLen)).toFixed(4));

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            wingSpan: totalWingSpan,
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}