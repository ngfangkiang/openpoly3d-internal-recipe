// Asset: dinosaur_t_rex | Pack: dinosaur | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount | RigClass: quadruped_creature (Theropod/Dinosaur Mode)
// License: MIT | Designed for WebGL2 & WebGPU-safe rendering (Three.js r187+)

export const meta = {
    id: 'dinosaur_t_rex',
    name: 'Dinosaur T-Rex',
    pack: 'dinosaur',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['dinosaur', 'trex', 'theropod', 'creature', 'monster', 'beast'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'jungle_hunter', options: ['jungle_hunter', 'desert_stalker', 'volcanic_apex'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.58, min: 1.40, max: 1.76, step: 0.06 },
        hornOrCrestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.4, step: 0.1 },
        armorTier: { type: 'number', group: 'structure', default: 0, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.1, min: 0.9, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Jungle Hunter T-Rex', values: { colorway: 'jungle_hunter', accentColor: '', bodyLength: 1.58, hornOrCrestScale: 1.0, armorTier: 0, nightMode: false, scale: 1.1 } },
        compact_min: { label: 'Compact Juvi T-Rex', values: { colorway: 'desert_stalker', accentColor: '', bodyLength: 1.40, hornOrCrestScale: 0.7, armorTier: 0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Armored Tyrant Apex', values: { colorway: 'volcanic_apex', accentColor: '#FF3B6B', bodyLength: 1.76, hornOrCrestScale: 1.3, armorTier: 2, nightMode: false, scale: 1.3 } },
        night_or_state: { label: 'Spectral Ravager', values: { colorway: 'volcanic_apex', accentColor: '#00E5FF', bodyLength: 1.58, hornOrCrestScale: 1.1, armorTier: 1, nightMode: true, scale: 1.1 } },
        alt_silhouette: { label: 'Battle-Worn Gladiator', values: { colorway: 'jungle_hunter', accentColor: '#FF9E2C', bodyLength: 1.64, hornOrCrestScale: 1.0, armorTier: 3, nightMode: false, scale: 1.1 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'medieval_stable', 'dinosaur_howdah', 'volcanic_lava_fissure'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeRoundedBox,
        makeSkinnedLimb, makeSculptedPawOrHoof, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['jungle_hunter', 'desert_stalker', 'volcanic_apex'], 'jungle_hunter');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.40, 1.76, 1.58);
    const crestScale = clamp(options.hornOrCrestScale, 0.7, 1.4, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.3, 1.1);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornOrCrestScale: crestScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        jungle_hunter: { skin: '#3B5E34', underbelly: '#C2B680', striping: '#1A2917', armor: '#3A414A', energy: '#FF9E2C' },
        desert_stalker: { skin: '#C69B60', underbelly: '#EADEBE', striping: '#5E4121', armor: '#D4A24C', energy: '#FF3B6B' },
        volcanic_apex: { skin: '#2A2521', underbelly: '#75312C', striping: '#171311', armor: '#2E333B', energy: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.jungle_hunter;
    const energyHex = resolveHex(accentColor, pal.energy);

    const L = strictLayout({
        S, len: bodyLength * S, halfL: bodyLength * 0.5 * S,
        chestRx: 0.35 * S, chestRy: 0.40 * S, hipY: 0.92 * S,
        frontZ: bodyLength * 0.28 * S, rearZ: -bodyLength * 0.30 * S,
        headLen: 0.58 * S, neckH: 0.52 * S, neckFwd: 0.38 * S
    });

    // PBR Roughness & Metalness setup
    const matSkin = makeMat('mat_rex_skin', 'organic_skin', { color: pal.skin, roughness: 0.82, metalness: 0.04, microKind: 'scales' });
    const matBelly = makeMat('mat_rex_belly', 'organic_skin', { color: pal.underbelly, roughness: 0.78, metalness: 0.02 });
    const matTrim = makeMat('mat_rex_trim', 'secondary_trim', { color: pal.striping, roughness: 0.88, metalness: 0.02 });
    const matArmor = makeMat('mat_rex_armor', 'metal_hardware', { color: pal.armor, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.85 });
    const matEnergy = makeMat('mat_rex_energy', 'emissive_core', {
        color: energyHex, roughness: 0.15, metalness: 0.10,
        emissive: energyHex, emissiveIntensity: nightMode ? 1.5 : 0.1,
        dayEmissive: energyHex, dayEmissiveIntensity: 0.1, nightEmissive: energyHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.jungle_hunter;
        const e = rHex(applied.accentColor, p.energy);
        if (matByName.mat_rex_skin) matByName.mat_rex_skin.color.set(p.skin);
        if (matByName.mat_rex_belly) matByName.mat_rex_belly.color.set(p.underbelly);
        if (matByName.mat_rex_trim) matByName.mat_rex_trim.color.set(p.striping);
        if (matByName.mat_rex_armor) matByName.mat_rex_armor.color.set(p.armor);
        if (matByName.mat_rex_energy) {
            matByName.mat_rex_energy.color.set(e);
            setDayEmissive(matByName.mat_rex_energy, e, 0.1);
            setNightEmissive(matByName.mat_rex_energy, e, 1.5);
        }
    });

    // Torso Setup
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 15], y: [-25, 25], z: [-12, 12] }
    }));
    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.85, 0.98, 0.02 * S, { dorsalRidge: 0.07, sternalKeel: 0.08 });
    const torsoMesh = makeMesh('rex_torso', torsoSpec.makeTorsoGeo(), matSkin);
    bodyPivot.add(markNamedPart(torsoMesh));

    // Underbelly patch to satisfy countershading
    const bellyGeo = makeRoundedBox(L.len * 0.72, 0.02 * S, L.chestRx * 1.1, 0.01 * S, 2, 2.3);
    const bellyPatch = makeMesh('rex_belly_patch', bellyGeo, matBelly);
    bellyPatch.position.set(0, -L.chestRy * 0.95, 0);
    bodyPivot.add(bellyPatch);

    // Head Configuration (Theropod specific)
    const headSpec = {
        headProfile: 'theropod',
        headLen: L.headLen,
        craniumW: 0.28 * S,
        craniumH: 0.32 * S,
        snoutW: 0.16 * S,
        snoutH: 0.22 * S,
        snoutDrop: 0.06 * S,
        browRidge: 0.09 * S * crestScale
    };

    // Neck Setup
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matSkin, {
        scale: S, name: 'rex_neck', neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.18 * S, rMid: 0.14 * S, rTip: 0.11 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    }));

    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('rex_head', makeCreatureHeadLoft(headSpec), matSkin));
    headOffset.add(headMesh);

    // Facial features + articulated jaws
    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot,
        { skin: matSkin, primary: matSkin, trim: matTrim, nostril: matTrim },
        { faceHost: headOffset, archetypeRole: 'theropod', hasArticulatedJaw: true, browFierceness: 1.2 }
    );

    // Brow crest ornaments / Rugged scutes
    const crestGeo = makeRoundedBox(0.06 * S, 0.08 * S * crestScale, 0.15 * S, 0.015 * S, 1, 2.5);
    const leftCrest = makeMesh('rex_crest_l', crestGeo, matTrim);
    leftCrest.position.set(0.09 * S, 0.16 * S, L.headLen * 0.35);
    leftCrest.rotation.set(0.2, 0.1, -0.15);
    headOffset.add(leftCrest);

    const rightCrest = makeMesh('rex_crest_r', crestGeo.clone(), matTrim);
    rightCrest.position.set(-0.09 * S, 0.16 * S, L.headLen * 0.35);
    rightCrest.rotation.set(0.2, -0.1, 0.15);
    headOffset.add(rightCrest);

    // Tiny Vestigial Forelimbs
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const armPivot = mountPivotAtLocal(`arm_${side}_pivot`, bodyPivot, [sgn * 0.22 * S, 0.08 * S, L.frontZ * 0.95], {
            role: 'arm_swing', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-30, 45], y: [-15, 15] }
        });
        const armBase = makeMesh(`rex_arm_upper_${side}`, makeRoundedBox(0.04 * S, 0.14 * S, 0.04 * S, 0.01 * S, 1, 2.2), matSkin);
        armBase.position.set(0, -0.06 * S, 0.02 * S);
        armPivot.add(armBase);

        const lowerArm = makeMesh(`rex_arm_lower_${side}`, makeRoundedBox(0.03 * S, 0.10 * S, 0.03 * S, 0.008 * S, 1, 2.2), matSkin);
        lowerArm.position.set(0, -0.12 * S, 0.05 * S);
        lowerArm.rotation.x = -0.4;
        armBase.add(lowerArm);

        // Two sharp claws
        for (const clawI of [0, 1]) {
            const clawSgn = clawI === 0 ? 1 : -1;
            const claw = makeMesh(`rex_claw_${side}_${clawI}`, makeRoundedBox(0.012 * S, 0.04 * S, 0.02 * S, 0.003 * S, 1, 2.0), matTrim);
            claw.position.set(clawSgn * 0.012 * S, -0.06 * S, 0.04 * S);
            lowerArm.add(claw);
        }
    }

    // Hind Leg Kinematics (Powerful Theropod structure)
    const deg = Math.PI / 180;
    const restX = -18;
    const lowerX = 42;
    const ankleX = -24;
    const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
    const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
    const sLeg = torsoSpec.evalAtZ(L.rearZ);
    const originY = sLeg.cy - sLeg.ry * 0.22;
    const totalDrop = (L.hipY + originY - 0.08 * S) / Math.max(0.6, cosSum);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_r${side}`, matSkin, {
            digitigrade: true, upperLen: totalDrop * 0.42, lowerLen: totalDrop * 0.36, tarsusLen: totalDrop * 0.22,
            rTop: 0.16 * S, rJoint: 0.11 * S, rEnd: 0.075 * S, profile: 'anatomical_leg', isLeg: true,
            origin: [sgn * (sLeg.rx * 0.75), originY, L.rearZ],
            restAngleXDeg: restX, lowerBendXDeg: lowerX, ankleBendXDeg: ankleX,
            upperBoneName: `leg_rr_${side}_pivot`, lowerBoneName: `shin_rr_${side}_pivot`, ankleBoneName: `ankle_rr_${side}_pivot`,
            parent: bodyPivot
        });

        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

        const clawSpec = { primary: matSkin, claw: matTrim };
        const foot = makeSculptedPawOrHoof(`foot_rr_${side}`, 'dino_three_toe', clawSpec, { scale: S * 1.1 });
        foot.position.set(...leg.footLocalPos);
        foot.rotation.set(...leg.footWorldFlatRot);
        leg.ankleBone.add(foot);
    }

    // Heavy Tail Setup (Critical balancer)
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matSkin, {
        scale: S, style: 'terrestrial', name: 'rex_tail',
        points: [[0, 0, 0], [0, -0.06 * S, -0.32 * S], [0, -0.15 * S, -0.75 * S], [0, -0.22 * S, -1.18 * S]],
        radii: [0.18 * S, 0.14 * S, 0.09 * S, 0.045 * S], boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-12, 12], y: [-20, 20] } });
    }

    // Optional Sci-Fi / Battle Armor Assembly (armorTier 1–3)
    if (armorTier >= 1) {
        // Spine guard plates
        const armorPlateGeo = makeRoundedBox(0.12 * S, 0.04 * S, 0.22 * S, 0.01 * S, 1, 2.5);
        const spinePlate = makeMesh('rex_armor_spine', armorPlateGeo, matArmor);
        spinePlate.position.set(0, L.chestRy * 1.02, L.len * 0.1);
        bodyPivot.add(spinePlate);

        // Flank energy generators
        if (armorTier >= 2) {
            const shieldGenGeo = makeRoundedBox(0.06 * S, 0.18 * S, 0.18 * S, 0.01 * S, 1, 2.5);
            const genL = makeMesh('rex_shield_gen_l', shieldGenGeo, matArmor);
            genL.position.set(L.chestRx * 1.05, 0, L.frontZ * 0.5);
            genL.rotation.y = 0.15;
            bodyPivot.add(genL);

            const genR = makeMesh('rex_shield_gen_r', shieldGenGeo.clone(), matArmor);
            genR.position.set(-L.chestRx * 1.05, 0, L.frontZ * 0.5);
            genR.rotation.y = -0.15;
            bodyPivot.add(genR);

            // Energy core / Emissive vents on shield generators
            const ventGeo = makeRoundedBox(0.01 * S, 0.08 * S, 0.08 * S, 0.005 * S, 1, 2.2);
            const ventL = makeMesh('rex_vent_glow_l', ventGeo, matEnergy);
            ventL.position.set(0.032 * S, 0, 0);
            genL.add(ventL);

            const ventR = makeMesh('rex_vent_glow_r', ventGeo.clone(), matEnergy);
            ventR.position.set(-0.032 * S, 0, 0);
            genR.add(ventR);
        }
    }

    // Sockets setup for attachments & rider (Dinosaur Mount support)
    const seatPt = torsoSpec.evalSurfaceAt(0.02 * S, 0, 0.04 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, 0.16 * S, 0.05 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, -0.05 * S, L.headLen * 0.6], [0, 0, 0], { accepts: ['vfx_breath'] });
    }

    addAutoCollider(animGroup, { name: 'col_rex_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.hipY - 0.08 * S).toFixed(4)),
            frontLegLength: Number((L.hipY - 0.08 * S).toFixed(4)),
            rearLegLength: Number((L.hipY - 0.08 * S).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((L.chestRx * 2).toFixed(4))
        }
    });
}