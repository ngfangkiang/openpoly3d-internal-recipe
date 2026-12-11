// Asset: horse_barding_caparison | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Armored medieval tournament destrier with articulated plate barding, scalloped heraldic caparison,
// high-cantle war saddle, swinging stirrups, conformed bedroll, and 3-bone digitigrade equine rig.

export const meta = {
    id: 'horse_barding_caparison',
    name: 'Horse Barding Caparison',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.22,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['mount', 'horse', 'barding', 'caparison', 'medieval', 'knight', 'jousting', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'royal_crimson',
            options: ['royal_crimson', 'azure_lion', 'emerald_stag']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.54, min: 1.38, max: 1.70, step: 0.08 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        caparisonDrop: { type: 'number', group: 'structure', default: 0.42, min: 0.24, max: 0.56, step: 0.08 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Tournament Destrier',
            values: { colorway: 'royal_crimson', accentColor: '', bodyLength: 1.54, armorTier: 2, caparisonDrop: 0.42, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Squire Courser',
            values: { colorway: 'emerald_stag', accentColor: '', bodyLength: 1.38, armorTier: 0, caparisonDrop: 0.24, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Jousting Warhorse',
            values: { colorway: 'royal_crimson', accentColor: '#FF9E2C', bodyLength: 1.70, armorTier: 3, caparisonDrop: 0.56, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Vigil Azure Charger',
            values: { colorway: 'azure_lion', accentColor: '#00E5FF', bodyLength: 1.54, armorTier: 2, caparisonDrop: 0.48, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Heraldic Escort Steed',
            values: { colorway: 'emerald_stag', accentColor: '#D4A24C', bodyLength: 1.46, armorTier: 1, caparisonDrop: 0.34, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: [
        'paladin_jousting_knight',
        'tournament_lance_pennant',
        'medieval_jousting_tilt',
        'royal_stable_stall'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff, buildSaddleBedroll,
        makeSkinnedLimb, makeSculptedPawOrHoof,
        makeRoundedBox, makeCurvedPatch, makeSubdividedSheet, makeTaperedTube, makeLatheProfile, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_crimson', 'azure_lion', 'emerald_stag'], 'royal_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.38, 1.70, 1.54);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const caparisonDrop = clamp(options.caparisonDrop, 0.24, 0.56, 0.42);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, armorTier, caparisonDrop, nightMode, scale: S });

    const PALETTES = {
        royal_crimson: {
            coat: '#6E4226', mane: '#251914', cloth: '#A82433', trim: '#FFF2D6',
            leather: '#52321E', steel: '#B8C4D0', brass: '#D4A24C', hoof: '#2B2624', gem: '#FF9E2C'
        },
        azure_lion: {
            coat: '#EAE4D8', mane: '#C6B79B', cloth: '#224E9B', trim: '#F4E5B8',
            leather: '#5A3A22', steel: '#C2CDD8', brass: '#E0B24C', hoof: '#3A3530', gem: '#00E5FF'
        },
        emerald_stag: {
            coat: '#2F333C', mane: '#1A1C22', cloth: '#256B45', trim: '#EAD8AC',
            leather: '#462C1B', steel: '#9AA6B4', brass: '#CFA049', hoof: '#22201F', gem: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_crimson;
    const gemHex = resolveHex(accentColor, pal.gem);

    const len = bodyLength * S;
    const halfL = len * 0.5;
    const L = strictLayout({
        S,
        len,
        halfL,
        chestRx: 0.31 * S,
        chestRy: 0.35 * S,
        hipY: 0.90 * S,
        frontZ: len * 0.32,
        rearZ: -len * 0.32,
        saddleZ: 0.02 * S,
        headLen: 0.49 * S,
        headPitch: 0.84,
        neckH: 0.58 * S,
        neckFwd: 0.36 * S,
        capDrop: caparisonDrop * S,
        armorTier,
        hasGoldHem: caparisonDrop >= 0.36,
        hasPlume: armorTier >= 2,
        hasGreaves: armorTier >= 3
    });

    const matCoat = makeMat('mat_barding_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.56, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matMane = makeMat('mat_barding_mane', 'cloth_accent', {
        color: pal.mane, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCaparison = makeMat('mat_caparison_cloth', 'primary_surface', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matCaparisonTrim = makeMat('mat_caparison_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_barding_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matSteel = makeMat('mat_barding_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_barding_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matHoof = makeMat('mat_barding_hoof', 'stone_mineral', {
        color: pal.hoof, roughness: 0.44, metalness: 0.04, microKind: 'horn_bone'
    });
    const matGem = makeMat('mat_barding_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matHeraldryDecal = makeCanvasDecal('mat_caparison_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.cloth,
            primaryColor: pal.brass,
            accentColor: pal.trim,
            transparentBg: true
        });
    }, {
        size: 256,
        roughness: 0.62,
        metalness: 0.18,
        transparent: true,
        alphaTest: 0.2
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_barding_coat) matByName.mat_barding_coat.color.set(p.coat);
        if (matByName.mat_barding_mane) matByName.mat_barding_mane.color.set(p.mane);
        if (matByName.mat_caparison_cloth) matByName.mat_caparison_cloth.color.set(p.cloth);
        if (matByName.mat_caparison_trim) matByName.mat_caparison_trim.color.set(p.trim);
        if (matByName.mat_barding_leather) matByName.mat_barding_leather.color.set(p.leather);
        if (matByName.mat_barding_steel) matByName.mat_barding_steel.color.set(p.steel);
        if (matByName.mat_barding_brass) matByName.mat_barding_brass.color.set(p.brass);
        if (matByName.mat_barding_gem) {
            matByName.mat_barding_gem.color.set(g);
            setDayEmissive(matByName.mat_barding_gem, g, 0.18);
            setNightEmissive(matByName.mat_barding_gem, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-32, 32], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.88, 0.96, 0.045 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.04,
        sternalKeel: 0.14,
        muscleProfile: { pectoralBulge: 0.12, ribFluting: 0.04, flankTuck: 0.06, haunchFlare: 0.10 }
    });
    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const torsoMesh = markNamedPart(makeMesh('steed_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matCoat));
    bodyPivot.add(torsoMesh);

    const headSpec = {
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: 0.215 * S,
        craniumH: 0.235 * S,
        snoutW: 0.116 * S,
        snoutH: 0.122 * S,
        snoutDrop: 0.036 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        name: 'steed_neck',
        zNeck: L.halfL * 0.82,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.165 * S,
        rMid: 0.132 * S,
        rTip: 0.096 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    const neckStations = [0.20, 0.42, 0.64, 0.82];
    for (let i = 0; i < neckStations.length; i++) {
        const u = neckStations[i];
        const info = neckRes.evalNeckAt(u, 0.018 * S);
        if (L.armorTier >= 2) {
            const lameW = (0.19 - i * 0.022) * S;
            const lameGeo = makeCurvedPatch(lameW, 0.105 * S, 0.012 * S, 1.9, 0.45, { segX: 6, segY: 3 });
            const lame = makeMesh(`crinet_lame_${i}`, lameGeo, matSteel);
            lame.position.set(...info.localPos);
            lame.rotation.set(-0.62, 0, 0);
            info.bone.add(lame);
            const ridgeBoss = makeMesh(`crinet_ridge_${i}`, makeRoundedBox(0.026 * S, 0.072 * S, 0.024 * S, 0.008 * S, 1, 2.4), matBrass);
            ridgeBoss.position.set(info.localPos[0], info.localPos[1] + 0.012 * S, info.localPos[2] - 0.014 * S);
            ridgeBoss.rotation.set(-0.62, 0, 0);
            info.bone.add(ridgeBoss);
        } else {
            const tuft = makeMesh(`mane_tuft_${i}`, makeRoundedBox(0.044 * S, 0.115 * S, 0.068 * S, 0.018 * S, 2, 2.4), matMane);
            tuft.position.set(info.localPos[0], info.localPos[1] + 0.012 * S, info.localPos[2] - 0.018 * S);
            tuft.rotation.set(-0.55, 0, (i % 2 === 0 ? 1 : -1) * 0.08);
            info.bone.add(tuft);
        }
    }

    if (L.armorTier >= 2) {
        for (let i = 0; i < 2; i++) {
            const u = 0.28 + i * 0.30;
            const throatInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.010 * S);
            const gorgetGeo = makeCurvedPatch((0.20 - i * 0.028) * S, 0.095 * S, 0.012 * S, 1.75, 0.35, { segX: 6, segY: 3 });
            const gorget = makeMesh(`crinet_throat_${i}`, gorgetGeo, matCaparison);
            gorget.position.set(...throatInfo.localPos);
            gorget.rotation.set(throatInfo.rotX, 0, 0);
            throatInfo.bone.add(gorget);
        }
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-42, 42], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [L.headPitch, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('steed_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matCoat, trim: matMane
    }, {
        faceHost: headOffset,
        archetypeRole: 'equine_horse',
        pupilShape: 'horizontal',
        hasArticulatedJaw: false
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalCreatureHeadPoint(headSpec, 0.16, sgn * 50, -0.008 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, headOffset, earBase, {
            role: 'ear_twitch', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-18, 18], z: [-16, 16] }
        });
        const earOff = makeOffsetGroup(earPivot, `ear_${side}_offset`, { rot: [-L.headPitch * 0.78, 0, sgn * 0.18] });
        const earGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0.015 * S], [0.022 * S, 0.065 * S], [0.008 * S, 0.115 * S], [0, 0.125 * S]
        ], 8, [0.72, 1.0, 1.15]);
        earOff.add(makeMesh(`steed_ear_${side}`, earGeo, matCoat));
    }

    const nosebandPt = evalCreatureHeadPoint(headSpec, 0.72, 0, 0.006 * S);
    const noseband = makeMesh('bridle_noseband', makeRoundedBox(headSpec.snoutW * 1.16, headSpec.snoutH * 1.12, 0.024 * S, 0.008 * S, 2, 2.3), matLeather);
    noseband.position.set(0, nosebandPt[1] - headSpec.snoutH * 0.42, nosebandPt[2]);
    headOffset.add(noseband);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheekStart = evalCreatureHeadPoint(headSpec, 0.22, sgn * 82, 0.006 * S);
        const cheekEnd = evalCreatureHeadPoint(headSpec, 0.76, sgn * 78, 0.006 * S);
        const cheekStrap = makeMesh(`bridle_cheek_${side}`, makeTaperedTube([cheekStart, cheekEnd], 0.010 * S, 8, 6, { profile: 'strap', aspect: 0.45 }), matLeather);
        headOffset.add(cheekStrap);
        const bitRing = makeMesh(`bridle_bit_ring_${side}`, makeLatheProfile([
            [0, -0.006 * S], [0.024 * S, -0.006 * S], [0.028 * S, 0], [0.024 * S, 0.006 * S], [0, 0.006 * S]
        ], 10), matBrass);
        bitRing.position.set(sgn * (headSpec.snoutW * 0.58), -0.042 * S, L.headLen * 0.72);
        bitRing.rotation.z = Math.PI * 0.5;
        headOffset.add(bitRing);
    }

    if (L.armorTier >= 1) {
        const chamfron = markNamedPart(makeMesh('barding_chamfron', makeConformedHeadArmor(headSpec, {
            tStart: 0.14,
            tEnd: 0.88,
            clearance: 0.012 * S,
            spanAngleDeg: 74,
            thickness: 0.011 * S,
            crestHeight: L.armorTier >= 2 ? 0.015 * S : 0.006 * S
        }), matSteel));
        headOffset.add(chamfron);

        const browPt = evalCreatureHeadPoint(headSpec, 0.34, 0, (L.armorTier >= 2 ? 0.044 : 0.032) * S);
        const browRondel = makeMesh('chamfron_brow_rondel', makeLatheProfile([
            [0, -0.006 * S], [0.036 * S, -0.004 * S], [0.032 * S, 0.008 * S], [0.018 * S, 0.014 * S], [0, 0.016 * S]
        ], 12), matBrass);
        browRondel.position.set(...browPt);
        browRondel.rotation.x = 0.22;
        headOffset.add(browRondel);

        const browGem = makeMesh('chamfron_brow_gem', makeRoundedBox(0.028 * S, 0.028 * S, 0.018 * S, 0.008 * S, 1, 2.4), matGem);
        browGem.position.set(browPt[0], browPt[1] + 0.014 * S, browPt[2] + 0.006 * S);
        headOffset.add(browGem);
    }

    if (L.hasPlume) {
        const pollPt = evalCreatureHeadPoint(headSpec, 0.12, 0, 0.022 * S);
        const plumeHolder = makeMesh('chamfron_plume_socket', makeLatheProfile([
            [0, 0], [0.026 * S, 0.006 * S], [0.020 * S, 0.048 * S], [0.028 * S, 0.068 * S], [0, 0.070 * S]
        ], 10), matBrass);
        plumeHolder.position.set(...pollPt);
        plumeHolder.rotation.x = -L.headPitch * 0.85;
        headOffset.add(plumeHolder);

        const plumeBase = [pollPt[0], pollPt[1] + 0.035 * S, pollPt[2] - 0.025 * S];
        const plumeCount = L.armorTier >= 3 ? 3 : 1;
        for (let p = 0; p < plumeCount; p++) {
            const xSpread = plumeCount === 1 ? 0 : (p - 1) * 0.036 * S;
            const plumePts = [
                [plumeBase[0], plumeBase[1], plumeBase[2]],
                [plumeBase[0] + xSpread * 0.5, plumeBase[1] + 0.16 * S, plumeBase[2] - 0.08 * S],
                [plumeBase[0] + xSpread, plumeBase[1] + 0.22 * S, plumeBase[2] - 0.22 * S],
                [plumeBase[0] + xSpread * 1.15, plumeBase[1] + 0.12 * S, plumeBase[2] - 0.34 * S]
            ];
            const plumeMat = p === 1 || plumeCount === 1 ? matCaparison : matCaparisonTrim;
            const plumeMesh = markNamedPart(makeMesh(`chamfron_plume_${p}`, makeTaperedTube(plumePts, [0.018 * S, 0.042 * S, 0.036 * S, 0.010 * S], 12, 8, {
                profile: 'ribbon', aspect: 1.5, normalHint: [0, 1, 0]
            }), plumeMat));
            headOffset.add(plumeMesh);
        }
    }

    const caparisonBlanket = markNamedPart(makeMesh('caparison_dorsal_blanket', makeConformedSaddlePad(
        torsoSpec, -L.halfL * 0.78, L.halfL * 0.76, {
            segZ: 14, segA: 14, spanAngleDeg: 138, thickness: 0.016 * S, clearance: 0.010 * S
        }
    ), matCaparison));
    bodyPivot.add(caparisonBlanket);

    const shieldPts = [
        [-0.085 * S, 0.095 * S], [0.085 * S, 0.095 * S], [0.082 * S, -0.015 * S],
        [0.045 * S, -0.082 * S], [0, -0.112 * S], [-0.045 * S, -0.082 * S], [-0.082 * S, -0.015 * S]
    ];

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const skirtGeo = makeSubdividedSheet(L.len * 0.74, L.capDrop, 0.012 * S, {
            segX: 8, segY: 5,
            topWidthRatio: 0.94, bottomWidthRatio: 1.08,
            curveZ: 0.028 * S, pleatAmp: 0.014 * S, pleatCount: 5, centered: false
        });
        const skirt = markNamedPart(makeMesh(`caparison_skirt_${side}`, skirtGeo, matCaparison));
        skirt.position.set(sgn * (sMid.rx + 0.016 * S), sMid.cy + 0.02 * S, L.saddleZ);
        skirt.rotation.y = sgn * Math.PI * 0.5;
        bodyPivot.add(skirt);

        if (L.hasGoldHem) {
            const hemTrim = makeMesh(`caparison_hem_trim_${side}`, makeRoundedBox(
                0.018 * S, 0.036 * S, L.len * 0.78, 0.006 * S, 1, 2.3
            ), matBrass);
            hemTrim.position.set(sgn * (sMid.rx + 0.050 * S), sMid.cy + 0.02 * S - L.capDrop + 0.020 * S, L.saddleZ);
            bodyPivot.add(hemTrim);

            for (const zCorner of [-L.len * 0.36, L.len * 0.36]) {
                const tassel = makeMesh(`caparison_tassel_${side}_${zCorner > 0 ? 'f' : 'r'}`, makeLatheProfile([
                    [0, -0.068 * S], [0.018 * S, -0.056 * S], [0.012 * S, -0.018 * S], [0.016 * S, 0], [0, 0.006 * S]
                ], 8), matBrass);
                tassel.position.set(sgn * (sMid.rx + 0.052 * S), sMid.cy + 0.02 * S - L.capDrop, L.saddleZ + zCorner);
                bodyPivot.add(tassel);
            }
        }

        const flankShieldGeo = makeBeveledExtrude(shieldPts, 0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 });
        const flankShield = makeMesh(`caparison_heraldry_${side}`, flankShieldGeo, matCaparisonTrim);
        flankShield.position.set(sgn * (sMid.rx + 0.044 * S), sMid.cy - L.capDrop * 0.42, L.saddleZ - 0.10 * S);
        flankShield.rotation.y = sgn * Math.PI * 0.5;
        bodyPivot.add(flankShield);
        mountSurfaceDecal(`decal_heraldry_${side}`, flankShield, matHeraldryDecal, [0.14 * S, 0.17 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    const chestApronGeo = makeSubdividedSheet(sFront.rx * 1.62, L.capDrop * 0.84, 0.012 * S, {
        segX: 6, segY: 4, topWidthRatio: 0.92, bottomWidthRatio: 1.08,
        curveZ: 0.032 * S, wrapCurvX: 1.35, pleatAmp: 0.010 * S, pleatCount: 3, centered: false
    });
    const chestApron = markNamedPart(makeMesh('caparison_chest_apron', chestApronGeo, matCaparison));
    chestApron.position.set(0, sFront.cy - 0.01 * S, L.halfL * 0.78);
    bodyPivot.add(chestApron);

    if (L.hasGoldHem) {
        const frontHem = makeMesh('caparison_front_hem', makeRoundedBox(
            sFront.rx * 1.66, 0.034 * S, 0.018 * S, 0.006 * S, 1, 2.3
        ), matBrass);
        frontHem.position.set(0, sFront.cy - 0.01 * S - L.capDrop * 0.84 + 0.018 * S, L.halfL * 0.78 + 0.036 * S);
        bodyPivot.add(frontHem);
    }

    const croupApronGeo = makeSubdividedSheet(sRear.rx * 1.56, L.capDrop * 0.78, 0.012 * S, {
        segX: 6, segY: 4, topWidthRatio: 0.92, bottomWidthRatio: 1.06,
        curveZ: 0.026 * S, wrapCurvX: 1.25, pleatAmp: 0.010 * S, pleatCount: 3, centered: false
    });
    const croupApron = markNamedPart(makeMesh('caparison_croup_apron', croupApronGeo, matCaparison));
    croupApron.position.set(0, sRear.cy - 0.03 * S, -L.halfL * 0.78);
    croupApron.rotation.y = Math.PI;
    bodyPivot.add(croupApron);

    if (L.armorTier >= 2) {
        const peytralGeo = makeCurvedPatch(sFront.rx * 1.76, sFront.ry * 0.96, 0.016 * S, 1.85, 0.72, {
            segX: 8, segY: 5, oval: 0.32
        });
        const peytral = markNamedPart(makeMesh('barding_peytral', peytralGeo, matSteel));
        peytral.position.set(0, sFront.cy + 0.02 * S, L.halfL * 0.84);
        bodyPivot.add(peytral);

        const chestShieldGeo = makeBeveledExtrude(shieldPts, 0.016 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 });
        const chestShield = makeMesh('peytral_center_shield', chestShieldGeo, matBrass);
        chestShield.position.set(0, sFront.cy + 0.01 * S, L.halfL * 0.84 + 0.024 * S);
        chestShield.scale.set(0.86, 0.86, 1.0);
        bodyPivot.add(chestShield);
        mountSurfaceDecal('decal_heraldry_front', chestShield, matHeraldryDecal, [0.13 * S, 0.16 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const boss = makeMesh(`peytral_boss_${side}`, makeLatheProfile([
                [0, -0.008 * S], [0.056 * S, -0.006 * S], [0.050 * S, 0.014 * S], [0.024 * S, 0.028 * S], [0, 0.032 * S]
            ], 12), matBrass);
            boss.position.set(sgn * (sFront.rx * 0.64), sFront.cy + 0.03 * S, L.halfL * 0.80);
            boss.rotation.set(Math.PI * 0.5, 0, -sgn * 0.42);
            bodyPivot.add(boss);
        }

        const crupper = markNamedPart(makeMesh('barding_crupper', makeConformedSaddlePad(
            torsoSpec, -L.halfL * 0.80, -L.halfL * 0.30, {
                segZ: 8, segA: 12, spanAngleDeg: 118, thickness: 0.015 * S, clearance: 0.034 * S
            }
        ), matSteel));
        bodyPivot.add(crupper);

        const crupperTrim = makeMesh('barding_crupper_trim', makeConformedSaddlePad(
            torsoSpec, -L.halfL * 0.34, -L.halfL * 0.26, {
                segZ: 3, segA: 12, spanAngleDeg: 118, thickness: 0.016 * S, clearance: 0.044 * S
            }
        ), matBrass);
        bodyPivot.add(crupperTrim);
    }

    if (L.armorTier >= 3) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flanchardGeo = makeCurvedPatch(L.len * 0.34, 0.24 * S, 0.015 * S, 0.95, 0.55, {
                segX: 6, segY: 4, oval: 0.25
            });
            const flanchard = markNamedPart(makeMesh(`barding_flanchard_${side}`, flanchardGeo, matSteel));
            flanchard.position.set(sgn * (sMid.rx + 0.046 * S), sMid.cy + 0.02 * S, L.saddleZ + 0.02 * S);
            flanchard.rotation.y = sgn * Math.PI * 0.5;
            bodyPivot.add(flanchard);
        }
    }

    const saddleSeat = markNamedPart(makeMesh('war_saddle_seat', makeConformedSaddlePad(
        torsoSpec, L.saddleZ - 0.20 * S, L.saddleZ + 0.20 * S, {
            segZ: 8, segA: 10, spanAngleDeg: 86, thickness: 0.022 * S, clearance: 0.032 * S
        }
    ), matLeather));
    bodyPivot.add(saddleSeat);

    if (L.armorTier >= 1) {
        const pommelPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.21 * S, 0, 0.042 * S);
        const pommel = markNamedPart(makeMesh('war_saddle_pommel', makeRoundedBox(
            0.30 * S, 0.16 * S, 0.068 * S, 0.022 * S, 2, 2.35, 0.78
        ), L.armorTier >= 2 ? matSteel : matLeather));
        pommel.position.set(0, pommelPt[1] + 0.055 * S, pommelPt[2]);
        pommel.rotation.x = -0.18;
        bodyPivot.add(pommel);

        const pommelTrim = makeMesh('war_saddle_pommel_trim', makeRoundedBox(
            0.31 * S, 0.032 * S, 0.074 * S, 0.010 * S, 1, 2.4
        ), matBrass);
        pommelTrim.position.set(0, pommelPt[1] + 0.125 * S, pommelPt[2] - 0.012 * S);
        pommelTrim.rotation.x = -0.18;
        bodyPivot.add(pommelTrim);

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.22 * S, 0, 0.042 * S);
        const cantle = markNamedPart(makeMesh('war_saddle_cantle', makeRoundedBox(
            0.34 * S, 0.19 * S, 0.074 * S, 0.024 * S, 2, 2.35, 0.85
        ), L.armorTier >= 2 ? matSteel : matLeather));
        cantle.position.set(0, cantlePt[1] + 0.072 * S, cantlePt[2]);
        cantle.rotation.x = 0.24;
        bodyPivot.add(cantle);

        const cantleTrim = makeMesh('war_saddle_cantle_trim', makeRoundedBox(
            0.35 * S, 0.034 * S, 0.080 * S, 0.010 * S, 1, 2.4
        ), matBrass);
        cantleTrim.position.set(0, cantlePt[1] + 0.155 * S, cantlePt[2] + 0.018 * S);
        cantleTrim.rotation.x = 0.24;
        bodyPivot.add(cantleTrim);

        buildSaddleBedroll('steed_bedroll_r', torsoSpec, {
            cloth: matCaparisonTrim, strap: matLeather, buckle: matBrass
        }, {
            scale: S,
            zCenter: L.saddleZ - 0.30 * S,
            placement: 'flank_longitudinal',
            side: 'r',
            parent: bodyPivot
        });

        const satchelFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.26 * S, Math.PI * 0.36, 0.048 * S);
        const satchel = markNamedPart(makeMesh('saddle_satchel_l', makeRoundedBox(
            0.095 * S, 0.15 * S, 0.18 * S, 0.022 * S, 2, 2.4
        ), matLeather));
        satchel.position.set(...satchelFrame.pos);
        satchel.rotation.set(...satchelFrame.rotLongitudinal);
        bodyPivot.add(satchel);

        const satchelClasp = makeMesh('saddle_satchel_clasp_l', makeRoundedBox(
            0.026 * S, 0.042 * S, 0.042 * S, 0.008 * S, 1, 2.4
        ), matBrass);
        satchelClasp.position.set(
            satchelFrame.pos[0] + satchelFrame.normal[0] * 0.048 * S,
            satchelFrame.pos[1] + satchelFrame.normal[1] * 0.048 * S,
            satchelFrame.pos[2] + satchelFrame.normal[2] * 0.048 * S
        );
        bodyPivot.add(satchelClasp);

        const vigilLantern = makeMesh('saddle_vigil_gem_l', makeRoundedBox(
            0.024 * S, 0.034 * S, 0.024 * S, 0.008 * S, 1, 2.4
        ), matGem);
        vigilLantern.position.set(
            satchelFrame.pos[0] + satchelFrame.normal[0] * 0.056 * S,
            satchelFrame.pos[1] + satchelFrame.normal[1] * 0.056 * S + 0.032 * S,
            satchelFrame.pos[2] + satchelFrame.normal[2] * 0.056 * S + 0.055 * S
        );
        bodyPivot.add(vigilLantern);
    }

    const deg = Math.PI / 180;
    let frontLegLen = L.hipY - 0.06 * S;
    let rearLegLen = L.hipY - 0.06 * S;

    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 38;
        const ankleX = isFront ? -6 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.06 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: 0.114 * S,
                rJoint: 0.074 * S,
                rEnd: 0.058 * S,
                chubbyFlare: 0.18,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.72), originY, zPos],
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

            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', {
                primary: matCoat, claw: matHoof
            }, { scale: S });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);

            if (L.hasGreaves) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower',
                    yStartFrac: 0.12,
                    yEndFrac: 0.84,
                    clearance: 0.012 * S,
                    flareTop: 0.008 * S,
                    flareBot: 0.005 * S,
                    radialSeg: 10
                });
                const greave = makeMesh(`barding_greave_${prefix}${side}`, greaveGeo, matSteel);
                leg.lowerAttachFrame.add(greave);
            }
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matMane, {
        scale: S,
        style: 'terrestrial',
        name: 'steed_tail',
        points: [[0, 0, 0], [0, -0.18 * S, -0.18 * S], [0, -0.50 * S, -0.22 * S]],
        radii: [0.048 * S, 0.072 * S, 0.026 * S],
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-25, 30], y: [-35, 35] }
        });
    }
    if (L.armorTier >= 2 && tailRes.bones[0]) {
        const tailGuard = makeMesh('barding_tail_guard', makeLatheProfile([
            [0, -0.024 * S], [0.056 * S, -0.020 * S], [0.062 * S, 0], [0.054 * S, 0.024 * S], [0, 0.028 * S]
        ], 10), matBrass);
        tailGuard.rotation.x = Math.PI * 0.5;
        tailRes.bones[0].add(tailGuard);
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.054 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    const stirrupDrop = 0.38 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [
            sgn * (sMid.rx + 0.052 * S), sMid.cy + 0.05 * S, L.saddleZ + 0.04 * S
        ], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        const leatherStrap = makeMesh(`stirrup_leather_${side}`, makeRoundedBox(
            0.016 * S, stirrupDrop * 0.82, 0.032 * S, 0.004 * S, 1, 2.3
        ), matLeather);
        leatherStrap.position.set(0, -stirrupDrop * 0.42, 0);
        stPivot.add(leatherStrap);

        const stirrupArch = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(
            0.036 * S, 0.095 * S, 0.088 * S, 0.014 * S, 2, 2.4
        ), matBrass);
        stirrupArch.position.set(0, -stirrupDrop + 0.035 * S, 0);
        stPivot.add(stirrupArch);

        addSocket(`stirrup_${side}`, stPivot, [0, -stirrupDrop, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.072 * S, -0.042 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['reins_anchor'] });
    }

    addSocket('head_top', headOffset, [0, 0.15 * S, 0.06 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.06 * S, L.headLen * 0.85], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('saddlebag_l', bodyPivot, [sMid.rx + 0.08 * S, sMid.cy + 0.06 * S, L.saddleZ - 0.26 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(torsoMesh, { name: 'col_steed_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z', pad: 0.04 * S });
    addCollider({
        name: 'col_steed_head_neck',
        type: 'capsule',
        parentNode: headPivot,
        center: [0, 0.02 * S, L.headLen * 0.30],
        radius: 0.16 * S,
        height: 0.56 * S,
        axis: 'z',
        layer: 'creature'
    });
    addCollider({
        name: 'col_steed_legs_envelope',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.hipY * 0.45, 0],
        halfExtents: [L.chestRx * 0.95, L.hipY * 0.45, L.halfL * 0.82],
        layer: 'creature'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegLen + rearLegLen) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            hockHeight: Number((rearLegLen * 0.24).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2 + 0.06 * S).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number(stirrupDrop.toFixed(4))
        }
    });
}