// Asset: giant_bat | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi giant cave bat with 3-stage Z-fold skinned membranes, radar ears & sonar nose-leaf.

export const meta = {
    id: 'giant_bat',
    name: 'Giant Cave Bat',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'echolocation_screech', 'wing_glide'],
    sceneTags: ['bat', 'giant_bat', 'cave', 'nocturnal', 'flying', 'creature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'shadow_plum', options: ['shadow_plum', 'vampire_crimson', 'albino_cave'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 2.20, min: 1.70, max: 2.80, step: 0.10 },
        foldAmount: { type: 'number', group: 'proportion', default: 0.15, min: 0.0, max: 0.85, step: 0.05 },
        earStyle: { type: 'select', group: 'structure', default: 'pointed_radar', options: ['pointed_radar', 'horned_leaf', 'tattered_ancient'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cavern Shadow Bat', values: { colorway: 'shadow_plum', accentColor: '', wingSpan: 2.20, foldAmount: 0.15, earStyle: 'pointed_radar', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Roosting Scout Bat', values: { colorway: 'shadow_plum', accentColor: '', wingSpan: 1.75, foldAmount: 0.75, earStyle: 'pointed_radar', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Vampire Lord', values: { colorway: 'vampire_crimson', accentColor: '', wingSpan: 2.75, foldAmount: 0.05, earStyle: 'horned_leaf', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Echolocation Hunt', values: { colorway: 'shadow_plum', accentColor: '#FF3B6B', wingSpan: 2.30, foldAmount: 0.10, earStyle: 'horned_leaf', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Albino Relic Bat', values: { colorway: 'albino_cave', accentColor: '#00E5FF', wingSpan: 2.10, foldAmount: 0.35, earStyle: 'tattered_ancient', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cave_stalagmite_cluster', 'shadow_owl_companion', 'vampire_gargoyle_perch', 'glowing_cave_mushroom'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, buildCreatureNeck, buildCreatureTail,
        makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        makeSculptedPawOrHoof, makeBackMountWingChain, makeSkinnedWingMembrane,
        makeTaperedTube, makeBeveledExtrude, makeCurvedPatch, makeFaceted,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['shadow_plum', 'vampire_crimson', 'albino_cave'], 'shadow_plum');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 1.70, 2.80, 2.20);
    const foldAmount = clamp(options.foldAmount, 0.0, 0.85, 0.15);
    const earStyle = pick(options.earStyle, ['pointed_radar', 'horned_leaf', 'tattered_ancient'], 'pointed_radar');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, foldAmount, earStyle, nightMode, scale: S });

    const PALETTES = {
        shadow_plum: { fur: '#382D47', belly: '#625278', membrane: '#241C30', innerEar: '#8A4F6B', claw: '#D8CEBE', metal: '#D4A24C', glow: '#FF3B6B' },
        vampire_crimson: { fur: '#2D2229', belly: '#593640', membrane: '#6B1D2C', innerEar: '#A83B4E', claw: '#E6DEC8', metal: '#D4A24C', glow: '#FF9E2C' },
        albino_cave: { fur: '#D8D3DC', belly: '#EFEBF2', membrane: '#9E8EA8', innerEar: '#E098A6', claw: '#C9BBA4', metal: '#B8C4D0', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.shadow_plum;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfSpan = wingSpan * 0.5 * S;
    const L = strictLayout({
        S,
        bodyLen: 0.72 * S,
        halfL: 0.36 * S,
        chestRx: 0.21 * S,
        chestRy: 0.23 * S,
        headLen: 0.34 * S,
        craniumW: 0.26 * S,
        craniumH: 0.23 * S,
        wingSpan: wingSpan * S,
        humerusLen: halfSpan * 0.28,
        radiusLen: halfSpan * 0.36,
        manusLen: halfSpan * 0.36,
        tailLen: 0.24 * S,
        earH: (earStyle === 'tattered_ancient' ? 0.28 : 0.31) * S
    });

    const matFur = makeMat('mat_bat_fur', 'organic_skin', { color: pal.fur, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matBelly = makeMat('mat_bat_belly', 'organic_skin', { color: pal.belly, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matMembrane = makeMat('mat_bat_membrane', 'secondary_trim', { color: pal.membrane, roughness: 0.52, metalness: 0.04, side: THREE.DoubleSide, microKind: 'leather' });
    const matInnerEar = makeMat('mat_bat_inner_ear', 'organic_skin', { color: pal.innerEar, roughness: 0.44, metalness: 0.04 });
    const matClaw = makeMat('mat_bat_claw', 'secondary_trim', { color: pal.claw, roughness: 0.34, metalness: 0.08, microKind: 'horn_bone' });
    const matMetal = makeMat('mat_bat_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_bat_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.shadow_plum;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bat_fur) matByName.mat_bat_fur.color.set(p.fur);
        if (matByName.mat_bat_belly) matByName.mat_bat_belly.color.set(p.belly);
        if (matByName.mat_bat_membrane) matByName.mat_bat_membrane.color.set(p.membrane);
        if (matByName.mat_bat_inner_ear) matByName.mat_bat_inner_ear.color.set(p.innerEar);
        if (matByName.mat_bat_claw) matByName.mat_bat_claw.color.set(p.claw);
        if (matByName.mat_bat_metal) matByName.mat_bat_metal.color.set(p.metal);
        if (matByName.mat_bat_glow) {
            matByName.mat_bat_glow.color.set(g);
            setDayEmissive(matByName.mat_bat_glow, g, 0.35);
            setNightEmissive(matByName.mat_bat_glow, g, 1.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-30, 30] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.24, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.chestRx, L.chestRy, 0.74, 0.52, 0.025 * S, { dorsalRidge: 0.08, sternalKeel: 0.18 });
    const torsoMesh = markNamedPart(makeMesh('bat_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 14, radialSeg: 14 }), matFur));
    bodyOffset.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0.02 * S);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.bodyLen * 0.54, 0.012 * S, 1 / (sMid.rx * 1.02), 0, { oval: 0.88 });
    const bellyMesh = makeMesh('bat_belly_fur', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.004 * S, 0.02 * S);
    bodyOffset.add(bellyMesh);
    bellyGeo.dispose();

    const ruffAngles = [-0.52, 0, 0.52];
    for (const [idx, ang] of ruffAngles.entries()) {
        const pt = torsoSpec.evalSurfaceAt(L.halfL * 0.62, Math.PI + ang, -0.008 * S);
        const tuftGeo = makeTaperedTube(
            [[0, 0.02 * S, -0.01 * S], [Math.sin(ang) * 0.04 * S, -0.03 * S, 0.05 * S], [Math.sin(ang) * 0.07 * S, -0.09 * S, 0.08 * S]],
            [0.052 * S, 0.038 * S, 0.010 * S], 8, 6
        );
        const tuft = makeMesh(`bat_chest_ruff_${idx}`, tuftGeo, matBelly);
        tuft.position.set(pt[0], pt[1], pt[2]);
        bodyOffset.add(tuft);
        tuftGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scPt = torsoSpec.evalSurfaceAt(L.halfL * 0.40, sgn * (42 * Math.PI / 180), -0.008 * S);
        const scGeo = makeTaperedTube(
            [[0, 0, 0.02 * S], [sgn * 0.035 * S, 0.032 * S, -0.04 * S], [sgn * 0.052 * S, 0.022 * S, -0.11 * S]],
            [0.042 * S, 0.032 * S, 0.010 * S], 7, 6
        );
        const scTuft = makeMesh(`bat_scapula_tuft_${side}`, scGeo, matBelly);
        scTuft.position.set(scPt[0], scPt[1], scPt[2]);
        bodyOffset.add(scTuft);
        scGeo.dispose();
    }

    for (const [idx, zFrac] of [0.16, -0.22].entries()) {
        const spPt = torsoSpec.evalSurfaceAt(L.halfL * zFrac, 0, -0.010 * S);
        const spGeo = makeTaperedTube(
            [[0, 0, 0.02 * S], [0, 0.036 * S, -0.04 * S], [0, 0.020 * S, -0.10 * S]],
            [0.030 * S, 0.020 * S, 0.008 * S], 6, 5
        );
        const spTuft = makeMesh(`bat_spine_tuft_${idx}`, spGeo, matFur);
        spTuft.position.set(spPt[0], spPt[1], spPt[2]);
        spTuft.rotation.z = (rand() - 0.5) * 0.06;
        bodyOffset.add(spTuft);
        spGeo.dispose();
    }

    const neckRes = buildCreatureNeck(torsoSpec, bodyOffset, matFur, {
        scale: S, zNeck: L.halfL * 0.80, neckH: 0.10 * S, neckFwd: 0.10 * S,
        rBase: L.chestRy * 0.56, rMid: L.chestRy * 0.48, rTip: L.chestRy * 0.42,
        craniumW: L.craniumW, craniumH: L.craniumH, boneCount: 2,
        pivotName: 'neck_pivot', bonePrefix: 'neck'
    });
    markNamedPart(neckRes.neckPivot);

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, neckRes.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-40, 40], z: [-20, 20] }
    }));
    const headSpec = {
        headProfile: 'feline', headLen: L.headLen,
        craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: 0.14 * S, snoutH: 0.11 * S, snoutDrop: 0.015 * S,
        browRidge: 0.16, cheekboneFlare: 0.14
    };
    const headMesh = markNamedPart(makeMesh('bat_head', makeCreatureHeadLoft(headSpec), matFur));
    headPivot.add(headMesh);
    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matFur, trim: matInnerEar, teeth: matClaw, horn: matClaw
    }, {
        archetypeRole: 'feline', irisColor: glowHex, pupilShape: 'slit',
        fangPairs: 2, hasArticulatedJaw: true, jawOpenRatio: nightMode ? 0.34 : 0.12
    });

    const nosePt = evalCreatureHeadPoint(headSpec, 0.94, 0, -0.006 * S);
    const leafPts = [
        [0, 0.082 * S], [0.036 * S, 0.022 * S], [0.024 * S, -0.018 * S],
        [0, -0.026 * S], [-0.024 * S, -0.018 * S], [-0.036 * S, 0.022 * S]
    ];
    const noseLeafGeo = makeBeveledExtrude(leafPts, 0.016 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 });
    const noseLeaf = makeMesh('bat_nose_leaf', noseLeafGeo, matInnerEar);
    noseLeaf.position.set(nosePt[0], nosePt[1] + 0.012 * S, nosePt[2] + 0.004 * S);
    noseLeaf.rotation.x = -0.22;
    headPivot.add(noseLeaf);
    noseLeafGeo.dispose();

    if (earStyle === 'horned_leaf') {
        const crestPts = [[0, 0.056 * S], [0.018 * S, 0.010 * S], [0, -0.008 * S], [-0.018 * S, 0.010 * S]];
        const crestGeo = makeBeveledExtrude(crestPts, 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });
        const noseCrest = makeMesh('bat_nose_crest', crestGeo, matGlow, false);
        noseCrest.position.set(nosePt[0], nosePt[1] + 0.064 * S, nosePt[2] + 0.006 * S);
        noseCrest.rotation.x = -0.26;
        headPivot.add(noseCrest);
        crestGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalCreatureHeadPoint(headSpec, 0.28, sgn * 48, -0.014 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headPivot, earAnchor, {
            role: 'ear_swivel', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 20], z: [-25, 25] }
        }));
        const earOffset = makeBoneOffset(earPivot, `ear_${side}_offset`, [0.10, sgn * 0.22, -sgn * 0.28], [0, 0, 0]);

        const earW = (earStyle === 'tattered_ancient' ? 0.072 : 0.062) * S;
        const outerPts = earStyle === 'tattered_ancient'
            ? [[0, L.earH], [earW * 0.62, L.earH * 0.62], [earW * 0.36, L.earH * 0.52], [earW, L.earH * 0.26], [earW * 0.68, -0.012 * S], [-earW * 0.68, -0.012 * S], [-earW * 0.88, L.earH * 0.34]]
            : [[0, L.earH], [earW * 0.85, L.earH * 0.45], [earW * 0.72, -0.012 * S], [-earW * 0.72, -0.012 * S], [-earW * 0.85, L.earH * 0.45]];
        const outerGeo = makeBeveledExtrude(outerPts, 0.022 * S, 0.006 * S, { axis: 'z', bevelSegments: 2 });
        earOffset.add(makeMesh(`bat_ear_outer_${side}`, outerGeo, matFur));
        outerGeo.dispose();

        const innerPts = [[0, L.earH * 0.82], [earW * 0.56, L.earH * 0.40], [earW * 0.44, 0.010 * S], [-earW * 0.44, 0.010 * S], [-earW * 0.56, L.earH * 0.40]];
        const innerGeo = makeBeveledExtrude(innerPts, 0.010 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });
        const innerEar = makeMesh(`bat_ear_inner_${side}`, innerGeo, matInnerEar);
        innerEar.position.set(0, 0.004 * S, 0.012 * S);
        earOffset.add(innerEar);
        innerGeo.dispose();

        const tragusGeo = makeTaperedTube([[0, 0.005 * S, 0.018 * S], [sgn * 0.008 * S, 0.048 * S, 0.026 * S], [sgn * 0.004 * S, 0.086 * S, 0.022 * S]], [0.014 * S, 0.010 * S, 0.004 * S], 6, 5);
        earOffset.add(makeMesh(`bat_tragus_${side}`, tragusGeo, matInnerEar));
        tragusGeo.dispose();

        for (const [rIdx, yFrac] of [0.34, 0.56].entries()) {
            const ridgeGeo = makeTaperedTube([[-earW * 0.36, L.earH * yFrac, 0.019 * S], [0, L.earH * (yFrac + 0.03), 0.021 * S], [earW * 0.36, L.earH * yFrac, 0.019 * S]], [0.005 * S, 0.007 * S, 0.005 * S], 6, 4);
            earOffset.add(makeMesh(`bat_ear_ridge_${side}_${rIdx}`, ridgeGeo, matFur));
            ridgeGeo.dispose();
        }

        if (earStyle === 'horned_leaf') {
            const hornAnchor = evalCreatureHeadPoint(headSpec, 0.46, sgn * 32, -0.010 * S);
            const hornGeo = makeTaperedTube(
                [[0, 0, 0], [sgn * 0.035 * S, 0.048 * S, 0.028 * S], [sgn * 0.068 * S, 0.095 * S, -0.020 * S]],
                [0.022 * S, 0.014 * S, 0.005 * S], 8, 6
            );
            const browHorn = makeMesh(`bat_brow_horn_${side}`, hornGeo, matClaw);
            browHorn.position.set(hornAnchor[0], hornAnchor[1], hornAnchor[2]);
            headPivot.add(browHorn);
            hornGeo.dispose();
        }

        if (side === 'l') {
            const rCuff = 0.022 * S;
            const cuffGeo = new THREE.TorusGeometry(rCuff, 0.007 * S, 8, 14);
            const earCuff = makeMesh('bat_ear_cuff_l', cuffGeo, matMetal);
            earCuff.position.set(earW * 0.68, L.earH * 0.38, 0.006 * S);
            earCuff.rotation.y = Math.PI * 0.42;
            earOffset.add(earCuff);
            cuffGeo.dispose();

            const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
            const earCharm = makeMesh('bat_ear_charm_l', gemGeo, matGlow, false);
            earCharm.position.set(earW * 0.78, L.earH * 0.31, 0.008 * S);
            earOffset.add(earCharm);
            gemGeo.dispose();

            if (earStyle === 'tattered_ancient') {
                const cuff2Geo = new THREE.TorusGeometry(rCuff * 0.84, 0.006 * S, 8, 14);
                const earCuff2 = makeMesh('bat_ear_cuff_extra_l', cuff2Geo, matMetal);
                earCuff2.position.set(earW * 0.56, L.earH * 0.58, 0.006 * S);
                earCuff2.rotation.y = Math.PI * 0.42;
                earOffset.add(earCuff2);
                cuff2Geo.dispose();
            }
        }
    }

    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapulaPos = torsoSpec.evalSurfaceAt(L.halfL * 0.44, sgn * (68 * Math.PI / 180), -0.018 * S);
        const flankAnchorInHub = torsoSpec.evalSurfaceAt(-L.halfL * 0.48, sgn * (98 * Math.PI / 180), -0.012 * S);
        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body', wingType: 'bat_dragon', scale: S,
            scapulaPos, flankAnchorInHub,
            humerusLength: L.humerusLen, radiusLength: L.radiusLen, manusLength: L.manusLen,
            foldAmount
        });
        wingChains[side] = chain;
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);

        const rHumerus = 0.032 * S;
        const rRadius = 0.022 * S;
        const rFinger = 0.011 * S;

        const humGeo = makeTaperedTube([[0, 0, 0], chain.humerusEndLocal], [rHumerus, rRadius * 1.05], 8, 7);
        chain.shoulderHost.add(makeMesh(`bat_wing_humerus_${side}`, humGeo, matFur));
        humGeo.dispose();

        const radGeo = makeTaperedTube([[0, 0, 0], chain.radiusEndLocal], [rRadius, rRadius * 0.72], 8, 6);
        chain.elbowHost.add(makeMesh(`bat_wing_radius_${side}`, radGeo, matFur));
        radGeo.dispose();

        const leadGeo = makeTaperedTube([[0, 0, 0], chain.manusEndLocal], [rRadius * 0.72, rFinger * 0.55], 8, 6);
        chain.wristHost.add(makeMesh(`bat_wing_lead_spar_${side}`, leadGeo, matClaw));
        leadGeo.dispose();

        const thumbGeo = makeTaperedTube(
            [[0, 0, 0], [sgn * 0.020 * S, 0.038 * S, 0.056 * S], [sgn * 0.028 * S, 0.014 * S, 0.102 * S]],
            [0.018 * S, 0.012 * S, 0.004 * S], 7, 6
        );
        chain.wristHost.add(makeMesh(`bat_thumb_claw_${side}`, thumbGeo, matClaw));
        thumbGeo.dispose();

        const rGem = 0.018 * S;
        const studGeo = makeFaceted(new THREE.OctahedronGeometry(rGem, 0));
        const wristStud = makeMesh(`bat_wrist_stud_${side}`, studGeo, matGlow, false);
        wristStud.position.set(0, 0.012 * S, 0.014 * S);
        chain.wristHost.add(wristStud);
        studGeo.dispose();

        let sparIdx = 0;
        for (const spar of chain.fingerSparsInWrist) {
            if (spar.isLeadingEdge) continue;
            const fGeo = makeTaperedTube([spar.start, spar.end], [rFinger, rFinger * 0.42], 7, 5);
            chain.wristHost.add(makeMesh(`bat_wing_finger_${side}_${sparIdx}`, fGeo, matClaw));
            fGeo.dispose();
            sparIdx++;
        }

        makeSkinnedWingMembrane(`bat_wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matMembrane, {
            weightMode: 'span', parent: bodyOffset, segU: 10, segV: 8,
            scallopDepth: 0.22, camber: 0.038 * S,
            expectedNormal: chain.wingPlaneNormal, receiveShadow: false
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hipPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.62, sgn * (126 * Math.PI / 180), -0.016 * S);
        const legPivot = markNamedPart(makeBonePivot(`leg_${side}_pivot`, bodyOffset, hipPt, {
            role: 'hind_leg', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-40, 40], z: [-25, 25] }
        }));
        const legGeo = makeTaperedTube(
            [[0, 0, 0], [sgn * 0.032 * S, -0.075 * S, -0.068 * S], [sgn * 0.044 * S, -0.145 * S, -0.135 * S]],
            [0.042 * S, 0.028 * S, 0.020 * S], 8, 6
        );
        legPivot.add(makeMesh(`bat_hind_leg_${side}`, legGeo, matFur));
        legGeo.dispose();

        const foot = makeSculptedPawOrHoof(`bat_foot_${side}`, 'reptile_talon', { primary: matFur, claw: matClaw }, { scale: S * 0.56 });
        foot.position.set(sgn * 0.044 * S, -0.152 * S, -0.142 * S);
        foot.rotation.set(0.75, sgn * 0.18, 0);
        legPivot.add(foot);

        if (side === 'l') {
            const bandGeo = new THREE.TorusGeometry(0.026 * S, 0.008 * S, 8, 12);
            const ankleBand = makeMesh('bat_ankle_band_l', bandGeo, matMetal);
            ankleBand.position.set(sgn * 0.038 * S, -0.115 * S, -0.105 * S);
            ankleBand.rotation.x = Math.PI * 0.32;
            legPivot.add(ankleBand);
            bandGeo.dispose();
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matFur, {
        scale: S, style: 'terrestrial', name: 'bat_tail',
        length: L.tailLen, rMid: 0.028 * S, rTip: 0.010 * S,
        boneCount: 2, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_balance', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-30, 30] } });
    }

    const webPts = [
        [0, 0.010 * S], [0.12 * S, -0.025 * S], [0.075 * S, -0.115 * S],
        [0, -L.tailLen * 0.85], [-0.075 * S, -0.115 * S], [-0.12 * S, -0.025 * S]
    ];
    const webGeo = makeBeveledExtrude(webPts, 0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
    const tailWeb = makeMesh('bat_tail_web', webGeo, matMembrane);
    tailWeb.rotation.x = Math.PI * 0.5;
    tailWeb.position.set(0, -0.045 * S, -L.halfL * 0.80);
    bodyOffset.add(tailWeb);
    webGeo.dispose();

    addSocket('head_top', headPivot, [0, L.craniumH * 0.62, L.headLen * 0.14], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.03 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('familiar_perch', bodyOffset, [0, L.chestRy * 0.92, -0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([torsoMesh, headMesh], { name: 'col_bat_body', type: 'capsule', axis: 'z', parentNode: bodyOffset, layer: 'creature' });
    addCollider({
        name: 'col_bat_wing_l', type: 'box', parentNode: wingChains.l.elbowPivot,
        center: [L.radiusLen * 0.45, 0, -L.radiusLen * 0.22],
        halfExtents: [L.radiusLen * 0.62, 0.055 * S, L.radiusLen * 0.42],
        rot: [0, -0.18, 0], layer: 'creature'
    });
    addCollider({
        name: 'col_bat_wing_r', type: 'box', parentNode: wingChains.r.elbowPivot,
        center: [-L.radiusLen * 0.45, 0, -L.radiusLen * 0.22],
        halfExtents: [L.radiusLen * 0.62, 0.055 * S, L.radiusLen * 0.42],
        rot: [0, 0.18, 0], layer: 'creature'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(L.wingSpan.toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            foldedWidth: Number((L.chestRx * 2 + L.humerusLen * 0.65).toFixed(4))
        }
    });
}