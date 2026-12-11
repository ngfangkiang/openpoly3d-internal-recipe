// Asset: companion_robot | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Kawaii vinyl-chibi quadruped companion robot with glossy digital eyes, articulated sensor ears,
// optional dorsal telemetry backpack, glowing energy core, and synced glTF 2.0 facial morphs.

export const meta = {
    id: 'companion_robot',
    name: 'Companion Robot',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs', 'night_light'],
    sceneTags: ['robot', 'companion', 'pet', 'cyber', 'kawaii', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ceramic_white', options: ['ceramic_white', 'mint_pastel', 'stealth_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.26, min: 0.23, max: 0.30, step: 0.01 },
        earStyle: { type: 'select', group: 'structure', default: 'sensor_lop', options: ['sensor_lop', 'radar_perk', 'twin_antenna'] },
        hasBackpack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Studio Bot',
            values: { colorway: 'ceramic_white', accentColor: '', bodyLength: 0.26, earStyle: 'sensor_lop', hasBackpack: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Mini',
            values: { colorway: 'mint_pastel', accentColor: '', bodyLength: 0.23, earStyle: 'twin_antenna', hasBackpack: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Rover',
            values: { colorway: 'stealth_slate', accentColor: '#FF9E2C', bodyLength: 0.30, earStyle: 'radar_perk', hasBackpack: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Patrol',
            values: { colorway: 'stealth_slate', accentColor: '#00E5FF', bodyLength: 0.27, earStyle: 'sensor_lop', hasBackpack: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Sleek Scout',
            values: { colorway: 'mint_pastel', accentColor: '#FF3B6B', bodyLength: 0.28, earStyle: 'radar_perk', hasBackpack: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['robot_charging_dock', 'cyber_pet_ball', 'holo_food_bowl', 'smart_pet_bed'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        makeConformedSaddlePad, makeSkinnedLimb, makeSkinnedTube,
        makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeRoundedBox,
        makeRecessedPanel, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        attachFacialMorphTargets, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ceramic_white', 'mint_pastel', 'stealth_slate'], 'ceramic_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.23, 0.30, 0.26);
    const earStyle = pick(options.earStyle, ['sensor_lop', 'radar_perk', 'twin_antenna'], 'sensor_lop');
    const hasBackpack = options.hasBackpack !== undefined ? Boolean(options.hasBackpack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, earStyle, hasBackpack, nightMode, scale: S });

    const PALETTES = {
        ceramic_white: { shell: '#EEF4FA', trim: '#CBD5E1', metal: '#94A3B8', rubber: '#333A45', collar: '#2F6FD6', glow: '#00E5FF' },
        mint_pastel: { shell: '#B8E8D8', trim: '#FFF6E5', metal: '#D4A24C', rubber: '#3A414A', collar: '#FF6B6B', glow: '#FF9E2C' },
        stealth_slate: { shell: '#47505E', trim: '#2E343E', metal: '#B8C4D0', rubber: '#22262E', collar: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ceramic_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        craniumH: 0.20 * S,
        headLen: 0.205 * S,
        craniumW: 0.232 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.096 * S,
        chestRy: 0.092 * S,
        legLen: 0.105 * S,
        hipY: 0.146 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        rEye: 0.028 * S,
        rHub: 0.018 * S,
        rTag: 0.021 * S,
        rTailTip: 0.022 * S
    });

    const matShell = makeMat('mat_bot_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.42, metalness: 0.06, aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matTrim = makeMat('mat_bot_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.58, metalness: 0.06, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_bot_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matRubber = makeMat('mat_bot_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matCollar = makeMat('mat_bot_collar', 'cloth_accent', {
        color: pal.collar, roughness: 0.72, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matEye = makeMat('mat_bot_eye', 'glass_clear', {
        color: '#141820', roughness: 0.08, metalness: 0.14
    });
    const matCatchlight = makeMat('mat_bot_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matBlush = makeMat('mat_bot_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.48, metalness: 0.0,
        emissive: '#FF8A80', emissiveIntensity: nightMode ? 0.55 : 0.12,
        dayEmissive: '#FF8A80', dayEmissiveIntensity: 0.12, nightEmissive: '#FF8A80', nightEmissiveIntensity: 0.55
    });
    const matGlow = makeMat('mat_bot_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.25,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matDial = makeCanvasDecal('mat_bot_dial', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#181E28';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.76, -Math.PI * 0.85, Math.PI * 0.45);
        ctx.stroke();
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.76, Math.PI * 0.52, Math.PI * 1.08);
        ctx.stroke();
        ctx.fillStyle = '#E2E8F0';
        ctx.font = `bold ${Math.round(w * 0.24)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('98%', cx, cy - h * 0.02, w * 0.62);
        ctx.fillStyle = glowHex;
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.fillText('PWR', cx, cy + h * 0.22, w * 0.50);
    }, {
        size: 256, clipCircle: true, roughness: 0.16, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ceramic_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bot_shell) matByName.mat_bot_shell.color.set(p.shell);
        if (matByName.mat_bot_trim) matByName.mat_bot_trim.color.set(p.trim);
        if (matByName.mat_bot_metal) matByName.mat_bot_metal.color.set(p.metal);
        if (matByName.mat_bot_rubber) matByName.mat_bot_rubber.color.set(p.rubber);
        if (matByName.mat_bot_collar) matByName.mat_bot_collar.color.set(p.collar);
        if (matByName.mat_bot_glow) {
            matByName.mat_bot_glow.color.set(g);
            setDayEmissive(matByName.mat_bot_glow, g, 0.35);
            setNightEmissive(matByName.mat_bot_glow, g, 1.45);
        }
        if (matByName.mat_bot_dial) {
            setDayEmissive(matByName.mat_bot_dial, g, 0.22);
            setNightEmissive(matByName.mat_bot_dial, g, 1.15);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 0.98, 0.014 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoMesh = markNamedPart(makeMesh('bot_torso', torsoSpec.makeTorsoGeo(), matShell));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.torsoLen * 0.62, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.85 });
    const bellyPatch = makeMesh('bot_belly_plate', bellyGeo, matTrim);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const saddleGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.56, L.halfL * 0.44, {
        thickness: 0.0028 * S, clearance: -0.0004 * S, spanAngleDeg: 106
    });
    bodyPivot.add(makeMesh('bot_dorsal_panel', saddleGeo, matTrim));
    saddleGeo.dispose();

    const sRearMid = torsoSpec.evalAtZ(-L.halfL * 0.62);
    const rearVentGeo = makeRecessedPanel(0.064 * S, 0.036 * S, 0.022 * S, 0.008 * S, 0.008 * S, 0.004 * S, { upAxis: '-z' });
    const rearVent = makeMesh('bot_rear_vent', rearVentGeo, matMetal);
    rearVent.position.set(0, sRearMid.cy + sRearMid.ry * 0.36, -L.halfL * 0.72);
    bodyPivot.add(rearVent);
    rearVentGeo.dispose();

    const chargeRingGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.012 * S, 12);
    const chargeRing = makeMesh('bot_charge_port', chargeRingGeo, matMetal);
    chargeRing.position.set(0, sMid.topY - 0.003 * S, -L.halfL * 0.46);
    bodyPivot.add(chargeRing);
    chargeRingGeo.dispose();

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.85);
    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.48, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.06 * S, 0.03 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.10, snoutProtrude: 0.08, faceFlatten: 0.12
    });
    const headMesh = markNamedPart(makeMesh('bot_head', headGeo, matShell));
    headPivot.add(headMesh);
    headGeo.dispose();

    const eyeGeo = new THREE.SphereGeometry(L.rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const irisRingGeo = new THREE.TorusGeometry(L.rEye * 0.62, L.rEye * 0.11, 8, 16);
    const clBigGeo = new THREE.SphereGeometry(L.rEye * 0.25, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(L.rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`bot_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const irisRing = makeMesh(`bot_eye_iris_${side}`, irisRingGeo, matGlow, false);
        irisRing.position.set(0, 0, L.rEye * 0.44);
        const clA = makeMesh(`bot_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-L.rEye * 0.24, L.rEye * 0.28, L.rEye * 0.46);
        const clB = makeMesh(`bot_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(L.rEye * 0.24, -L.rEye * 0.22, L.rEye * 0.46);
        eyeM.add(irisRing, clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -L.rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose();
    irisRingGeo.dispose();
    clBigGeo.dispose();
    clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.30, scaleY: 0.80, scaleZ: 0.72 });
    const noseMesh = makeMesh('bot_nose_sensor', noseGeo, matEye, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.15, scaleY: 0.86, scaleZ: 0.72 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`bot_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matTrim);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.38, scaleY: 0.68, scaleZ: 0.34 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`bot_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 40, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    const browSensorGeo = makeRoundedBox(0.032 * S, 0.011 * S, 0.010 * S, 0.004 * S, 2, 2.2);
    const browSensor = makeMesh('bot_forehead_led', browSensorGeo, matGlow, false);
    snapToSurface(browSensor, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: 26, normalOffset: -0.002 * S });
    browSensorGeo.dispose();

    const hubGeo = new THREE.CylinderGeometry(L.rHub, L.rHub * 1.08, 0.014 * S, 12);
    hubGeo.rotateX(Math.PI * 0.5);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hub = makeMesh(`bot_temple_hub_${side}`, hubGeo, matMetal);
        snapToSurface(hub, headMesh, { parent: headPivot, azimuthDeg: sgn * 84, elevationDeg: -2, normalOffset: -0.003 * S });
    }
    hubGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.044 * S, L.headLen * 0.32], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 22] }
    });
    const chinGeo = makeRoundedBox(0.042 * S, 0.014 * S, 0.022 * S, 0.005 * S, 2, 2.2);
    const chinSpeaker = makeMesh('bot_chin_speaker', chinGeo, matMetal);
    chinSpeaker.position.set(0, -0.006 * S, 0.012 * S);
    jawPivot.add(chinSpeaker);
    chinGeo.dispose();

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH, isPet: true,
        syncMeshes: [
            { mesh: eyeMeshes.l, partRole: 'eye_iris' },
            { mesh: eyeMeshes.r, partRole: 'eye_iris' },
            { mesh: noseMesh, partRole: 'nose' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' }
        ]
    });

    const lopEarGeo = makeBeveledExtrude([[-0.036 * S, 0], [0.036 * S, 0], [0.024 * S, 0.094 * S], [-0.024 * S, 0.094 * S]], 0.024 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.016 * S });
    const lopPadGeo = makeRoundedBox(0.034 * S, 0.056 * S, 0.008 * S, 0.004 * S, 2, 2.2);
    const perkEarGeo = makeBeveledExtrude([[-0.038 * S, 0], [0.038 * S, 0], [0, 0.102 * S]], 0.022 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.015 * S });
    const perkDishGeo = makeBeveledExtrude([[-0.022 * S, 0.012 * S], [0.022 * S, 0.012 * S], [0, 0.072 * S]], 0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.008 * S });
    const antBaseGeo = new THREE.CylinderGeometry(0.020 * S, 0.026 * S, 0.024 * S, 10);
    const antWhipGeo = makeTaperedTube([[0, 0, 0], [0, 0.052 * S, -0.008 * S], [0, 0.092 * S, -0.014 * S]], [0.008 * S, 0.006 * S, 0.005 * S], 10, 8);
    const earLedGeo = new THREE.SphereGeometry(0.010 * S, 8, 8);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.070 * S, 0.066 * S, 0.006 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-22, 22], z: [-28, 28] }
        });
        const tiltZ = side === 'l' ? 0.34 : -0.16;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.06, 0, tiltZ], [0, 0, 0], { isPreview: false });

        if (earStyle === 'sensor_lop') {
            const earM = makeMesh(`bot_ear_${side}`, lopEarGeo, matShell);
            earM.position.set(0, -0.012 * S, 0);
            const padM = makeMesh(`bot_ear_pad_${side}`, lopPadGeo, matTrim);
            padM.position.set(0, 0.036 * S, 0.012 * S);
            const ledM = makeMesh(`bot_ear_led_${side}`, earLedGeo, matGlow, false);
            ledM.position.set(0, 0.082 * S, 0.002 * S);
            earOff.add(earM, padM, ledM);
        } else if (earStyle === 'radar_perk') {
            const earM = makeMesh(`bot_ear_${side}`, perkEarGeo, matShell);
            earM.position.set(0, -0.012 * S, 0);
            const dishM = makeMesh(`bot_ear_dish_${side}`, perkDishGeo, matMetal);
            dishM.position.set(0, -0.004 * S, 0.011 * S);
            const ledM = makeMesh(`bot_ear_led_${side}`, earLedGeo, matGlow, false);
            ledM.position.set(0, 0.088 * S, 0.002 * S);
            earOff.add(earM, dishM, ledM);
        } else {
            const baseM = makeMesh(`bot_ear_base_${side}`, antBaseGeo, matMetal);
            baseM.position.set(0, 0.002 * S, 0);
            const whipM = makeMesh(`bot_ear_whip_${side}`, antWhipGeo, matTrim);
            whipM.position.set(0, 0.008 * S, 0);
            const tipM = makeMesh(`bot_ear_bulb_${side}`, earLedGeo, matGlow, false);
            tipM.position.set(0, 0.100 * S, -0.014 * S);
            earOff.add(baseM, whipM, tipM);
        }
    }
    lopEarGeo.dispose();
    lopPadGeo.dispose();
    perkEarGeo.dispose();
    perkDishGeo.dispose();
    antBaseGeo.dispose();
    antWhipGeo.dispose();
    earLedGeo.dispose();

    const collarPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        collarPts.push([Math.sin(a) * 0.084 * S, 0.040 * S - Math.cos(a) * 0.020 * S, L.halfL * 0.65 + Math.cos(a) * 0.072 * S]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.014 * S, 16, 8, { closed: true, profile: 'strap' });
    bodyPivot.add(makeMesh('bot_collar_strap', collarGeo, matCollar));
    collarGeo.dispose();

    const corePivot = markNamedPart(makeBonePivot('core_pivot', bodyPivot, [0.016 * S, 0.006 * S, L.halfL * 0.65 + 0.082 * S], {
        role: 'energy_core', kind: 'skinned_bone', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    }));
    const tagBezelGeo = new THREE.CylinderGeometry(L.rTag, L.rTag, 0.012 * S, 12);
    tagBezelGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('bot_tag_bezel', tagBezelGeo, matMetal));
    tagBezelGeo.dispose();

    const tagCoreGeo = new THREE.SphereGeometry(L.rTag * 0.64, 10, 8);
    tagCoreGeo.scale(1, 1, 0.62);
    const tagCore = makeMesh('bot_tag_core', tagCoreGeo, matGlow, false);
    tagCore.position.set(0, 0, 0.004 * S);
    corePivot.add(tagCore);
    tagCoreGeo.dispose();

    if (hasBackpack) {
        const packGeo = makeRoundedBox(0.128 * S, 0.056 * S, 0.132 * S, 0.016 * S, 2, 2.35);
        const packMesh = markNamedPart(makeMesh('bot_backpack', packGeo, matShell));
        packMesh.position.set(0, sMid.topY + 0.012 * S, -0.010 * S);
        bodyPivot.add(packMesh);
        packGeo.dispose();

        const louverGeo = makeRecessedPanel(0.076 * S, 0.032 * S, 0.014 * S, 0.008 * S, 0.006 * S, 0.003 * S, { upAxis: '-z' });
        const louverMesh = makeMesh('bot_pack_louver', louverGeo, matMetal);
        louverMesh.position.set(0, sMid.topY + 0.012 * S, -0.072 * S);
        bodyPivot.add(louverMesh);
        louverGeo.dispose();

        const dialBezelGeo = new THREE.CylinderGeometry(0.034 * S, 0.037 * S, 0.010 * S, 16);
        const dialBezel = makeMesh('bot_pack_dial_bezel', dialBezelGeo, matMetal);
        dialBezel.position.set(0, sMid.topY + 0.039 * S, -0.008 * S);
        bodyPivot.add(dialBezel);
        dialBezelGeo.dispose();

        mountSurfaceDecal('bot_pack_dial_decal', dialBezel, matDial, [0.058 * S, 0.058 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: bodyPivot
        });

        const strapGeo = makeRoundedBox(0.018 * S, 0.068 * S, 0.022 * S, 0.005 * S, 2, 2.1);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const strap = makeMesh(`bot_pack_strap_${side}`, strapGeo, matCollar);
            strap.position.set(sgn * 0.062 * S, sMid.topY - 0.004 * S, -0.010 * S);
            strap.rotation.z = sgn * 0.28;
            bodyPivot.add(strap);
        }
        strapGeo.dispose();

        const mastGeo = makeTaperedTube([[0, 0, 0], [-0.006 * S, 0.044 * S, -0.008 * S], [-0.010 * S, 0.082 * S, -0.012 * S]], [0.006 * S, 0.0045 * S, 0.0035 * S], 8, 8);
        const mast = makeMesh('bot_pack_antenna', mastGeo, matMetal);
        mast.position.set(-0.044 * S, sMid.topY + 0.032 * S, -0.042 * S);
        bodyPivot.add(mast);
        mastGeo.dispose();

        const mastTipGeo = new THREE.SphereGeometry(0.009 * S, 8, 8);
        const mastTip = makeMesh('bot_pack_antenna_led', mastTipGeo, matGlow, false);
        mastTip.position.set(-0.054 * S, sMid.topY + 0.114 * S, -0.054 * S);
        bodyPivot.add(mastTip);
        mastTipGeo.dispose();
    }

    const pawGeo = makeRoundedBox(0.056 * S, 0.032 * S, 0.064 * S, 0.014 * S, 2, 2.25);
    const toeCapGeo = makeRoundedBox(0.046 * S, 0.016 * S, 0.030 * S, 0.007 * S, 2, 2.2);
    const jointRingGeo = new THREE.CylinderGeometry(0.030 * S, 0.030 * S, 0.014 * S, 12);
    const legPairLens = { f: L.legLen, r: L.legLen };

    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.024 * S);
        legPairLens[prefix] = pairLegLen;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matShell, {
                upperLen: pairLegLen * 0.55,
                lowerLen: pairLegLen * 0.45,
                rTop: 0.034 * S,
                rJoint: 0.028 * S,
                rEnd: 0.024 * S,
                chubbyFlare: 0.20,
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);

            const cuff = makeMesh(`bot_knee_ring_${prefix}${side}`, jointRingGeo, matMetal);
            cuff.position.set(0, 0, 0);
            leg.lowerAttachFrame.add(cuff);

            const paw = makeMesh(`bot_paw_${prefix}${side}`, pawGeo, matTrim);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.010 * S);
            leg.lowerBone.add(paw);

            const toe = makeMesh(`bot_toe_pad_${prefix}${side}`, toeCapGeo, matRubber);
            toe.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.015 * S, leg.endLocalPos[2] + 0.030 * S);
            leg.lowerBone.add(toe);
        }
    }
    pawGeo.dispose();
    toeCapGeo.dispose();
    jointRingGeo.dispose();

    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);
    const tailPivot = makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.028 * S, -L.halfL * 0.80], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 35], y: [-45, 45] }
    });
    const tailCollarGeo = new THREE.CylinderGeometry(0.026 * S, 0.030 * S, 0.018 * S, 12);
    tailCollarGeo.rotateX(Math.PI * 0.5);
    const tailCollar = makeMesh('bot_tail_collar', tailCollarGeo, matMetal);
    tailCollar.position.set(0, 0.004 * S, -0.008 * S);
    tailPivot.add(tailCollar);
    tailCollarGeo.dispose();

    const tailRes = makeSkinnedTube(
        'bot_tail',
        [[0, 0, 0.018 * S], [0, 0.048 * S, -0.056 * S], [0, 0.104 * S, -0.028 * S]],
        [0.022 * S, 0.024 * S, 0.018 * S],
        matTrim,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot }
    );
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }

    const tailTipGeo = new THREE.SphereGeometry(L.rTailTip, 10, 8);
    const tailTip = makeMesh('bot_tail_beacon', tailTipGeo, matGlow, false);
    tailTip.position.set(tailRes.tipLocalPos[0], tailRes.tipLocalPos[1], tailRes.tipLocalPos[2]);
    tailRes.tipBone.add(tailTip);
    tailTipGeo.dispose();

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, -0.006 * S, 0.032 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_bot_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headPivot, { name: 'col_bot_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((legPairLens.f + legPairLens.r) * 0.5).toFixed(4)),
            frontLegLength: Number(legPairLens.f.toFixed(4)),
            rearLegLength: Number(legPairLens.r.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4))
        }
    });
}