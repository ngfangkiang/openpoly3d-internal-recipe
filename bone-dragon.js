// Asset: bone_dragon | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Skeletal winged draconic mount with articulated ribcage, soul-fire core, bat_dragon bone wings, and tiered dread-iron barding.

export const meta = {
    id: 'bone_dragon',
    name: 'Bone Dragon',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'winged_flyer'],
    sceneTags: ['dragon', 'bone', 'undead', 'skeleton', 'mount', 'fantasy', 'winged', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ancient_ivory', options: ['ancient_ivory', 'ash_charred', 'frost_lichen'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.62, min: 1.44, max: 1.82, step: 0.06 },
        hornOrCrestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.35, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Dreadbone Wyrm', values: { colorway: 'ancient_ivory', accentColor: '', bodyLength: 1.62, hornOrCrestScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Fossil Drake', values: { colorway: 'ancient_ivory', accentColor: '', bodyLength: 1.44, hornOrCrestScale: 0.75, armorTier: 0, nightMode: false, scale: 0.86 } },
        grand_max: { label: 'Cinder Sovereign', values: { colorway: 'ash_charred', accentColor: '#FF5A2C', bodyLength: 1.82, hornOrCrestScale: 1.35, armorTier: 3, nightMode: false, scale: 1.16 } },
        night_or_state: { label: 'Frost Lich Wyrm', values: { colorway: 'frost_lichen', accentColor: '#00E5FF', bodyLength: 1.66, hornOrCrestScale: 1.15, armorTier: 2, nightMode: true, scale: 1.04 } },
        alt_silhouette: { label: 'Ashen Saddle Wyrm', values: { colorway: 'ash_charred', accentColor: '#A855F7', bodyLength: 1.56, hornOrCrestScale: 1.25, armorTier: 1, nightMode: false, scale: 0.96 } }
    },
    relatedAssets: ['necromancer_rider', 'bone_reaper_scythe', 'cursed_dungeon_altar', 'soul_fire_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeBackMountWingChain, makeSkinnedWingMembrane,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff, buildSaddleBedroll,
        makeSkinnedLimb, makeSculptedPawOrHoof, makeTaperedTube, makeBeveledExtrude,
        makeRoundedBox, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, blendSeamNormals,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ancient_ivory', 'ash_charred', 'frost_lichen'], 'ancient_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.44, 1.82, 1.62);
    const hornOrCrestScale = clamp(options.hornOrCrestScale, 0.7, 1.35, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornOrCrestScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        ancient_ivory: { bone: '#DDD2BC', boneDark: '#A89B82', horn: '#3E3632', shadow: '#26242B', leather: '#4D3326', membrane: '#4A3F4B', iron: '#5B6470', soul: '#00E5FF' },
        ash_charred: { bone: '#9A8E84', boneDark: '#675D56', horn: '#2A2322', shadow: '#1D191B', leather: '#3C241E', membrane: '#3C282B', iron: '#7C624A', soul: '#FF5A2C' },
        frost_lichen: { bone: '#CBD7DC', boneDark: '#8EA2AD', horn: '#2D3B46', shadow: '#1D2730', leather: '#31424F', membrane: '#334C5C', iron: '#8FA3B5', soul: '#38BDF8' }
    };
    const pal = PALETTES[colorway] || PALETTES.ancient_ivory;
    const soulHex = resolveHex(accentColor, pal.soul);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.30 * S,
        chestRy: 0.33 * S,
        hipY: 0.90 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        wingShoulderZ: bodyLength * 0.21 * S,
        saddleZ: -0.06 * S,
        headLen: 0.52 * S,
        craniumW: 0.23 * S,
        craniumH: 0.21 * S,
        neckH: 0.54 * S,
        neckFwd: 0.42 * S,
        tailLen: 1.18 * S,
        hornScale: hornOrCrestScale
    });

    const matBone = makeMat('mat_dragon_bone', 'organic_skin', {
        color: pal.bone, roughness: 0.62, metalness: 0.02, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matBoneDark = makeMat('mat_dragon_bone_dark', 'secondary_trim', {
        color: pal.boneDark, roughness: 0.76, metalness: 0.03, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matHorn = makeMat('mat_dragon_horn', 'secondary_trim', {
        color: pal.horn, roughness: 0.44, metalness: 0.06, microKind: 'horn_bone'
    });
    const matShadowCore = makeMat('mat_dragon_shadow', 'stone_mineral', {
        color: pal.shadow, roughness: 0.88, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matLeather = makeMat('mat_dragon_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matWingMembrane = makeMat('mat_dragon_membrane', 'cloth_accent', {
        color: pal.membrane, roughness: 0.66, metalness: 0.04, side: THREE.DoubleSide, microKind: 'leather'
    });
    const matIron = makeMat('mat_dragon_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matTeeth = makeMat('mat_dragon_teeth', 'primary_surface', {
        color: '#F3ECE0', roughness: 0.36, metalness: 0.04
    });
    const matSoulFire = makeMat('mat_dragon_soul', 'emissive_core', {
        color: soulHex, roughness: 0.12, metalness: 0.10,
        emissive: soulHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: soulHex, dayEmissiveIntensity: 0.35,
        nightEmissive: soulHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ancient_ivory;
        const sHex = rHex(applied.accentColor, p.soul);
        if (matByName.mat_dragon_bone) matByName.mat_dragon_bone.color.set(p.bone);
        if (matByName.mat_dragon_bone_dark) matByName.mat_dragon_bone_dark.color.set(p.boneDark);
        if (matByName.mat_dragon_horn) matByName.mat_dragon_horn.color.set(p.horn);
        if (matByName.mat_dragon_shadow) matByName.mat_dragon_shadow.color.set(p.shadow);
        if (matByName.mat_dragon_leather) matByName.mat_dragon_leather.color.set(p.leather);
        if (matByName.mat_dragon_membrane) matByName.mat_dragon_membrane.color.set(p.membrane);
        if (matByName.mat_dragon_iron) matByName.mat_dragon_iron.color.set(p.iron);
        if (matByName.mat_dragon_soul) {
            matByName.mat_dragon_soul.color.set(sHex);
            setDayEmissive(matByName.mat_dragon_soul, sHex, 0.35);
            setNightEmissive(matByName.mat_dragon_soul, sHex, 1.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.78, 0.88, 0.05 * S, {
        proportionMode: 'heroic_steed', dorsalRidge: 0.08, sternalKeel: 0.16, bellyFlat: 0.12
    });
    const torsoMesh = markNamedPart(makeMesh('bone_dragon_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matShadowCore));
    torsoMesh.updateMatrix();
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);
    const sWing = torsoSpec.evalAtZ(L.wingShoulderZ);

    const ribZs = [0.64, 0.44, 0.24, 0.02, -0.22, -0.44].map((f) => f * L.halfL);
    for (let i = 0; i < ribZs.length; i++) {
        const rz = ribZs[i];
        const rRib = (0.024 - i * 0.0018) * S;
        const maxAng = i < 4 ? Math.PI * 0.88 : Math.PI * 0.68;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const ribPts = [];
            for (let k = 0; k <= 5; k++) {
                const frac = k / 5;
                const ang = sgn * frac * maxAng;
                const p = torsoSpec.evalSurfaceAt(rz - frac * 0.05 * S, ang, 0.012 * S);
                ribPts.push(p);
            }
            const ribGeo = makeTaperedTube(ribPts, [rRib * 0.85, rRib * 1.15, rRib * 1.05, rRib * 0.92, rRib * 0.78, rRib * 0.55], 10, 6);
            bodyPivot.add(makeMesh(`dragon_rib_${i}_${side}`, ribGeo, matBone));
        }
    }

    const sternumPts = [0.70, 0.46, 0.22, -0.02].map((f) => torsoSpec.evalSurfaceAt(f * L.halfL, Math.PI, 0.016 * S));
    bodyPivot.add(makeMesh('dragon_sternum_keel', makeTaperedTube(sternumPts, [0.032 * S, 0.048 * S, 0.042 * S, 0.022 * S], 10, 6, { profile: 'd_trim', normalHint: [0, -1, 0] }), matBone));

    const soulHeartGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.088 * S, { wSeg: 6, hSeg: 5, scaleX: 0.85, scaleY: 1.15, scaleZ: 1.05, amp: 0.08 })));
    const soulHeart = markNamedPart(makeMesh('dragon_soul_heart', soulHeartGeo, matSoulFire));
    soulHeart.position.set(0, sFront.cy - 0.02 * S, L.frontZ + 0.06 * S);
    bodyPivot.add(soulHeart);

    const dorsalSpineZs = [0.64, 0.40, -0.40, -0.64].map((f) => f * L.halfL);
    for (let i = 0; i < dorsalSpineZs.length; i++) {
        const dz = dorsalSpineZs[i];
        if (Math.abs(dz - L.saddleZ) <= 0.16 * S) continue;
        const hSpine = (0.095 + (i % 2) * 0.022) * S * L.hornScale;
        const spPts = [[0, 0], [0.026 * S, 0.01 * S], [0.008 * S, hSpine], [-0.034 * S, hSpine * 0.72], [-0.028 * S, 0]];
        const spGeo = makeBeveledExtrude(spPts, 0.022 * S, 0.005 * S, { axis: 'x', bevelSegments: 2 });
        const spMesh = makeMesh(`dorsal_vertebra_${i}`, spGeo, i % 2 === 0 ? matBone : matBoneDark);
        const topPt = torsoSpec.evalSurfaceAt(dz, 0, -0.008 * S);
        spMesh.position.set(topPt[0], topPt[1], topPt[2]);
        spMesh.rotation.set(0.18 + (rand() - 0.5) * 0.06, 0, (rand() - 0.5) * 0.05);
        bodyPivot.add(spMesh);
    }

    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: 0.135 * S,
        snoutH: 0.115 * S,
        snoutDrop: 0.026 * S,
        browRidge: 0.14,
        orbitIndent: 0.16,
        cheekboneFlare: 0.18
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matBone, {
        scale: S,
        name: 'dragon_neck',
        zNeck: L.halfL * 0.82,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: Math.max(0.155 * S, L.chestRy * 0.48),
        rMid: 0.118 * S,
        rTip: 0.092 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    for (const [idx, u] of [0.22, 0.50, 0.76].entries()) {
        const info = neckRes.evalNeckAt(u, -0.006 * S);
        const hSp = (0.088 - idx * 0.012) * S * L.hornScale;
        const spGeo = makeBeveledExtrude([[0, 0], [0.022 * S, 0.008 * S], [0.006 * S, hSp], [-0.028 * S, hSp * 0.74], [-0.024 * S, 0]], 0.018 * S, 0.004 * S, { axis: 'x', bevelSegments: 2 });
        const sp = makeMesh(`neck_vertebra_${idx}`, spGeo, matBoneDark);
        sp.position.set(...info.localPos);
        sp.rotation.set(-0.35, 0, 0);
        info.bone.add(sp);
    }
    for (const [idx, u] of [0.28, 0.58].entries()) {
        const vInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.006 * S);
        const plate = makeMesh(`throat_bone_plate_${idx}`, makeRoundedBox(0.085 * S, 0.018 * S, 0.072 * S, 0.006 * S, 1, 2.3), matBoneDark);
        plate.position.set(...vInfo.localPos);
        plate.rotation.set(vInfo.rotX, 0, 0);
        vInfo.bone.add(plate);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-35, 40], y: [-50, 50], z: [-25, 25] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('bone_dragon_skull', makeCreatureHeadLoft(headSpec), matBone));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matBone, primary: matBone, trim: matBoneDark, horn: matHorn,
        nostril: matShadowCore, gum: matShadowCore, teeth: matTeeth, tongue: matSoulFire
    }, {
        faceHost: headOffset, archetypeRole: 'draconic', irisColor: soulHex,
        pupilShape: 'slit', hasArticulatedJaw: true, fangPairs: 3, attachCorrectives: true
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const isBrokenSide = side === 'r';
        const hRoot = evalCreatureHeadPoint(headSpec, 0.20, sgn * 42, -0.014 * S);
        const hLen = (isBrokenSide ? 0.30 : 0.38) * S * L.hornScale;
        const hornPts = [
            hRoot,
            [hRoot[0] + sgn * 0.07 * S, hRoot[1] + 0.08 * S * L.hornScale, hRoot[2] - 0.10 * S * L.hornScale],
            [hRoot[0] + sgn * 0.13 * S, hRoot[1] + 0.17 * S * L.hornScale, hRoot[2] - hLen * 0.65],
            [hRoot[0] + sgn * 0.15 * S, hRoot[1] + 0.22 * S * L.hornScale, hRoot[2] - hLen]
        ];
        const rHornBase = 0.036 * S * L.hornScale;
        const hornGeo = makeTaperedTube(hornPts, [rHornBase, rHornBase * 0.78, rHornBase * 0.48, isBrokenSide ? rHornBase * 0.34 : 0.008 * S], 12, 7);
        headOffset.add(markNamedPart(makeMesh(`dragon_horn_${side}`, hornGeo, matHorn)));

        if (isBrokenSide) {
            const band = makeMesh('dragon_horn_band_r', makeRoundedBox(0.056 * S, 0.056 * S, 0.032 * S, 0.012 * S, 1, 2.4), matIron);
            band.position.set(hornPts[1][0], hornPts[1][1], hornPts[1][2]);
            band.rotation.set(-0.55, sgn * 0.25, 0);
            headOffset.add(band);
        }

        const cheekRoot = evalCreatureHeadPoint(headSpec, 0.24, sgn * 108, -0.010 * S);
        const cheekSpPts = [
            cheekRoot,
            [cheekRoot[0] + sgn * 0.065 * S * L.hornScale, cheekRoot[1] - 0.015 * S, cheekRoot[2] - 0.075 * S * L.hornScale]
        ];
        headOffset.add(makeMesh(`dragon_cheek_spike_${side}`, makeTaperedTube(cheekSpPts, [0.020 * S, 0.006 * S], 6, 6), matBoneDark));
    }

    const browGemPt = evalCreatureHeadPoint(headSpec, 0.42, 0, (armorTier >= 2 ? 0.052 : 0.014) * S);
    const browGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.038 * S, 0.044 * S, 0.026 * S, 0.008 * S, 1, 2.2)));
    const browGem = makeMesh('dragon_brow_rune', browGemGeo, matSoulFire);
    browGem.position.set(...browGemPt);
    headOffset.add(browGem);

    if (armorTier >= 2) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.16, tEnd: 0.84, clearance: 0.012 * S, thickness: 0.016 * S, crestHeight: 0.018 * S, spanAngleDeg: 74
        });
        headOffset.add(markNamedPart(makeMesh('dragon_chamfron', chamfronGeo, matIron)));
    }

    const deg = Math.PI / 180;
    let frontLegLenMetric = L.hipY - 0.06 * S;
    let rearLegLenMetric = L.hipY - 0.06 * S;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 12 : -20;
        const lowerX = isFront ? -16 : 40;
        const ankleX = isFront ? 4 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.055 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLenMetric = totalDrop;
        else rearLegLenMetric = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const originX = sgn * (sLeg.rx * 0.74);
            const bossGeo = makeSmoothBlob(0.115 * S, { wSeg: 8, hSeg: 6, scaleX: 0.82, scaleY: 1.05, scaleZ: 1.15, amp: 0.06 });
            const bossMesh = makeMesh(`dragon_joint_boss_${prefix}${side}`, bossGeo, matBoneDark);
            bossMesh.position.set(originX * 0.92, originY + 0.03 * S, zPos);
            bossMesh.updateMatrix();
            blendSeamNormals(bossMesh, bossMesh.matrix, torsoMesh, torsoMesh.matrix, 0.08 * S);
            bodyPivot.add(bossMesh);

            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matBone, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.098 : 0.106) * S,
                rJoint: 0.064 * S,
                rEnd: 0.052 * S,
                chubbyFlare: 0.18,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [originX, originY, zPos],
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

            const clawFoot = makeSculptedPawOrHoof(`talon_${prefix}${side}`, 'reptile_talon', {
                primary: matBone, claw: matHorn, pad: matShadowCore
            }, { scale: S * 1.08 });
            clawFoot.position.set(...leg.footLocalPos);
            clawFoot.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(clawFoot);

            if (armorTier >= 2) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.78,
                    clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S, radialSeg: 10
                });
                leg.lowerAttachFrame.add(makeMesh(`dragon_greave_${prefix}${side}`, greaveGeo, matIron));
            }
        }
    }

    let wingSpanMetric = 2.4 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingChain = makeBackMountWingChain(side, bodyPivot, {
            space: 'creature_body',
            wingType: 'bat_dragon',
            scale: S * 1.08,
            scapulaPos: [sgn * (sWing.rx * 0.78), sWing.topY - 0.045 * S, L.wingShoulderZ],
            humerusLength: 0.44 * S,
            radiusLength: 0.56 * S,
            manusLength: 0.62 * S,
            foldAmount: 0.14
        });
        if (side === 'l') {
            wingSpanMetric = Math.abs(wingChain.jointPositionsInHub[3][0]) * 2.0 + 0.45 * S;
        }

        const humGeo = makeTaperedTube([[0, 0, 0], wingChain.humerusEndLocal], [0.044 * S, 0.032 * S], 8, 7);
        wingChain.shoulderHost.add(markNamedPart(makeMesh(`wing_humerus_${side}`, humGeo, matBone)));

        const radGeo = makeTaperedTube([[0, 0, 0], wingChain.radiusEndLocal], [0.034 * S, 0.025 * S], 8, 7);
        wingChain.elbowHost.add(markNamedPart(makeMesh(`wing_radius_${side}`, radGeo, matBone)));

        const manGeo = makeTaperedTube([[0, 0, 0], wingChain.manusEndLocal], [0.026 * S, 0.011 * S], 10, 6);
        wingChain.wristHost.add(markNamedPart(makeMesh(`wing_manus_${side}`, manGeo, matBone)));

        const thumbSpurPts = [[0, 0, 0], [sgn * 0.04 * S, 0.08 * S * L.hornScale, 0.11 * S * L.hornScale]];
        wingChain.wristHost.add(makeMesh(`wing_thumb_claw_${side}`, makeTaperedTube(thumbSpurPts, [0.018 * S, 0.005 * S], 6, 6), matHorn));

        if (armorTier >= 3) {
            const knuckle = makeMesh(`wing_knuckle_guard_${side}`, makeRoundedBox(0.056 * S, 0.056 * S, 0.064 * S, 0.012 * S, 1, 2.3), matIron);
            wingChain.wristHost.add(knuckle);
        }

        for (let fi = 0; fi < wingChain.fingerSparsInWrist.length; fi++) {
            const spar = wingChain.fingerSparsInWrist[fi];
            if (spar.isLeadingEdge) continue;
            const ribGeo = makeTaperedTube([spar.start, spar.end], [0.018 * S, 0.007 * S], 8, 6);
            wingChain.wristHost.add(makeMesh(`wing_finger_${side}_${fi}`, ribGeo, matBoneDark));
        }

        makeSkinnedWingMembrane(`wing_membrane_${side}`, wingChain.fingerCurves, wingChain.boneChain, matWingMembrane, {
            parent: bodyPivot, segU: 14, segV: 8, scallopDepth: 0.26, camber: 0.036, billow: 0.022,
            curvesInRootBoneSpace: true, receiveShadow: false
        });
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBone, {
        scale: S,
        style: 'terrestrial',
        name: 'bone_dragon_tail',
        length: L.tailLen,
        droopY: -0.14 * S,
        rBase: 0.092 * S,
        rMid: 0.052 * S,
        rTip: 0.022 * S,
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (let i = 0; i < tailRes.bones.length; i++) {
        const b = tailRes.bones[i];
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-28, 32], y: [-40, 40] } });
        if (i < tailRes.bones.length - 1) {
            const hT = (0.078 - i * 0.016) * S * L.hornScale;
            const tspGeo = makeBeveledExtrude([[0, 0], [0.020 * S, 0.006 * S], [0.004 * S, hT], [-0.028 * S, hT * 0.68], [-0.022 * S, 0]], 0.016 * S, 0.004 * S, { axis: 'x', bevelSegments: 2 });
            const tsp = makeMesh(`tail_spine_${i}`, tspGeo, matBoneDark);
            tsp.position.set(0, 0.042 * S, -0.14 * S);
            b.add(tsp);
        }
    }

    const spadePts = [[0, 0], [0.095 * S, -0.10 * S], [0.045 * S, -0.16 * S], [0, -0.28 * S], [-0.045 * S, -0.16 * S], [-0.095 * S, -0.10 * S]];
    const tailSpade = markNamedPart(makeMesh('dragon_tail_spade', makeBeveledExtrude(spadePts, 0.022 * S, 0.005 * S, { axis: 'y', bevelSegments: 2 }), matHorn));
    tailSpade.position.set(0, 0, 0);
    tailRes.tipBone.add(tailSpade);

    if (armorTier >= 1) {
        const saddlePadGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.20 * S, L.saddleZ + 0.18 * S, {
            thickness: 0.024 * S, clearance: 0.010 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('dragon_saddle_pad', saddlePadGeo, matLeather)));

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.17 * S, 0, 0.032 * S);
        const cantle = makeMesh('dragon_saddle_cantle', makeRoundedBox(0.24 * S, 0.085 * S, 0.048 * S, 0.012 * S, 1, 2.3), matIron);
        cantle.position.set(cantlePt[0], cantlePt[1] + 0.02 * S, cantlePt[2]);
        cantle.rotation.set(-0.26, 0, 0);
        bodyPivot.add(cantle);

        buildSaddleBedroll('dragon_bedroll_r', torsoSpec, { cloth: matWingMembrane, strap: matLeather, buckle: matIron }, {
            scale: S, zCenter: L.saddleZ - 0.22 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });
    }

    if (armorTier >= 3) {
        const gorgetPts = [-0.85, -0.45, 0, 0.45, 0.85].map((a) => torsoSpec.evalSurfaceAt(L.frontZ + 0.16 * S, a * Math.PI * 0.52, 0.022 * S));
        bodyPivot.add(makeMesh('dragon_chest_gorget', makeTaperedTube(gorgetPts, [0.026 * S, 0.040 * S, 0.048 * S, 0.040 * S, 0.026 * S], 12, 6, { profile: 'd_trim' }), matIron));

        const lanFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.16 * S, Math.PI * 0.44, 0.024 * S);
        const lanternCage = makeMesh('dragon_phylactery_cage_l', makeRoundedBox(0.085 * S, 0.125 * S, 0.085 * S, 0.014 * S, 1, 2.4), matIron);
        lanternCage.position.set(lanFrame.pos[0], lanFrame.pos[1] - 0.04 * S, lanFrame.pos[2]);
        lanternCage.rotation.set(0, 0, 0.18);
        bodyPivot.add(lanternCage);

        const lanternCore = makeMesh('dragon_phylactery_core_l', makeSmoothBlob(0.036 * S, { wSeg: 6, hSeg: 5, scaleY: 1.35 }), matSoulFire);
        lanternCore.position.set(lanFrame.pos[0] + 0.018 * S, lanFrame.pos[1] - 0.04 * S, lanFrame.pos[2]);
        bodyPivot.add(lanternCore);
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.034 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.024 * S), sMid.cy + 0.05 * S, L.saddleZ + 0.04 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        const strap = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.028 * S, 0.34 * S, 0.072 * S, 0.008 * S, 1, 2.6), matIron);
        strap.position.set(0, -0.17 * S, 0);
        stPivot.add(strap);
        addSocket(`stirrup_${side}`, stPivot, [0, -0.34 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.085 * S, -0.03 * S, L.headLen * 0.68], [0, 0, 0], { accepts: ['reins_anchor'] });
        addSocket(`saddlebag_${side}`, bodyPivot, torsoSpec.evalSurfaceAt(L.saddleZ - 0.16 * S, sgn * Math.PI * 0.44, 0.02 * S), [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addSocket('head_top', headOffset, [0, 0.14 * S, 0.05 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthParent = (faceRes && faceRes.jawPivot) ? faceRes.jawPivot : headOffset;
    const mouthPos = (faceRes && faceRes.jawMouthAnchorLocal) ? faceRes.jawMouthAnchorLocal : [0, -0.04 * S, L.headLen * 0.78];
    addSocket('mouth_fx', mouthParent, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(bodyPivot, { name: 'col_dragon_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headPivot, { name: 'col_dragon_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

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
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.34 * S).toFixed(4)),
            wingSpan: Number(wingSpanMetric.toFixed(4))
        }
    });
}