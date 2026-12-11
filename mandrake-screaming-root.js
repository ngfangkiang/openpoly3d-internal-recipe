// Asset: mandrake_screaming_root | Pack: nature | OpenPoly3D V1.0 Recipe
// Description: A stylized, screaming Mandrake root companion with gnarled woody skin, root-vine limbs, and vibrant leaves.

export const meta = {
    id: 'mandrake_screaming_root',
    name: 'Screaming Mandrake Root',
    pack: 'nature',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['nature', 'mandrake', 'fantasy', 'plant', 'screamer', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gnarled_wood', options: ['gnarled_wood', 'swamp_moss', 'desert_tuber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rootGnarliness: { type: 'number', group: 'structure', default: 0.5, min: 0.2, max: 0.8, step: 0.1 },
        hasCrownLeaves: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Screaming Tuber', values: { colorway: 'gnarled_wood', accentColor: '', rootGnarliness: 0.5, hasCrownLeaves: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Baby Mandragora', values: { colorway: 'gnarled_wood', accentColor: '', rootGnarliness: 0.3, hasCrownLeaves: true, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Ancient Elder Mandrake', values: { colorway: 'desert_tuber', accentColor: '', rootGnarliness: 0.8, hasCrownLeaves: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Glowshroom Root', values: { colorway: 'swamp_moss', accentColor: '#00E5FF', rootGnarliness: 0.6, hasCrownLeaves: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Barren Bulb', values: { colorway: 'gnarled_wood', accentColor: '#FF9E2C', rootGnarliness: 0.4, hasCrownLeaves: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_mochi_shiba', 'forest_camp_lantern', 'wooden_garden_fence', 'food_bowl_kibble'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeSmoothBlob, makeRoundedBox,
        makeSkinnedLimb, makeSkinnedTube, makeBeveledExtrude, makeTaperedTube,
        snapToSurface, attachFacialMorphTargets, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gnarled_wood', 'swamp_moss', 'desert_tuber'], 'gnarled_wood');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rootGnarliness = clamp(options.rootGnarliness, 0.2, 0.8, 0.5);
    const hasCrownLeaves = options.hasCrownLeaves !== undefined ? Boolean(options.hasCrownLeaves) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, rootGnarliness, hasCrownLeaves, nightMode, scale: S });

    const PALETTES = {
        gnarled_wood: { skin: '#9C6B3F', eyes: '#1A1D24', leaves: '#2E6F40', glow: '#FF9E2C' },
        swamp_moss: { skin: '#5A6B4E', eyes: '#14181B', leaves: '#3FB950', glow: '#00E5FF' },
        desert_tuber: { skin: '#D2B48C', eyes: '#241E1A', leaves: '#B85D3B', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.gnarled_wood;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.22 * S,
        craniumW: 0.22 * S,
        headLen: 0.20 * S,
        torsoLen: 0.28 * S,
        halfL: 0.14 * S,
        chestRx: 0.11 * S,
        chestRy: 0.11 * S,
        legLen: 0.12 * S,
        hipY: 0.15 * S,
        frontZ: 0.08 * S,
        rearZ: -0.08 * S
    });

    const matSkin = makeMat('mat_mandrake_skin', 'organic_skin', {
        color: pal.skin,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'bark',
        aoShadowTint: 'plum_vinyl',
        airbrushGradient: 0.10
    });

    const matEye = makeMat('mat_mandrake_eye', 'glass_clear', {
        color: pal.eyes,
        roughness: 0.08,
        metalness: 0.12
    });

    const matInsideMouth = makeMat('mat_mandrake_inside', 'organic_skin', {
        color: '#4A2A20',
        roughness: 0.90,
        metalness: 0.0
    });

    const matLeaves = makeMat('mat_mandrake_leaves', 'primary_surface', {
        color: pal.leaves,
        roughness: 0.52,
        metalness: 0.03,
        aoBottom: 0.65
    });

    const matGlow = makeMat('mat_mandrake_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.15,
        metalness: 0.10,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.5 : 0.2,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.2,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gnarled_wood;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mandrake_skin) matByName.mat_mandrake_skin.color.set(p.skin);
        if (matByName.mat_mandrake_eye) matByName.mat_mandrake_eye.color.set(p.eyes);
        if (matByName.mat_mandrake_leaves) matByName.mat_mandrake_leaves.color.set(p.leaves);
        if (matByName.mat_mandrake_glow) {
            matByName.mat_mandrake_glow.color.set(g);
            setDayEmissive(matByName.mat_mandrake_glow, g, 0.2);
            setNightEmissive(matByName.mat_mandrake_glow, g, 1.5);
        }
    });

    // 1. Root Trunk (Body and Root Fibers)
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 15], y: [-25, 25], z: [-12, 12] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.95, 0.95, 0.02 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.05
    });
    bodyPivot.add(markNamedPart(makeMesh('mandrake_torso', torsoSpec.makeTorsoGeo(), matSkin)));

    // Sculpt some organic gnarled vertical root ridges along the body
    for (let i = 0; i < 4; i++) {
        const angle = (i / 4) * Math.PI * 2 + 0.5;
        const ridgePts = [];
        for (let j = 0; j < 5; j++) {
            const zVal = -L.halfL + (j / 4) * L.torsoLen;
            const sf = torsoSpec.evalSurfaceFrameAt(zVal, angle, 0.005 * S);
            ridgePts.push(sf.pos);
        }
        const ridgeGeo = makeTaperedTube(ridgePts, [0.004 * S, 0.012 * S, 0.014 * S, 0.012 * S, 0.004 * S], 8, 4, { profile: 'round' });
        bodyPivot.add(makeMesh(`mandrake_ridge_${i}`, ridgeGeo, matSkin));
        ridgeGeo.dispose();
    }

    // 2. Neck and Head
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.8);
    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.5, L.halfL * 0.7], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-15, 15], y: [-25, 25], z: [-10, 10] }
    });

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.05 * S, 0.02 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-15, 15] }
    }));

    // Generate root head blob
    const headGeo = makeSmoothBlob(L.craniumW, { wSeg: 16, hSeg: 12, amp: 0.025 * rootGnarliness * S, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0 });
    const headMesh = markNamedPart(makeMesh('mandrake_head', headGeo, matSkin));
    headPivot.add(headMesh);
    headGeo.dispose();

    // 3. The Screaming Mouth Cavity
    const mouthPivot = makeBonePivot('mouth_pivot', headPivot, [0, -0.04 * S, L.headLen * 0.42], {
        role: 'jaw_pivot', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-10, 35] }
    });

    // Deep hollow screaming cavity mesh
    const mouthHollowGeo = makeSmoothBlob(0.048 * S, { wSeg: 12, hSeg: 10, scaleX: 0.85, scaleY: 1.4, scaleZ: 1.1 });
    const mouthCavityMesh = makeMesh('mandrake_screaming_mouth', mouthHollowGeo, matInsideMouth, false);
    mouthCavityMesh.position.set(0, -0.03 * S, 0);
    mouthPivot.add(mouthCavityMesh);
    mouthHollowGeo.dispose();

    // Glow core inside mouth
    const glowCore = makeMesh('mandrake_mouth_glow', new THREE.SphereGeometry(0.02 * S, 8, 8), matGlow, false);
    glowCore.position.set(0, -0.02 * S, -0.01 * S);
    mouthCavityMesh.add(glowCore);

    // 4. Eyes & Facial Features
    const rEye = 0.025 * S;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(1.0, 1.1, 0.5);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`mandrake_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;

        // Small glowing pupil / catchlight
        const cl = makeMesh(`mandrake_pupil_${side}`, new THREE.SphereGeometry(rEye * 0.3, 6, 6), matGlow, false);
        cl.position.set(-sgn * rEye * 0.2, rEye * 0.2, rEye * 0.45);
        eyeM.add(cl);

        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 24, elevationDeg: 8, normalOffset: -rEye * 0.15 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose();

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH,
        isPet: true,
        channels: ['mouth_open', 'angry', 'surprised'],
        syncMeshes: [
            { mesh: eyeMeshes.l, partRole: 'eye_iris' },
            { mesh: eyeMeshes.r, partRole: 'eye_iris' },
            { mesh: mouthCavityMesh, partRole: 'oral_cavity' }
        ]
    });

    // 5. Crown Foliage Leaves (Sprouting out of Head Top)
    if (hasCrownLeaves) {
        const leafGeo = makeBeveledExtrude([
            [0, 0],
            [0.025 * S, 0.08 * S],
            [0, 0.16 * S],
            [-0.025 * S, 0.08 * S]
        ], 0.008 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.01 * S });

        for (let i = 0; i < 5; i++) {
            const angle = (i / 5) * Math.PI * 2;
            const leafPivot = makeBonePivot(`leaf_${i}_pivot`, headPivot, [0, L.craniumH * 0.44, 0], {
                role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 15], z: [-15, 15] }
            });
            const leafOff = makeBoneOffset(leafPivot, `leaf_${i}_off`, [0, angle, 0.25], [0, 0, 0]);
            const leaf = makeMesh(`mandrake_leaf_${i}`, leafGeo, matLeaves);
            leaf.position.set(0, 0.01 * S, 0.015 * S);
            leafOff.add(leaf);
        }
        leafGeo.dispose();
    }

    // 6. Gnarly Root Legs (Biped-like legs)
    const legPairLens = { f: L.legLen, r: L.legLen };
    const rootPawGeo = makeRoundedBox(0.045 * S, 0.024 * S, 0.05 * S, 0.01 * S, 2, 2.0);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sLeg = torsoSpec.evalAtZ(L.rearZ);
        const originY = sLeg.cy - sLeg.ry * 0.45;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.02 * S);
        legPairLens.r = pairLegLen;

        const leg = makeSkinnedLimb(`leg_r${side}`, matSkin, {
            upperLen: pairLegLen * 0.52, lowerLen: pairLegLen * 0.48,
            rTop: 0.028 * S, rJoint: 0.022 * S, rEnd: 0.018 * S, chubbyFlare: 0.15, isLeg: true,
            origin: [sgn * (sLeg.rx * 0.65), originY, L.rearZ],
            upperBoneName: `leg_r${side}_pivot`, lowerBoneName: `shin_r${side}_pivot`,
            parent: bodyPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        // Clumpy root claws / paws
        const foot = makeMesh(`mandrake_root_foot_${side}`, rootPawGeo, matSkin);
        foot.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.006 * S, leg.endLocalPos[2] + 0.008 * S);
        leg.lowerBone.add(foot);
    }
    rootPawGeo.dispose();

    // 7. Root Arm Vine-Feelers
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sArm = torsoSpec.evalAtZ(L.frontZ);
        const armPivot = makeBonePivot(`arm_${side}_pivot`, bodyPivot, [sgn * sArm.rx, sArm.cy, L.frontZ], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 20], z: [-30, 30] }
        });

        // Curly skinned root vine representation
        const armTube = makeSkinnedTube(`mandrake_arm_${side}`, [
            [0, 0, 0],
            [sgn * 0.04 * S, -0.03 * S, 0.03 * S],
            [sgn * 0.08 * S, -0.08 * S, 0.06 * S]
        ], [0.018 * S, 0.014 * S, 0.008 * S], matSkin, { boneCount: 3, bonePrefix: `arm_${side}_b`, parent: armPivot });

        for (const b of armTube.bones) {
            registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 20], y: [-20, 20] } });
        }
    }

    // Standard sockets and colliders
    addSocket('head_top', headPivot, [0, L.craniumH * 0.44, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('screaming_sound_fx', mouthPivot, [0, -0.04 * S, L.headLen * 0.45], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_mandrake_body', type: 'capsule', parentNode: animGroup, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((legPairLens.r).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4))
        }
    });
}