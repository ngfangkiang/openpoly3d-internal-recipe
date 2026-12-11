// Asset: royal_hippogriff | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Winged quadruped mount: eagle forequarters, avian plumage wings, equine hindquarters & heraldic tack.
// Unified skeleton <= 40 bones | All 5 presets strictly within 1,500–19,000 tris.

export const meta = {
    id: 'royal_hippogriff',
    name: 'Royal Hippogriff',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'flying_mount', 'equippable_sockets'],
    sceneTags: ['mount', 'hippogriff', 'griffin', 'winged', 'fantasy', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'storm_feather', options: ['storm_feather', 'gilded_ivory', 'obsidian_gryph'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.50, min: 1.34, max: 1.66, step: 0.06 },
        wingFold: { type: 'number', group: 'structure', default: 0.25, min: 0.0, max: 0.85, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Storm Hippogriff', values: { colorway: 'storm_feather', accentColor: '', bodyLength: 1.50, wingFold: 0.25, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Fledgling', values: { colorway: 'storm_feather', accentColor: '', bodyLength: 1.34, wingFold: 0.80, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Imperial Sky Charger', values: { colorway: 'gilded_ivory', accentColor: '', bodyLength: 1.66, wingFold: 0.10, armorTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Starlight Gryph', values: { colorway: 'obsidian_gryph', accentColor: '#00E5FF', bodyLength: 1.52, wingFold: 0.20, armorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Perched Courier', values: { colorway: 'gilded_ivory', accentColor: '#FF9E2C', bodyLength: 1.56, wingFold: 0.65, armorTier: 1, nightMode: false, scale: 1.02 } }
    },
    relatedAssets: ['sky_knight_rider', 'hippogriff_aerie_perch', 'royal_lance_halberd', 'winged_saddle_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeGroup, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff, buildSaddleBedroll,
        makeSkinnedLimb, makeSculptedPawOrHoof, makeBackMountWingChain, buildAvianWingPlumage, makeFeatherGeo,
        makeCurvedPatch, makeRoundedBox, makeSmoothBlob, makeLatheProfile, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['storm_feather', 'gilded_ivory', 'obsidian_gryph'], 'storm_feather');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.34, 1.66, 1.50);
    const wingFold = clamp(options.wingFold, 0.0, 0.85, 0.25);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, wingFold, armorTier, nightMode, scale: S });

    const PALETTES = {
        storm_feather: {
            coat: '#8E887E', plumage: '#666E78', covert: '#A7B0BA', darkFeather: '#2D323A',
            belly: '#E3DDD0', beak: '#D9A441', leather: '#5A3A22', cloth: '#C93B4B',
            armor: '#D4A24C', steel: '#B8C4D0', iris: '#F5A623', gem: '#2F81F7'
        },
        gilded_ivory: {
            coat: '#DFD5C5', plumage: '#F1ECE1', covert: '#D6C4A4', darkFeather: '#5D4832',
            belly: '#FFF6E5', beak: '#E0AC44', leather: '#6B4423', cloth: '#2F6FD6',
            armor: '#E6B84C', steel: '#D0D8E0', iris: '#FF9E2C', gem: '#FF9E2C'
        },
        obsidian_gryph: {
            coat: '#2F343F', plumage: '#242934', covert: '#454D5E', darkFeather: '#161920',
            belly: '#7B8494', beak: '#C9963B', leather: '#3B2820', cloth: '#6A306D',
            armor: '#8E99A8', steel: '#A5B2C2', iris: '#00E5FF', gem: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.storm_feather;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.31 * S,
        chestRy: 0.35 * S,
        hipY: 0.90 * S,
        frontZ: bodyLength * 0.32 * S,
        rearZ: -bodyLength * 0.32 * S,
        wingZ: bodyLength * 0.22 * S,
        saddleZ: -0.05 * S,
        headLen: 0.44 * S,
        neckH: 0.52 * S,
        neckFwd: 0.34 * S,
        humerusLen: 0.48 * S,
        radiusLen: 0.60 * S,
        manusLen: 0.54 * S
    });

    const matCoat = makeMat('mat_hippo_coat', 'organic_skin', { color: pal.coat, roughness: 0.58, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matPlumage = makeMat('mat_hippo_plumage', 'primary_surface', { color: pal.plumage, roughness: 0.64, metalness: 0.02, microKind: 'cloth_fold' });
    const matCovert = makeMat('mat_hippo_covert', 'primary_surface', { color: pal.covert, roughness: 0.60, metalness: 0.02, microKind: 'cloth_fold' });
    const matDarkFeather = makeMat('mat_hippo_dark_feather', 'secondary_trim', { color: pal.darkFeather, roughness: 0.72, metalness: 0.03 });
    const matBelly = makeMat('mat_hippo_belly', 'organic_skin', { color: pal.belly, roughness: 0.62, metalness: 0.02 });
    const matBeak = makeMat('mat_hippo_beak', 'secondary_trim', { color: pal.beak, roughness: 0.38, metalness: 0.06, microKind: 'horn_bone' });
    const matLeather = makeMat('mat_hippo_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_hippo_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth' });
    const matArmor = makeMat('mat_hippo_armor', 'metal_hardware', { color: pal.armor, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_hippo_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matGem = makeMat('mat_hippo_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_hippo_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.cloth, primaryColor: pal.armor, accentColor: '#FFF6E5', transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.45, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.storm_feather;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_hippo_coat) matByName.mat_hippo_coat.color.set(p.coat);
        if (matByName.mat_hippo_plumage) matByName.mat_hippo_plumage.color.set(p.plumage);
        if (matByName.mat_hippo_covert) matByName.mat_hippo_covert.color.set(p.covert);
        if (matByName.mat_hippo_dark_feather) matByName.mat_hippo_dark_feather.color.set(p.darkFeather);
        if (matByName.mat_hippo_belly) matByName.mat_hippo_belly.color.set(p.belly);
        if (matByName.mat_hippo_beak) matByName.mat_hippo_beak.color.set(p.beak);
        if (matByName.mat_hippo_leather) matByName.mat_hippo_leather.color.set(p.leather);
        if (matByName.mat_hippo_cloth) matByName.mat_hippo_cloth.color.set(p.cloth);
        if (matByName.mat_hippo_armor) matByName.mat_hippo_armor.color.set(p.armor);
        if (matByName.mat_hippo_steel) matByName.mat_hippo_steel.color.set(p.steel);
        if (matByName.mat_hippo_gem) {
            matByName.mat_hippo_gem.color.set(g);
            setDayEmissive(matByName.mat_hippo_gem, g, 0.22);
            setNightEmissive(matByName.mat_hippo_gem, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.86, 0.96, 0.045 * S, {
        proportionMode: 'heroic_steed', dorsalRidge: 0.05, sternalKeel: 0.16, bellyFlat: 0.10,
        muscleProfile: { pectoralBulge: 0.18, ribFluting: 0.08, flankTuck: 0.12, haunchFlare: 0.16 }
    });
    const torsoMesh = markNamedPart(makeMesh('hippogriff_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);
    const sWing = torsoSpec.evalAtZ(L.wingZ);

    // Avian feathered forequarter mantle bridging eagle chest into equine barrel
    const mantleGeo = makeConformedSaddlePad(torsoSpec, L.halfL * 0.14, L.halfL * 0.78, {
        segZ: 8, segA: 14, spanAngleDeg: 142, thickness: 0.018 * S, clearance: 0.008 * S
    });
    bodyPivot.add(markNamedPart(makeMesh('hippogriff_feather_mantle', mantleGeo, matPlumage)));

    // Light ventral belly countershading patch (strictly inside [-0.72*halfL, +0.66*halfL])
    const bellyPatchGeo = makeCurvedPatch(L.chestRx * 1.12, L.halfL * 1.16, 0.014 * S, 1.65, 0.25, { segX: 6, segY: 3, oval: 0.88 });
    const bellyPatch = makeMesh('hippogriff_belly_patch', bellyPatchGeo, matBelly);
    bellyPatch.position.set(0, sMid.botY + 0.016 * S, 0.02 * S);
    bellyPatch.rotation.set(Math.PI * 0.5, 0, 0);
    bodyPivot.add(bellyPatch);

    // Sculpted chest plumage ruff tufts across sternum
    const chestRuffGeo = makeFeatherGeo(0.22 * S, 0.075 * S, 0.014 * S, { segL: 4, ringPts: 6, droop: 0.04 * S, style: 'avian_organic' });
    for (let i = -2; i <= 2; i++) {
        const ang = i * 0.34;
        const pt = torsoSpec.evalSurfaceAt(L.halfL * 0.66, Math.PI - ang, 0.006 * S);
        const tuft = makeMesh(`chest_ruff_${i + 2}`, chestRuffGeo, i % 2 === 0 ? matCovert : matPlumage);
        tuft.position.set(pt[0], pt[1], pt[2]);
        tuft.rotation.set(0.95 + (rand() - 0.5) * 0.06, -ang * 0.7, (rand() - 0.5) * 0.06);
        bodyPivot.add(tuft);
    }

    // Eagle neck & proud raptor head
    const headSpec = {
        headProfile: 'avian_raptor', headLen: L.headLen,
        craniumW: 0.21 * S, craniumH: 0.22 * S,
        snoutW: 0.105 * S, snoutH: 0.115 * S, snoutDrop: 0.042 * S,
        browRidge: 0.030 * S, cheekboneFlare: 0.018 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matPlumage, {
        scale: S, name: 'hippogriff_neck', zNeck: L.halfL * 0.82,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.175 * S, rMid: 0.135 * S, rTip: 0.095 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    // Dorsal neck hackle plumes via evalNeckAt (auto-targets bones[0..boneCount-2])
    const hackleGeo = makeFeatherGeo(0.16 * S, 0.056 * S, 0.012 * S, { segL: 4, ringPts: 6, droop: 0.03 * S, style: 'avian_organic' });
    for (const [idx, uVal] of [0.24, 0.48, 0.72].entries()) {
        const info = neckRes.evalNeckAt(uVal, 0.012 * S);
        const hackle = makeMesh(`neck_hackle_${idx}`, hackleGeo, idx === 1 ? matCovert : matPlumage);
        hackle.position.set(...info.localPos);
        hackle.rotation.set(-0.55 - idx * 0.12, Math.PI, 0);
        info.bone.add(hackle);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-50, 50], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('hippogriff_head', makeCreatureHeadLoft(headSpec), matPlumage));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matPlumage, primary: matPlumage, trim: matBeak, horn: matBeak, trimDark: matDarkFeather
    }, {
        faceHost: headOffset, archetypeRole: 'avian_raptor', irisColor: pal.iris, pupilShape: 'round',
        browFierceness: 0.65, hasArticulatedJaw: true
    });

    // Sculpted raptor ear-tufts & dorsal crown crest feathers anchored via evalCreatureHeadPoint
    const earTuftGeo = makeFeatherGeo(0.15 * S, 0.044 * S, 0.010 * S, { segL: 4, ringPts: 6, droop: -0.025 * S, style: 'avian_organic' });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pEar = evalCreatureHeadPoint(headSpec, 0.28, sgn * 56, -0.008 * S);
        const tuft = makeMesh(`raptor_ear_tuft_${side}`, earTuftGeo, matCovert);
        tuft.position.set(...pEar);
        tuft.rotation.set(0.32, Math.PI + sgn * 0.48, sgn * 0.22);
        headOffset.add(tuft);
    }
    const crestGeo = makeFeatherGeo(0.17 * S, 0.048 * S, 0.011 * S, { segL: 4, ringPts: 6, droop: -0.02 * S, style: 'avian_organic' });
    for (const [idx, uCrest] of [0.22, 0.36, 0.48].entries()) {
        const pCrest = evalCreatureHeadPoint(headSpec, uCrest, 0, -0.006 * S);
        const cMesh = makeMesh(`head_crest_${idx}`, crestGeo, idx === 1 ? matDarkFeather : matCovert);
        cMesh.position.set(...pCrest);
        cMesh.rotation.set(0.42 + idx * 0.14, Math.PI, 0);
        headOffset.add(cMesh);
    }

    // Brow gem & optional armored chamfron
    const rBrowGem = 0.018 * S;
    const browGemGeo = makeSmoothBlob(rBrowGem, { wSeg: 8, hSeg: 6, scaleX: 0.85, scaleY: 1.25, scaleZ: 0.65 });
    const pBrow = evalCreatureHeadPoint(headSpec, 0.44, 0, (armorTier >= 2 ? 0.032 : 0.008) * S);
    const browGem = makeMesh('hippogriff_brow_gem', browGemGeo, matGem);
    browGem.position.set(...pBrow);
    headOffset.add(browGem);
    if (armorTier >= 2) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.16, tEnd: 0.68, clearance: 0.012 * S, thickness: 0.014 * S, spanAngleDeg: 70
        });
        headOffset.add(markNamedPart(makeMesh('hippogriff_chamfron', chamfronGeo, matArmor)));
    }

    // Feathered avian wings via makeBackMountWingChain + buildAvianWingPlumage
    let computedWingSpan = 0;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingChain = makeBackMountWingChain(side, bodyPivot, {
            space: 'creature_body', wingType: 'avian', scale: S,
            scapulaPos: [sgn * (sWing.rx * 0.78), sWing.cy + sWing.ry * 0.44, L.wingZ],
            humerusLength: L.humerusLen, radiusLength: L.radiusLen, manusLength: L.manusLen,
            foldAmount: wingFold
        });
        buildAvianWingPlumage(wingChain, {
            primary: matPlumage, covert: matCovert, tip: matDarkFeather, frame: matPlumage
        }, {
            scale: S, style: 'avian_organic', scapularCount: 4, secondaryCount: 6, primaryCount: 6
        });
        if (side === 'l') {
            const tipPt = wingChain.jointPositionsInHub[3];
            computedWingSpan = Math.abs(tipPt[0]) * 2 + 0.56 * S;
        }
        if (armorTier >= 2) {
            const rootPauldron = makeMesh(`wing_collar_${side}`, makeCurvedPatch(0.18 * S, 0.16 * S, 0.018 * S, 2.2, 1.4, { segX: 6, segY: 4, oval: 0.85 }), matArmor);
            rootPauldron.position.set(sgn * (sWing.rx * 0.82), sWing.cy + sWing.ry * 0.48, L.wingZ + 0.02 * S);
            rootPauldron.rotation.set(-0.35, sgn * 1.15, sgn * 0.25);
            bodyPivot.add(rootPauldron);
        }
    }

    // 4 Digitigrade Legs: Eagle Front Legs (Talons) + Equine Rear Legs (Hooves)
    const deg = Math.PI / 180;
    let frontDropTotal = 0;
    let rearDropTotal = 0;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 11 : -19;
        const lowerX = isFront ? -14 : 40;
        const ankleX = isFront ? -6 : -21;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const footClearY = isFront ? 0.055 * S : 0.062 * S;
        const totalDrop = (L.hipY + originY - footClearY) / Math.max(0.6, cosSum);
        if (isFront) frontDropTotal = totalDrop; else rearDropTotal = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const legMat = isFront ? matPlumage : matCoat;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, legMat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42, lowerLen: totalDrop * 0.36, tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.118 : 0.125) * S, rJoint: 0.072 * S, rEnd: (isFront ? 0.048 : 0.056) * S,
                chubbyFlare: 0.18, profile: 'anatomical_leg', isLeg: true,
                origin: [sgn * (sLeg.rx * 0.72), originY, zPos],
                restAngleXDeg: restX, lowerBendXDeg: lowerX, ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`, ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            const footNode = isFront
                ? makeSculptedPawOrHoof(`talon_${prefix}${side}`, 'reptile_talon', { primary: matBeak, claw: matDarkFeather, trim: matBeak }, { scale: S * 1.04 })
                : makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', { primary: matCoat, claw: matDarkFeather }, { scale: S });
            footNode.position.set(...leg.footLocalPos);
            footNode.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(footNode);

            if (armorTier >= 3) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.84,
                    clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.005 * S, radialSeg: 10
                });
                const greave = makeMesh(`greave_${prefix}${side}`, greaveGeo, matSteel);
                leg.lowerAttachFrame.add(greave);
            }
        }
    }

    // Equine flowing tail + staggered tail-tip plumes on tipBone
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matDarkFeather, {
        scale: S, style: 'terrestrial', name: 'hippogriff_tail',
        points: [[0, 0, 0], [0, -0.16 * S, -0.18 * S], [0, -0.45 * S, -0.25 * S]],
        radii: [0.048 * S, 0.072 * S, 0.026 * S], boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] } });
    }
    const tailPlumeGeo = makeFeatherGeo(0.24 * S, 0.068 * S, 0.012 * S, { segL: 4, ringPts: 6, droop: 0.03 * S, style: 'avian_organic' });
    for (const [idx, yawOff] of [-0.26, 0, 0.26].entries()) {
        const plume = makeMesh(`tail_plume_${idx}`, tailPlumeGeo, idx === 1 ? matCovert : matDarkFeather);
        plume.position.set(0, (idx - 1) * 0.008 * S, 0);
        plume.rotation.set(0.92, Math.PI + yawOff, 0);
        tailRes.tipBone.add(plume);
    }

    // Conformed Saddle, Hero Asymmetric Bedroll (R) + Scout Satchel (L), Breastplate & Crupper
    if (armorTier >= 1) {
        const saddlePadGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.22 * S, L.saddleZ + 0.20 * S, {
            segZ: 8, segA: 14, spanAngleDeg: 112, thickness: 0.024 * S, clearance: 0.010 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('hippogriff_saddle_pad', saddlePadGeo, matLeather)));

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.19 * S, 0, 0.038 * S);
        const cantle = makeMesh('hippogriff_cantle', makeRoundedBox(0.24 * S, 0.085 * S, 0.055 * S, 0.018 * S, 2, 2.4), matLeather);
        cantle.position.set(cantlePt[0], cantlePt[1] + 0.012 * S, cantlePt[2]);
        cantle.rotation.set(-0.28, 0, 0);
        bodyPivot.add(cantle);

        const pommelPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.18 * S, 0, 0.036 * S);
        const pommel = makeMesh('hippogriff_pommel', makeRoundedBox(0.20 * S, 0.075 * S, 0.050 * S, 0.016 * S, 2, 2.4), matArmor);
        pommel.position.set(pommelPt[0], pommelPt[1] + 0.010 * S, pommelPt[2]);
        pommel.rotation.set(0.22, 0, 0);
        bodyPivot.add(pommel);

        // Hero Asymmetry #1: Rolled cloth bedroll on right rear flank
        buildSaddleBedroll('hippogriff_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matArmor }, {
            scale: S, zCenter: L.saddleZ - 0.26 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        // Hero Asymmetry #2: Sculpted leather scout satchel on left flank
        const satchelFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.16 * S, Math.PI * 0.42, 0.028 * S);
        const satchelGrp = makeGroup('hippogriff_satchel_l');
        satchelGrp.position.set(...satchelFrame.pos);
        satchelGrp.rotation.set(0, 0, -0.35);
        const bagBody = makeMesh('satchel_body_l', makeRoundedBox(0.085 * S, 0.17 * S, 0.20 * S, 0.022 * S, 2, 2.3), matLeather);
        const bagFlap = makeMesh('satchel_flap_l', makeRoundedBox(0.095 * S, 0.09 * S, 0.21 * S, 0.018 * S, 2, 2.3), matCloth);
        bagFlap.position.set(0.008 * S, 0.048 * S, 0);
        const bagClasp = makeMesh('satchel_clasp_l', makeRoundedBox(0.024 * S, 0.042 * S, 0.042 * S, 0.006 * S, 1, 2.4), matArmor);
        bagClasp.position.set(0.048 * S, -0.008 * S, 0);
        satchelGrp.add(bagBody, bagFlap, bagClasp);
        bodyPivot.add(satchelGrp);
    }

    if (armorTier >= 2) {
        // Heraldic pectoral medallion & brass chest strap
        const chestPt = torsoSpec.evalSurfaceAt(L.halfL * 0.86, Math.PI * 0.5, 0);
        const medGeo = makeLatheProfile([[0, -0.016 * S], [0.092 * S, -0.014 * S], [0.096 * S, 0.010 * S], [0.082 * S, 0.018 * S], [0, 0.018 * S]], 16);
        medGeo.rotateX(Math.PI * 0.5);
        const medallion = markNamedPart(makeMesh('hippogriff_chest_medallion', medGeo, matArmor));
        medallion.position.set(0, sFront.cy - 0.02 * S, L.halfL * 0.90);
        bodyPivot.add(medallion);
        mountSurfaceDecal('hippogriff_chest_heraldry', medallion, crestDecalMat, [0.145 * S, 0.145 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005 * S
        });

        const chestGem = makeMesh('hippogriff_chest_gem', makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, scaleZ: 0.55 }), matGem);
        chestGem.position.set(0, sFront.cy + 0.085 * S, L.halfL * 0.87 + 0.018 * S);
        bodyPivot.add(chestGem);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const strap = makeMesh(`chest_strap_${side}`, makeRoundedBox(0.028 * S, 0.048 * S, 0.36 * S, 0.008 * S, 1, 2.3), matLeather);
            strap.position.set(sgn * (chestPt[0] * 0.92), sFront.cy - 0.01 * S, L.halfL * 0.66);
            strap.rotation.set(0, sgn * 0.42, 0);
            bodyPivot.add(strap);
        }
    }

    if (armorTier >= 3) {
        const crupperGeo = makeConformedSaddlePad(torsoSpec, L.rearZ - 0.16 * S, L.rearZ + 0.15 * S, {
            segZ: 6, segA: 12, spanAngleDeg: 118, thickness: 0.018 * S, clearance: 0.012 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('hippogriff_crupper_barding', crupperGeo, matArmor)));
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const fPt = torsoSpec.evalSurfaceAt(L.rearZ, sgn * Math.PI * 0.34, 0.030 * S);
            const flankGem = makeMesh(`crupper_gem_${side}`, makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, scaleX: 0.6 }), matGem);
            flankGem.position.set(...fPt);
            bodyPivot.add(flankGem);
        }
    }

    // Mandatory Mount Sockets: rider_seat, swinging stirrups, bridle, head_top, mouth_fx, saddlebag
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, (armorTier >= 1 ? 0.036 : 0.014) * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.024 * S), sMid.cy + 0.05 * S, L.saddleZ + 0.05 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        const strapMesh = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.016 * S, 0.28 * S, 0.036 * S, 0.005 * S, 1, 2.4), matLeather);
        strapMesh.position.set(0, -0.14 * S, 0);
        const ironMesh = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.032 * S, 0.095 * S, 0.088 * S, 0.012 * S, 1, 2.6), matArmor);
        ironMesh.position.set(0, -0.31 * S, 0);
        stPivot.add(strapMesh, ironMesh);
        addSocket(`stirrup_${side}`, stPivot, [0, -0.34 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.068 * S, -0.035 * S, L.headLen * 0.62], [0, 0, 0], { accepts: ['reins_anchor'] });
    }

    addSocket('saddlebag_l', bodyPivot, [sMid.rx + 0.05 * S, sMid.cy + 0.02 * S, L.saddleZ - 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('head_top', headOffset, [0, 0.14 * S, 0.05 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthParent = (faceRes && faceRes.jawHost) ? faceRes.jawHost : headOffset;
    const mouthPos = (faceRes && faceRes.jawMouthAnchorLocal) ? faceRes.jawMouthAnchorLocal : [0, -0.05 * S, L.headLen * 0.80];
    addSocket('mouth_fx', mouthParent, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_hippogriff_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_hippogriff_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontDropTotal + rearDropTotal) * 0.5).toFixed(4)),
            frontLegLength: Number(frontDropTotal.toFixed(4)),
            rearLegLength: Number(rearDropTotal.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.35 * S).toFixed(4)),
            wingSpan: Number(computedWingSpan.toFixed(4))
        }
    });
}