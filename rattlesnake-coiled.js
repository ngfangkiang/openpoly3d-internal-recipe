// Asset: rattlesnake_coiled | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount | RigClass: quadruped_creature
// Description: A stylized, coiled rattlesnake (vinyl_chibi) with a springy segment-tail and rattle.

export const meta = {
    id: 'rattlesnake_coiled',
    name: 'Rattlesnake Coiled',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs'],
    sceneTags: ['rattlesnake', 'snake', 'reptile', 'desert', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 24, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'desert_sand', options: ['desert_sand', 'diamondback_green', 'obsidian_onyx'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilTightness: { type: 'number', group: 'proportion', default: 0.28, min: 0.24, max: 0.32, step: 0.02 },
        hasSpikes: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mojave Diamond', values: { colorway: 'desert_sand', accentColor: '', coilTightness: 0.28, hasSpikes: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Teacup Rattler', values: { colorway: 'desert_sand', accentColor: '', coilTightness: 0.24, hasSpikes: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Goliath Coiler', values: { colorway: 'diamondback_green', accentColor: '', coilTightness: 0.32, hasSpikes: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Bio-Luminescent', values: { colorway: 'obsidian_onyx', accentColor: '#00E5FF', coilTightness: 0.28, hasSpikes: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Spiked Viper', values: { colorway: 'diamondback_green', accentColor: '#FF9E2C', coilTightness: 0.30, hasSpikes: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arid_desert_rock', 'sandy_dune_plinth', 'wooden_desert_sign', 'loot_skull_pickup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        makeSkinnedTube, makeSmoothBlob, makeRoundedBox, snapToSurface,
        attachFacialMorphTargets, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions,
        finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['desert_sand', 'diamondback_green', 'obsidian_onyx'], 'desert_sand');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilTightness = clamp(options.coilTightness, 0.24, 0.32, 0.28);
    const hasSpikes = options.hasSpikes !== undefined ? Boolean(options.hasSpikes) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coilTightness, hasSpikes, nightMode, scale: S });

    const PALETTES = {
        desert_sand: { scales: '#D2A16B', belly: '#FFF6E5', diamond: '#8B5A2B', eyes: '#EE1111', glow: '#FF9E2C' },
        diamondback_green: { scales: '#5B7A5C', belly: '#EBF2EA', diamond: '#364F37', eyes: '#FFE500', glow: '#00E5FF' },
        obsidian_onyx: { scales: '#2E333B', belly: '#4A525D', diamond: '#1F232A', eyes: '#00E5FF', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.desert_sand;
    const eyesHex = resolveHex(accentColor, pal.eyes);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseRadius: coilTightness * S,
        craniumH: 0.14 * S,
        headLen: 0.16 * S,
        craniumW: 0.15 * S,
        totalH: 0.32 * S
    });

    const matScales = makeMat('mat_snake_scales', 'organic_skin', { color: pal.scales, roughness: 0.52, metalness: 0.04, microKind: 'scales', aoShadowTint: 'plum_vinyl', airbrushGradient: 0.08 });
    const matBelly = makeMat('mat_snake_belly', 'organic_skin', { color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.06 });
    const matPattern = makeMat('mat_snake_pattern', 'organic_skin', { color: pal.diamond, roughness: 0.50, metalness: 0.04, aoShadowTint: 'plum_vinyl' });
    const matEye = makeMat('mat_snake_eye', 'glass_clear', {
        color: eyesHex, roughness: 0.08, metalness: 0.15,
        emissive: eyesHex, emissiveIntensity: nightMode ? 1.25 : 0.15,
        dayEmissive: eyesHex, dayEmissiveIntensity: 0.15, nightEmissive: eyesHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const matPupil = makeMat('mat_snake_pupil', 'organic_skin', { color: '#0F1115', roughness: 0.12, metalness: 0.05 });
    const matSpikes = makeMat('mat_snake_spikes', 'organic_skin', { color: '#D4A24C', roughness: 0.32, metalness: 0.10 });
    const matRattle = makeMat('mat_snake_rattle', 'organic_skin', { color: '#E5C295', roughness: 0.62, metalness: 0.08, airbrushGradient: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.desert_sand;
        const eGlow = rHex(applied.accentColor, p.eyes);
        if (matByName.mat_snake_scales) matByName.mat_snake_scales.color.set(p.scales);
        if (matByName.mat_snake_belly) matByName.mat_snake_belly.color.set(p.belly);
        if (matByName.mat_snake_pattern) matByName.mat_snake_pattern.color.set(p.diamond);
        if (matByName.mat_snake_eye) {
            matByName.mat_snake_eye.color.set(eGlow);
            setDayEmissive(matByName.mat_snake_eye, eGlow, 0.15);
            setNightEmissive(matByName.mat_snake_eye, eGlow, 1.25);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-10, 10], y: [-25, 25], z: [-10, 10] }
    }));

    const coilPoints = [];
    const coilsCount = 2.2;
    const steps = 32;
    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const theta = t * Math.PI * 2 * coilsCount;
        const r = L.baseRadius * (1.0 - t * 0.45);
        const x = Math.sin(theta) * r;
        const z = Math.cos(theta) * r;
        const y = t * L.totalH * 0.85 + 0.03 * S;
        coilPoints.push([x, y, z]);
    }

    const coilRadii = [];
    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const rCoil = 0.042 * S * (1.1 - t * 0.4);
        coilRadii.push(rCoil);
    }

    const bodyRes = makeSkinnedTube('snake_body_tube', coilPoints, coilRadii, matScales, {
        boneCount: 12,
        bonePrefix: 'body_seg',
        parent: bodyPivot
    });

    for (const b of bodyRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'y', 'z'], limitsDeg: { x: [-8, 8], y: [-12, 12], z: [-8, 8] }
        });
    }

    const headAttachBone = bodyRes.bones[bodyRes.bones.length - 1];
    const headPivot = markNamedPart(makeBonePivot('head_pivot', headAttachBone, [0, 0.015 * S, 0.02 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-15, 15] }
    }));

    const headGeo = makeSmoothBlob(L.craniumH, {
        wSeg: 12, hSeg: 10, amp: 0.02,
        scaleX: L.craniumW / L.craniumH,
        scaleY: 0.85,
        scaleZ: L.headLen / L.craniumH
    });
    const headMesh = markNamedPart(makeMesh('snake_head', headGeo, matScales));
    headPivot.add(headMesh);
    headGeo.dispose();

    const snoutGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.6, scaleY: 0.72, scaleZ: 1.0 });
    const snoutMesh = makeMesh('snake_snout', snoutGeo, matScales);
    snapToSurface(snoutMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -8, normalOffset: -0.002 * S });
    snoutGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.02 * S, 0.01 * S], {
        role: 'jaw_hinge', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 35] }
    });
    const jawGeo = makeSmoothBlob(L.craniumH * 0.45, { wSeg: 10, hSeg: 8, amp: 0.01, scaleX: L.craniumW / L.craniumH * 0.9, scaleY: 0.45, scaleZ: L.headLen / L.craniumH * 0.8 });
    const jawMesh = makeMesh('snake_jaw', jawGeo, matScales);
    jawMesh.position.set(0, -0.01 * S, 0.01 * S);
    jawPivot.add(jawMesh);
    jawGeo.dispose();

    const rEye = 0.022 * S;
    const eyeGeo = new THREE.SphereGeometry(rEye, 10, 8);
    const pupilGeo = new THREE.BoxGeometry(rEye * 0.22, rEye * 1.35, rEye * 0.22);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeMesh = makeMesh(`snake_eye_${side}`, eyeGeo, matEye, false);
        eyeMesh.userData.aoReceiver = false;

        const pupil = makeMesh(`snake_pupil_${side}`, pupilGeo, matPupil, false);
        pupil.position.set(0, 0, rEye * 0.88);
        eyeMesh.add(pupil);

        snapToSurface(eyeMesh, headMesh, { parent: headPivot, azimuthDeg: sgn * 32, elevationDeg: 12, normalOffset: -rEye * 0.15 });
    }
    eyeGeo.dispose(); pupilGeo.dispose();

    const fangGeo = makeRoundedBox(0.006 * S, 0.022 * S, 0.008 * S, 0.002 * S, 2, 2);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const fang = makeMesh(`snake_fang_${side}`, fangGeo, matBelly, false);
        fang.position.set(sgn * 0.015 * S, -0.01 * S, L.headLen * 0.35);
        fang.rotation.x = -0.15;
        headPivot.add(fang);
    }
    fangGeo.dispose();

    const tongueJointPivot = makeBonePivot('tongue_pivot', jawPivot, [0, 0.005 * S, 0.02 * S], {
        role: 'accessory_gimbal', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-15, 15], y: [-20, 20] }
    });
    const tongueGeo = makeRoundedBox(0.012 * S, 0.003 * S, 0.046 * S, 0.001 * S, 2, 2);
    const tongueMesh = makeMesh('snake_tongue', tongueGeo, matEye, false);
    tongueMesh.position.set(0, 0, 0.02 * S);
    tongueJointPivot.add(tongueMesh);
    tongueGeo.dispose();

    if (hasSpikes) {
        const spikeGeo = makeSmoothBlob(0.014 * S, { wSeg: 6, hSeg: 6, amp: 0, scaleX: 0.32, scaleY: 1.0, scaleZ: 0.32 });
        for (let j = 1; j < bodyRes.bones.length - 2; j += 2) {
            const spikeL = makeMesh(`snake_spike_l_${j}`, spikeGeo, matSpikes, false);
            spikeL.position.set(0.018 * S, 0.012 * S, 0);
            spikeL.rotation.z = -0.45;
            bodyRes.bones[j].add(spikeL);

            const spikeR = makeMesh(`snake_spike_r_${j}`, spikeGeo, matSpikes, false);
            spikeR.position.set(-0.018 * S, 0.012 * S, 0);
            spikeR.rotation.z = 0.45;
            bodyRes.bones[j].add(spikeR);
        }
    }

    const tailAttachBone = bodyRes.bones[0];
    const rattlePivot = makeBonePivot('rattle_pivot', tailAttachBone, [0, -0.012 * S, -0.015 * S], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-45, 45], y: [-65, 65], z: [-45, 45] }
    });

    const segmentGeo1 = makeRoundedBox(0.024 * S, 0.022 * S, 0.014 * S, 0.004 * S, 2, 2);
    const segmentGeo2 = makeRoundedBox(0.019 * S, 0.017 * S, 0.012 * S, 0.003 * S, 2, 2);
    const segmentGeo3 = makeRoundedBox(0.014 * S, 0.012 * S, 0.010 * S, 0.002 * S, 2, 2);

    const rSeg1 = makeMesh('rattle_seg_1', segmentGeo1, matRattle, false);
    rSeg1.position.set(0, 0, -0.01 * S);
    rattlePivot.add(rSeg1);

    const rSeg2 = makeMesh('rattle_seg_2', segmentGeo2, matRattle, false);
    rSeg2.position.set(0, 0, -0.021 * S);
    rSeg1.add(rSeg2);

    const rSeg3 = makeMesh('rattle_seg_3', segmentGeo3, matRattle, false);
    rSeg3.position.set(0, 0, -0.03 * S);
    rSeg2.add(rSeg3);

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -0.022 * S, L.headLen * 0.46], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_snake_nest', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'y' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: 0.0,
            frontLegLength: 0.0,
            rearLegLength: 0.0,
            hipHeight: 0.0,
            axleSpan: 0.0
        }
    });
}