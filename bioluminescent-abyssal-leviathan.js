// Asset: bioluminescent_abyssal_leviathan | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (aquatic_flyer) | Pivot: center (locked) | Shading: hybrid
// Hybrid-skinned abyssal predator with articulated pectoral fins, 4-bone propulsion tail, hinged maw, and bioluminescent esca lure.

export const meta = {
    id: 'bioluminescent_abyssal_leviathan',
    name: 'Bioluminescent Abyssal Leviathan',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'water',
        clearanceRadius: 1.5,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['swimming_creature', 'bioluminescent_lure', 'boss_encounter'],
    sceneTags: ['aquatic', 'leviathan', 'abyssal', 'bioluminescent', 'underwater', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'abyssal_teal',
            options: ['abyssal_teal', 'hadal_indigo', 'trench_crimson', 'biolum_jade']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.42, min: 1.15, max: 1.68, step: 0.08 },
        finSpan: { type: 'number', group: 'proportion', default: 0.52, min: 0.36, max: 0.66, step: 0.06 },
        lureStyle: {
            type: 'select',
            group: 'structure',
            default: 'lantern_crown',
            options: ['lantern_crown', 'twin_filaments', 'none']
        },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Leviathan',
            values: {
                colorway: 'abyssal_teal',
                accentColor: '',
                bodyLength: 1.42,
                finSpan: 0.52,
                lureStyle: 'lantern_crown',
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Juvenile Trench Stalker',
            values: {
                colorway: 'biolum_jade',
                accentColor: '',
                bodyLength: 1.15,
                finSpan: 0.36,
                lureStyle: 'none',
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Elder Hadal Sovereign',
            values: {
                colorway: 'hadal_indigo',
                accentColor: '',
                bodyLength: 1.68,
                finSpan: 0.66,
                lureStyle: 'lantern_crown',
                nightMode: false,
                scale: 1.18
            }
        },
        night_or_state: {
            label: 'Bioluminescent Hunt',
            values: {
                colorway: 'abyssal_teal',
                accentColor: '#00E5FF',
                bodyLength: 1.46,
                finSpan: 0.54,
                lureStyle: 'lantern_crown',
                nightMode: true,
                scale: 1.02
            }
        },
        alt_silhouette: {
            label: 'Crimson Abyssal Glider',
            values: {
                colorway: 'trench_crimson',
                accentColor: '#FF9E2C',
                bodyLength: 1.52,
                finSpan: 0.60,
                lureStyle: 'twin_filaments',
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: [
        'abyssal_coral_spire',
        'deep_sea_angler_drone',
        'sunken_bathysphere_pod',
        'bioluminescent_jelly_swarm'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeCurvedPatch, makeTaperedTube, makeFaceted,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
        makeConformedHeadArmor, buildCreatureFacialFeatures, buildCreatureFin, buildCreatureTail,
        registerJoint, registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_teal', 'hadal_indigo', 'trench_crimson', 'biolum_jade'], 'abyssal_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.15, 1.68, 1.42);
    const finSpan = clamp(options.finSpan, 0.36, 0.66, 0.52);
    const lureStyle = pick(options.lureStyle, ['lantern_crown', 'twin_filaments', 'none'], 'lantern_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, finSpan, lureStyle, nightMode, scale: S });

    const PALETTES = {
        abyssal_teal: { body: '#163D4D', belly: '#6FA0B0', fin: '#276E80', bone: '#CBD4D8', armor: '#4B5B66', glow: '#00E5FF' },
        hadal_indigo: { body: '#1F1D42', belly: '#625D8A', fin: '#433575', bone: '#D3CCE0', armor: '#4A4366', glow: '#FF3B6B' },
        trench_crimson: { body: '#4D1A22', belly: '#B87C74', fin: '#8C303A', bone: '#E0CFC2', armor: '#5C443E', glow: '#FF9E2C' },
        biolum_jade: { body: '#14423A', belly: '#75B09E', fin: '#247566', bone: '#CFE0D8', armor: '#3F5C54', glow: '#38F2A6' }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.25 * S,
        chestRy: 0.29 * S,
        headLen: 0.48 * S,
        craniumW: 0.32 * S,
        craniumH: 0.27 * S,
        snoutW: 0.23 * S,
        snoutH: 0.16 * S,
        finSpan: finSpan * S,
        tailLen: 0.78 * S,
        rPhotophore: 0.017 * S,
        rLureBulb: 0.046 * S,
        rBarnacle: 0.032 * S
    });

    const matBody = makeMat('mat_leviathan_body', 'organic_skin', {
        color: pal.body, roughness: 0.36, metalness: 0.06, microKind: 'scales', aoMode: 'cool'
    });
    const matBelly = makeMat('mat_leviathan_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02, aoMode: 'warm'
    });
    const matFin = makeMat('mat_leviathan_fin', 'secondary_trim', {
        color: pal.fin, roughness: 0.44, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matBone = makeMat('mat_leviathan_bone', 'stone_mineral', {
        color: pal.bone, roughness: 0.78, metalness: 0.04, microKind: 'horn_bone'
    });
    const matArmor = makeMat('mat_leviathan_armor', 'metal_hardware', {
        color: pal.armor, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.82
    });
    const matGum = makeMat('mat_leviathan_gum', 'organic_skin', {
        color: '#162432', roughness: 0.38, metalness: 0.02
    });
    const matGlow = makeMat('mat_leviathan_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.10,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.75 : 0.50,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.50,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.75,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.7, 1.3] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_leviathan_body) matByName.mat_leviathan_body.color.set(p.body);
        if (matByName.mat_leviathan_belly) matByName.mat_leviathan_belly.color.set(p.belly);
        if (matByName.mat_leviathan_fin) matByName.mat_leviathan_fin.color.set(p.fin);
        if (matByName.mat_leviathan_bone) matByName.mat_leviathan_bone.color.set(p.bone);
        if (matByName.mat_leviathan_armor) matByName.mat_leviathan_armor.color.set(p.armor);
        if (matByName.mat_leviathan_glow) {
            matByName.mat_leviathan_glow.color.set(g);
            setDayEmissive(matByName.mat_leviathan_glow, g, 0.50);
            setNightEmissive(matByName.mat_leviathan_glow, g, 1.75);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root',
        kind: 'skinned_bone',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-25, 25] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.76, 0.58, 0.035 * S, {
        dorsalRidge: 0.12,
        sternalKeel: 0.15,
        muscleProfile: { pectoralBulge: 0.08, flankTuck: 0.06, haunchFlare: 0.05 }
    });
    const torsoMesh = markNamedPart(makeMesh('leviathan_torso', torsoSpec.makeTorsoGeo(), matBody));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.45);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.45);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.len * 0.60, 0.012 * S, 1 / (sMid.rx * 1.04), 0, { oval: 0.88 });
    const bellyMesh = makeMesh('leviathan_belly_plate', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, 0.02 * S);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    const gillFracs = [0.56, 0.47, 0.38];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (let i = 0; i < gillFracs.length; i++) {
            const zG = L.halfL * gillFracs[i];
            const hSpan = (0.088 - i * 0.011) * S;
            const gillPt = torsoSpec.evalSurfaceAt(zG, sgn * (94 * Math.PI / 180), 0.004 * S);
            const gillGeo = makeTaperedTube(
                [[0, hSpan, 0.020 * S], [sgn * 0.011 * S, 0, 0], [0, -hSpan, 0.020 * S]],
                [0.008 * S, 0.015 * S, 0.008 * S],
                8, 6,
                { profile: 'd_trim', normalHint: [sgn, 0, 0] }
            );
            const gill = makeMesh(`leviathan_gill_${side}_${i + 1}`, gillGeo, i === 0 ? matArmor : matFin);
            gill.position.set(gillPt[0], gillPt[1], gillPt[2]);
            bodyPivot.add(gill);
            gillGeo.dispose();
        }
    }

    const plateFracs = [0.54, 0.34, 0.14, -0.08, -0.30];
    for (let i = 0; i < plateFracs.length; i++) {
        const zP = L.halfL * plateFracs[i];
        const pt = torsoSpec.evalSurfaceAt(zP, 0, -0.010 * S);
        const wP = (0.11 - i * 0.010) * S;
        const hP = (0.038 - i * 0.003) * S;
        const dP = (0.12 - i * 0.008) * S;
        const pGeo = makeRoundedBox(wP, hP, dP, 0.012 * S, { segments: 2, smoothness: 2.3, taper: 0.72 });
        const plate = makeMesh(`leviathan_dorsal_plate_${i + 1}`, pGeo, i % 2 === 0 ? matBone : matArmor);
        plate.position.set(pt[0], pt[1], pt[2]);
        plate.rotation.x = -0.14 + (rand() - 0.5) * 0.04;
        bodyPivot.add(plate);
        pGeo.dispose();
    }

    const photophoreFracs = [0.30, 0.10, -0.12, -0.34];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (let i = 0; i < photophoreFracs.length; i++) {
            const zPh = L.halfL * photophoreFracs[i];
            const frame = torsoSpec.evalSurfaceFrameAt(zPh, sgn * (82 * Math.PI / 180), 0.002 * S);
            const rNode = L.rPhotophore * (1.0 - i * 0.10);
            const bezelGeo = makeLatheProfile(
                [[0, -0.010 * S], [rNode * 1.25, -0.006 * S], [rNode * 1.32, 0.005 * S], [rNode * 0.85, 0.009 * S], [0, 0.008 * S]],
                10
            );
            const bezel = makeMesh(`leviathan_photophore_bezel_${side}_${i + 1}`, bezelGeo, matArmor);
            bezel.position.set(frame.pos[0], frame.pos[1], frame.pos[2]);
            bezel.rotation.z = -sgn * Math.PI * 0.5;
            bodyPivot.add(bezel);
            bezelGeo.dispose();

            const gemGeo = makeFaceted(new THREE.OctahedronGeometry(rNode, 0));
            const gem = makeMesh(`leviathan_photophore_${side}_${i + 1}`, gemGeo, matGlow, false);
            gem.position.set(
                frame.pos[0] + frame.normal[0] * 0.006 * S,
                frame.pos[1] + frame.normal[1] * 0.006 * S,
                frame.pos[2] + frame.normal[2] * 0.006 * S
            );
            bodyPivot.add(gem);
            gemGeo.dispose();
        }
    }

    const barnacleSpecs = [
        { z: L.halfL * 0.24, ang: 48, scale: 1.0 },
        { z: L.halfL * 0.16, ang: 58, scale: 0.74 },
        { z: L.halfL * 0.29, ang: 62, scale: 0.62 }
    ];
    for (let i = 0; i < barnacleSpecs.length; i++) {
        const bs = barnacleSpecs[i];
        const bFrame = torsoSpec.evalSurfaceFrameAt(bs.z, (bs.ang * Math.PI) / 180, -0.006 * S);
        const rB = L.rBarnacle * bs.scale;
        const hB = 0.034 * S * bs.scale;
        const bGeo = makeLatheProfile(
            [[0, -0.012 * S], [rB * 1.15, -0.008 * S], [rB * 0.96, hB * 0.45], [rB * 0.62, hB], [rB * 0.34, hB * 0.82], [0, hB * 0.72]],
            8
        );
        const barnacle = makeMesh(`leviathan_barnacle_asym_${i + 1}`, bGeo, i === 0 ? matBone : matArmor);
        barnacle.position.set(bFrame.pos[0], bFrame.pos[1], bFrame.pos[2]);
        barnacle.rotation.set(0.18 + (rand() - 0.5) * 0.08, 0, -0.68 - i * 0.08);
        bodyPivot.add(barnacle);
        bGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.02 * S, L.halfL - 0.04 * S], {
        role: 'head_look',
        kind: 'skinned_bone',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const headSpec = {
        headProfile: 'abyssal_predator',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.035 * S,
        browRidge: 0.026 * S,
        cheekboneFlare: 0.028 * S
    };
    const headGeo = makeCreatureHeadLoft(headSpec);
    const headMesh = markNamedPart(makeMesh('leviathan_head', headGeo, matBody));
    headPivot.add(headMesh);
    headGeo.dispose();

    const face = buildCreatureFacialFeatures(
        headSpec,
        headMesh,
        headPivot,
        { skin: matBody, trim: matFin, horn: matBone, gum: matGum, teeth: matBone },
        {
            archetypeRole: 'abyssal_predator',
            irisColor: glowHex,
            pupilShape: 'slit',
            jawOpenRatio: 0.22,
            hasArticulatedJaw: true,
            fangPairs: 4
        }
    );

    const crestGeo = makeConformedHeadArmor(headSpec, {
        tStart: 0.08,
        tEnd: 0.74,
        spanAngleDeg: 108,
        thickness: 0.016 * S,
        clearance: 0.005 * S,
        crestHeight: 0.034 * S
    });
    headPivot.add(markNamedPart(makeMesh('leviathan_head_crest', crestGeo, matArmor)));
    crestGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheekAnchor = evalCreatureHeadPoint(headSpec, 0.34, sgn * 102, -0.016 * S);
        const spineGeo = makeTaperedTube(
            [
                cheekAnchor,
                [cheekAnchor[0] + sgn * 0.055 * S, cheekAnchor[1] - 0.012 * S, cheekAnchor[2] - 0.085 * S],
                [cheekAnchor[0] + sgn * 0.072 * S, cheekAnchor[1] - 0.026 * S, cheekAnchor[2] - 0.175 * S]
            ],
            [0.022 * S, 0.014 * S, 0.005 * S],
            10, 6
        );
        headPivot.add(makeMesh(`leviathan_cheek_spine_${side}`, spineGeo, matBone));
        spineGeo.dispose();
    }

    const barbelHost = face?.jawHost || headPivot;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bRoot = face?.jawHost
            ? [sgn * 0.044 * S, 0.004 * S, L.headLen * 0.26]
            : evalCreatureHeadPoint(headSpec, 0.56, sgn * 156, -0.028 * S);
        const bMid = [bRoot[0] + sgn * 0.048 * S, bRoot[1] - 0.095 * S, bRoot[2] + 0.035 * S];
        const bTip = [bRoot[0] + sgn * 0.082 * S, bRoot[1] - 0.165 * S, bRoot[2] - 0.045 * S];
        const barbelGeo = makeTaperedTube([bRoot, bMid, bTip], [0.013 * S, 0.008 * S, 0.004 * S], 10, 6);
        barbelHost.add(makeMesh(`leviathan_barbel_${side}`, barbelGeo, matFin));
        barbelGeo.dispose();

        const tipGeo = makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0));
        const tipMesh = makeMesh(`leviathan_barbel_tip_${side}`, tipGeo, matGlow, false);
        tipMesh.position.set(bTip[0], bTip[1], bTip[2]);
        barbelHost.add(tipMesh);
        tipGeo.dispose();
    }

    const lureRoot = evalCreatureHeadPoint(headSpec, 0.26, 0, -0.022 * S);
    if (lureStyle === 'lantern_crown') {
        const bulbPos = [0, L.craniumH * 0.52 + 0.14 * S, L.headLen * 0.84 + 0.16 * S];
        const stalkGeo = makeTaperedTube(
            [
                lureRoot,
                [0, L.craniumH * 0.5 + 0.24 * S, L.headLen * 0.42],
                [0, L.craniumH * 0.5 + 0.25 * S, L.headLen * 0.84 + 0.08 * S],
                [bulbPos[0], bulbPos[1] + 0.04 * S, bulbPos[2]]
            ],
            [0.016 * S, 0.011 * S, 0.008 * S, 0.006 * S],
            14, 6
        );
        headPivot.add(markNamedPart(makeMesh('leviathan_lure_stalk', stalkGeo, matFin)));
        stalkGeo.dispose();

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', headPivot, bulbPos, {
            role: 'energy_core',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.8 }
        }));
        const bulbGeo = makeFaceted(new THREE.OctahedronGeometry(L.rLureBulb, 0));
        corePivot.add(makeMesh('leviathan_lure_bulb', bulbGeo, matGlow, false));
        bulbGeo.dispose();

        for (let k = 0; k < 3; k++) {
            const ang = (k * Math.PI * 2) / 3;
            const cx = Math.sin(ang) * L.rLureBulb * 1.25;
            const cz = Math.cos(ang) * L.rLureBulb * 1.25;
            const ribGeo = makeTaperedTube(
                [[0, L.rLureBulb * 1.15, 0], [cx, 0.004 * S, cz], [cx * 0.35, -L.rLureBulb * 1.12, cz * 0.35]],
                [0.006 * S, 0.007 * S, 0.004 * S],
                8, 5
            );
            corePivot.add(makeMesh(`leviathan_lure_cage_${k + 1}`, ribGeo, matBone));
            ribGeo.dispose();
        }
    } else if (lureStyle === 'twin_filaments') {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', headPivot, [0, L.craniumH * 0.52 + 0.16 * S, L.headLen * 0.84 + 0.14 * S], {
            role: 'energy_core',
            order: 'XYZ',
            axes: ['z'],
            idleMotion: { swayAmpDeg: 8, swayHz: 0.7 }
        }));
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const rPt = evalCreatureHeadPoint(headSpec, 0.28, sgn * 24, -0.020 * S);
            const tipWorld = [sgn * 0.11 * S, L.craniumH * 0.52 + 0.16 * S, L.headLen * 0.84 + 0.14 * S];
            const filGeo = makeTaperedTube(
                [
                    rPt,
                    [sgn * 0.09 * S, L.craniumH * 0.5 + 0.25 * S, L.headLen * 0.45],
                    tipWorld
                ],
                [0.013 * S, 0.009 * S, 0.005 * S],
                12, 6
            );
            headPivot.add(makeMesh(`leviathan_lure_filament_${side}`, filGeo, matFin));
            filGeo.dispose();

            const bGeo = makeFaceted(new THREE.OctahedronGeometry(L.rLureBulb * 0.78, 0));
            const bMesh = makeMesh(`leviathan_lure_bulb_${side}`, bGeo, matGlow, false);
            bMesh.position.set(sgn * 0.11 * S, 0, 0);
            corePivot.add(bMesh);
            bGeo.dispose();
        }
    } else {
        const browFinGeo = makeTaperedTube(
            [
                lureRoot,
                [0, L.craniumH * 0.52 + 0.08 * S, L.headLen * 0.10],
                [0, L.craniumH * 0.46 + 0.04 * S, -0.08 * S]
            ],
            [0.016 * S, 0.024 * S, 0.008 * S],
            8, 6,
            { profile: 'd_trim', normalHint: [0, 1, 0] }
        );
        headPivot.add(makeMesh('leviathan_brow_ridge_fin', browFinGeo, matFin));
        browFinGeo.dispose();
    }

    buildCreatureFin('leviathan_dorsal_fin', torsoSpec, matFin, {
        scale: S,
        placement: 'dorsal',
        zStart: 0.28 * S,
        zEnd: -0.38 * S,
        finSpan: L.finSpan * 0.72,
        sweepBack: 0.26 * S,
        rayCount: 6,
        rayMat: matGlow,
        parent: bodyPivot
    });

    buildCreatureFin('leviathan_rear_dorsal_fin', torsoSpec, matFin, {
        scale: S,
        placement: 'dorsal',
        zStart: -0.44 * S,
        zEnd: -0.62 * S,
        finSpan: L.finSpan * 0.36,
        sweepBack: 0.14 * S,
        rayCount: 3,
        rayMat: matBone,
        parent: bodyPivot
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pPt = torsoSpec.evalSurfaceAt(L.halfL * 0.36, sgn * (108 * Math.PI / 180), -0.022 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, pPt, {
            role: 'pectoral_fin',
            order: 'XYZ',
            axes: ['y', 'z'],
            limitsDeg: { y: [-32, 32], z: [-28, 28] }
        }));

        const collarGeo = makeRoundedBox(0.055 * S, 0.068 * S, 0.16 * S, 0.018 * S, { segments: 2, smoothness: 2.3 });
        const collar = makeMesh(`leviathan_fin_collar_${side}`, collarGeo, matArmor);
        collar.position.set(sgn * 0.010 * S, 0, 0);
        finPivot.add(collar);
        collarGeo.dispose();

        buildCreatureFin(`leviathan_pectoral_${side}`, null, matFin, {
            scale: S,
            placement: `pectoral_${side}`,
            zStart: 0.15 * S,
            zEnd: -0.15 * S,
            finSpan: L.finSpan,
            sweepBack: 0.22 * S,
            rayCount: 5,
            rayMat: matGlow,
            parent: finPivot
        });

        const pelvPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.20, sgn * (134 * Math.PI / 180), -0.018 * S);
        const pelvOffset = makeOffsetGroup(bodyPivot, `leviathan_pelvic_${side}_offset`, {
            pos: pelvPt,
            rot: [0, 0, -sgn * 0.42]
        });
        buildCreatureFin(`leviathan_pelvic_${side}`, null, matFin, {
            scale: S,
            placement: `pectoral_${side}`,
            zStart: 0.08 * S,
            zEnd: -0.08 * S,
            finSpan: L.finSpan * 0.42,
            sweepBack: 0.14 * S,
            rayCount: 3,
            rayMat: matBone,
            parent: pelvOffset
        });
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S,
        style: 'aquatic_propulsion',
        name: 'leviathan_tail',
        length: L.tailLen,
        rMid: 0.086 * S,
        rTip: 0.032 * S,
        boneCount: 4,
        bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_swim',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-35, 35] }
        });
    }

    for (let i = 0; i < 2; i++) {
        const bone = tailRes.bones[i];
        const spGeo = makeRoundedBox((0.042 - i * 0.008) * S, (0.046 - i * 0.008) * S, (0.095 - i * 0.012) * S, 0.010 * S, { segments: 2, smoothness: 2.2, taper: 0.55 });
        const spMesh = makeMesh(`leviathan_tail_spine_${i + 1}`, spGeo, matBone);
        spMesh.position.set(0, (0.085 - i * 0.018) * S, -0.08 * S);
        spMesh.rotation.x = -0.22;
        bone.add(spMesh);
        spGeo.dispose();
    }

    const tailNodeGeo = makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0));
    const tailNode = makeMesh('leviathan_tail_biolum_node', tailNodeGeo, matGlow, false);
    tailNode.position.set(0, 0.052 * S, -0.06 * S);
    tailRes.bones[2].add(tailNode);
    tailNodeGeo.dispose();

    buildCreatureFin('leviathan_caudal_fluke', null, matFin, {
        scale: S,
        placement: 'caudal',
        zStart: 0.13 * S,
        zEnd: -0.13 * S,
        finSpan: L.finSpan * 0.78,
        sweepBack: 0.28 * S,
        embed: 0.028 * S,
        rayCount: 5,
        rayMat: matGlow,
        parent: tailRes.tipBone
    });

    addSocket('head_top', headPivot, [0, L.craniumH * 0.58, 0.08 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.04 * S, L.headLen * 0.75], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(bodyPivot, { name: 'col_leviathan_body', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(headPivot, { name: 'col_leviathan_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });
    addAutoCollider(tailRes.tailPivot, { name: 'col_leviathan_tail', type: 'capsule', axis: 'z', parentNode: tailRes.tailPivot, layer: 'creature' });

    const _anchors = [sFront.y, sRear.y];
    void _anchors;

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: { tailLength: Number(L.tailLen.toFixed(4)) }
    });
}