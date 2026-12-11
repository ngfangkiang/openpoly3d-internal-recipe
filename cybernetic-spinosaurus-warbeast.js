// Asset: cybernetic_spinosaurus_warbeast | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Archetype: #2B creature_mount (quadruped_creature) | Cybernetic Spinosaurus Warbeast
// Features: 3-zone anatomical torso, iconic neural-spine plasma sail, articulated theropod jaw, 4-tier cyber-armor

export const meta = {
    id: 'cybernetic_spinosaurus_warbeast',
    name: 'Cybernetic Spinosaurus Warbeast',
    pack: 'mecha_kaiju',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['spinosaurus', 'dinosaur', 'kaiju', 'cybernetic', 'warbeast', 'mecha', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_titanium', options: ['abyssal_titanium', 'crimson_siege', 'toxic_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 2.00, min: 1.75, max: 2.25, step: 0.05 },
        sailHeight: { type: 'number', group: 'proportion', default: 1.00, min: 0.75, max: 1.30, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Assault Spino',
            values: { colorway: 'abyssal_titanium', accentColor: '', bodyLength: 2.00, sailHeight: 1.00, armorTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bio-Cyber Hatchling',
            values: { colorway: 'abyssal_titanium', accentColor: '', bodyLength: 1.75, sailHeight: 0.75, armorTier: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Crimson Siege Dreadnought',
            values: { colorway: 'crimson_siege', accentColor: '', bodyLength: 2.25, sailHeight: 1.30, armorTier: 3, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Overcharged Night Kaiju',
            values: { colorway: 'toxic_cobalt', accentColor: '#00E5FF', bodyLength: 2.05, sailHeight: 1.10, armorTier: 2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Recon Crest Striker',
            values: { colorway: 'crimson_siege', accentColor: '#FF9E2C', bodyLength: 1.90, sailHeight: 1.15, armorTier: 1, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['kaiju_plasma_turret', 'mecha_pilot_suit', 'cyber_raptor_scout', 'heavy_drop_pod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, blendSeamNormals,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_titanium', 'crimson_siege', 'toxic_cobalt'], 'abyssal_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.75, 2.25, 2.00);
    const sailHeight = clamp(options.sailHeight, 0.75, 1.30, 1.00);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, sailHeight, armorTier, nightMode, scale: S });

    const PALETTES = {
        abyssal_titanium: {
            hide: '#2B424D', belly: '#6E828A', frame: '#2B313A', armor: '#9DAAB8',
            harness: '#3D3530', sailMembrane: '#1F3A47', claw: '#D8CEB8', core: '#00E5FF'
        },
        crimson_siege: {
            hide: '#4A262B', belly: '#8C6E63', frame: '#29272C', armor: '#B8423B',
            harness: '#382B26', sailMembrane: '#5E2429', claw: '#E0D2BC', core: '#FF9E2C'
        },
        toxic_cobalt: {
            hide: '#24324E', belly: '#5C728F', frame: '#232833', armor: '#52688A',
            harness: '#2D303A', sailMembrane: '#1E4A52', claw: '#CFD9E0', core: '#38FF8C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_titanium;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.36 * S,
        chestRy: 0.40 * S,
        hipY: 0.96 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.30 * S,
        saddleZ: bodyLength * 0.16 * S,
        sailZStart: -bodyLength * 0.41 * S,
        sailZEnd: bodyLength * 0.04 * S,
        sailMaxH: 0.62 * sailHeight * S,
        headLen: 0.72 * S,
        neckH: 0.42 * S,
        neckFwd: 0.42 * S,
        tailLen: 1.55 * S,
        armorTier
    });

    const matHide = makeMat('mat_spino_hide', 'organic_skin', {
        color: pal.hide, roughness: 0.56, metalness: 0.04, microKind: 'scales', aoMode: 'cool'
    });
    const matBelly = makeMat('mat_spino_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.66, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matFrame = makeMat('mat_spino_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, microKind: 'carbon_weave'
    });
    const matArmor = makeMat('mat_spino_armor', 'metal_hardware', {
        color: pal.armor, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'panel_lines'
    });
    const matHarness = makeMat('mat_spino_harness', 'cloth_accent', {
        color: pal.harness, roughness: 0.76, metalness: 0.04, microKind: 'rubber'
    });
    const matSail = makeMat('mat_spino_sail', 'primary_surface', {
        color: pal.sailMembrane, roughness: 0.42, metalness: 0.22, hdrMetalness: 0.45, microKind: 'panel_lines'
    });
    const matClaw = makeMat('mat_spino_claw', 'stone_mineral', {
        color: pal.claw, roughness: 0.44, metalness: 0.06, microKind: 'horn_bone'
    });
    const matCore = makeMat('mat_spino_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.12,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matDecalBadge = makeCanvasDecal('mat_spino_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(20, 26, 34, 0.88)';
        ctx.fillRect(14, 24, w - 28, h - 48);
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 28, w - 36, h - 56);
        ctx.fillStyle = '#F2C94C';
        for (let i = 0; i < 6; i++) {
            const x0 = 26 + i * 36;
            ctx.beginPath();
            ctx.moveTo(x0, h - 34);
            ctx.lineTo(x0 + 18, h - 34);
            ctx.lineTo(x0 + 28, h - 54);
            ctx.lineTo(x0 + 10, h - 54);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#E8F0F8';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SPINO-09', w * 0.5, h * 0.38, w - 56);
        ctx.fillStyle = coreHex;
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('KAIJU UNIT', w * 0.5, h * 0.60, w - 56);
    }, {
        width: 256, height: 256, roughness: 0.42, metalness: 0.12,
        emissive: coreHex, dayEmissive: coreHex, dayEmissiveIntensity: 0.12,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_titanium;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_spino_hide) matByName.mat_spino_hide.color.set(p.hide);
        if (matByName.mat_spino_belly) matByName.mat_spino_belly.color.set(p.belly);
        if (matByName.mat_spino_frame) matByName.mat_spino_frame.color.set(p.frame);
        if (matByName.mat_spino_armor) matByName.mat_spino_armor.color.set(p.armor);
        if (matByName.mat_spino_sail) matByName.mat_spino_sail.color.set(p.sailMembrane);
        if (matByName.mat_spino_core) {
            matByName.mat_spino_core.color.set(c);
            setDayEmissive(matByName.mat_spino_core, c, 0.35);
            setNightEmissive(matByName.mat_spino_core, c, 1.45);
        }
        if (matByName.mat_spino_decal) {
            setDayEmissive(matByName.mat_spino_decal, c, 0.12);
            setNightEmissive(matByName.mat_spino_decal, c, 0.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.84, 0.96, 0.06 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.08,
        sternalKeel: 0.14,
        bellyFlat: 0.12,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.08, flankTuck: 0.12, haunchFlare: 0.16 }
    });
    const torsoMesh = markNamedPart(makeMesh('spino_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 20, radialSeg: 16 }), matHide));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Ventral countershaded belly scutes (strictly inside [-0.72 * halfL, +0.72 * halfL])
    for (let i = 0; i < 6; i++) {
        const u = i / 5;
        const zVal = -L.halfL * 0.68 + u * (L.halfL * 1.36);
        const sl = torsoSpec.evalAtZ(zVal);
        const scuteW = sl.rx * 1.32;
        const scuteL = (L.len * 0.68) / 5.4;
        const scuteGeo = makeCurvedPatch(scuteW, scuteL, 0.022 * S, 1.35 / S, 0.25 / S, { segX: 6, segY: 3, oval: 0.28 });
        const scute = makeMesh(`belly_scute_${i}`, scuteGeo, matBelly);
        scute.position.set(0, sl.botY + 0.012 * S, zVal);
        scute.rotation.x = Math.PI * 0.5;
        bodyPivot.add(scute);
    }

    // Static muscular shoulder & haunch massing blobs with seam-normal blending
    for (const [tag, zBase, sl, scaleR] of [['scapula', L.frontZ, sFront, 1.0], ['haunch', L.rearZ, sRear, 1.15]]) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const blobGeo = makeSmoothBlob(0.19 * scaleR * S, {
                wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.2, scaleX: 0.72, scaleY: 1.05, scaleZ: 1.24
            });
            const blob = makeMesh(`${tag}_muscle_${side}`, blobGeo, matHide);
            blob.position.set(sgn * (sl.rx * 0.76), sl.cy - sl.ry * 0.08, zBase);
            bodyPivot.add(blob);
            blendSeamNormals(blob, null, torsoMesh, null, 0.09 * S);
        }
    }

    // Chest cybernetic reactor core housing (embedded into front sternum)
    const sternumZ = L.halfL * 0.78;
    const sChest = torsoSpec.evalAtZ(sternumZ);
    const reactorBezelGeo = makeLatheProfile([
        [0, -0.04 * S], [0.13 * S, -0.04 * S], [0.145 * S, 0.015 * S], [0.11 * S, 0.045 * S], [0, 0.045 * S]
    ], 14);
    const reactorBezel = makeMesh('chest_reactor_bezel', reactorBezelGeo, matFrame);
    reactorBezel.position.set(0, sChest.cy - sChest.ry * 0.16, sternumZ + 0.04 * S);
    reactorBezel.rotation.x = Math.PI * 0.5 + 0.28;
    bodyPivot.add(reactorBezel);

    const reactorCoreGeo = makeLatheProfile([
        [0, -0.01 * S], [0.088 * S, -0.01 * S], [0.075 * S, 0.032 * S], [0, 0.044 * S]
    ], 12);
    const reactorCore = makeMesh('chest_reactor_core', reactorCoreGeo, matCore);
    reactorCore.position.set(0, sChest.cy - sChest.ry * 0.16, sternumZ + 0.056 * S);
    reactorCore.rotation.x = Math.PI * 0.5 + 0.28;
    bodyPivot.add(reactorCore);

    // Iconic Cybernetic Spinosaurus Dorsal Sail (strictly aft of rider_seat clearance zone |z - saddleZ| <= 0.16 * S)
    const sailRibCount = 7;
    const sailTips = [];
    const sailBases = [];
    for (let i = 0; i < sailRibCount; i++) {
        const u = i / (sailRibCount - 1);
        const zRib = L.sailZStart + u * (L.sailZEnd - L.sailZStart);
        const archShape = Math.sin(Math.pow(u, 0.85) * Math.PI);
        const ribH = (0.24 + 0.76 * archShape) * L.sailMaxH;
        const basePt = torsoSpec.evalSurfaceAt(zRib, 0, -0.045 * S);
        const sweepZ = -0.06 * S * (0.45 - u);
        const midPt = [0, basePt[1] + ribH * 0.54, zRib + sweepZ * 0.45];
        const tipPt = [0, basePt[1] + ribH, zRib + sweepZ];
        sailBases.push(basePt);
        sailTips.push(tipPt);

        const rBaseRib = (0.042 - 0.010 * Math.abs(u - 0.5)) * S;
        const ribGeo = makeTaperedTube([basePt, midPt, tipPt], [rBaseRib, rBaseRib * 0.76, rBaseRib * 0.44], 6, 8, {
            profile: 'blade_lock', aspect: 1.55, normalHint: [0, 0, 1]
        });
        bodyPivot.add(makeMesh(`sail_spine_rib_${i}`, ribGeo, i % 2 === 0 ? matArmor : matFrame));

        // Base mounting collar socket on the dorsal ridge
        const collarGeo = makeRoundedBox(0.095 * S, 0.055 * S, 0.095 * S, 0.015 * S, 1, 2.2);
        const collar = makeMesh(`sail_rib_collar_${i}`, collarGeo, matFrame);
        collar.position.set(0, basePt[1] + 0.045 * S, zRib);
        bodyPivot.add(collar);
    }

    // Segmented cybernetic sail radiator panels & localized glowing energy strips between ribs
    for (let i = 0; i < sailRibCount - 1; i++) {
        const b0 = sailBases[i], b1 = sailBases[i + 1];
        const t0 = sailTips[i], t1 = sailTips[i + 1];
        const panelPts = [
            [b0[2], b0[1] + 0.03 * S],
            [b1[2], b1[1] + 0.03 * S],
            [t1[2], t1[1] - 0.035 * S],
            [t0[2], t0[1] - 0.035 * S]
        ];
        const panelGeo = makeBeveledExtrude(panelPts, 0.036 * S, 0.008 * S, { axis: 'x', bevelSegments: 2 });
        bodyPivot.add(makeMesh(`sail_radiator_panel_${i}`, panelGeo, matSail));

        // Thin plasma conduit along upper sail arc (localized accent)
        const c0 = [0, b0[1] + (t0[1] - b0[1]) * 0.78, b0[2] + (t0[2] - b0[2]) * 0.78];
        const c1 = [0, b1[1] + (t1[1] - b1[1]) * 0.78, b1[2] + (t1[2] - b1[2]) * 0.78];
        const conduit = makeStrutBetween(`sail_plasma_conduit_${i}`, c0, c1, [0.014 * S, 0.014 * S], matCore, {
            embed: 0.012 * S, radialSeg: 8, parent: bodyPivot
        });
        conduit.castShadow = false;
    }

    // Muscular Cybernetic Neck & Elongated Spinosaurus Head
    const headSpec = {
        headProfile: 'theropod',
        headLen: L.headLen,
        craniumW: 0.25 * S,
        craniumH: 0.24 * S,
        snoutW: 0.115 * S,
        snoutH: 0.125 * S,
        snoutDrop: 0.022 * S,
        browRidge: 0.14,
        cheekboneFlare: 0.12
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matHide, {
        scale: S, name: 'spino_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.21 * S, rMid: 0.165 * S, rTip: 0.13 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    // Cybernetic dorsal neck plates & ventral throat armor plates
    for (let i = 0; i < 3; i++) {
        const u = 0.22 + i * 0.24;
        const dInfo = neckRes.evalNeckAt(u, 0.012 * S);
        const plateGeo = makeRoundedBox((0.15 - i * 0.018) * S, 0.042 * S, 0.12 * S, 0.012 * S, 1, 2.2);
        const plate = makeMesh(`neck_dorsal_plate_${i}`, plateGeo, matArmor);
        plate.position.set(...dInfo.localPos);
        dInfo.bone.add(plate);

        const vInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.008 * S);
        const throatGeo = makeRoundedBox((0.14 - i * 0.015) * S, 0.028 * S, 0.10 * S, 0.009 * S, 1, 2.2);
        const throat = makeMesh(`neck_throat_scute_${i}`, throatGeo, matBelly);
        throat.position.set(...vInfo.localPos);
        throat.rotation.x = vInfo.rotX;
        vInfo.bone.add(throat);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-45, 45], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pose_offset', [0.12, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('spino_head', makeCreatureHeadLoft(headSpec), matHide));
    headOffset.add(headMesh);

    const feat = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matHide, primary: matHide, trim: matFrame, horn: matClaw, teeth: matClaw, nostril: matFrame
    }, {
        faceHost: headOffset, archetypeRole: 'theropod', irisColor: coreHex, pupilShape: 'slit',
        hasArticulatedJaw: true, fangPairs: 4, jawOpenRatio: 0.18
    });

    // Iconic Spinosaurus cybernetic nasal crest along snout bridge
    const crestStart = evalCreatureHeadPoint(headSpec, 0.36, 0, -0.012 * S);
    const crestEnd = evalCreatureHeadPoint(headSpec, 0.72, 0, -0.010 * S);
    const crestGeo = makeBeveledExtrude([
        [crestStart[2], crestStart[1]],
        [crestEnd[2], crestEnd[1]],
        [crestEnd[2] - 0.04 * S, crestEnd[1] + 0.085 * S],
        [crestStart[2] + 0.05 * S, crestStart[1] + 0.115 * S]
    ], 0.032 * S, 0.008 * S, { axis: 'x', bevelSegments: 2 });
    headOffset.add(makeMesh('spino_nasal_crest', crestGeo, matArmor));

    // Hero Asymmetric Accent #1: Right-side cybernetic ocular targeting visor
    if (armorTier >= 1) {
        const eyePtR = evalCreatureHeadPoint(headSpec, 0.25, -56, 0.016 * S);
        const monocleRingGeo = makeLatheProfile([
            [0, -0.018 * S], [0.046 * S, -0.018 * S], [0.050 * S, 0.010 * S], [0.036 * S, 0.024 * S], [0, 0.024 * S]
        ], 12);
        const monocleHousing = makeMesh('cyber_ocular_housing_r', monocleRingGeo, matFrame);
        monocleHousing.position.set(eyePtR[0], eyePtR[1], eyePtR[2]);
        monocleHousing.rotation.set(0, -0.25, Math.PI * 0.5);
        headOffset.add(monocleHousing);

        const lensGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.028 * S, 0.014 * S], [0, 0.018 * S]
        ], 10);
        const monocleLens = makeMesh('cyber_ocular_lens_r', lensGeo, matCore);
        monocleLens.position.set(eyePtR[0] - 0.016 * S, eyePtR[1], eyePtR[2] + 0.004 * S);
        monocleLens.rotation.set(0, -0.25, Math.PI * 0.5);
        headOffset.add(monocleLens);
    }

    // Tier 2+ Conformed Cranial Chamfron & Mandible Cyber-Guard
    if (armorTier >= 2) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.08, tEnd: 0.76, clearance: 0.012 * S, spanAngleDeg: 72, thickness: 0.016 * S, crestHeight: 0.022 * S
        });
        headOffset.add(markNamedPart(makeMesh('spino_cranial_chamfron', chamfronGeo, matArmor)));

        if (feat && feat.jawHost) {
            const jawGuardGeo = makeRoundedBox(0.11 * S, 0.055 * S, 0.28 * S, 0.014 * S, 1, 2.2, 0.85);
            const jawGuard = makeMesh('spino_mandible_armor', jawGuardGeo, matFrame);
            jawGuard.position.set(0, -0.038 * S, L.headLen * 0.34);
            feat.jawHost.add(jawGuard);
        }
    }

    // Quadruped Digitigrade Legs (Exact +X Rotation Sign Law -> flat y=0 planting)
    const deg = Math.PI / 180;
    let frontLegLenMetric = 0;
    let rearLegLenMetric = 0;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -20;
        const lowerX = isFront ? -14 : 42;
        const ankleX = isFront ? 4 : -22;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const footClearY = 0.075 * S;
        const totalDrop = (L.hipY + originY - footClearY) / Math.max(0.6, cosSum);
        if (isFront) frontLegLenMetric = L.hipY + originY;
        else rearLegLenMetric = L.hipY + originY;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matHide, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.125 : 0.155) * S,
                rJoint: (isFront ? 0.088 : 0.105) * S,
                rEnd: (isFront ? 0.068 : 0.078) * S,
                chubbyFlare: 0.18,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.74), originY, zPos],
                restAngleXDeg: restX,
                lowerBendXDeg: lowerX,
                ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            const foot = makeSculptedPawOrHoof(`foot_${prefix}${side}`, 'dino_three_toe', {
                primary: matHide, claw: matClaw, pad: matHarness
            }, { scale: S * (isFront ? 1.15 : 1.32) });
            foot.position.set(...leg.footLocalPos);
            foot.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(foot);

            // Cybernetic shin greaves & knee joint caps on Armor Tier >= 2
            if (armorTier >= 2) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.80,
                    clearance: 0.012 * S, flareTop: 0.014 * S, flareBot: 0.008 * S
                });
                leg.lowerAttachFrame.add(makeMesh(`cyber_greave_${prefix}${side}`, greaveGeo, matArmor));

                const kneeCapGeo = makeRoundedBox(0.11 * S, 0.11 * S, 0.065 * S, 0.022 * S, 1, 2.3);
                const kneeCap = makeMesh(`cyber_knee_cap_${prefix}${side}`, kneeCapGeo, matFrame);
                kneeCap.position.set(0, 0.01 * S, (isFront ? 0.078 : 0.095) * S);
                leg.lowerAttachFrame.add(kneeCap);
            }
        }
    }

    // Semi-Aquatic Paddle Cybernetic Tail
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matHide, {
        scale: S,
        style: 'terrestrial',
        name: 'spino_tail',
        zAttach: -L.halfL * 0.80,
        length: L.tailLen,
        droopY: -0.06 * S,
        rBase: 0.21 * S,
        rMid: 0.125 * S,
        rTip: 0.045 * S,
        aspect: 1.34,
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-20, 24], y: [-35, 35] }
        });
    }

    // Dorsal & ventral aquatic paddle fin blades mounted onto tail bones 1 & 2
    const tailFinMidGeo = makeBeveledExtrude([
        [-0.36 * S, 0.03 * S], [0.06 * S, 0.04 * S], [0.02 * S, 0.22 * S], [-0.32 * S, 0.19 * S]
    ], 0.024 * S, 0.006 * S, { axis: 'x', bevelSegments: 2 });
    tailRes.bones[1].add(makeMesh('tail_paddle_fin_mid', tailFinMidGeo, matSail));

    const tailFinTipGeo = makeBeveledExtrude([
        [-0.42 * S, -0.09 * S], [0.04 * S, -0.04 * S], [0.04 * S, 0.16 * S], [-0.38 * S, 0.13 * S]
    ], 0.020 * S, 0.005 * S, { axis: 'x', bevelSegments: 2 });
    tailRes.tipBone.add(makeMesh('tail_paddle_fin_tip', tailFinTipGeo, matSail));

    // Tier 3 Armored Tail Cyber-Mace Stabilizer
    if (armorTier >= 3) {
        const maceGeo = makeRoundedBox(0.14 * S, 0.16 * S, 0.22 * S, 0.032 * S, 2, 2.3);
        const mace = makeMesh('tail_cyber_mace', maceGeo, matArmor);
        mace.position.set(0, 0.01 * S, -0.10 * S);
        tailRes.tipBone.add(mace);
    }

    // Tier 1+ Conformed Saddle Harness, Side Flank Armor Plates & Tactical Decal
    if (armorTier >= 1) {
        const saddleGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.16 * S, L.saddleZ + 0.18 * S, {
            spanAngleDeg: 112, thickness: 0.026 * S, clearance: 0.010 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('spino_saddle_harness', saddleGeo, matHarness)));

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flankFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ - 0.12 * S, sgn * 1.18, 0.014 * S);
            const plateGeo = makeRoundedBox(0.045 * S, 0.28 * S, 0.44 * S, 0.014 * S, 1, 2.2);
            const flankPlate = makeMesh(`flank_armor_plate_${side}`, plateGeo, matArmor);
            flankPlate.position.set(...flankFrame.pos);
            flankPlate.rotation.set(0, 0, -sgn * 0.24);
            bodyPivot.add(flankPlate);

            if (side === 'l') {
                mountSurfaceDecal('flank_unit_decal_l', flankPlate, matDecalBadge, [0.28 * S, 0.18 * S], {
                    face: '+x', surfaceOffset: 0.005, conformToSurface: 'auto', parent: bodyPivot
                });
            }
        }
    }

    // Hero Asymmetric Accent #2: Right-side tactical sensor mast & comm antenna (Armor Tier >= 2)
    if (armorTier >= 2) {
        const mastBase = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.04 * S, -0.78, -0.012 * S);
        const mastTop = [mastBase.pos[0] - 0.10 * S, mastBase.pos[1] + 0.34 * S, mastBase.pos[2] - 0.04 * S];
        makeStrutBetween('sensor_mast_strut_r', mastBase.pos, mastTop, [0.022 * S, 0.012 * S], matFrame, {
            embed: 0.018 * S, radialSeg: 8, parent: bodyPivot
        });
        const sensorBoxGeo = makeRoundedBox(0.085 * S, 0.075 * S, 0.11 * S, 0.014 * S, 1, 2.2);
        const sensorBox = makeMesh('sensor_mast_head_r', sensorBoxGeo, matArmor);
        sensorBox.position.set(...mastTop);
        bodyPivot.add(sensorBox);

        const beaconGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.01 });
        const beacon = makeMesh('sensor_mast_beacon_r', beaconGeo, matCore);
        beacon.position.set(mastTop[0], mastTop[1] + 0.045 * S, mastTop[2] + 0.02 * S);
        bodyPivot.add(beacon);

        // Left-side flank energy battery canister pack for asymmetric balance
        const packFrame = torsoSpec.evalSurfaceFrameAt(L.rearZ + 0.16 * S, 1.15, 0.022 * S);
        const packGeo = makeRoundedBox(0.11 * S, 0.18 * S, 0.30 * S, 0.022 * S, 1, 2.2);
        const packMesh = makeMesh('flank_battery_pack_l', packGeo, matFrame);
        packMesh.position.set(...packFrame.pos);
        packMesh.rotation.set(0, 0, -0.22);
        bodyPivot.add(packMesh);

        const cellGeo = makeLatheProfile([
            [0, -0.10 * S], [0.028 * S, -0.10 * S], [0.028 * S, 0.10 * S], [0, 0.10 * S]
        ], 10);
        const cellMesh = makeMesh('flank_battery_cell_l', cellGeo, matCore);
        cellMesh.position.set(packFrame.pos[0] + 0.042 * S, packFrame.pos[1], packFrame.pos[2]);
        cellMesh.rotation.x = Math.PI * 0.5;
        bodyPivot.add(cellMesh);
    }

    // Tier 3 Twin Articulated Shoulder-Flank Siege Plasma Rail-Blasters
    if (armorTier >= 3) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pylonBase = torsoSpec.evalSurfaceFrameAt(L.frontZ - 0.02 * S, sgn * 0.92, -0.018 * S);
            const podOrigin = [sgn * (sFront.rx + 0.18 * S), sFront.cy + sFront.ry * 0.42, L.frontZ + 0.02 * S];
            makeStrutBetween(`weapon_pylon_${side}`, pylonBase.pos, podOrigin, [0.036 * S, 0.028 * S], matFrame, {
                embed: 0.022 * S, radialSeg: 8, parent: bodyPivot
            });
            const podPivot = markNamedPart(mountPivotAtLocal(`weapon_pod_${side}_pivot`, bodyPivot, podOrigin, {
                role: 'weapon_turret', order: 'YXZ', axes: ['x', 'y'],
                limitsDeg: { x: [-20, 25], y: [-18, 18] }
            }));
            const receiverGeo = makeRoundedBox(0.14 * S, 0.14 * S, 0.36 * S, 0.022 * S, 1, 2.2);
            podPivot.add(makeMesh(`plasma_receiver_${side}`, receiverGeo, matArmor));

            const barrelGeo = makeLatheProfile([
                [0, 0], [0.042 * S, 0], [0.036 * S, 0.28 * S], [0.044 * S, 0.34 * S], [0, 0.34 * S]
            ], 12);
            const barrel = makeMesh(`plasma_barrel_${side}`, barrelGeo, matFrame);
            barrel.position.set(0, 0.01 * S, 0.16 * S);
            barrel.rotation.x = Math.PI * 0.5;
            podPivot.add(barrel);

            const coilGeo = makeRoundedBox(0.045 * S, 0.045 * S, 0.20 * S, 0.010 * S, 1, 2.2);
            const coil = makeMesh(`plasma_coil_${side}`, coilGeo, matCore);
            coil.position.set(sgn * 0.058 * S, 0.01 * S, 0.04 * S);
            podPivot.add(coil);
        }
    }

    // Standard Quadruped Mount & Combat Sockets
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.038 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, evalCreatureHeadPoint(headSpec, 0.16, 0, 0.04 * S), [0, 0, 0], {
        accepts: ['hat', 'vfx_status']
    });
    const mouthHost = (feat && feat.jawHost) ? feat.jawHost : headOffset;
    addSocket('mouth_fx', mouthHost, [0, 0.01 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('shoulder_mount_r', bodyPivot, [-sFront.rx - 0.10 * S, sFront.cy + sFront.ry * 0.45, L.frontZ], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bagPt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.06 * S, sgn * 1.15, 0.04 * S);
        addSocket(`saddlebag_${side}`, bodyPivot, bagPt, [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    // Low-poly analytical colliders
    addAutoCollider(torsoMesh, { name: 'col_spino_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z', pad: 0.05 * S });
    addAutoCollider(headMesh, { name: 'col_spino_head', type: 'box', parentNode: headOffset, layer: 'creature', pad: 0.03 * S });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegLenMetric + rearLegLenMetric) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLenMetric.toFixed(4)),
            rearLegLength: Number(rearLegLenMetric.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}