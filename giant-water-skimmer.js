// Asset: giant_water_skimmer | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Stylized giant pond-skating water strider mount with 6 articulated legs, hydrophobic ski tarsi,
// iridescent hemelytra wings, reed-leather saddle harness, and bioluminescent dew accents.

export const meta = {
    id: 'giant_water_skimmer',
    name: 'Giant Water Skimmer',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.35,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['rideable_mount', 'equippable_sockets', 'water_skimming'],
    sceneTags: ['insect', 'water_skimmer', 'water_strider', 'pond_skater', 'arthropod', 'creature', 'aquatic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'pond_emerald',
            options: ['pond_emerald', 'lotus_cobalt', 'amber_marsh']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.44, min: 1.24, max: 1.68, step: 0.06 },
        legSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        shellTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Pond Emerald Skimmer',
            values: { colorway: 'pond_emerald', accentColor: '', bodyLength: 1.44, legSpread: 1.0, shellTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Nymph Strider',
            values: { colorway: 'pond_emerald', accentColor: '', bodyLength: 1.24, legSpread: 0.85, shellTier: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Armored Pond Leviathan',
            values: { colorway: 'lotus_cobalt', accentColor: '', bodyLength: 1.68, legSpread: 1.2, shellTier: 3, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Bioluminescent Skimmer',
            values: { colorway: 'lotus_cobalt', accentColor: '#00E5FF', bodyLength: 1.50, legSpread: 1.05, shellTier: 2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Amber Marsh Glider',
            values: { colorway: 'amber_marsh', accentColor: '#FF9E2C', bodyLength: 1.56, legSpread: 1.1, shellTier: 1, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['giant_lotus_lilypad', 'pond_reed_lantern', 'dragonfly_scout_drone', 'moss_beetle_carrier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll, buildMechanicalLeg,
        makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile, makeSmoothBlob, makeLoftSurface,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pond_emerald', 'lotus_cobalt', 'amber_marsh'], 'pond_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.24, 1.68, 1.44);
    const legSpread = clamp(options.legSpread, 0.85, 1.2, 1.0);
    const shellTier = clampInt(options.shellTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, legSpread, shellTier, nightMode, scale: S });

    const PALETTES = {
        pond_emerald: {
            chitin: '#1E7A5C',
            trim: '#465D3B',
            belly: '#DCE8E0',
            legs: '#294745',
            leather: '#6E4726',
            brass: '#D4A24C',
            pad: '#3B4A45',
            wing: '#8FE3F4',
            eye: '#FF9E2C',
            glow: '#00E5FF'
        },
        lotus_cobalt: {
            chitin: '#24569E',
            trim: '#2B3A63',
            belly: '#E2EAF4',
            legs: '#293954',
            leather: '#5A3A22',
            brass: '#E2B857',
            pad: '#374258',
            wing: '#9AD8FF',
            eye: '#00E5FF',
            glow: '#00E5FF'
        },
        amber_marsh: {
            chitin: '#B86B27',
            trim: '#5E381E',
            belly: '#F2E5C8',
            legs: '#3E2B1F',
            leather: '#52341C',
            brass: '#D9A74A',
            pad: '#4D3C2E',
            wing: '#F6D27A',
            eye: '#56A846',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.pond_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.25 * S,
        chestRy: 0.22 * S,
        hipY: 0.62 * S,
        saddleZ: 0.04 * S,
        headLen: 0.34 * S,
        craniumW: 0.24 * S,
        craniumH: 0.20 * S,
        neckH: 0.16 * S,
        neckFwd: 0.18 * S,
        legSpread,
        padH: 0.036 * S,
        frontZ: bodyLength * 0.34 * S,
        midZ: bodyLength * 0.06 * S,
        rearZ: -bodyLength * 0.26 * S,
        abdomenLen: bodyLength * 0.52 * S
    });

    const matChitin = makeMat('mat_skimmer_chitin', 'primary_surface', {
        color: pal.chitin, roughness: 0.36, metalness: 0.14, hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.22,
        microKind: 'scales', normalScale: 0.45
    });
    const matTrim = makeMat('mat_skimmer_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.10, microKind: 'horn_bone', normalScale: 0.4
    });
    const matBelly = makeMat('mat_skimmer_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.56, metalness: 0.04, aoMode: 'warm'
    });
    const matLegs = makeMat('mat_skimmer_legs', 'metal_hardware', {
        color: pal.legs, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.80, microKind: 'horn_bone'
    });
    const matPad = makeMat('mat_skimmer_pad', 'stone_mineral', {
        color: pal.pad, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matLeather = makeMat('mat_skimmer_leather', 'wood_natural', {
        color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matBrass = makeMat('mat_skimmer_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCloth = makeMat('mat_skimmer_cloth', 'cloth_accent', {
        color: pal.belly, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWing = makeMat('mat_skimmer_wing', 'glass_clear', {
        color: pal.wing, roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.54, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_skimmer_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_skimmer_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = pal.trim;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            ctx.beginPath();
            ctx.ellipse(cx + Math.cos(a) * r * 0.36, cy + Math.sin(a) * r * 0.36, r * 0.24, r * 0.10, a, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = pal.belly;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.12, dayEmissive: glowHex, dayEmissiveIntensity: 0.1, nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pond_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_skimmer_chitin) matByName.mat_skimmer_chitin.color.set(p.chitin);
        if (matByName.mat_skimmer_trim) matByName.mat_skimmer_trim.color.set(p.trim);
        if (matByName.mat_skimmer_belly) matByName.mat_skimmer_belly.color.set(p.belly);
        if (matByName.mat_skimmer_legs) matByName.mat_skimmer_legs.color.set(p.legs);
        if (matByName.mat_skimmer_wing) matByName.mat_skimmer_wing.color.set(p.wing);
        if (matByName.mat_skimmer_glow) {
            matByName.mat_skimmer_glow.color.set(g);
            setDayEmissive(matByName.mat_skimmer_glow, g, 0.28);
            setNightEmissive(matByName.mat_skimmer_glow, g, 1.45);
        }
        if (matByName.mat_skimmer_crest_decal) {
            setDayEmissive(matByName.mat_skimmer_crest_decal, g, 0.1);
            setNightEmissive(matByName.mat_skimmer_crest_decal, g, 0.65);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-35, 35], z: [-16, 16] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.88, 0.78, 0.032 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.20, bellyFlat: 0.06
    });
    const torsoMesh = markNamedPart(makeMesh('skimmer_thorax', torsoSpec.makeTorsoGeo({ tubularSeg: lodSeg(14, 10), radialSeg: lodSeg(14, 10) }), matChitin));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.48, L.len * 0.68, 0.014 * S, 1 / (sMid.rx * 1.15), 0.18, { segX: 6, segY: 3, oval: 0.85 });
    const bellyMesh = makeMesh('skimmer_plastron', bellyGeo, matBelly);
    bellyMesh.position.set(0, sMid.botY + 0.012 * S, 0.02 * S);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bodyPivot.add(bellyMesh);

    const pronotumGeo = makeConformedSaddlePad(torsoSpec, L.frontZ - 0.14 * S, L.frontZ + 0.16 * S, {
        segZ: 6, segA: 10, spanAngleDeg: 118, thickness: 0.022 * S, clearance: 0.008 * S
    });
    const pronotumMesh = markNamedPart(makeMesh('skimmer_pronotum_shield', pronotumGeo, matTrim));
    bodyPivot.add(pronotumMesh);

    if (shellTier >= 2) {
        mountSurfaceDecal('skimmer_pronotum_emblem', pronotumMesh, crestDecalMat, [0.15 * S, 0.15 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, -0.02 * S], parent: bodyPivot
        });
    }

    const headSpec = {
        headProfile: 'arthropod_insect',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: 0.11 * S,
        snoutH: 0.095 * S,
        snoutDrop: 0.025 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matTrim, {
        scale: S, name: 'skimmer_cervical_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: Math.max(0.11 * S, L.chestRy * 0.48), rMid: 0.095 * S, rTip: 0.082 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 2
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 30], y: [-40, 40], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('skimmer_head', makeCreatureHeadLoft(headSpec), matChitin));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matChitin, primary: matChitin, trim: matTrim, horn: matLegs
    }, {
        faceHost: headOffset, archetypeRole: 'arthropod_insect', irisColor: pal.eye, hasArticulatedJaw: true
    });
    const jawHost = (faceRes && faceRes.jawHost) || headOffset;
    const jawPivot = (faceRes && faceRes.jawPivot) || headPivot;

    const rostrumGeo = makeTaperedTube(
        [[0, -0.02 * S, L.headLen * 0.56], [0, -0.10 * S, L.headLen * 0.72], [0, -0.18 * S, L.headLen * 0.62]],
        [0.028 * S, 0.018 * S, 0.007 * S], 8, 8
    );
    jawHost.add(makeMesh('skimmer_rostrum', rostrumGeo, matLegs));

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const antBase = evalCreatureHeadPoint(headSpec, 0.56, sgn * 34, -0.012 * S);
        const antPivot = markNamedPart(mountPivotAtLocal(`antenna_${side}_pivot`, headOffset, antBase, {
            role: 'antenna_sway', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] }
        }));
        const antPts = [
            [0, 0, 0],
            [sgn * 0.08 * S, 0.06 * S, 0.14 * S],
            [sgn * 0.19 * S, 0.09 * S, 0.28 * S],
            [sgn * 0.26 * S, 0.04 * S, 0.40 * S]
        ];
        antPivot.add(makeMesh(`skimmer_antenna_${side}`, makeTaperedTube(antPts, [0.018 * S, 0.013 * S, 0.010 * S, 0.007 * S], 10, 7), matLegs));
        const rTip = 0.017 * S;
        const antTip = makeMesh(`skimmer_antenna_tip_${side}`, makeSmoothBlob(rTip, { wSeg: 8, hSeg: 6, amp: 0.04 }), matGlow);
        antTip.position.set(...antPts[3]);
        antPivot.add(antTip);
    }

    if (shellTier >= 3) {
        headOffset.add(makeMesh('skimmer_brow_carapace', makeConformedHeadArmor(headSpec, {
            tStart: 0.14, tEnd: 0.78, clearance: 0.012 * S, thickness: 0.014 * S, spanAngleDeg: 74, crestHeight: 0.016 * S
        }), matBrass));
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const hornStart = evalCreatureHeadPoint(headSpec, 0.34, sgn * 42, 0.006 * S);
            const hornGeo = makeTaperedTube(
                [hornStart, [hornStart[0] + sgn * 0.06 * S, hornStart[1] + 0.07 * S, hornStart[2] + 0.03 * S], [hornStart[0] + sgn * 0.11 * S, hornStart[1] + 0.12 * S, hornStart[2] - 0.06 * S]],
                [0.022 * S, 0.014 * S, 0.005 * S], 8, 7
            );
            headOffset.add(makeMesh(`skimmer_brow_horn_${side}`, hornGeo, matBrass));
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matChitin, {
        scale: S, style: 'terrestrial', name: 'skimmer_abdomen',
        zAttach: -L.halfL * 0.76,
        points: [
            [0, 0, 0],
            [0, -0.01 * S, -L.abdomenLen * 0.34],
            [0, -0.025 * S, -L.abdomenLen * 0.72],
            [0, -0.03 * S, -L.abdomenLen]
        ],
        radii: [sRear.ry * 0.80, sRear.ry * 0.68, sRear.ry * 0.46, 0.032 * S],
        boneCount: 3, bonePrefix: 'tail'
    });
    for (let i = 0; i < tailRes.bones.length; i++) {
        const b = tailRes.bones[i];
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-18, 22], y: [-28, 28] } });
        const segR = (0.145 - i * 0.032) * S;
        const tergite = makeMesh(`skimmer_tergite_${i + 1}`, makeRoundedBox(segR * 1.9, segR * 0.78, 0.095 * S, 0.024 * S, 2, 2.3), matTrim);
        tergite.position.set(0, segR * 0.36, -0.04 * S);
        b.add(tergite);
    }
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cercusGeo = makeTaperedTube(
            [[sgn * 0.018 * S, 0, 0.01 * S], [sgn * 0.065 * S, 0.012 * S, -0.10 * S], [sgn * 0.095 * S, 0.020 * S, -0.19 * S]],
            [0.015 * S, 0.010 * S, 0.004 * S], 6, 6
        );
        tailRes.tipBone.add(makeMesh(`skimmer_cercus_${side}`, cercusGeo, matLegs));
        if (shellTier >= 3) {
            const finGeo = makeLoftSurface(
                [[sgn * 0.02 * S, sgn * 0.004 * S, 0], [sgn * 0.14 * S, sgn * 0.006 * S, -0.14 * S], [sgn * 0.20 * S, sgn * 0.008 * S, -0.26 * S]],
                [
                    { t: 0, profile: 'airfoil', thickness: 0.010 * S, chord: 0.07 * S },
                    { t: 0.55, profile: 'airfoil', thickness: 0.012 * S, chord: 0.11 * S },
                    { t: 1, profile: 'airfoil', thickness: 0.005 * S, chord: 0.04 * S }
                ],
                { tubularSeg: 6, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
            );
            tailRes.tipBone.add(makeMesh(`skimmer_tail_fin_${side}`, finGeo, matWing));
        }
    }

    const footY = -L.hipY + L.padH * 0.5;
    const legSpecs = [
        {
            idx: 1, isSkating: false, z: L.frontZ * 0.92,
            kneeX: 0.42 * S * legSpread, kneeY: 0.14 * S, kneeZ: L.frontZ + 0.34 * S,
            footX: 0.38 * S * legSpread, footZ: L.frontZ + 0.52 * S,
            rFemur: 0.032 * S, rTibia: 0.022 * S, skiLen: 0.18 * S
        },
        {
            idx: 2, isSkating: true, z: L.midZ,
            kneeX: 0.86 * S * legSpread, kneeY: 0.32 * S, kneeZ: L.midZ + 0.24 * S,
            footX: 1.24 * S * legSpread, footZ: L.midZ + 0.38 * S,
            rFemur: 0.038 * S, rTibia: 0.024 * S, skiLen: 0.34 * S
        },
        {
            idx: 3, isSkating: true, z: L.rearZ,
            kneeX: 0.82 * S * legSpread, kneeY: 0.28 * S, kneeZ: L.rearZ - 0.30 * S,
            footX: 1.18 * S * legSpread, footZ: L.rearZ - 0.54 * S,
            rFemur: 0.036 * S, rTibia: 0.023 * S, skiLen: 0.36 * S
        }
    ];

    const rCoxa = 0.046 * S;
    const rKnee = 0.034 * S;
    let frontLegLen = 0, rearLegLen = 0;

    for (const cfg of legSpecs) {
        const sLeg = torsoSpec.evalAtZ(cfg.z);
        const coxaY = sLeg.cy - sLeg.ry * 0.18;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const coxaPos = [sgn * (sLeg.rx * 0.84), coxaY, cfg.z];
            const kneePos = [sgn * cfg.kneeX, cfg.kneeY, cfg.kneeZ];
            const footPos = [sgn * cfg.footX, footY, cfg.footZ];

            const leg = buildMechanicalLeg(`leg_${side}${cfg.idx}`, bodyPivot, {
                coxaPos, kneePos, footPos,
                includeFemurPivot: true, includeAnklePivot: true,
                coxaRole: 'insect_coxa', femurRole: 'insect_femur', kneeRole: 'insect_knee', ankleRole: 'insect_tarsus',
                coxaLimitsDeg: { y: [-28, 28], z: [-18, 24] },
                femurLimitsDeg: { z: [-35, 35] },
                kneeLimitsDeg: { z: [-45, 35] },
                ankleLimitsDeg: { z: [-20, 20] }
            });

            if (cfg.idx === 1 && side === 'l') frontLegLen = leg.legLength;
            if (cfg.idx === 3 && side === 'l') rearLegLen = leg.legLength;

            leg.coxaPivot.add(makeMesh(`skimmer_coxa_${side}${cfg.idx}`, makeSmoothBlob(rCoxa, { wSeg: 8, hSeg: 6, amp: 0.05 }), matTrim));
            makeStrutBetween(`skimmer_femur_${side}${cfg.idx}`, [0, 0, 0], leg.femurEndLocal, [cfg.rFemur, cfg.rFemur * 0.76], matLegs, {
                embedA: 0.02 * S, embedB: 0.015 * S, radialSeg: 8, parent: leg.femurHost
            });
            leg.kneePivot.add(makeMesh(`skimmer_knee_${side}${cfg.idx}`, makeSmoothBlob(rKnee, { wSeg: 8, hSeg: 6, amp: 0.04 }), matBrass));
            makeStrutBetween(`skimmer_tibia_${side}${cfg.idx}`, [0, 0, 0], leg.footEndLocal, [cfg.rTibia, cfg.rTibia * 0.72], matLegs, {
                embedA: 0.015 * S, embedB: 0.012 * S, radialSeg: 8, parent: leg.kneePivot
            });

            const ankleHost = leg.anklePivot || leg.kneePivot;
            const skiHalf = cfg.skiLen * 0.5;
            const skiGeo = makeTaperedTube(
                [[0, 0.018 * S, -skiHalf], [0, -0.004 * S, -skiHalf * 0.35], [0, -0.004 * S, skiHalf * 0.35], [0, 0.022 * S, skiHalf]],
                [0.010 * S, 0.024 * S, 0.026 * S, 0.010 * S], 10, 8, { profile: 'd_trim', aspect: 0.65 }
            );
            const skiMesh = makeMesh(`skimmer_tarsus_ski_${side}${cfg.idx}`, skiGeo, matPad);
            if (!leg.anklePivot) skiMesh.position.set(...leg.footEndLocal);
            ankleHost.add(skiMesh);

            if (shellTier >= 1 && cfg.isSkating) {
                const hydroFoil = makeMesh(`skimmer_hydro_foil_${side}${cfg.idx}`, makeRoundedBox(0.068 * S, 0.014 * S, cfg.skiLen * 0.72, 0.005 * S, 1, 2.2), matChitin);
                hydroFoil.position.set(0, 0.006 * S, 0);
                ankleHost.add(hydroFoil);
            }

            if (shellTier >= 3 && cfg.isSkating) {
                const rMeniscus = cfg.skiLen * 0.44;
                const ringPts = [];
                for (let k = 0; k < 12; k++) {
                    const a = (k / 12) * Math.PI * 2;
                    ringPts.push([Math.cos(a) * rMeniscus * 0.62, -L.padH * 0.25, Math.sin(a) * rMeniscus]);
                }
                const ringMesh = makeMesh(`skimmer_meniscus_${side}${cfg.idx}`, makeTaperedTube(ringPts, 0.007 * S, 12, 6, { closed: true }), matGlow);
                ankleHost.add(ringMesh);
            }
        }
    }

    if (shellTier >= 1) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const wRoot = torsoSpec.evalSurfaceAt(L.frontZ - 0.14 * S, sgn * 0.72, 0.014 * S);
            const wingPivot = markNamedPart(mountPivotAtLocal(`wing_cover_${side}_pivot`, bodyPivot, wRoot, {
                role: 'wing_cover_lift', order: 'YXZ', axes: ['x', 'y', 'z'],
                limitsDeg: { x: [-12, 32], y: sgn > 0 ? [-45, 6] : [-6, 45], z: sgn > 0 ? [-10, 38] : [-38, 10] }
            }));
            const wingOffset = makeOffsetGroup(wingPivot, `wing_cover_${side}_offset`, { rot: [0.06, sgn * -0.10, sgn * 0.14], pos: [0, 0, 0] });
            const wingLen = L.len * 0.56;
            const wingGeo = makeLoftSurface(
                [[0, 0, 0], [sgn * 0.09 * S, 0.025 * S, -wingLen * 0.38], [sgn * 0.11 * S, 0.01 * S, -wingLen * 0.78], [sgn * 0.04 * S, -0.015 * S, -wingLen]],
                [
                    { t: 0, profile: 'airfoil', thickness: 0.014 * S, chord: 0.09 * S },
                    { t: 0.40, profile: 'airfoil', thickness: 0.018 * S, chord: 0.18 * S },
                    { t: 0.78, profile: 'airfoil', thickness: 0.012 * S, chord: 0.14 * S },
                    { t: 1, profile: 'airfoil', thickness: 0.005 * S, chord: 0.04 * S }
                ],
                { tubularSeg: 10, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
            );
            wingOffset.add(makeMesh(`skimmer_hemelytron_${side}`, wingGeo, matWing));
            const sparGeo = makeTaperedTube(
                [[0, 0.008 * S, 0], [sgn * 0.09 * S, 0.032 * S, -wingLen * 0.38], [sgn * 0.10 * S, 0.016 * S, -wingLen * 0.78]],
                [0.012 * S, 0.009 * S, 0.005 * S], 8, 6
            );
            wingOffset.add(makeMesh(`skimmer_wing_spar_${side}`, sparGeo, matBrass));
        }
    }

    if (shellTier >= 2) {
        bodyPivot.add(markNamedPart(makeMesh('skimmer_saddle', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.20 * S, L.saddleZ + 0.18 * S, {
            segZ: 6, segA: 10, spanAngleDeg: 108, thickness: 0.020 * S, clearance: 0.008 * S
        }), matLeather)));

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.19 * S, 0, 0.034 * S);
        const cantle = makeMesh('skimmer_saddle_cantle', makeRoundedBox(0.24 * S, 0.075 * S, 0.045 * S, 0.016 * S, 2, 2.3), matLeather);
        cantle.position.set(cantlePt[0], cantlePt[1] + 0.018 * S, cantlePt[2]);
        cantle.rotation.x = -0.22;
        bodyPivot.add(cantle);

        buildSaddleBedroll('skimmer_reed_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matBrass }, {
            scale: S, zCenter: L.saddleZ - 0.24 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        const flaskFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.14 * S, 1.38, 0.036 * S);
        const flaskGeo = makeLatheProfile([
            [0, -0.055 * S], [0.038 * S, -0.045 * S], [0.052 * S, -0.01 * S],
            [0.042 * S, 0.032 * S], [0.018 * S, 0.052 * S], [0.024 * S, 0.068 * S], [0, 0.072 * S]
        ], 10);
        const flaskMesh = markNamedPart(makeMesh('skimmer_dew_flask_l', flaskGeo, matGlow));
        flaskMesh.position.set(...flaskFrame.pos);
        flaskMesh.rotation.z = -0.18;
        bodyPivot.add(flaskMesh);
        const flaskCap = makeMesh('skimmer_dew_flask_cap_l', makeRoundedBox(0.056 * S, 0.028 * S, 0.056 * S, 0.008 * S, 1, 2.2), matBrass);
        flaskCap.position.set(flaskFrame.pos[0], flaskFrame.pos[1] + 0.064 * S, flaskFrame.pos[2]);
        bodyPivot.add(flaskCap);

        const rOrb = 0.022 * S;
        for (const zFrac of [0.22, -0.08, -0.36]) {
            const zOrb = zFrac * L.halfL;
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const pt = torsoSpec.evalSurfaceAt(zOrb, sgn * 1.48, -0.004 * S);
                const orb = makeMesh(`skimmer_spiracle_${side}_${Math.round((zFrac + 1) * 10)}`, makeSmoothBlob(rOrb, { wSeg: 8, hSeg: 6, amp: 0.04 }), matGlow);
                orb.position.set(...pt);
                bodyPivot.add(orb);
            }
        }
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.034 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.018 * S), sMid.cy + 0.03 * S, L.saddleZ + 0.04 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        if (shellTier >= 2) {
            const strap = makeMesh(`skimmer_stirrup_strap_${side}`, makeRoundedBox(0.024 * S, 0.24 * S, 0.042 * S, 0.008 * S, 1, 2.4), matLeather);
            strap.position.set(0, -0.12 * S, 0);
            stPivot.add(strap);
            const iron = makeMesh(`skimmer_stirrup_iron_${side}`, makeRoundedBox(0.036 * S, 0.045 * S, 0.082 * S, 0.010 * S, 1, 2.4), matBrass);
            iron.position.set(0, -0.24 * S, 0);
            stPivot.add(iron);
        }
        addSocket(`stirrup_${side}`, stPivot, [0, -0.24 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.085 * S, -0.02 * S, L.headLen * 0.54], [0, 0, 0], { accepts: ['reins_anchor'] });
    }

    const bagAnchor = torsoSpec.evalSurfaceAt(L.saddleZ - 0.14 * S, 1.38, 0.045 * S);
    addSocket('saddlebag_l', bodyPivot, bagAnchor, [0, Math.PI * 0.5, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('head_top', headOffset, [0, L.craniumH * 0.62, L.headLen * 0.16], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, -0.06 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(bodyPivot, { name: 'col_skimmer_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(animGroup, { name: 'col_skimmer_stance', type: 'box', parentNode: animGroup, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(Math.max(frontLegLen, rearLegLen).toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.24 * S).toFixed(4)),
            stridePhaseCount: 6
        }
    });
}