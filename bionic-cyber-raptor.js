// Asset: bionic_cyber_raptor | Pack: dinosaur | OpenPoly3D V1.0 Recipe
// Bionic Cyber-Raptor Pack-Hunter — Hybrid-Skinned Theropod with Cyber-Optic, Sickle Talons & Tactical Harness

export const meta = {
    id: 'bionic_cyber_raptor',
    name: 'Bionic Cyber-Raptor Pack-Hunter',
    pack: 'dinosaur',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'pack_hunter_ai'],
    sceneTags: ['dinosaur', 'raptor', 'bionic', 'cyberpunk', 'predator', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'stealth_carbon', options: ['stealth_carbon', 'apex_cobalt', 'hazard_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.36, min: 1.22, max: 1.52, step: 0.06 },
        crestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.65, max: 1.45, step: 0.1 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Stealth Pack-Hunter',
            values: { colorway: 'stealth_carbon', accentColor: '', bodyLength: 1.36, crestScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bio-Prototype Scout',
            values: { colorway: 'stealth_carbon', accentColor: '', bodyLength: 1.22, crestScale: 0.7, armorTier: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Alpha Assault Raptor',
            values: { colorway: 'hazard_crimson', accentColor: '', bodyLength: 1.52, crestScale: 1.4, armorTier: 3, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night-Stalker Overdrive',
            values: { colorway: 'apex_cobalt', accentColor: '#00E5FF', bodyLength: 1.38, crestScale: 1.1, armorTier: 2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Cobalt Recon Striker',
            values: { colorway: 'apex_cobalt', accentColor: '#FF9E2C', bodyLength: 1.44, crestScale: 1.25, armorTier: 1, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['cyber_tamer_handler', 'plasma_tranq_carbine', 'dino_containment_gate', 'tactical_beacon_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff,
        makeSkinnedLimb, makeSculptedPawOrHoof,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeCurvedPatch, makeSmoothBlob,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['stealth_carbon', 'apex_cobalt', 'hazard_crimson'], 'stealth_carbon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.22, 1.52, 1.36);
    const crestScale = clamp(options.crestScale, 0.65, 1.45, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, crestScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        stealth_carbon: {
            hide: '#2B333E', belly: '#6E7A84', chassis: '#1E232B',
            armor: '#3F4957', steel: '#B4C0CC', rubber: '#22262C', glow: '#00E5FF'
        },
        apex_cobalt: {
            hide: '#233B59', belly: '#879DB3', chassis: '#1A2433',
            armor: '#2F6FD6', steel: '#C2CDD8', rubber: '#1F252E', glow: '#FF9E2C'
        },
        hazard_crimson: {
            hide: '#38242B', belly: '#8F7A74', chassis: '#231D22',
            armor: '#C93B4B', steel: '#B8C2CC', rubber: '#262124', glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.stealth_carbon;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.25 * S,
        chestRy: 0.28 * S,
        hipY: 0.98 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.14 * S,
        saddleZ: 0.04 * S,
        headLen: 0.48 * S,
        neckH: 0.36 * S,
        neckFwd: 0.34 * S,
        tailLen: 1.42 * S,
        crestS: crestScale * S,
        armorTier
    });

    const matHide = makeMat('mat_raptor_hide', 'organic_skin', {
        color: pal.hide, roughness: 0.56, metalness: 0.04, microKind: 'scales'
    });
    const matBelly = makeMat('mat_raptor_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.64, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matChassis = makeMat('mat_raptor_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.42, metalness: 0.20, hdrMetalness: 0.45, microKind: 'carbon_weave'
    });
    const matArmor = makeMat('mat_raptor_armor', 'secondary_trim', {
        color: pal.armor, roughness: 0.34, metalness: 0.38, hdrMetalness: 0.72, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_raptor_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_raptor_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matLens = makeMat('mat_raptor_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.74, depthWrite: false
    });
    const matCore = makeMat('mat_raptor_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matGum = makeMat('mat_raptor_gum', 'organic_skin', {
        color: '#4B2830', roughness: 0.52, metalness: 0.02
    });
    const matTeeth = makeMat('mat_raptor_teeth', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.26, metalness: 0.32, hdrMetalness: 0.68
    });

    const matDecal = makeCanvasDecal('mat_raptor_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#181D24';
        ctx.fillRect(10, 14, w - 20, h - 28);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 18, w - 28, h - 36);
        ctx.fillStyle = glowHex;
        for (let i = 0; i < 3; i++) {
            const ox = 28 + i * 22;
            ctx.beginPath();
            ctx.moveTo(ox, h - 42);
            ctx.lineTo(ox + 16, 40);
            ctx.lineTo(ox + 26, 40);
            ctx.lineTo(ox + 10, h - 42);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#E8F0F8';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('APEX-04', 108, 108, w - 130);
        ctx.fillStyle = '#A8B8C8';
        ctx.font = 'bold 18px monospace';
        ctx.fillText('PACK-HUNTER', 108, 142, w - 130);
        for (let b = 0; b < 10; b++) {
            ctx.fillStyle = b % 2 === 0 ? glowHex : '#64748B';
            ctx.fillRect(108 + b * 12, 162, 7, 22);
        }
    }, {
        width: 256, height: 256, roughness: 0.36, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.stealth_carbon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_raptor_hide) matByName.mat_raptor_hide.color.set(p.hide);
        if (matByName.mat_raptor_belly) matByName.mat_raptor_belly.color.set(p.belly);
        if (matByName.mat_raptor_chassis) matByName.mat_raptor_chassis.color.set(p.chassis);
        if (matByName.mat_raptor_armor) matByName.mat_raptor_armor.color.set(p.armor);
        if (matByName.mat_raptor_steel) matByName.mat_raptor_steel.color.set(p.steel);
        if (matByName.mat_raptor_core) {
            matByName.mat_raptor_core.color.set(g);
            setDayEmissive(matByName.mat_raptor_core, g, 0.32);
            setNightEmissive(matByName.mat_raptor_core, g, 1.45);
        }
        if (matByName.mat_raptor_decal) {
            setDayEmissive(matByName.mat_raptor_decal, g, 0.08);
            setNightEmissive(matByName.mat_raptor_decal, g, 0.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-26, 26], y: [-40, 40], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.78, 0.94, 0.05 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.09,
        sternalKeel: 0.16,
        bellyFlat: 0.08,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.10, flankTuck: 0.16, haunchFlare: 0.18 }
    });
    const torsoMesh = markNamedPart(makeMesh('raptor_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 22, radialSeg: 18 }), matHide));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    for (let i = 0; i < 5; i++) {
        const u = i / 4;
        const zScute = (-0.64 + u * 1.24) * L.halfL;
        const sl = torsoSpec.evalAtZ(zScute);
        const scute = makeMesh(
            `belly_scute_${i}`,
            makeCurvedPatch(sl.rx * 1.12, L.halfL * 0.24, 0.014 * S, 1.4, 0.15, { segX: 6, segY: 3, oval: 0.5 }),
            matBelly
        );
        scute.position.set(0, sl.botY + 0.008 * S, zScute);
        scute.rotation.x = Math.PI * 0.5;
        bodyPivot.add(scute);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const haunch = makeMesh(
            `haunch_muscle_${side}`,
            makeSmoothBlob(0.165 * S, { wSeg: 10, hSeg: 8, scaleX: 0.72, scaleY: 1.18, scaleZ: 1.38, amp: 0.04 }),
            matHide
        );
        haunch.position.set(sgn * (sRear.rx * 0.66), sRear.cy - 0.02 * S, L.rearZ - 0.02 * S);
        bodyPivot.add(haunch);
    }

    const coreAnchor = torsoSpec.evalSurfaceAt(L.saddleZ + 0.22 * S, 0, 0.010 * S);
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', bodyPivot, coreAnchor, {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 0, bobAmpMeters: 0.004 * S, bobHz: 1.2 }
    }));
    const coreHousing = makeMesh('spine_core_housing', makeRoundedBox(0.11 * S, 0.048 * S, 0.16 * S, 0.014 * S, 2, 2.3), matChassis);
    coreHousing.position.set(0, 0.008 * S, 0);
    corePivot.add(coreHousing);
    const coreCell = makeMesh('spine_core_cell', makeRoundedBox(0.064 * S, 0.044 * S, 0.11 * S, 0.012 * S, 1, 2.2), matCore);
    coreCell.position.set(0, 0.024 * S, 0);
    corePivot.add(coreCell);

    const dorsalZList = [L.saddleZ + 0.36 * S, L.saddleZ - 0.20 * S, L.saddleZ - 0.34 * S, L.saddleZ - 0.48 * S];
    for (let i = 0; i < dorsalZList.length; i++) {
        const zFin = dorsalZList[i];
        if (Math.abs(zFin) > L.halfL * 0.80) continue;
        const finPt = torsoSpec.evalSurfaceAt(zFin, 0, -0.008 * S);
        const hFin = (0.065 + (i === 0 ? 0.025 : 0.012 * (3 - i))) * L.crestS;
        const finPts = [[0, 0], [0.055 * S, 0], [0.015 * S, hFin], [-0.048 * S, hFin * 0.72], [-0.042 * S, 0]];
        const finMesh = makeMesh(
            `dorsal_vane_${i}`,
            makeBeveledExtrude(finPts, 0.018 * S, 0.004 * S, { axis: 'x', bevelSegments: 2 }),
            i % 2 === 0 ? matArmor : matSteel
        );
        finMesh.position.set(finPt[0], finPt[1], finPt[2]);
        bodyPivot.add(finMesh);
    }

    if (L.armorTier >= 1) {
        const carapace = markNamedPart(makeMesh(
            'raptor_carapace_harness',
            makeConformedSaddlePad(torsoSpec, -0.44 * L.halfL, 0.56 * L.halfL, {
                segZ: 12, segA: 14, spanAngleDeg: 112, thickness: 0.022 * S, clearance: 0.011 * S
            }),
            matArmor
        ));
        bodyPivot.add(carapace);

        const flankFrameL = torsoSpec.evalSurfaceFrameAt(L.saddleZ + 0.08 * S, Math.PI * 0.44, 0.016 * S);
        const badgePlateL = makeMesh(
            'flank_insignia_plate_l',
            makeRoundedBox(0.024 * S, 0.13 * S, 0.18 * S, 0.008 * S, 2, 2.3),
            matChassis
        );
        badgePlateL.position.set(...flankFrameL.pos);
        badgePlateL.rotation.set(...flankFrameL.rotLongitudinal);
        bodyPivot.add(badgePlateL);
        mountSurfaceDecal('flank_insignia_decal', badgePlateL, matDecal, [0.145 * S, 0.105 * S], {
            face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const podFrameR = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.06 * S, -Math.PI * 0.42, 0.026 * S);
        const podGroup = markNamedPart(makeGroup('recon_pod_r'));
        podGroup.position.set(...podFrameR.pos);
        podGroup.rotation.set(...podFrameR.rotLongitudinal);
        const podBody = makeMesh('recon_pod_body', makeRoundedBox(0.072 * S, 0.088 * S, 0.24 * S, 0.016 * S, 2, 2.3), matChassis);
        podGroup.add(podBody);
        const podLens = makeMesh('recon_pod_lens', makeLatheProfile([[0, -0.02 * S], [0.024 * S, -0.02 * S], [0.024 * S, 0.02 * S], [0, 0.02 * S]], 12), matCore);
        podLens.rotation.x = Math.PI * 0.5;
        podLens.position.set(0, 0.01 * S, 0.115 * S);
        podGroup.add(podLens);
        const podAntenna = makeStrutBetween('recon_pod_antenna', [0, 0.03 * S, -0.07 * S], [-0.03 * S, 0.16 * S, -0.15 * S], [0.008 * S, 0.004 * S], matSteel, { embed: 0.01 * S, parent: podGroup });
        void podAntenna;
        bodyPivot.add(podGroup);
    }

    if (L.armorTier >= 3) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const shFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.04 * S, sgn * Math.PI * 0.34, 0.022 * S);
            const pauldron = markNamedPart(makeMesh(
                `alpha_pauldron_${side}`,
                makeRoundedBox(0.085 * S, 0.13 * S, 0.24 * S, 0.022 * S, 2, 2.4),
                matArmor
            ));
            pauldron.position.set(...shFrame.pos);
            pauldron.rotation.set(...shFrame.rotLongitudinal);
            bodyPivot.add(pauldron);

            const railTube = makeMesh(
                `alpha_rail_dart_${side}`,
                makeLatheProfile([[0, -0.14 * S], [0.022 * S, -0.14 * S], [0.024 * S, 0.10 * S], [0.016 * S, 0.15 * S], [0, 0.15 * S]], 10),
                matSteel
            );
            railTube.rotation.x = Math.PI * 0.5;
            railTube.position.set(shFrame.pos[0] + sgn * 0.02 * S, shFrame.pos[1] + 0.068 * S, shFrame.pos[2] + 0.05 * S);
            bodyPivot.add(railTube);

            const railGlow = makeMesh(`alpha_rail_glow_${side}`, makeRoundedBox(0.016 * S, 0.018 * S, 0.14 * S, 0.005 * S, 1, 2.2), matCore);
            railGlow.position.set(shFrame.pos[0] + sgn * 0.02 * S, shFrame.pos[1] + 0.088 * S, shFrame.pos[2] + 0.04 * S);
            bodyPivot.add(railGlow);
        }
    }

    const headSpec = {
        headProfile: 'theropod',
        headLen: L.headLen,
        craniumW: 0.21 * S,
        craniumH: 0.20 * S,
        snoutW: 0.118 * S,
        snoutH: 0.122 * S,
        snoutDrop: 0.014 * S,
        browRidge: 0.16,
        orbitIndent: 0.14,
        cheekboneFlare: 0.12
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matHide, {
        scale: S, name: 'raptor_neck',
        zNeck: L.halfL * 0.80, neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.145 * S, rMid: 0.112 * S, rTip: 0.092 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    for (let i = 0; i < 3; i++) {
        const u = 0.22 + i * 0.24;
        const dInfo = neckRes.evalNeckAt(u, -0.006 * S);
        const nh = (0.042 + i * 0.010) * L.crestS;
        const nFinPts = [[0, 0], [0.036 * S, 0], [0.008 * S, nh], [-0.032 * S, nh * 0.65], [-0.028 * S, 0]];
        const nFin = makeMesh(
            `neck_crest_${i}`,
            makeBeveledExtrude(nFinPts, 0.014 * S, 0.003 * S, { axis: 'x', bevelSegments: 2 }),
            i === 1 ? matCore : matArmor
        );
        nFin.position.set(...dInfo.localPos);
        dInfo.bone.add(nFin);

        const vInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.006 * S);
        const throatPlate = makeMesh(
            `neck_throat_plate_${i}`,
            makeRoundedBox(0.088 * S, 0.018 * S, 0.068 * S, 0.005 * S, 1, 2.3),
            L.armorTier >= 2 ? matChassis : matBelly
        );
        throatPlate.position.set(...vInfo.localPos);
        throatPlate.rotation.x = vInfo.rotX;
        vInfo.bone.add(throatPlate);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-50, 50], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pose_offset', [0.08, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('raptor_head', makeCreatureHeadLoft(headSpec), matHide));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matHide, trim: matChassis, horn: matSteel, gum: matGum, teeth: matTeeth, tongue: matGum
    }, {
        faceHost: headOffset, archetypeRole: 'theropod',
        irisColor: glowHex, pupilShape: 'slit', hasArticulatedJaw: true,
        jawOpenRatio: nightMode ? 0.34 : 0.12, fangPairs: 4, attachCorrectives: true
    });

    if (L.armorTier >= 1) {
        const chamfron = markNamedPart(makeMesh(
            'raptor_cyber_crest',
            makeConformedHeadArmor(headSpec, {
                tStart: 0.08, tEnd: 0.76, spanAngleDeg: 72,
                thickness: 0.018 * S, clearance: 0.012 * S, crestHeight: 0.022 * L.crestS
            }),
            matArmor
        ));
        headOffset.add(chamfron);
    }

    const opticPt = evalCreatureHeadPoint(headSpec, 0.38, 56, 0.016 * S);
    const opticGroup = markNamedPart(makeGroup('cyber_optic_monocle_l'));
    opticGroup.position.set(...opticPt);
    opticGroup.rotation.set(0, 0.24, 0);
    const opticFrame = makeMesh('optic_housing', makeRoundedBox(0.044 * S, 0.056 * S, 0.095 * S, 0.012 * S, 2, 2.3), matChassis);
    opticGroup.add(opticFrame);
    const opticBarrel = makeMesh('optic_barrel', makeLatheProfile([[0, -0.02 * S], [0.022 * S, -0.02 * S], [0.024 * S, 0.026 * S], [0, 0.026 * S]], 12), matSteel);
    opticBarrel.rotation.x = Math.PI * 0.5;
    opticBarrel.position.set(0.008 * S, 0, 0.036 * S);
    opticGroup.add(opticBarrel);
    const opticGlass = makeMesh('optic_glass', makeSmoothBlob(0.019 * S, { wSeg: 8, hSeg: 6, scaleZ: 0.55 }), matLens);
    opticGlass.position.set(0.008 * S, 0, 0.056 * S);
    opticGroup.add(opticGlass);
    const opticCore = makeMesh('optic_reticle', makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6 }), matCore);
    opticCore.position.set(0.008 * S, 0, 0.046 * S);
    opticGroup.add(opticCore);
    headOffset.add(opticGroup);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalCreatureHeadPoint(headSpec, 0.14, sgn * 64, 0.004 * S);
        const finLen = (0.11 + (side === 'l' ? 0.035 : 0)) * L.crestS;
        const earFin = makeStrutBetween(
            `neural_ear_fin_${side}`,
            earPt,
            [earPt[0] + sgn * 0.055 * S, earPt[1] + 0.055 * L.crestS, earPt[2] - finLen],
            [0.013 * S, 0.005 * S],
            matSteel,
            { embed: 0.014 * S, parent: headOffset }
        );
        void earFin;
    }

    const deg = Math.PI / 180;
    const rearRestX = -22;
    const rearLowerX = 44;
    const rearAnkleX = -22;
    const ra1 = rearRestX * deg;
    const ra2 = (rearRestX + rearLowerX) * deg;
    const ra3 = (rearRestX + rearLowerX + rearAnkleX) * deg;
    const rearCosSum = Math.cos(ra1) * 0.44 + Math.cos(ra2) * 0.34 + Math.cos(ra3) * 0.22;
    const rearOriginY = sRear.cy - sRear.ry * 0.18;
    const rearTotalDrop = (L.hipY + rearOriginY - 0.072 * S) / Math.max(0.6, rearCosSum);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_r${side}`, matHide, {
            digitigrade: true,
            upperLen: rearTotalDrop * 0.44,
            lowerLen: rearTotalDrop * 0.34,
            tarsusLen: rearTotalDrop * 0.22,
            rTop: 0.128 * S,
            chubbyFlare: 0.20,
            rJoint: 0.078 * S,
            rEnd: 0.052 * S,
            profile: 'anatomical_leg',
            isLeg: true,
            origin: [sgn * (sRear.rx * 0.76), rearOriginY, L.rearZ],
            restAngleXDeg: rearRestX,
            lowerBendXDeg: rearLowerX,
            ankleBendXDeg: rearAnkleX,
            upperBoneName: `leg_r${side}_pivot`,
            lowerBoneName: `shin_r${side}_pivot`,
            ankleBoneName: `ankle_r${side}_pivot`,
            parent: bodyPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

        if (L.armorTier >= 2) {
            const greave = makeMesh(
                `shin_greave_r${side}`,
                makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S }),
                matArmor
            );
            leg.lowerAttachFrame.add(greave);

            const kneeCap = makeMesh(`knee_servo_r${side}`, makeRoundedBox(0.088 * S, 0.078 * S, 0.068 * S, 0.016 * S, 2, 2.3), matChassis);
            kneeCap.position.set(0, 0, 0.048 * S);
            leg.lowerAttachFrame.add(kneeCap);

            const servoNode = makeMesh(`servo_glow_r${side}`, makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6 }), matCore);
            servoNode.position.set(sgn * 0.052 * S, 0, 0.01 * S);
            leg.lowerAttachFrame.add(servoNode);
        }

        const foot = makeSculptedPawOrHoof(`foot_r${side}`, 'dino_three_toe', {
            primary: matHide, claw: matSteel, trim: matRubber
        }, { scale: S * 1.08 });
        foot.position.set(...leg.footLocalPos);
        foot.rotation.set(...leg.footWorldFlatRot);
        leg.ankleBone.add(foot);

        const sicklePts = [[0, 0], [0.026 * S, 0.02 * S], [0.088 * S, 0.068 * S], [0.135 * S, 0.022 * S], [0.105 * S, 0.004 * S], [0.052 * S, 0.026 * S], [0.008 * S, -0.012 * S]];
        const sickleClaw = makeMesh(
            `sickle_talon_r${side}`,
            makeBeveledExtrude(sicklePts, 0.016 * S, 0.003 * S, { axis: 'x', bevelSegments: 2 }),
            matSteel
        );
        sickleClaw.position.set(-sgn * 0.052 * S, 0.035 * S, 0.058 * S);
        foot.add(sickleClaw);
    }

    const frontUpperLen = 0.22 * S;
    const frontLowerLen = 0.21 * S;
    const frontOriginY = sFront.cy - sFront.ry * 0.24;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`leg_f${side}`, matHide, {
            digitigrade: false,
            upperLen: frontUpperLen,
            lowerLen: frontLowerLen,
            rTop: 0.062 * S,
            chubbyFlare: 0.14,
            rJoint: 0.044 * S,
            rEnd: 0.032 * S,
            profile: 'round',
            isLeg: false,
            origin: [sgn * (sFront.rx * 0.78), frontOriginY, L.frontZ],
            restAngleXDeg: 26,
            restAngleZDeg: sgn * 10,
            lowerBendXDeg: -74,
            upperBoneName: `leg_f${side}_pivot`,
            lowerBoneName: `shin_f${side}_pivot`,
            parent: bodyPivot
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        if (L.armorTier >= 2) {
            const bracer = makeMesh(
                `forearm_bracer_${side}`,
                makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.84, clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.004 * S }),
                matChassis
            );
            arm.lowerAttachFrame.add(bracer);
        }

        const clawGroup = makeGroup(`raptor_hand_f${side}`);
        clawGroup.position.set(...arm.endLocalPos);
        clawGroup.rotation.set(...arm.endRestRot);
        const palm = makeMesh(`palm_f${side}`, makeRoundedBox(0.052 * S, 0.058 * S, 0.044 * S, 0.012 * S, 1, 2.3), matHide);
        palm.position.set(0, -0.022 * S, 0);
        clawGroup.add(palm);
        for (let c = -1; c <= 1; c++) {
            const fPts = [[0, 0], [0.014 * S, -0.035 * S], [0.044 * S, -0.072 * S], [0.022 * S, -0.078 * S], [-0.008 * S, -0.032 * S], [-0.010 * S, 0]];
            const fingerClaw = makeMesh(
                `foreclaw_f${side}_${c + 1}`,
                makeBeveledExtrude(fPts, 0.010 * S, 0.002 * S, { axis: 'x', bevelSegments: 1 }),
                matSteel
            );
            fingerClaw.position.set(c * 0.018 * S, -0.040 * S, 0.006 * S);
            clawGroup.add(fingerClaw);
        }
        arm.lowerBone.add(clawGroup);
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matHide, {
        scale: S, style: 'terrestrial', name: 'raptor_tail',
        zAttach: -L.halfL * 0.80,
        points: [
            [0, 0, 0],
            [0, 0.03 * S, -L.tailLen * 0.34],
            [0, 0.07 * S, -L.tailLen * 0.70],
            [0, 0.02 * S, -L.tailLen]
        ],
        radii: [0.125 * S, 0.088 * S, 0.052 * S, 0.026 * S],
        boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_balance', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 25], y: [-38, 38] } });
    }

    for (let i = 0; i < 2; i++) {
        const tb = tailRes.bones[i];
        const tFinPts = [[0, 0], [0.048 * S, 0], [0.010 * S, 0.062 * L.crestS], [-0.045 * S, 0.044 * L.crestS], [-0.038 * S, 0]];
        const tFin = makeMesh(
            `tail_stabilizer_${i}`,
            makeBeveledExtrude(tFinPts, 0.014 * S, 0.003 * S, { axis: 'x', bevelSegments: 2 }),
            i === 0 ? matArmor : matSteel
        );
        tFin.position.set(0, (0.076 - i * 0.022) * S, -0.16 * S);
        tb.add(tFin);
    }

    const tipBladeGroup = makeGroup('tail_whip_blade');
    const bladePts = [[0, 0], [0.034 * S, 0.015 * S], [-0.02 * S, 0.068 * L.crestS], [-0.22 * S, 0.012 * S], [-0.03 * S, -0.024 * S]];
    const upperTipBlade = makeMesh('tail_tip_blade_top', makeBeveledExtrude(bladePts, 0.016 * S, 0.003 * S, { axis: 'x', bevelSegments: 2 }), matSteel);
    tipBladeGroup.add(upperTipBlade);
    const tipCore = makeMesh('tail_tip_glow', makeRoundedBox(0.020 * S, 0.022 * S, 0.095 * S, 0.006 * S, 1, 2.2), matCore);
    tipCore.position.set(0, 0.010 * S, -0.055 * S);
    tipBladeGroup.add(tipCore);
    tailRes.tipBone.add(tipBladeGroup);

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, L.armorTier >= 1 ? 0.036 * S : 0.014 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, 0.125 * S, 0.06 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', faceRes && faceRes.jawPivot ? faceRes.jawPivot : headOffset,
        faceRes && faceRes.jawMouthAnchorLocal ? faceRes.jawMouthAnchorLocal : [0, -0.04 * S, L.headLen * 0.78],
        [0, 0, 0], { accepts: ['vfx_breath'] });
    const mountPtR = torsoSpec.evalSurfaceAt(L.saddleZ + 0.08 * S, -Math.PI * 0.38, 0.042 * S);
    addSocket('shoulder_mount_r', bodyPivot, mountPtR, [0, 0, 0], { accepts: ['weapon_ranged', 'prop_small'] });

    addAutoCollider(torsoMesh, { name: 'col_raptor_torso', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z', pad: 0.04 * S });
    addAutoCollider(headMesh, { name: 'col_raptor_head', type: 'box', parentNode: headOffset, layer: 'creature', pad: 0.03 * S });
    addAutoCollider(tailRes.mesh, { name: 'col_raptor_tail', type: 'capsule', parentNode: tailRes.tailPivot, layer: 'creature', axis: 'z', pad: 0.02 * S });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.hipY - 0.072 * S).toFixed(4)),
            frontLegLength: Number((frontUpperLen + frontLowerLen).toFixed(4)),
            rearLegLength: Number((L.hipY - 0.072 * S).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            hockHeight: Number((rearTotalDrop * 0.22).toFixed(4))
        }
    });
}