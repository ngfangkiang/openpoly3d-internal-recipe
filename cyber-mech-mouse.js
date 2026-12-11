// Asset: cyber_mech_mouse | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Description: A stylized cyberpunk mechanical mouse with robust G2 superelliptical plates, oversized glowing power-core collar, and an articulated segment-linked optical fiber tail.
// SSOT compliance: WebGPU-safe, stand-alone microkernel, zero raw geometries.

export const meta = {
    id: 'cyber_mech_mouse',
    name: 'Cyberpunk Mech-Mouse',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs', 'custom_decals'],
    sceneTags: ['cyberpunk', 'mech', 'mouse', 'vinyl_chibi', 'glowing'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neon_hacker', options: ['neon_hacker', 'carbon_tokyo', 'hazard_industrial'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 0.22, min: 0.19, max: 0.26, step: 0.01 },
        hasHeadVisor: { type: 'boolean', group: 'structure', default: true },
        hasDorsalFin: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Neon Hacker', values: { colorway: 'neon_hacker', accentColor: '', chassisLength: 0.22, hasHeadVisor: true, hasDorsalFin: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Micro Drone', values: { colorway: 'neon_hacker', accentColor: '', chassisLength: 0.19, hasHeadVisor: false, hasDorsalFin: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Mega Sentinel', values: { colorway: 'hazard_industrial', accentColor: '', chassisLength: 0.26, hasHeadVisor: true, hasDorsalFin: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Overclocked Glow', values: { colorway: 'carbon_tokyo', accentColor: '#00E5FF', chassisLength: 0.22, hasHeadVisor: true, hasDorsalFin: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hazard Interceptor', values: { colorway: 'hazard_industrial', accentColor: '#FF3B6B', chassisLength: 0.24, hasHeadVisor: true, hasDorsalFin: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'cyber_drone_recharger', 'scrap_circuit_heap', 'laser_barrier_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        makeSkinnedLimb, makeSkinnedTube, makeBeveledExtrude, makeTaperedTube,
        makeSmoothBlob, makeRoundedBox, snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neon_hacker', 'carbon_tokyo', 'hazard_industrial'], 'neon_hacker');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 0.19, 0.26, 0.22);
    const hasHeadVisor = options.hasHeadVisor !== undefined ? Boolean(options.hasHeadVisor) : true;
    const hasDorsalFin = options.hasDorsalFin !== undefined ? Boolean(options.hasDorsalFin) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasHeadVisor, hasDorsalFin, nightMode, scale: S });

    const PALETTES = {
        neon_hacker: { armor: '#3A414A', trim: '#525964', core: '#2F6FD6', metal: '#B8C4D0', glow: '#00E5FF' },
        carbon_tokyo: { armor: '#1A1D24', trim: '#C93B4B', core: '#C93B4B', metal: '#3A414A', glow: '#FF3B6B' },
        hazard_industrial: { armor: '#D4A24C', trim: '#2E333B', core: '#2E333B', metal: '#B8C4D0', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.neon_hacker;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, craniumH: 0.14 * S, headLen: 0.16 * S, craniumW: 0.16 * S,
        torsoLen: chassisLength * S, halfL: chassisLength * 0.5 * S,
        chestRx: 0.08 * S, chestRy: 0.075 * S,
        legLen: 0.08 * S, hipY: 0.11 * S,
        frontZ: chassisLength * 0.28 * S, rearZ: -chassisLength * 0.28 * S
    });

    // materials
    const matArmor = makeMat('mat_mech_armor', 'primary_surface', { color: pal.armor, roughness: 0.32, metalness: 0.08, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.08 });
    const matTrim = makeMat('mat_mech_trim', 'secondary_trim', { color: pal.trim, roughness: 0.42, metalness: 0.04, aoShadowTint: 'plum_vinyl' });
    const matMetal = makeMat('mat_mech_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, aoShadowTint: 'uniform' });
    const matInnerSkin = makeMat('mat_mech_skin', 'organic_skin', { color: '#FFF6E5', roughness: 0.45, metalness: 0.02 });
    
    const matGlow = makeMat('mat_mech_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.25,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    
    const matEye = makeMat('mat_mech_eye', 'glass_clear', { color: '#101216', roughness: 0.08, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neon_hacker;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mech_armor) matByName.mat_mech_armor.color.set(p.armor);
        if (matByName.mat_mech_trim) matByName.mat_mech_trim.color.set(p.trim);
        if (matByName.mat_mech_metal) matByName.mat_mech_metal.color.set(p.metal);
        if (matByName.mat_mech_glow) {
            matByName.mat_mech_glow.color.set(g);
            setDayEmissive(matByName.mat_mech_glow, g, 0.45);
            setNightEmissive(matByName.mat_mech_glow, g, 1.65);
        }
    });

    // root bone
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 12], y: [-25, 25], z: [-10, 10] }
    }));

    // torso design
    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.94, 0.96, 0.008 * S, { dorsalRidge: 0.005 * S, sternalKeel: 0, bellyFlat: 0.05 * S });
    const torsoMesh = markNamedPart(makeMesh('mech_torso', torsoSpec.makeTorsoGeo(), matArmor));
    bodyPivot.add(torsoMesh);

    // decorative siber shell panels
    const sMid = torsoSpec.evalAtZ(0);
    const panelGeo = makeCurvedPatch(sMid.rx * 1.25, L.torsoLen * 0.58, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.82 });
    const leftShield = makeMesh('mech_left_shield', panelGeo, matTrim);
    leftShield.position.set(sMid.rx * 0.88, sMid.cy, 0);
    leftShield.rotation.y = -Math.PI * 0.15;
    leftShield.rotation.x = Math.PI * 0.5;
    bodyPivot.add(leftShield);

    const rightShield = makeMesh('mech_right_shield', panelGeo, matTrim);
    rightShield.position.set(-sMid.rx * 0.88, sMid.cy, 0);
    rightShield.rotation.y = Math.PI * 0.15;
    rightShield.rotation.x = Math.PI * 0.5;
    bodyPivot.add(rightShield);
    panelGeo.dispose();

    // head assembly
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.85);
    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.35, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-15, 18], y: [-25, 25], z: [-10, 10] }
    });
    
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.04 * S, 0.02 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-18, 18], y: [-35, 35], z: [-15, 15] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.08, snoutProtrude: 0.12, faceFlatten: 0.15
    });
    const headMesh = markNamedPart(makeMesh('mech_head', headGeo, matArmor));
    headPivot.add(headMesh);
    headGeo.dispose();

    // eyes / optical sensors
    const rEye = 0.14 * L.craniumH;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(1.0, 1.1, 0.4);
    const glowCoreGeo = new THREE.SphereGeometry(rEye * 0.35, 8, 6);
    
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`mech_eye_${side}`, eyeGeo, matEye, false);
        const sensorGlow = makeMesh(`mech_eye_sensor_${side}`, glowCoreGeo, matGlow, false);
        sensorGlow.position.set(0, 0, rEye * 0.35);
        eyeM.add(sensorGlow);
        
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 24, elevationDeg: -2, normalOffset: -rEye * 0.15 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); glowCoreGeo.dispose();

    // electronic snout nose
    const snoutGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.1, scaleY: 0.8, scaleZ: 0.9 });
    const snoutMesh = makeMesh('mech_nose', snoutGeo, matMetal, false);
    snapToSurface(snoutMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -12, normalOffset: 0.001 * S });
    snoutGeo.dispose();

    // tactical visor
    if (hasHeadVisor) {
        const visorGeo = makeRoundedBox(L.craniumW * 1.15, L.craniumH * 0.48, L.craniumW * 0.28, 0.012 * S, 2, 2.0);
        const visorMesh = makeMesh('mech_head_visor', visorGeo, matGlow, false);
        visorMesh.position.set(0, 0.02 * S, L.headLen * 0.32);
        visorMesh.rotation.x = -Math.PI * 0.06;
        headPivot.add(visorMesh);
        visorGeo.dispose();
    }

    // mech bunny/mouse beveled ears
    const earGeo = makeBeveledExtrude([[-0.038 * S, 0], [0.038 * S, 0], [0, 0.12 * S]], 0.018 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.018 * S });
    const earCoreGeo = makeBeveledExtrude([[-0.018 * S, 0.01 * S], [0.018 * S, 0.01 * S], [0, 0.09 * S]], 0.008 * S, 0.002 * S, { axis: 'z' });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.062 * S, 0.062 * S, -0.005 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 15], z: [-20, 20] }
        });
        const tiltZ = side === 'l' ? 0.42 : -0.22;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.12, 0, tiltZ], [0, 0, 0], { isPreview: false });
        
        const earOuter = makeMesh(`mech_ear_outer_${side}`, earGeo, matArmor);
        const earInner = makeMesh(`mech_ear_inner_${side}`, earCoreGeo, matGlow, false);
        earInner.position.set(0, 0, 0.012 * S);
        earOuter.add(earInner);
        
        earOuter.position.set(0, -0.008 * S, 0);
        earOff.add(earOuter);
    }
    earGeo.dispose(); earCoreGeo.dispose();

    // dorsal cooling fin
    if (hasDorsalFin) {
        const finGeo = makeBeveledExtrude([[0, 0], [0.075 * S, 0.01 * S], [0.01 * S, 0.05 * S], [-0.02 * S, 0.035 * S]], 0.012 * S, 0.004 * S, { axis: 'x' });
        const dorsalFin = makeMesh('mech_dorsal_fin', finGeo, matTrim);
        dorsalFin.position.set(0, sMid.topY - 0.002 * S, -L.halfL * 0.2);
        bodyPivot.add(dorsalFin);
        finGeo.dispose();
    }

    // articulated power collar (with glowing matrix band)
    const collarPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        collarPts.push([Math.sin(a) * 0.078 * S, 0.036 * S - Math.cos(a) * 0.018 * S, L.halfL * 0.64 + Math.cos(a) * 0.068 * S]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.012 * S, 16, 8, { closed: true, profile: 'rect' });
    const collarMesh = makeMesh('mech_collar', collarGeo, matMetal);
    const collarGlow = makeMesh('mech_collar_glowing_core', makeTaperedTube(collarPts, 0.006 * S, 16, 8, { closed: true }), matGlow, false);
    collarMesh.add(collarGlow);
    bodyPivot.add(collarMesh);
    collarGeo.dispose();

    // mechanical limbs (with landing cylinder pads)
    const legPairLens = { f: L.legLen, r: L.legLen };
    const padGeo = makeRoundedBox(0.046 * S, 0.022 * S, 0.052 * S, 0.008 * S, 2, 2.0);

    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.38;
        const pairLegLen = Math.max(0.045 * S, L.hipY + originY - 0.018 * S);
        legPairLens[prefix] = pairLegLen;
        
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matMetal, {
                upperLen: pairLegLen * 0.52, lowerLen: pairLegLen * 0.48,
                rTop: 0.028 * S, rJoint: 0.022 * S, rEnd: 0.018 * S, chubbyFlare: -0.10, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.65), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            
            // landing cyber pad
            const pad = makeMesh(`mech_pad_${prefix}${side}`, padGeo, matArmor);
            pad.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.004 * S, leg.endLocalPos[2] + 0.008 * S);
            leg.lowerBone.add(pad);
        }
    }
    padGeo.dispose();

    // segmented fiber-optic tail
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.88);
    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.01 * S, -L.halfL * 0.85], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 25], y: [-35, 35] }
    });
    
    // high precision segmented skinned tube for the neon fiber-optic wire
    const tailRes = makeSkinnedTube('mech_tail_optic', [[0, 0, 0], [0, 0.045 * S, -0.06 * S], [0, 0.08 * S, -0.14 * S]], [0.018 * S, 0.014 * S, 0.008 * S], matGlow, { boneCount: 4, bonePrefix: 'tail', parent: tailPivot });
    const tailArmorRes = makeSkinnedTube('mech_tail_shroud', [[0, 0, 0], [0, 0.045 * S, -0.06 * S], [0, 0.08 * S, -0.14 * S]], [0.024 * S, 0.018 * S, 0.012 * S], matArmor, { boneCount: 4, bonePrefix: 'tail', parent: tailPivot });

    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 20], y: [-30, 30] } });
    }

    // sockets and colliders
    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('back_bay', bodyPivot, [0, sMid.topY, 0], [0, 0, 0], { accepts: ['backpack', 'equipment'] });
    addAutoCollider(animGroup, { name: 'col_mech_mouse', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((legPairLens.f + legPairLens.r) * 0.5).toFixed(4)),
            frontLegLength: Number(legPairLens.f.toFixed(4)),
            rearLegLength: Number(legPairLens.r.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4))
        }
    });
}