// Asset: centaur_warrior | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Mythical vinyl_chibi Centaur Warrior: equine quadruped lower body + heroic armored humanoid upper torso & head.
// Hybrid skinned rig (quadruped_creature) with 4 digitigrade equine legs, skinned tail, humanoid torso/arms/head & optional cape.

export const meta = {
    id: 'centaur_warrior',
    name: 'Centaur Warrior',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_sockets', 'rideable_mount'],
    sceneTags: ['centaur', 'mythical', 'fantasy', 'quadruped', 'warrior', 'archer'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sylvan_chestnut', options: ['sylvan_chestnut', 'sunlit_palomino', 'obsidian_eclipse'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.38, min: 1.24, max: 1.54, step: 0.06 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sylvan Centaur', values: { colorway: 'sylvan_chestnut', accentColor: '', bodyLength: 1.38, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Unarmored Scout', values: { colorway: 'sylvan_chestnut', accentColor: '', bodyLength: 1.24, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Gilded Warlord', values: { colorway: 'sunlit_palomino', accentColor: '', bodyLength: 1.54, armorTier: 3, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Eclipse Sentinel', values: { colorway: 'obsidian_eclipse', accentColor: '#00E5FF', bodyLength: 1.42, armorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Woodland Archer', values: { colorway: 'sunlit_palomino', accentColor: '#FF9E2C', bodyLength: 1.46, armorTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['elven_longbow', 'winged_pegasus_mount', 'greek_marble_pillar', 'woodland_ranger_quiver'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeOffsetGroup, mountPivotAtLocal,
        createCreatureTorsoSpec, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeConformedLimbCuff, makeConformedSaddlePad, buildSaddleBedroll,
        makeSkinnedLimb, makeSculptedPawOrHoof, buildCreatureTail, buildVinylMittenHand, buildHumanoidCape,
        makeVinylHead, evalVinylHeadPoint, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle, makeHelmetShell,
        makeTorsoConformedStrap, makeRoundedBox, makeCurvedPatch, makeSmoothBlob, makeTaperedTube, makeLatheProfile, makeBeveledExtrude,
        blendSeamNormals, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sylvan_chestnut', 'sunlit_palomino', 'obsidian_eclipse'], 'sylvan_chestnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.24, 1.54, 1.38);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, armorTier, nightMode, scale: S });

    const PALETTES = {
        sylvan_chestnut: {
            coat: '#7E4A29', belly: '#B8845A', skin: '#EFC0A0', hair: '#3B2316',
            cloth: '#2E6F40', leather: '#5A3A22', metal: '#D4A24C', wood: '#8B5E3C',
            iris: '#2E7D4F', gem: '#4ADE80'
        },
        sunlit_palomino: {
            coat: '#C99A5B', belly: '#E6CFA8', skin: '#F4C6A8', hair: '#EFE3C8',
            cloth: '#B8323F', leather: '#6B4423', metal: '#E6B84C', wood: '#9C6B3F',
            iris: '#2F6FD6', gem: '#FF9E2C'
        },
        obsidian_eclipse: {
            coat: '#2F3440', belly: '#4D5566', skin: '#D8B4A0', hair: '#1B1F29',
            cloth: '#3A316B', leather: '#3B2820', metal: '#9AA8B8', wood: '#52443A',
            iris: '#00B8D4', gem: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sylvan_chestnut;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.27 * S,
        chestRy: 0.30 * S,
        hipY: 0.82 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: -0.10 * S,
        waistZ: bodyLength * 0.31 * S,
        humanTorsoH: 0.44 * S,
        humanChestRx: 0.165 * S,
        humanChestRz: 0.125 * S,
        headH: 0.34 * S,
        armUpperLen: 0.20 * S,
        armLowerLen: 0.19 * S,
        armorTier
    });

    const matCoat = makeMat('mat_centaur_coat', 'organic_skin', { color: pal.coat, roughness: 0.56, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matBelly = makeMat('mat_centaur_belly', 'organic_skin', { color: pal.belly, roughness: 0.62, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matSkin = makeMat('mat_centaur_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matHair = makeMat('mat_centaur_hair', 'cloth_accent', { color: pal.hair, roughness: 0.72, metalness: 0.02 });
    const matCloth = makeMat('mat_centaur_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matCape = makeMat('mat_centaur_cape', 'cloth_accent', { color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matLeather = makeMat('mat_centaur_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_centaur_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matWood = makeMat('mat_centaur_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matGem = makeMat('mat_centaur_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matEmblem = makeCanvasDecal('mat_centaur_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: 'rgba(0,0,0,0)',
            primaryColor: pal.metal,
            accentColor: gemHex,
            transparentBg: true
        });
    }, { size: 256, roughness: 0.34, metalness: 0.42, transparent: true, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sylvan_chestnut;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_centaur_coat) matByName.mat_centaur_coat.color.set(p.coat);
        if (matByName.mat_centaur_belly) matByName.mat_centaur_belly.color.set(p.belly);
        if (matByName.mat_centaur_skin) matByName.mat_centaur_skin.color.set(p.skin);
        if (matByName.mat_centaur_hair) matByName.mat_centaur_hair.color.set(p.hair);
        if (matByName.mat_centaur_cloth) matByName.mat_centaur_cloth.color.set(p.cloth);
        if (matByName.mat_centaur_cape) matByName.mat_centaur_cape.color.set(p.cloth);
        if (matByName.mat_centaur_leather) matByName.mat_centaur_leather.color.set(p.leather);
        if (matByName.mat_centaur_metal) matByName.mat_centaur_metal.color.set(p.metal);
        if (matByName.mat_centaur_gem) {
            matByName.mat_centaur_gem.color.set(g);
            setDayEmissive(matByName.mat_centaur_gem, g, 0.22);
            setNightEmissive(matByName.mat_centaur_gem, g, 1.35);
        }
    });

    // ---- 1. Equine Lower Body (body_pivot) ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-35, 35], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.86, 0.96, 0.045 * S, {
        proportionMode: 'chibi_steed', dorsalRidge: 0.03, sternalKeel: 0.14, bellyFlat: 0.08,
        muscleProfile: { pectoralBulge: 0.12, ribFluting: 0.04, flankTuck: 0.08, haunchFlare: 0.14 }
    });
    const equineTorsoMesh = markNamedPart(makeMesh('centaur_equine_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matCoat));
    bodyPivot.add(equineTorsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Ventral countershaded belly patch
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.len * 0.56, 0.018 * S, 1.5, 0.28, { segX: 6, segY: 3, oval: 0.75 });
    const bellyMesh = makeMesh('centaur_belly_patch', bellyGeo, matBelly);
    bellyMesh.position.set(0, sMid.botY + 0.018 * S, 0.02 * S);
    bellyMesh.rotation.set(Math.PI * 0.5, 0, 0);
    bodyPivot.add(bellyMesh);

    // Static muscular shoulder & haunch masses blended seamlessly to torso
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const shGeo = makeSmoothBlob(0.145 * S, { wSeg: 10, hSeg: 8, scaleX: 0.72, scaleY: 1.18, scaleZ: 1.05, amp: 0.04, seed: 11 + sgn });
        const shMesh = makeMesh(`equine_shoulder_mass_${side}`, shGeo, matCoat);
        shMesh.position.set(sgn * (sFront.rx * 0.78), sFront.cy - 0.02 * S, L.frontZ + 0.02 * S);
        bodyPivot.add(shMesh);
        blendSeamNormals(shMesh, null, equineTorsoMesh, null, 0.06 * S);

        const haGeo = makeSmoothBlob(0.165 * S, { wSeg: 10, hSeg: 8, scaleX: 0.78, scaleY: 1.15, scaleZ: 1.12, amp: 0.04, seed: 23 + sgn });
        const haMesh = makeMesh(`equine_haunch_mass_${side}`, haGeo, matCoat);
        haMesh.position.set(sgn * (sRear.rx * 0.74), sRear.cy + 0.01 * S, L.rearZ - 0.02 * S);
        bodyPivot.add(haMesh);
        blendSeamNormals(haMesh, null, equineTorsoMesh, null, 0.06 * S);
    }

    // ---- 2. Four Digitigrade Equine Legs ----
    const deg = Math.PI / 180;
    const frontDropRef = { val: 0 };
    const rearDropRef = { val: 0 };
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 38;
        const ankleX = isFront ? -8 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.055 * S) / Math.max(0.6, cosSum);
        if (isFront) frontDropRef.val = totalDrop;
        else rearDropRef.val = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.102 : 0.112) * S,
                rJoint: 0.066 * S,
                rEnd: 0.052 * S,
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

            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', { primary: matCoat, claw: matHair }, { scale: S * 0.96 });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);

            // Fetlock hair tuft on every leg for rich silhouette
            const fetGeo = makeLatheProfile([[0, 0], [0.056 * S, 0.02 * S], [0.068 * S, 0.06 * S], [0.044 * S, 0.095 * S], [0, 0.105 * S]], 10);
            const fetMesh = makeMesh(`fetlock_tuft_${prefix}${side}`, fetGeo, matHair);
            fetMesh.position.set(0, 0.05 * S, -0.014 * S);
            hoof.add(fetMesh);

            // Armored front shin greaves at armorTier >= 2
            if (isFront && armorTier >= 2) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.84,
                    clearance: 0.012 * S, flareTop: 0.010 * S, flareBot: 0.006 * S, radialSeg: 12
                });
                const greaveMesh = makeMesh(`leg_greave_${prefix}${side}`, greaveGeo, matMetal);
                leg.lowerAttachFrame.add(greaveMesh);
            }
        }
    }

    // ---- 3. Skinned Flowing Equine Tail ----
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matHair, {
        scale: S, style: 'terrestrial', name: 'centaur_tail',
        points: [[0, 0, 0], [0, -0.16 * S, -0.16 * S], [0, -0.44 * S, -0.22 * S], [0, -0.62 * S, -0.18 * S]],
        radii: [0.046 * S, 0.072 * S, 0.058 * S, 0.022 * S],
        boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] } });
    }
    if (armorTier >= 1) {
        const tBandGeo = makeLatheProfile([[0, 0], [0.058 * S, 0.008 * S], [0.060 * S, 0.042 * S], [0.054 * S, 0.050 * S], [0, 0.052 * S]], 12);
        const tBand = makeMesh('tail_braid_cuff', tBandGeo, matMetal);
        tBand.position.set(0, -0.04 * S, -0.04 * S);
        tBand.rotation.set(-0.65, 0, 0);
        tailRes.bones[0].add(tBand);
    }

    // ---- 4. Equine Back Trappings & Hero Asymmetric Accents ----
    if (armorTier >= 1) {
        const padGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.24 * S, L.saddleZ + 0.22 * S, {
            spanAngleDeg: 112, thickness: 0.020 * S, clearance: 0.010 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('centaur_caparison', padGeo, matCloth)));

        // Hero Asymmetric Accent #1: Rolled expedition bedroll on right flank behind saddle
        buildSaddleBedroll('centaur_bedroll_r', torsoSpec, { cloth: matBelly, strap: matLeather, buckle: matMetal }, {
            scale: S, zCenter: L.saddleZ - 0.24 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        // Asymmetric left-side leather saddle satchel conformed to left flank
        const pFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.16 * S, 1.15, 0.032 * S);
        const pouchGeo = makeRoundedBox(0.085 * S, 0.14 * S, 0.17 * S, 0.022 * S, 2, 2.3);
        const pouchMesh = makeMesh('centaur_satchel_l', pouchGeo, matLeather);
        pouchMesh.position.set(...pFrame.pos);
        pouchMesh.rotation.set(0, 0, -0.45);
        bodyPivot.add(pouchMesh);

        const claspGeo = makeRoundedBox(0.018 * S, 0.036 * S, 0.042 * S, 0.005 * S, 1, 2.4);
        const claspMesh = makeMesh('centaur_satchel_clasp_l', claspGeo, matMetal);
        claspMesh.position.set(0.042 * S, 0.01 * S, 0);
        pouchMesh.add(claspMesh);
    }

    // Equine chest peytral breastplate collar at armorTier >= 2
    if (armorTier >= 2) {
        const peyPts = [];
        for (let i = 0; i <= 8; i++) {
            const u = -1 + (2 * i) / 8;
            const ang = u * 1.15;
            const zP = L.halfL * (0.82 - Math.abs(u) * 0.24);
            const pt = torsoSpec.evalSurfaceAt(zP, Math.PI - ang, 0.016 * S);
            peyPts.push([pt[0], pt[1] + 0.06 * S, pt[2] + 0.012 * S]);
        }
        const peyGeo = makeTaperedTube(peyPts, [0.022 * S, 0.036 * S, 0.022 * S], 14, 8, { profile: 'strap', aspect: 2.2 });
        bodyPivot.add(markNamedPart(makeMesh('equine_peytral_strap', peyGeo, matMetal)));

        const chestMedGeo = makeLatheProfile([[0, 0], [0.058 * S, 0.006 * S], [0.056 * S, 0.022 * S], [0.042 * S, 0.030 * S], [0, 0.032 * S]], 14);
        const chestMed = makeMesh('equine_chest_medallion', chestMedGeo, matMetal);
        const frontTip = torsoSpec.evalSurfaceAt(L.halfL * 0.86, Math.PI, 0.010 * S);
        chestMed.position.set(0, frontTip[1] + 0.08 * S, frontTip[2] + 0.048 * S);
        chestMed.rotation.set(Math.PI * 0.5, 0, 0);
        bodyPivot.add(chestMed);
    }

    // Rear croup barding plates at armorTier >= 3
    if (armorTier >= 3) {
        const croupGeo = makeConformedSaddlePad(torsoSpec, L.rearZ - 0.14 * S, L.rearZ + 0.12 * S, {
            spanAngleDeg: 105, thickness: 0.018 * S, clearance: 0.016 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('equine_croup_barding', croupGeo, matMetal)));
    }

    // ---- 5. Humanoid Upper Torso Rising from Equine Withers (torso_pivot) ----
    const sJoin = torsoSpec.evalAtZ(L.waistZ);
    const torsoPivot = markNamedPart(makeBonePivot('torso_pivot', bodyPivot, [0, sJoin.cy + sJoin.ry * 0.52, L.waistZ], {
        role: 'spine_waist', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 22], y: [-40, 40], z: [-18, 18] }
    }));

    const humanTorsoSpec = createHumanoidTorsoSpec({
        torsoH: L.humanTorsoH,
        buildWidth: 1.06,
        chestRx: L.humanChestRx,
        chestRz: L.humanChestRz,
        waistTuck: 0.82,
        hipFlare: 1.12,
        lordosisArch: 0.018 * S
    });
    const humanTorsoMesh = markNamedPart(makeMesh('centaur_human_torso', humanTorsoSpec.makeTorsoGeo({ tubularSeg: 14, radialSeg: 16 }), matSkin));
    torsoPivot.add(humanTorsoMesh);

    // Seamless Equine-to-Human Waist Girdle & Draped Fauld Lappets
    const girdleGeo = makeConformedGarmentShell(humanTorsoSpec, -0.02 * S, L.humanTorsoH * 0.28, {
        clearance: 0.018 * S, thickness: 0.022 * S, hemFlare: 0.036 * S, overOuterGarment: true, segY: 8, segA: 20
    });
    torsoPivot.add(markNamedPart(makeMesh('centaur_waist_girdle', girdleGeo, matLeather)));

    const fauldSpecs = [
        { name: 'fauld_front', pos: [0, -0.015 * S, L.humanChestRz + 0.028 * S], rot: [-0.28, 0, 0], w: 0.14 * S },
        { name: 'fauld_back', pos: [0, -0.015 * S, -(L.humanChestRz + 0.028 * S)], rot: [0.32, Math.PI, 0], w: 0.16 * S },
        { name: 'fauld_left', pos: [L.humanChestRx + 0.018 * S, -0.015 * S, 0], rot: [0, Math.PI * 0.5, 0.30], w: 0.15 * S },
        { name: 'fauld_right', pos: [-(L.humanChestRx + 0.018 * S), -0.015 * S, 0], rot: [0, -Math.PI * 0.5, -0.30], w: 0.15 * S }
    ];
    for (const fs of fauldSpecs) {
        const fGeo = makeRoundedBox(fs.w, 0.125 * S, 0.022 * S, 0.008 * S, 1, 2.3, 0.84);
        const fMesh = makeMesh(`centaur_${fs.name}`, fGeo, armorTier >= 2 ? matMetal : matCloth);
        fMesh.position.set(...fs.pos);
        fMesh.rotation.set(...fs.rot);
        torsoPivot.add(fMesh);
    }

    const buckleGeo = makeRoundedBox(0.088 * S, 0.072 * S, 0.028 * S, 0.012 * S, 2, 2.4);
    const buckleMesh = makeMesh('centaur_belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(0, L.humanTorsoH * 0.14, L.humanChestRz + 0.034 * S);
    torsoPivot.add(buckleMesh);

    const beltGemGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, scaleX: 1.0, scaleY: 1.2, scaleZ: 0.65 });
    const beltGem = makeMesh('centaur_belt_gem', beltGemGeo, matGem);
    beltGem.position.set(0, 0, 0.014 * S);
    buckleMesh.add(beltGem);

    // ---- 6. Humanoid Garments, Cuirass, Hero Asymmetry #2 (Bandolier & Quiver), Pauldrons & Cape ----
    if (armorTier >= 1) {
        const tunicGeo = makeConformedGarmentShell(humanTorsoSpec, L.humanTorsoH * 0.16, L.humanTorsoH * 0.90, {
            clearance: 0.010 * S, thickness: 0.012 * S, hemFlare: 0.010 * S, segY: 10, segA: 20
        });
        torsoPivot.add(markNamedPart(makeMesh('centaur_tunic', tunicGeo, matCloth)));

        // Hero Asymmetric Accent #2: Cross-chest leather quiver baldric strap
        const strapGeo = makeTorsoConformedStrap(
            humanTorsoSpec,
            [-L.humanChestRx * 0.68, L.humanTorsoH * 0.94, 0.02 * S],
            [L.humanChestRx * 0.78, L.humanTorsoH * 0.22, 0.02 * S],
            { mode: 'cross_chest', clearance: 0.028 * S, strapWidth: 0.036 * S, strapThick: 0.008 * S, inBackMountSpace: false }
        );
        torsoPivot.add(makeMesh('centaur_quiver_baldric', strapGeo, matLeather));

        // Back-right archery quiver with 3 feathered arrows for rich back-3/4 silhouette
        const quiverGroup = makeOffsetGroup(torsoPivot, 'centaur_quiver_grp', {
            rot: [0.18, 0.12, -0.44],
            pos: [-0.07 * S, L.humanTorsoH * 0.56, -(L.humanChestRz + 0.055 * S)]
        });
        const qBodyGeo = makeLatheProfile([
            [0, -0.14 * S], [0.036 * S, -0.13 * S], [0.048 * S, 0.12 * S], [0.056 * S, 0.14 * S], [0.042 * S, 0.14 * S], [0, 0.12 * S]
        ], 12);
        quiverGroup.add(markNamedPart(makeMesh('centaur_quiver_tube', qBodyGeo, matLeather)));

        const qRimGeo = makeLatheProfile([[0, 0], [0.058 * S, 0.004 * S], [0.058 * S, 0.026 * S], [0, 0.028 * S]], 12);
        const qRim = makeMesh('centaur_quiver_rim', qRimGeo, matMetal);
        qRim.position.set(0, 0.115 * S, 0);
        quiverGroup.add(qRim);

        for (let i = 0; i < 3; i++) {
            const aAng = (i * Math.PI * 2) / 3 + 0.3;
            const shaftGeo = makeLatheProfile([[0, 0], [0.006 * S, 0.002 * S], [0.006 * S, 0.11 * S], [0, 0.112 * S]], 6);
            const shaft = makeMesh(`quiver_arrow_${i + 1}`, shaftGeo, matWood);
            shaft.position.set(Math.cos(aAng) * 0.018 * S, 0.12 * S, Math.sin(aAng) * 0.018 * S);
            shaft.rotation.set((rand() - 0.5) * 0.08, aAng, (rand() - 0.5) * 0.08);
            quiverGroup.add(shaft);

            const fletchGeo = makeRoundedBox(0.024 * S, 0.042 * S, 0.006 * S, 0.002 * S, 1, 2.2);
            const fletch = makeMesh(`quiver_fletch_${i + 1}`, fletchGeo, matCloth);
            fletch.position.set(0, 0.085 * S, 0);
            shaft.add(fletch);
        }
    }

    if (armorTier >= 2) {
        const cuirassGeo = makeConformedGarmentShell(humanTorsoSpec, L.humanTorsoH * 0.26, L.humanTorsoH * 0.88, {
            isArmorPlate: true, clearance: 0.016 * S, thickness: 0.018 * S, segY: 10, segA: 20
        });
        const cuirassMesh = markNamedPart(makeMesh('centaur_cuirass', cuirassGeo, matMetal));
        torsoPivot.add(cuirassMesh);

        mountSurfaceDecal('centaur_chest_emblem', cuirassMesh, matEmblem, [0.13 * S, 0.13 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto', offsetUV: [0, 0.02 * S]
        });

        // Articulated Pauldrons (single-axis Z roll under torsoPivot)
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pPivot = markNamedPart(mountPivotAtLocal(
                `pauldron_${side}_pivot`, torsoPivot,
                [sgn * (L.humanChestRx + 0.012 * S), L.humanTorsoH * 0.84, 0],
                {
                    role: 'shoulder_armor', order: 'XYZ', axes: ['z'],
                    limitsDeg: { z: side === 'l' ? [-10, 42] : [-42, 10] }
                }
            ));
            const pGeo = makeCurvedPatch(0.145 * S, 0.145 * S, 0.020 * S, 2.8, 2.4, { segX: 8, segY: 6, oval: 0.85 });
            const pMesh = makeMesh(`centaur_pauldron_${side}`, pGeo, matMetal);
            pMesh.position.set(sgn * 0.055 * S, -0.02 * S, 0);
            pMesh.rotation.set(0, sgn * Math.PI * 0.5, sgn * 0.25);
            pPivot.add(pMesh);

            if (armorTier >= 3) {
                const finGeo = makeRoundedBox(0.020 * S, 0.065 * S, 0.11 * S, 0.006 * S, 1, 2.3);
                const finMesh = makeMesh(`centaur_pauldron_crest_${side}`, finGeo, matMetal);
                finMesh.position.set(sgn * 0.055 * S, 0.052 * S, 0);
                finMesh.rotation.set(0, 0, -sgn * 0.22);
                pPivot.add(finMesh);
            }
        }

        // Short heroic half-cape draping cleanly above the equine back
        buildHumanoidCape(humanTorsoSpec, torsoPivot, matCape, {
            scale: S, namePrefix: 'centaur_cape', topYFrac: 0.90,
            length: 0.34 * S, topWidth: L.humanChestRx * 1.65, bottomWidthRatio: 1.28,
            flareZ: -0.08 * S, clearance: 0.026 * S, boneCount: 3, bonePrefix: 'cape',
            claspMat: matMetal, shoulderStrap: false
        });
    }

    // ---- 7. Humanoid Arms & Mitten Hands ----
    const armUpperR = 0.054 * S;
    const armJointR = 0.042 * S;
    const armEndR = 0.034 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.armUpperLen,
            lowerLen: L.armLowerLen,
            rTop: armUpperR,
            rJoint: armJointR,
            rEnd: armEndR,
            chubbyFlare: 0.12,
            origin: [sgn * (L.humanChestRx + 0.032 * S), L.humanTorsoH * 0.80, 0.01 * S],
            restAngleZDeg: sgn * 18,
            lowerBendXDeg: -24,
            upperBoneName: `arm_${side}_pivot`,
            lowerBoneName: `forearm_${side}_pivot`,
            parent: torsoPivot
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        if (armorTier >= 1) {
            const bracerGeo = makeConformedLimbCuff(arm, {
                segment: 'lower', yStartFrac: 0.24, yEndFrac: 0.84,
                clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.005 * S, radialSeg: 12
            });
            const bracerMesh = makeMesh(`centaur_bracer_${side}`, bracerGeo, armorTier >= 2 ? matMetal : matLeather);
            arm.lowerAttachFrame.add(bracerMesh);
        }

        const mitten = buildVinylMittenHand(side, arm.lowerAttachFrame, matSkin, {
            scale: S * 0.92, lowerArmLen: L.armLowerLen
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: ['weapon_melee', 'weapon_ranged', 'shield', 'tool'],
            tagRotOffsets: { weapon_ranged: [-Math.PI * 0.5, 0, 0], shield: [-Math.PI * 0.5, 0, 0] }
        });
    }

    // ---- 8. Humanoid Head, Vinyl Face, Hair & Greco-Fantasy Helm (head_pivot) ----
    const neckGeo = makeLatheProfile([
        [0, -0.02 * S], [0.068 * S, -0.01 * S], [0.056 * S, 0.055 * S], [0.062 * S, 0.095 * S], [0, 0.105 * S]
    ], 12);
    const neckMesh = makeMesh('centaur_human_neck', neckGeo, matSkin);
    neckMesh.position.set(0, L.humanTorsoH - 0.025 * S, 0.006 * S);
    torsoPivot.add(neckMesh);

    const headPivot = markNamedPart(makeBonePivot('head_pivot', torsoPivot, [0, L.humanTorsoH + 0.032 * S, 0.008 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-48, 48], z: [-18, 18] }
    }));

    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('centaur_head', makeVinylHead(L.headH, 24), matSkin));
    headMesh.position.set(0, headCenterY, 0);
    headPivot.add(headMesh);

    const rEye = L.headH * 0.115;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeRes = buildStylizedEye(`centaur_eye_${side}`, {
            radius: rEye, irisColor: pal.iris, pupilShape: 'round',
            highlightStyle: 'anime_dual', showLash: true, showEyelid: true, skinMat: matSkin
        });
        const eyePt = evalVinylHeadPoint(L.headH, sgn * 24, 3, -rEye * 0.22);
        eyeRes.group.position.set(eyePt[0], headCenterY + eyePt[1], eyePt[2]);
        eyeRes.group.rotation.set(0, sgn * 0.28, 0);
        headPivot.add(eyeRes.group);

        // Sculpted mythic pointed ears
        const earPt = evalVinylHeadPoint(L.headH, sgn * 88, -2, -0.008 * S);
        const earGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, scaleX: 0.48, scaleY: 1.35, scaleZ: 0.72 });
        const earMesh = makeMesh(`centaur_ear_${side}`, earGeo, matSkin);
        earMesh.position.set(earPt[0], headCenterY + earPt[1], earPt[2]);
        earMesh.rotation.set(0, 0, -sgn * 0.35);
        headPivot.add(earMesh);
    }

    buildHumanoidFacialFeatures(headMesh, headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line', accentColor: gemHex
    });

    const hairRes = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        name: 'centaur_hair', underHelmet: armorTier >= 2, hasAhoge: armorTier < 2
    });
    hairRes.group.position.set(0, headCenterY, 0);
    headPivot.add(hairRes.group);

    if (armorTier >= 2) {
        const helmCfg = {
            style: 'open_face', faceOpenHalfWDeg: 56, faceTopElevDeg: 22,
            expand: 0.018 * S, wallThick: 0.016 * S, crownRidge: 0.016 * S, cheekDropDeg: 26, browPeak: 0.016 * S
        };
        const helmMesh = markNamedPart(makeMesh('centaur_helm', makeHelmetShell(L.headH, helmCfg), matMetal));
        helmMesh.position.set(0, headCenterY, 0);
        headPivot.add(helmMesh);

        // Greco-fantasy horsehair crest plume running along top-back crown ridge (el >= 48 deg)
        const crestPts = [
            [-0.14 * S, 0.02 * S], [-0.08 * S, 0.11 * S], [0.02 * S, 0.125 * S],
            [0.09 * S, 0.075 * S], [0.06 * S, 0.02 * S], [-0.10 * S, -0.02 * S]
        ];
        const crestGeo = makeBeveledExtrude(crestPts, 0.026 * S, 0.008 * S, { axis: 'x', bevelSegments: 2 });
        const crestMesh = makeMesh('centaur_helm_crest', crestGeo, matCloth);
        crestMesh.position.set(0, headCenterY + L.headH * 0.50, -0.02 * S);
        headPivot.add(crestMesh);

        const hGemPt = evalVinylHeadPoint(L.headH, 0, 32, 0.036 * S);
        const hGem = makeMesh('centaur_helm_gem', makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, scaleX: 0.9, scaleY: 1.25, scaleZ: 0.65 }), matGem);
        hGem.position.set(hGemPt[0], headCenterY + hGemPt[1], hGemPt[2]);
        headPivot.add(hGem);
    } else {
        // Woodland bronze circlet + brow gem for light / unarmored tiers
        const circPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + (360 * i) / 16;
            const pt = evalVinylHeadPoint(L.headH, az, 26, 0.014 * S);
            circPts.push([pt[0], headCenterY + pt[1], pt[2]]);
        }
        const circGeo = makeTaperedTube(circPts, 0.012 * S, 20, 8, { profile: 'strap', aspect: 1.8, closed: true });
        headPivot.add(makeMesh('centaur_circlet', circGeo, matMetal));

        const cGemPt = evalVinylHeadPoint(L.headH, 0, 27, 0.022 * S);
        const cGem = makeMesh('centaur_circlet_gem', makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, scaleX: 0.9, scaleY: 1.2, scaleZ: 0.65 }), matGem);
        cGem.position.set(cGemPt[0], headCenterY + cGemPt[1], cGemPt[2]);
        headPivot.add(cGem);
    }

    // ---- 9. Mandatory & Role-Driven Sockets + Analytical Colliders ----
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.028 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headPivot, [0, L.headH + 0.02 * S, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headH * 0.48, headRz: L.headH * 0.48 }
    });
    addSocket('mouth_fx', headPivot, [0, L.headH * 0.24, L.headH * 0.46], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('quiver_slot', torsoPivot, [-0.08 * S, L.humanTorsoH * 0.62, -(L.humanChestRz + 0.04 * S)], [0, Math.PI, 0], {
        accepts: ['ammo_quiver', 'backpack', 'cape_gear']
    });

    addAutoCollider([equineTorsoMesh], { name: 'col_centaur_equine_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider([humanTorsoMesh, headMesh], { name: 'col_centaur_upper_body', type: 'capsule', parentNode: torsoPivot, layer: 'creature', axis: 'y' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.hipY - 0.055 * S).toFixed(4)),
            frontLegLength: Number(frontDropRef.val.toFixed(4)),
            rearLegLength: Number(rearDropRef.val.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            upperArmLength: Number(L.armUpperLen.toFixed(4)),
            lowerArmLength: Number(L.armLowerLen.toFixed(4))
        }
    });
}