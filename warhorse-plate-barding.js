// Asset: warhorse_plate_barding | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Full-plate armored destrier with chamfron, crinet, peytral, crupper, flanchards, greaves & heraldic barding.
export const meta = {
    id: 'warhorse_plate_barding',
    name: 'Warhorse Plate Barding',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['mount', 'warhorse', 'barding', 'plate_armor', 'medieval', 'knight', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_steel', options: ['royal_steel', 'crimson_destrier', 'obsidian_paladin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.54, min: 1.36, max: 1.70, step: 0.06 },
        armorTier: { type: 'number', group: 'structure', default: 3, min: 0, max: 3, step: 1 },
        plumeScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.35, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Plate Destrier',
            values: { colorway: 'royal_steel', accentColor: '', bodyLength: 1.54, armorTier: 3, plumeScale: 1.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Unarmored Charger',
            values: { colorway: 'royal_steel', accentColor: '', bodyLength: 1.36, armorTier: 0, plumeScale: 0.7, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Imperial Jousting Warhorse',
            values: { colorway: 'crimson_destrier', accentColor: '', bodyLength: 1.70, armorTier: 3, plumeScale: 1.35, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Runic Obsidian Steed',
            values: { colorway: 'obsidian_paladin', accentColor: '#00E5FF', bodyLength: 1.56, armorTier: 3, plumeScale: 1.05, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Half-Barded Courser',
            values: { colorway: 'crimson_destrier', accentColor: '#FF9E2C', bodyLength: 1.50, armorTier: 2, plumeScale: 0.85, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['knight_plate_paladin', 'jousting_war_lance', 'medieval_stable_barn', 'armory_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll,
        makeSkinnedLimb, makeConformedLimbCuff, makeSculptedPawOrHoof,
        makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_steel', 'crimson_destrier', 'obsidian_paladin'], 'royal_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.36, 1.70, 1.54);
    const armorTier = clampInt(options.armorTier, 0, 3, 3);
    const plumeScale = clamp(options.plumeScale, 0.7, 1.35, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, armorTier, plumeScale, nightMode, scale: S });

    const PALETTES = {
        royal_steel: {
            coat: '#6E4226', belly: '#8F6343', mane: '#251914', hoof: '#2B2624',
            plate: '#B8C4D0', trim: '#D4A24C', cloth: '#2F5FA8', leather: '#5A3A22', gem: '#2F81F7'
        },
        crimson_destrier: {
            coat: '#E3DDD2', belly: '#F2ECE2', mane: '#B8A68E', hoof: '#3A3530',
            plate: '#C4CCD4', trim: '#E0AE48', cloth: '#B82E3D', leather: '#52321E', gem: '#FF9E2C'
        },
        obsidian_paladin: {
            coat: '#282C36', belly: '#3E4452', mane: '#181B22', hoof: '#1B1D22',
            plate: '#4A5260', trim: '#C8A055', cloth: '#4F2C6E', leather: '#36241B', gem: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_steel;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.32 * S,
        chestRy: 0.36 * S,
        hipY: 0.90 * S,
        frontZ: bodyLength * 0.32 * S,
        rearZ: -bodyLength * 0.32 * S,
        saddleZ: 0.01 * S,
        headLen: 0.50 * S,
        craniumW: 0.215 * S,
        craniumH: 0.235 * S,
        neckH: 0.58 * S,
        neckFwd: 0.37 * S,
        headPitch: 0.84,
        plumeH: 0.22 * plumeScale * S
    });

    const matCoat = makeMat('mat_warhorse_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.54, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matBelly = makeMat('mat_warhorse_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.58, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matMane = makeMat('mat_warhorse_mane', 'cloth_accent', {
        color: pal.mane, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matHoof = makeMat('mat_warhorse_hoof', 'secondary_trim', {
        color: pal.hoof, roughness: 0.62, metalness: 0.04, microKind: 'horn_bone'
    });
    const matPlate = makeMat('mat_barding_plate', 'primary_surface', {
        color: pal.plate, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matTrim = makeMat('mat_barding_brass', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matCloth = makeMat('mat_caparison_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_tack_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matGem = makeMat('mat_barding_rune', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matHeraldry = makeCanvasDecal('mat_peytral_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.cloth, primaryColor: pal.trim, accentColor: '#FFF6E5'
        });
    }, { size: 512, roughness: 0.36, metalness: 0.24, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_steel;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_warhorse_coat) matByName.mat_warhorse_coat.color.set(p.coat);
        if (matByName.mat_warhorse_belly) matByName.mat_warhorse_belly.color.set(p.belly);
        if (matByName.mat_warhorse_mane) matByName.mat_warhorse_mane.color.set(p.mane);
        if (matByName.mat_barding_plate) matByName.mat_barding_plate.color.set(p.plate);
        if (matByName.mat_barding_brass) matByName.mat_barding_brass.color.set(p.trim);
        if (matByName.mat_caparison_cloth) matByName.mat_caparison_cloth.color.set(p.cloth);
        if (matByName.mat_tack_leather) matByName.mat_tack_leather.color.set(p.leather);
        if (matByName.mat_barding_rune) {
            matByName.mat_barding_rune.color.set(g);
            setDayEmissive(matByName.mat_barding_rune, g, 0.22);
            setNightEmissive(matByName.mat_barding_rune, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-28, 28], z: [-12, 12] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.89, 0.96, 0.045 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.045,
        sternalKeel: 0.14,
        bellyFlat: 0.08,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.06, flankTuck: 0.09, haunchFlare: 0.14 }
    });
    bodyPivot.add(markNamedPart(makeMesh('warhorse_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 24, radialSeg: 18 }), matCoat)));

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const bellyPatchGeo = makeCurvedPatch(sMid.rx * 1.12, L.len * 0.48, 0.012 * S, 1.35 / S, 0.25 / S, { segX: 6, segY: 3, oval: 0.85 });
    const bellyPatch = makeMesh('warhorse_belly_patch', bellyPatchGeo, matBelly);
    bellyPatch.position.set(0, sMid.botY + 0.004 * S, L.saddleZ);
    bellyPatch.rotation.set(Math.PI * 0.5, 0, 0);
    bodyPivot.add(bellyPatch);
    bellyPatchGeo.dispose();

    const headSpec = {
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: 0.118 * S,
        snoutH: 0.124 * S,
        snoutDrop: 0.036 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        name: 'warhorse_neck',
        zNeck: L.halfL * 0.82,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.175 * S,
        rMid: 0.138 * S,
        rTip: 0.098 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3,
        limitsDeg: { x: [-20, 24], y: [-28, 28], z: [-14, 14] }
    });

    const maneCount = 5;
    for (let i = 0; i < maneCount; i++) {
        const u = 0.16 + (i / (maneCount - 1)) * 0.66;
        const info = neckRes.evalNeckAt(u, 0.012 * S);
        const tuftH = (0.082 - Math.abs(u - 0.5) * 0.035) * S;
        const tuftGeo = makeRoundedBox(0.034 * S, tuftH, 0.088 * S, 0.012 * S, 1, 2.3);
        const tuft = makeMesh(`warhorse_mane_${i + 1}`, tuftGeo, matMane);
        tuft.position.set(info.localPos[0], info.localPos[1] + tuftH * 0.28, info.localPos[2]);
        tuft.rotation.set(-0.35, 0, 0);
        info.bone.add(tuft);
        tuftGeo.dispose();
    }

    if (armorTier >= 2) {
        const lameCount = 4;
        for (let i = 0; i < lameCount; i++) {
            const u = 0.14 + (i / (lameCount - 1)) * 0.68;
            const dInfo = neckRes.evalNeckAt(u, 0.014 * S);
            const rSpan = dInfo.radius * 2.18;
            const lameGeo = makeCurvedPatch(rSpan, 0.115 * S, 0.014 * S, 2.6 / S, 0.4 / S, { segX: 7, segY: 3, oval: 0.15 });
            const lame = markNamedPart(makeMesh(`crinet_lame_${i + 1}`, lameGeo, matPlate));
            lame.position.set(dInfo.localPos[0], dInfo.localPos[1] + 0.008 * S, dInfo.localPos[2]);
            lame.rotation.set(-Math.PI * 0.5 + 0.36, 0, 0);
            dInfo.bone.add(lame);
            lameGeo.dispose();

            const ridgeGeo = makeRoundedBox(0.022 * S, 0.024 * S, 0.095 * S, 0.007 * S, 1, 2.2);
            const ridge = makeMesh(`crinet_ridge_${i + 1}`, ridgeGeo, matTrim);
            ridge.position.set(dInfo.localPos[0], dInfo.localPos[1] + 0.024 * S, dInfo.localPos[2]);
            ridge.rotation.set(0.36, 0, 0);
            dInfo.bone.add(ridge);
            ridgeGeo.dispose();

            const vInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.012 * S);
            const throatGeo = makeCurvedPatch(vInfo.radius * 1.45, 0.088 * S, 0.012 * S, 2.2 / S, 0.25 / S, { segX: 5, segY: 2, oval: 0.2 });
            const throat = makeMesh(`crinet_throat_${i + 1}`, throatGeo, matPlate);
            throat.position.set(...vInfo.localPos);
            throat.rotation.set(vInfo.rotX, 0, 0);
            vInfo.bone.add(throat);
            throatGeo.dispose();
        }
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 30], y: [-38, 38], z: [-16, 16] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [L.headPitch, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('warhorse_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);
    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matCoat, trim: matMane, horn: matHoof }, {
        faceHost: headOffset, archetypeRole: 'equine_horse', pupilShape: 'horizontal', hasArticulatedJaw: false
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalCreatureHeadPoint(headSpec, 0.16, sgn * 48, -0.008 * S);
        const earGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0.012 * S], [0.024 * S, 0.055 * S], [0.012 * S, 0.098 * S], [0, 0.115 * S]
        ], 10, [0.72, 1.0, 1.15]);
        const ear = makeMesh(`warhorse_ear_${side}`, earGeo, matCoat);
        ear.position.set(...earPt);
        ear.rotation.set(-L.headPitch * 0.78, sgn * 0.18, -sgn * 0.22);
        headOffset.add(ear);
        earGeo.dispose();

        if (armorTier >= 2) {
            const guardGeo = makeLatheProfile([
                [0, 0], [0.032 * S, 0.014 * S], [0.026 * S, 0.054 * S], [0.014 * S, 0.088 * S], [0, 0.102 * S]
            ], 8, [0.74, 1.0, 0.72]);
            const guard = makeMesh(`chamfron_earguard_${side}`, guardGeo, matPlate);
            guard.position.set(earPt[0], earPt[1], earPt[2] + 0.010 * S);
            guard.rotation.set(-L.headPitch * 0.78, sgn * 0.18, -sgn * 0.22);
            headOffset.add(guard);
            guardGeo.dispose();
        }
    }

    if (armorTier >= 1) {
        const nosePt = evalCreatureHeadPoint(headSpec, 0.74, 0, 0.008 * S);
        const noseBandGeo = makeRoundedBox(headSpec.snoutW * 1.12, 0.026 * S, 0.032 * S, 0.008 * S, 1, 2.4);
        const noseBand = makeMesh('bridle_noseband', noseBandGeo, matLeather);
        noseBand.position.set(0, nosePt[1] - 0.024 * S, nosePt[2] - 0.004 * S);
        headOffset.add(noseBand);
        noseBandGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const cheekStrapGeo = makeRoundedBox(0.014 * S, 0.022 * S, L.headLen * 0.56, 0.005 * S, 1, 2.2);
            const cheekStrap = makeMesh(`bridle_cheek_${side}`, cheekStrapGeo, matLeather);
            cheekStrap.position.set(sgn * (headSpec.snoutW * 0.58), -0.015 * S, L.headLen * 0.44);
            cheekStrap.rotation.set(0.08, sgn * 0.14, 0);
            headOffset.add(cheekStrap);
            cheekStrapGeo.dispose();

            const bitRingGeo = makeLatheProfile([
                [0.014 * S, -0.006 * S], [0.024 * S, -0.006 * S], [0.024 * S, 0.006 * S], [0.014 * S, 0.006 * S], [0.014 * S, -0.006 * S]
            ], 12);
            const bitRing = makeMesh(`bridle_bit_ring_${side}`, bitRingGeo, matTrim);
            bitRing.position.set(sgn * (headSpec.snoutW * 0.62), -0.042 * S, L.headLen * 0.72);
            bitRing.rotation.set(0, 0, Math.PI * 0.5);
            headOffset.add(bitRing);
            bitRingGeo.dispose();
        }
    }

    if (armorTier >= 2) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.14, tEnd: 0.88, clearance: 0.012 * S, spanAngleDeg: 74, thickness: 0.014 * S, crestHeight: 0.018 * S
        });
        headOffset.add(markNamedPart(makeMesh('warhorse_chamfron', chamfronGeo, matPlate)));

        const browPt = evalCreatureHeadPoint(headSpec, 0.36, 0, (0.012 + 0.014 + 0.018 + 0.006) * S);
        const bossGeo = makeLatheProfile([
            [0, 0], [0.042 * S, 0.006 * S], [0.032 * S, 0.020 * S], [0.010 * S, 0.056 * S], [0, 0.064 * S]
        ], 10);
        const browBoss = makeMesh('chamfron_brow_boss', bossGeo, matTrim);
        browBoss.position.set(...browPt);
        browBoss.rotation.set(0.18, 0, 0);
        headOffset.add(browBoss);
        bossGeo.dispose();

        const browGemGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.022 * S, 0.008 * S, 1, 2.4);
        const browGem = makeMesh('chamfron_brow_gem', browGemGeo, matGem);
        browGem.position.set(browPt[0], browPt[1] + 0.014 * S, browPt[2] + 0.018 * S);
        headOffset.add(browGem);
        browGemGeo.dispose();
    }

    if (armorTier >= 3) {
        const pollPt = evalCreatureHeadPoint(headSpec, 0.14, 0, 0.036 * S);
        const holderGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0.008 * S], [0.018 * S, 0.045 * S], [0.026 * S, 0.062 * S], [0, 0.064 * S]
        ], 10);
        const holder = makeMesh('chamfron_plume_socket', holderGeo, matTrim);
        holder.position.set(...pollPt);
        holder.rotation.set(-L.headPitch * 0.85, 0, 0);
        headOffset.add(holder);
        holderGeo.dispose();

        const pH = L.plumeH;
        const plumePts = [
            [0, 0.04 * S, 0],
            [0, pH * 0.55, -pH * 0.14],
            [0, pH * 0.92, -pH * 0.46],
            [0, pH * 0.72, -pH * 0.88]
        ];
        const plumeGeo = makeTaperedTube(plumePts, [0.022 * S, 0.046 * S, 0.038 * S, 0.012 * S], 14, 8, {
            profile: 'ribbon', aspect: 1.55, normalHint: [0, 1, 0]
        });
        const plume = markNamedPart(makeMesh('chamfron_tournament_plume', plumeGeo, matCloth));
        plume.position.set(...pollPt);
        plume.rotation.set(-L.headPitch * 0.85, 0, 0);
        headOffset.add(plume);
        plumeGeo.dispose();
    }

    const deg = Math.PI / 180;
    let frontLegLen = L.hipY - 0.08 * S;
    let rearLegLen = L.hipY - 0.08 * S;

    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 11 : -19;
        const lowerX = isFront ? -15 : 40;
        const ankleX = isFront ? -12 : -21;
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
                rTop: 0.118 * S,
                chubbyFlare: 0.18,
                rJoint: 0.075 * S,
                rEnd: 0.058 * S,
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

            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', { primary: matCoat, claw: matHoof }, { scale: S });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);

            if (armorTier >= 3) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.86,
                    clearance: 0.012 * S, flareTop: 0.012 * S, flareBot: 0.008 * S, radialSeg: 10
                });
                const greave = makeMesh(`greave_${prefix}${side}`, greaveGeo, matPlate);
                leg.lowerAttachFrame.add(greave);
                greaveGeo.dispose();

                const kneeCopGeo = makeRoundedBox(0.088 * S, 0.078 * S, 0.048 * S, 0.016 * S, 1, 2.4);
                const kneeCop = makeMesh(`kneecop_${prefix}${side}`, kneeCopGeo, matTrim);
                kneeCop.position.set(0, -0.025 * S, (isFront ? 0.068 : -0.064) * S);
                leg.lowerAttachFrame.add(kneeCop);
                kneeCopGeo.dispose();
            }
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matMane, {
        scale: S,
        style: 'terrestrial',
        name: 'warhorse_tail',
        points: [[0, 0, 0], [0, -0.18 * S, -0.16 * S], [0, -0.52 * S, -0.22 * S]],
        radii: [0.048 * S, 0.074 * S, 0.028 * S],
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-24, 28], y: [-32, 32] } });
    }
    if (armorTier >= 1) {
        const tailBandGeo = makeLatheProfile([
            [0.042 * S, 0], [0.062 * S, 0.008 * S], [0.064 * S, 0.042 * S], [0.044 * S, 0.050 * S]
        ], 10);
        const tailBand = makeMesh('tail_brass_cuff', tailBandGeo, matTrim);
        tailBand.position.set(0, -0.045 * S, -0.045 * S);
        tailBand.rotation.set(0.75, 0, 0);
        tailRes.bones[0].add(tailBand);
        tailBandGeo.dispose();
    }

    if (armorTier >= 1) {
        const caparisonGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.34 * S, L.saddleZ + 0.30 * S, {
            spanAngleDeg: 142, thickness: 0.016 * S, clearance: 0.008 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('warhorse_caparison', caparisonGeo, matCloth)));

        const saddleGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.22 * S, L.saddleZ + 0.22 * S, {
            spanAngleDeg: 102, thickness: 0.024 * S, clearance: 0.022 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('warhorse_war_saddle', saddleGeo, matLeather)));

        const pommelPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.20 * S, 0, 0.044 * S);
        const pommelGeo = makeRoundedBox(0.24 * S, 0.14 * S, 0.065 * S, 0.020 * S, 2, 2.3);
        const pommel = makeMesh('saddle_pommel_arch', pommelGeo, armorTier >= 2 ? matPlate : matLeather);
        pommel.position.set(pommelPt[0], pommelPt[1] + 0.042 * S, pommelPt[2]);
        pommel.rotation.set(-0.22, 0, 0);
        bodyPivot.add(pommel);
        pommelGeo.dispose();

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.20 * S, 0, 0.044 * S);
        const cantleGeo = makeRoundedBox(0.26 * S, 0.16 * S, 0.068 * S, 0.022 * S, 2, 2.3);
        const cantle = makeMesh('saddle_cantle_arch', cantleGeo, armorTier >= 2 ? matPlate : matLeather);
        cantle.position.set(cantlePt[0], cantlePt[1] + 0.052 * S, cantlePt[2]);
        cantle.rotation.set(0.24, 0, 0);
        bodyPivot.add(cantle);
        cantleGeo.dispose();

        buildSaddleBedroll('warhorse_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matTrim }, {
            scale: S, zCenter: L.saddleZ - 0.26 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        const bagFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.22 * S, Math.PI * 0.42, 0.024 * S);
        const bagGeo = makeRoundedBox(0.088 * S, 0.155 * S, 0.175 * S, 0.022 * S, 2, 2.4);
        const bag = markNamedPart(makeMesh('warhorse_satchel_l', bagGeo, matLeather));
        bag.position.set(...bagFrame.pos);
        bag.rotation.set(...bagFrame.rotLongitudinal);
        bodyPivot.add(bag);
        bagGeo.dispose();

        const claspGeo = makeRoundedBox(0.024 * S, 0.036 * S, 0.036 * S, 0.006 * S, 1, 2.2);
        const clasp = makeMesh('warhorse_satchel_clasp_l', claspGeo, matTrim);
        clasp.position.set(bagFrame.pos[0] + 0.044 * S, bagFrame.pos[1] - 0.01 * S, bagFrame.pos[2]);
        bodyPivot.add(clasp);
        claspGeo.dispose();
    }

    if (armorTier >= 2) {
        const peytralGeo = makeConformedSaddlePad(torsoSpec, L.halfL * 0.30, L.halfL * 0.80, {
            spanAngleDeg: 152, thickness: 0.020 * S, clearance: 0.018 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('barding_peytral_wrap', peytralGeo, matPlate)));

        const breastGeo = makeRoundedBox(sFront.rx * 1.48, sFront.ry * 1.18, 0.13 * S, 0.036 * S, 2, 2.4, 0.86);
        const breastShield = markNamedPart(makeMesh('barding_peytral_shield', breastGeo, matPlate));
        breastShield.position.set(0, sFront.cy - 0.02 * S, L.halfL * 0.82);
        breastShield.rotation.set(0.18, 0, 0);
        bodyPivot.add(breastShield);
        breastGeo.dispose();

        mountSurfaceDecal('peytral_heraldry_decal', breastShield, matHeraldry, [sFront.rx * 0.88, sFront.rx * 0.88], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: bodyPivot
        });

        const chestTrimGeo = makeRoundedBox(sFront.rx * 1.56, 0.036 * S, 0.145 * S, 0.010 * S, 1, 2.2);
        const chestTrim = makeMesh('barding_peytral_trim', chestTrimGeo, matTrim);
        chestTrim.position.set(0, sFront.cy + sFront.ry * 0.44, L.halfL * 0.78);
        bodyPivot.add(chestTrim);
        chestTrimGeo.dispose();

        const crupperGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.80, -L.halfL * 0.24, {
            spanAngleDeg: 148, thickness: 0.020 * S, clearance: 0.018 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('barding_crupper_plate', crupperGeo, matPlate)));

        const tailArchGeo = makeRoundedBox(sRear.rx * 1.12, 0.075 * S, 0.12 * S, 0.022 * S, 2, 2.3);
        const tailArch = makeMesh('barding_crupper_tailguard', tailArchGeo, matTrim);
        tailArch.position.set(0, sRear.topY - 0.04 * S, -L.halfL * 0.80);
        tailArch.rotation.set(-0.32, 0, 0);
        bodyPivot.add(tailArch);
        tailArchGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const cBossFrame = torsoSpec.evalSurfaceFrameAt(-L.halfL * 0.56, sgn * Math.PI * 0.38, 0.036 * S);
            const cBossGeo = makeLatheProfile([
                [0, 0], [0.056 * S, 0.008 * S], [0.042 * S, 0.026 * S], [0, 0.034 * S]
            ], 12);
            const cBoss = makeMesh(`crupper_boss_${side}`, cBossGeo, matTrim);
            cBoss.position.set(...cBossFrame.pos);
            cBoss.rotation.set(0, 0, -sgn * Math.PI * 0.42);
            bodyPivot.add(cBoss);
            cBossGeo.dispose();
        }
    }

    if (armorTier >= 3) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ + 0.02 * S, sgn * Math.PI * 0.54, 0.034 * S);
            const flGeo = makeRoundedBox(0.030 * S, 0.26 * S, 0.46 * S, 0.012 * S, 2, 2.3);
            const flanchard = markNamedPart(makeMesh(`barding_flanchard_${side}`, flGeo, matPlate));
            flanchard.position.set(...flFrame.pos);
            flanchard.rotation.set(0, 0, -sgn * 0.14);
            bodyPivot.add(flanchard);
            flGeo.dispose();

            const flTrimGeo = makeRoundedBox(0.038 * S, 0.028 * S, 0.44 * S, 0.008 * S, 1, 2.2);
            const flTrim = makeMesh(`barding_flanchard_trim_${side}`, flTrimGeo, matTrim);
            flTrim.position.set(flFrame.pos[0] + sgn * 0.008 * S, flFrame.pos[1] - 0.11 * S, flFrame.pos[2]);
            bodyPivot.add(flTrim);
            flTrimGeo.dispose();

            const runeStudGeo = makeRoundedBox(0.024 * S, 0.038 * S, 0.038 * S, 0.009 * S, 1, 2.4);
            const runeStud = makeMesh(`barding_flanchard_rune_${side}`, runeStudGeo, matGem);
            runeStud.position.set(flFrame.pos[0] + sgn * 0.016 * S, flFrame.pos[1] + 0.01 * S, flFrame.pos[2]);
            bodyPivot.add(runeStud);
            runeStudGeo.dispose();
        }
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, (armorTier >= 1 ? 0.048 : 0.022) * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.045 * S), sMid.cy + 0.05 * S, L.saddleZ + 0.05 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        const strapGeo = makeRoundedBox(0.018 * S, 0.30 * S, 0.032 * S, 0.005 * S, 1, 2.2);
        const strap = makeMesh(`stirrup_strap_${side}`, strapGeo, matLeather);
        strap.position.set(0, -0.15 * S, 0);
        stPivot.add(strap);
        strapGeo.dispose();

        const ironGeo = makeRoundedBox(0.036 * S, 0.095 * S, 0.095 * S, 0.012 * S, 1, 2.5);
        const iron = makeMesh(`stirrup_iron_${side}`, ironGeo, matTrim);
        iron.position.set(0, -0.32 * S, 0);
        stPivot.add(iron);
        ironGeo.dispose();

        addSocket(`stirrup_${side}`, stPivot, [0, -0.35 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * (headSpec.snoutW * 0.64), -0.042 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['reins_anchor'] });
        addSocket(`saddlebag_${side}`, bodyPivot, [sgn * (sMid.rx + 0.06 * S), sMid.cy + 0.04 * S, L.saddleZ - 0.24 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addSocket('head_top', headOffset, [0, 0.15 * S, 0.06 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.06 * S, L.headLen * 0.86], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_warhorse_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headOffset, { name: 'col_warhorse_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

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
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.35 * S).toFixed(4))
        }
    });
}