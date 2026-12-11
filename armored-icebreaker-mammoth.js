// Asset: armored_icebreaker_mammoth | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount | RigClass: quadruped_creature | Shading: hybrid

export const meta = {
    id: 'armored_icebreaker_mammoth',
    name: 'Armored Icebreaker Mammoth',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['mount', 'mammoth', 'elephant', 'arctic', 'beast', 'quadruped', 'armored'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'frost_tundra', options: ['frost_tundra', 'glacier_plateau', 'volcanic_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.62, min: 1.44, max: 1.80, step: 0.06 },
        tuskScale: { type: 'number', group: 'proportion', default: 1.15, min: 0.90, max: 1.45, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.15, min: 0.95, max: 1.35, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tundra Behemoth', values: { colorway: 'frost_tundra', accentColor: '', bodyLength: 1.62, tuskScale: 1.15, armorTier: 2, nightMode: false, scale: 1.15 } },
        compact_min: { label: 'Young Woolly Mammoth', values: { colorway: 'frost_tundra', accentColor: '', bodyLength: 1.44, tuskScale: 0.90, armorTier: 0, nightMode: false, scale: 0.95 } },
        grand_max: { label: 'Imperial Icebreaker', values: { colorway: 'glacier_plateau', accentColor: '', bodyLength: 1.80, tuskScale: 1.45, armorTier: 3, nightMode: false, scale: 1.35 } },
        night_or_state: { label: 'Frostfire Behemoth', values: { colorway: 'volcanic_ash', accentColor: '#FF3B6B', bodyLength: 1.62, tuskScale: 1.20, armorTier: 2, nightMode: true, scale: 1.15 } },
        alt_silhouette: { label: 'Wandering Tundra Bull', values: { colorway: 'frost_tundra', accentColor: '#00E5FF', bodyLength: 1.68, tuskScale: 1.30, armorTier: 1, nightMode: false, scale: 1.15 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'medieval_stable', 'wooden_dungeon_crate', 'vfx_arctic_blizzard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeConformedHeadArmor, makeConformedSaddlePad,
        buildSaddleBedroll, makeSkinnedLimb, makeSculptedPawOrHoof, makeTaperedTube,
        makeRoundedBox, registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['frost_tundra', 'glacier_plateau', 'volcanic_ash'], 'frost_tundra');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.44, 1.80, 1.62);
    const tuskS = clamp(options.tuskScale, 0.90, 1.45, 1.15);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.95, 1.35, 1.15);

    setAppliedOptions({ colorway, accentColor, bodyLength, tuskScale: tuskS, armorTier, nightMode, scale: S });

    const PALETTES = {
        frost_tundra: { fur: '#54463D', skin: '#3A302B', leather: '#523E33', armor: '#8E99A8', gem: '#00E5FF' },
        glacier_plateau: { fur: '#E2ECF5', skin: '#5B6875', leather: '#2E3A47', armor: '#D4A24C', gem: '#FF9E2C' },
        volcanic_ash: { fur: '#282525', skin: '#191717', leather: '#381C1C', armor: '#3B3635', gem: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.frost_tundra;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S, len: bodyLength * S, halfL: bodyLength * 0.5 * S,
        chestRx: 0.38 * S, chestRy: 0.44 * S, hipY: 0.98 * S,
        frontZ: bodyLength * 0.30 * S, rearZ: -bodyLength * 0.30 * S,
        saddleZ: -0.04 * S, headLen: 0.52 * S, neckH: 0.48 * S, neckFwd: 0.28 * S
    });

    const matFur = makeMat('mat_mammoth_fur', 'organic_skin', { color: pal.fur, roughness: 0.92, metalness: 0.0, microKind: 'hide_wrinkle' });
    const matSkin = makeMat('mat_mammoth_skin', 'secondary_trim', { color: pal.skin, roughness: 0.74, metalness: 0.02, microKind: 'leather' });
    const matLeather = makeMat('mat_mammoth_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matArmor = makeMat('mat_mammoth_armor', 'metal_hardware', { color: pal.armor, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matGem = makeMat('mat_mammoth_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.15,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.25, nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matIvory = makeMat('mat_mammoth_ivory', 'stone_mineral', { color: '#EFECE1', roughness: 0.42, metalness: 0.05, microKind: 'horn_bone' });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.frost_tundra;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_mammoth_fur) matByName.mat_mammoth_fur.color.set(p.fur);
        if (matByName.mat_mammoth_skin) matByName.mat_mammoth_skin.color.set(p.skin);
        if (matByName.mat_mammoth_armor) matByName.mat_mammoth_armor.color.set(p.armor);
        if (matByName.mat_mammoth_gem) {
            matByName.mat_mammoth_gem.color.set(g);
            setDayEmissive(matByName.mat_mammoth_gem, g, 0.25);
            setNightEmissive(matByName.mat_mammoth_gem, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 15], y: [-25, 25], z: [-12, 12] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.92, 0.85, 0.06 * S, {
        proportionMode: 'chibi_steed', dorsalRidge: 0.14 * S, sternalKeel: 0.08 * S
    });
    bodyPivot.add(markNamedPart(makeMesh('mammoth_torso', torsoSpec.makeTorsoGeo(), matFur)));

    const headSpec = {
        headProfile: 'equine_horse', headLen: L.headLen,
        craniumW: 0.32 * S, craniumH: 0.38 * S,
        snoutW: 0.18 * S, snoutH: 0.22 * S, snoutDrop: 0.08 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matFur, {
        scale: S, name: 'mammoth_neck', neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.24 * S, rMid: 0.20 * S, rTip: 0.16 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    }));

    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('mammoth_head', makeCreatureHeadLoft(headSpec), matFur));
    headOffset.add(headMesh);

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matFur, trim: matSkin }, { faceHost: headOffset, archetypeRole: 'equine_horse' });

    const foreheadPlateGeo = makeRoundedBox(0.24 * S, 0.22 * S, 0.06 * S, 0.02 * S, 1, 2.3);
    const foreheadPlate = makeMesh('mammoth_forehead_plate', foreheadPlateGeo, matArmor);
    foreheadPlate.position.set(0, 0.22 * S, L.headLen * 0.25);
    foreheadPlate.rotation.x = 0.4;
    headOffset.add(foreheadPlate);
    foreheadPlateGeo.dispose();

    const tuskY = -0.06 * S;
    const tuskZ = L.headLen * 0.65;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tuskBase = mountPivotAtLocal(`tusk_${side}_pivot`, headOffset, [sgn * 0.16 * S, tuskY, tuskZ], {
            role: 'tusk_swing', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-10, 10], y: [-15, 15] }
        });
        const tuskPts = [
            [0, 0, 0],
            [sgn * 0.12 * S, -0.08 * S, 0.20 * S],
            [sgn * 0.35 * S, 0.25 * S, 0.52 * S],
            [sgn * 0.42 * S, 0.62 * S, 0.68 * S]
        ];
        const tuskRadii = [0.08 * S * tuskS, 0.06 * S * tuskS, 0.035 * S * tuskS, 0.005 * S * tuskS];
        const tuskGeo = makeTaperedTube(tuskPts, tuskRadii, 10, 8, { profile: 'round' });
        tuskBase.add(makeMesh(`tusk_ivory_${side}`, tuskGeo, matIvory));
    }

    const trunkBase = mountPivotAtLocal('trunk_pivot', headOffset, [0, -0.14 * S, L.headLen * 0.72], {
        role: 'trunk_curl', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-45, 15], y: [-30, 30] }
    });
    const trunkPts = [
        [0, 0, 0],
        [0, -0.18 * S, 0.05 * S],
        [0, -0.45 * S, 0.08 * S],
        [0, -0.72 * S, -0.02 * S],
        [0, -0.84 * S, -0.16 * S]
    ];
    const trunkRadii = [0.09 * S, 0.075 * S, 0.06 * S, 0.045 * S, 0.03 * S];
    const trunkGeo = makeTaperedTube(trunkPts, trunkRadii, 12, 8, { profile: 'round' });
    trunkBase.add(makeMesh('mammoth_trunk', trunkGeo, matSkin));

    const earY = 0.12 * S;
    const earZ = L.headLen * 0.10;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, headOffset, [sgn * 0.18 * S, earY, earZ], {
            role: 'ear_flap', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-15, 15], z: [-12, 12] }
        });
        const earBoxGeo = makeRoundedBox(0.04 * S, 0.32 * S, 0.24 * S, 0.02 * S, 1, 2.2);
        const earMesh = makeMesh(`ear_${side}`, earBoxGeo, matFur);
        earMesh.position.set(sgn * 0.06 * S, -0.08 * S, -0.08 * S);
        earMesh.rotation.y = sgn * -0.2;
        earPivot.add(earMesh);
        earBoxGeo.dispose();
    }

    const deg = Math.PI / 180;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 12 : -20;
        const lowerX = isFront ? -16 : 42;
        const ankleX = isFront ? -4 : -22;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.08 * S) / Math.max(0.6, cosSum);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matFur, {
                digitigrade: true, upperLen: totalDrop * 0.42, lowerLen: totalDrop * 0.36, tarsusLen: totalDrop * 0.22,
                rTop: 0.16 * S, rJoint: 0.11 * S, rEnd: 0.085 * S, profile: 'anatomical_leg', isLeg: true,
                origin: [sgn * (sLeg.rx * 0.74), originY, zPos],
                restAngleXDeg: restX, lowerBendXDeg: lowerX, ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`, ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);
            const footKind = isFront ? 'feline_paw' : 'equine_hoof';
            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, footKind, { primary: matFur, claw: matSkin }, { scale: S * 1.15 });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matFur, {
        scale: S, style: 'terrestrial', name: 'mammoth_tail',
        points: [[0, 0, 0], [0, -0.22 * S, -0.12 * S], [0, -0.54 * S, -0.14 * S]],
        radii: [0.05 * S, 0.04 * S, 0.02 * S], boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 20], y: [-30, 30] } });
    }

    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    if (armorTier >= 1) {
        bodyPivot.add(markNamedPart(makeMesh('mammoth_howdah_base', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.28 * S, L.saddleZ + 0.28 * S, { thickness: 0.035 * S }), matLeather)));
        buildSaddleBedroll('mammoth_bedroll_r', torsoSpec, { cloth: matFur, strap: matLeather, buckle: matArmor }, {
            scale: S, zCenter: L.saddleZ - 0.32 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });
    }

    if (armorTier >= 2) {
        const howdahSpec = { wBot: 0.52 * S, wTop: 0.58 * S, h: 0.42 * S, dBot: 0.62 * S, dTop: 0.68 * S, archH: 0.08 * S };
        const howdahGeo = makeRoundedBox(howdahSpec.wBot, howdahSpec.h, howdahSpec.dBot, 0.03 * S, 1, 2.2);
        const howdah = makeMesh('mammoth_howdah', howdahGeo, matArmor);
        howdah.position.set(0, sMid.cy + sMid.ry + 0.22 * S, L.saddleZ);
        bodyPivot.add(howdah);
        howdahGeo.dispose();
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.05 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.04 * S), sMid.cy + 0.05 * S, L.saddleZ + 0.08 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 30], z: [-10, 20] }
        });
        const iron = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.04 * S, 0.42 * S, 0.10 * S, 0.015 * S, 1, 2.5), matArmor);
        iron.position.set(0, -0.22 * S, 0);
        stPivot.add(iron);
        addSocket(`stirrup_${side}`, stPivot, [0, -0.42 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.12 * S, -0.05 * S, L.headLen * 0.68], [0, 0, 0], { accepts: ['reins_anchor'] });
    }

    addSocket('head_top', headOffset, [0, 0.24 * S, 0.08 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.12 * S, L.headLen * 0.78], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_mammoth_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.hipY - 0.12 * S).toFixed(4)),
            frontLegLength: Number((L.hipY - 0.12 * S).toFixed(4)),
            rearLegLength: Number((L.hipY - 0.12 * S).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.44 * S).toFixed(4))
        }
    });
}