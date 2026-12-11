// Asset: armored_elephant | Pack: savanna_outback | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'armored_elephant',
    name: 'Armored Savanna Elephant',
    pack: 'savanna_outback',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['elephant', 'savanna', 'creature', 'mount', 'armored', 'mammoth'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_clay', options: ['granite_clay', 'desert_basalt', 'royal_gilded'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.65, min: 1.45, max: 1.85, step: 0.05 },
        tuskScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.6, max: 1.4, step: 0.1 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Granite Clay Elephant', values: { colorway: 'granite_clay', accentColor: '', bodyLength: 1.65, tuskScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Calf', values: { colorway: 'granite_clay', accentColor: '', bodyLength: 1.45, tuskScale: 0.6, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Mammoth War-Beast', values: { colorway: 'desert_basalt', accentColor: '', bodyLength: 1.85, tuskScale: 1.4, armorTier: 3, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Arcane Warder', values: { colorway: 'royal_gilded', accentColor: '#00E5FF', bodyLength: 1.65, tuskScale: 1.1, armorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Saddled Vanguard', values: { colorway: 'royal_gilded', accentColor: '#FF9E2C', bodyLength: 1.70, tuskScale: 1.0, armorTier: 1, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'scifi_howdah_tower', 'savanna_oasis_shrub', 'outback_water_trough'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeSkinnedTube,
        makeConformedSaddlePad, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeRoundedBox, makeTaperedTube, makeCurvedPatch, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_clay', 'desert_basalt', 'royal_gilded'], 'granite_clay');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.45, 1.85, 1.65);
    const tuskScale = clamp(options.tuskScale, 0.6, 1.4, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, tuskScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        granite_clay: { skin: '#5C5E62', skinAlt: '#444649', leather: '#5A3A22', armor: '#D4A24C', gem: '#FF9E2C' },
        desert_basalt: { skin: '#3A3C41', skinAlt: '#27292C', leather: '#3F281E', armor: '#8E99A8', gem: '#00E5FF' },
        royal_gilded: { skin: '#6E6A62', skinAlt: '#4E4B45', leather: '#6B4423', armor: '#F2C14E', gem: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_clay;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S, len: bodyLength * S, halfL: bodyLength * 0.5 * S,
        chestRx: 0.44 * S, chestRy: 0.50 * S, hipY: 1.10 * S,
        frontZ: bodyLength * 0.35 * S, rearZ: -bodyLength * 0.35 * S,
        saddleZ: 0.05 * S, headLen: 0.62 * S, neckH: 0.45 * S, neckFwd: 0.28 * S
    });

    // materials
    const matSkin = makeMat('mat_ele_skin', 'organic_skin', { color: pal.skin, roughness: 0.88, metalness: 0.03, microKind: 'hide_wrinkle' });
    const matSkinAlt = makeMat('mat_ele_skin_alt', 'organic_skin', { color: pal.skinAlt, roughness: 0.90, metalness: 0.02 });
    const matLeather = makeMat('mat_ele_leather', 'secondary_trim', { color: pal.leather, roughness: 0.75, metalness: 0.04, microKind: 'leather' });
    const matArmor = makeMat('mat_ele_armor', 'metal_hardware', { color: pal.armor, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88 });
    const matIvory = makeMat('mat_ele_ivory', 'stone_mineral', { color: '#EAE5D8', roughness: 0.42, metalness: 0.04, microKind: 'horn_bone' });
    const matGem = makeMat('mat_ele_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.15,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.2,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.2, nightEmissive: gemHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_clay;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_ele_skin) matByName.mat_ele_skin.color.set(p.skin);
        if (matByName.mat_ele_skin_alt) matByName.mat_ele_skin_alt.color.set(p.skinAlt);
        if (matByName.mat_ele_armor) matByName.mat_ele_armor.color.set(p.armor);
        if (matByName.mat_ele_gem) {
            matByName.mat_ele_gem.color.set(g);
            setDayEmissive(matByName.mat_ele_gem, g, 0.2);
            setNightEmissive(matByName.mat_ele_gem, g, 1.4);
        }
    });

    // body
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 12], y: [-20, 20], z: [-8, 8] }
    }));
    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.94, 0.98, 0.02 * S, { dorsalRidge: 0.03, sternalKeel: 0.08 });
    bodyPivot.add(markNamedPart(makeMesh('elephant_torso', torsoSpec.makeTorsoGeo(), matSkin)));

    // neck and head
    const headSpec = { headProfile: 'default', headLen: L.headLen, craniumW: 0.32 * S, craniumH: 0.35 * S, snoutW: 0.18 * S, snoutH: 0.18 * S, snoutDrop: 0.10 * S };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matSkin, {
        scale: S, name: 'elephant_neck', neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.24 * S, rMid: 0.21 * S, rTip: 0.18 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-12, 12] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('elephant_head', makeCreatureHeadLoft(headSpec), matSkin));
    headOffset.add(headMesh);
    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matSkin, trim: matSkinAlt }, { faceHost: headOffset, archetypeRole: 'default' });

    // tusks
    const tuskProfilePointsL = [
        [0.10 * S, -0.06 * S, 0.14 * S],
        [0.16 * S * tuskScale, -0.22 * S * tuskScale, 0.38 * S * tuskScale],
        [0.12 * S * tuskScale, -0.12 * S * tuskScale, 0.62 * S * tuskScale],
        [0.02 * S * tuskScale, 0.08 * S * tuskScale, 0.74 * S * tuskScale]
    ];
    const tuskProfilePointsR = tuskProfilePointsL.map(([x, y, z]) => [-x, y, z]);
    const tuskRadii = [0.052 * S, 0.040 * S, 0.024 * S, 0.008 * S];

    const tuskL = makeMesh('elephant_tusk_l', makeTaperedTube(tuskProfilePointsL, tuskRadii, 8, 6, { profile: 'round' }), matIvory);
    const tuskR = makeMesh('elephant_tusk_r', makeTaperedTube(tuskProfilePointsR, tuskRadii, 8, 6, { profile: 'round' }), matIvory);
    headOffset.add(tuskL);
    headOffset.add(tuskR);

    // elephant trunk (flexible skinned tube)
    const trunkPoints = [
        [0, -0.08 * S, 0.18 * S],
        [0, -0.32 * S, 0.22 * S],
        [0, -0.62 * S, 0.16 * S],
        [0, -0.88 * S, 0.02 * S],
        [0, -1.05 * S, -0.14 * S]
    ];
    const trunkRadii = [0.082 * S, 0.068 * S, 0.052 * S, 0.038 * S, 0.024 * S];
    const trunkRig = makeSkinnedTube('elephant_trunk', trunkPoints, trunkRadii, matSkin, {
        boneCount: 4, bonePrefix: 'trunk', parent: headOffset, shadow: true
    });
    for (const b of trunkRig.bones) {
        registerJoint(b, { role: 'trunk_curl', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-35, 45], y: [-25, 25] } });
    }

    // signature lofted stylized large ears
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headOffset, [sgn * 0.15 * S, 0.06 * S, -0.04 * S], {
            role: 'ear_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-15, 15], z: [-12, 12] }
        });
        registerJoint(earPivot, { role: 'ear_wag', kind: 'skinned_bone' });
        const earPatch = makeCurvedPatch(0.48 * S, 0.58 * S, 0.016 * S, 1.4 / S, 0.8 / S, { segX: 6, segY: 5 });
        const earMesh = makeMesh(`ear_${side}`, earPatch, matSkin);
        earMesh.position.set(sgn * 0.22 * S, -0.06 * S, -0.12 * S);
        earMesh.rotation.set(0, sgn * Math.PI * 0.22, sgn * Math.PI * 0.04);
        earPivot.add(earMesh);
    }

    // heavy pillar legs
    const deg = Math.PI / 180;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 6 : -10;
        const lowerX = isFront ? -10 : 22;
        const ankleX = isFront ? -4 : -12;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.18;
        const totalDrop = (L.hipY + originY - 0.05 * S) / Math.max(0.6, cosSum);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matSkin, {
                digitigrade: true, upperLen: totalDrop * 0.42, lowerLen: totalDrop * 0.36, tarsusLen: totalDrop * 0.22,
                rTop: 0.16 * S, rJoint: 0.12 * S, rEnd: 0.098 * S, profile: 'round', isLeg: true,
                origin: [sgn * (sLeg.rx * 0.75), originY, zPos],
                restAngleXDeg: restX, lowerBendXDeg: lowerX, ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`, ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);
            const hoof = makeSculptedPawOrHoof(`foot_${prefix}${side}`, 'equine_hoof', { primary: matSkin, claw: matIvory }, { scale: S * 1.35 });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);
        }
    }

    // elephant tail (short terrestrial tail)
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matSkin, {
        scale: S, style: 'terrestrial', name: 'elephant_tail',
        points: [[0, 0, 0], [0, -0.22 * S, -0.06 * S], [0, -0.48 * S, -0.08 * S]],
        radii: [0.038 * S, 0.024 * S, 0.015 * S], boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-15, 20], y: [-25, 25] } });
    }

    // saddle & armor tiers
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    if (armorTier >= 1) {
        bodyPivot.add(markNamedPart(makeMesh('elephant_saddle_pad', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.38 * S, L.saddleZ + 0.38 * S, { thickness: 0.025 * S }), matLeather)));
    }
    if (armorTier >= 2) {
        const rugMesh = makeMesh('elephant_barding_rug', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.44 * S, L.saddleZ + 0.44 * S, { thickness: 0.012 * S, spanAngleDeg: 120, clearance: 0.016 * S }), matLeather);
        bodyPivot.add(rugMesh);
        const headShieldGeo = makeRoundedBox(0.24 * S, 0.16 * S, 0.28 * S, 0.02 * S, 1, 2.2);
        const headShield = makeMesh('elephant_head_armor', headShieldGeo, matArmor);
        headShield.position.set(0, 0.16 * S, L.headLen * 0.12);
        headOffset.add(headShield);
        headShieldGeo.dispose();
    }
    if (armorTier >= 3) {
        const towerGeo = makeRoundedBox(0.55 * S, 0.48 * S, 0.55 * S, 0.04 * S, 1, 2.3);
        const howdahTower = makeMesh('elephant_howdah_tower', towerGeo, matArmor);
        howdahTower.position.set(0, sMid.cy + 0.32 * S, L.saddleZ);
        bodyPivot.add(howdahTower);
        towerGeo.dispose();
    }

    // sockets and colliders
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.04 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.04 * S), sMid.cy + 0.08 * S, L.saddleZ + 0.08 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 25], z: [-12, 18] }
        });
        const iron = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.04 * S, 0.42 * S, 0.10 * S, 0.01 * S, 1, 2.6), matArmor);
        iron.position.set(0, -0.22 * S, 0);
        stPivot.add(iron);
        addSocket(`stirrup_${side}`, stPivot, [0, -0.42 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.12 * S, -0.05 * S, L.headLen * 0.52], [0, 0, 0], { accepts: ['reins_anchor'] });
    }

    addSocket('head_top', headOffset, [0, 0.22 * S, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', trunkRig.bones[trunkRig.bones.length - 1], [0, 0, 0], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_elephant_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.hipY - 0.10 * S).toFixed(4)),
            frontLegLength: Number((L.hipY - 0.10 * S).toFixed(4)),
            rearLegLength: Number((L.hipY - 0.10 * S).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.44 * S).toFixed(4))
        }
    });
}