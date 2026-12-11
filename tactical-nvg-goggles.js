// Asset: tactical_nvg_goggles | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Tactical quad/dual-tube flip-up night vision goggles (face_wear) with articulated temple arms & phosphor optics.
// Fits 1.75m stylized host via evalWearableClearance('face_wear') with zeroed rest pivots.

export const meta = {
    id: 'tactical_nvg_goggles',
    name: 'Tactical Night Vision Goggles',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_face', 'flip_up_optics', 'night_vision_hud'],
    sceneTags: ['goggles', 'nvg', 'tactical', 'wearable', 'face_wear', 'scifi', 'military'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'spec_ops_matte', options: ['spec_ops_matte', 'desert_fde', 'cyber_carbon'] },
        opticMode: { type: 'select', group: 'structure', default: 'quad_panoramic', options: ['quad_panoramic', 'dual_binocular'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        hasBatteryPack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Quad-Tube Spec-Ops', values: { colorway: 'spec_ops_matte', opticMode: 'quad_panoramic', fitClearance: 1.0, openAmount: 0.0, hasBatteryPack: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Dual PVS', values: { colorway: 'spec_ops_matte', opticMode: 'dual_binocular', fitClearance: 0.9, openAmount: 0.2, hasBatteryPack: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Desert Quad', values: { colorway: 'desert_fde', opticMode: 'quad_panoramic', fitClearance: 1.15, openAmount: 0.0, hasBatteryPack: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Active Phosphor Night', values: { colorway: 'cyber_carbon', opticMode: 'quad_panoramic', fitClearance: 1.0, openAmount: 0.0, hasBatteryPack: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Stowed Flip-Up', values: { colorway: 'desert_fde', opticMode: 'dual_binocular', fitClearance: 1.05, openAmount: 0.9, hasBatteryPack: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_combat_helm', 'cyber_comms_backpack', 'recon_rangefinder_rifle', 'tactical_hud_visor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['spec_ops_matte', 'desert_fde', 'cyber_carbon'], 'spec_ops_matte');
    const opticMode = pick(options.opticMode, ['quad_panoramic', 'dual_binocular'], 'quad_panoramic');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasBatteryPack = options.hasBatteryPack !== undefined ? Boolean(options.hasBatteryPack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, opticMode, fitClearance, openAmount, hasBatteryPack, nightMode, scale: S });

    const PALETTES = {
        spec_ops_matte: { body: '#3A414A', rubber: '#262B32', metal: '#6E7885', brass: '#D4A24C', glass: '#56B89A', phosphor: '#39FF14' },
        desert_fde: { body: '#B59B76', rubber: '#4E4438', metal: '#7D7465', brass: '#D4A24C', glass: '#74C2D8', phosphor: '#FF9E2C' },
        cyber_carbon: { body: '#2E333B', rubber: '#1F2329', metal: '#8E9BAA', brass: '#D4A24C', glass: '#8FD3F4', phosphor: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.spec_ops_matte;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });
    const clr = evalWearableClearance('face_wear', {
        fitClearance, buildWidth: roleProfile.hostBuildWidth
    });

    const isQuad = opticMode === 'quad_panoramic';
    const L = strictLayout({
        S,
        templeHalfW: Math.max(0.145, clr.templeHalfW || 0.175) * S,
        templeLen: Math.max(0.165, clr.templeLen || 0.195) * S,
        bridgeZ: 0.018 * S,
        templeY: 0.012 * S,
        templeZ: -0.044 * S,
        browY: 0.042 * S,
        flipY: 0.068 * S,
        flipZ: 0.046 * S,
        bridgeDropY: -0.058 * S,
        bridgeFwdZ: 0.036 * S,
        innerTubeX: 0.036 * S,
        outerTubeX: 0.092 * S,
        rTubeOuter: 0.024 * S,
        rLens: 0.019 * S,
        tubeLen: 0.088 * S,
        flipAngleRad: -openAmount * (Math.PI * 0.48),
        isQuad,
        hasBatteryPack
    });

    const matHousing = makeMat('mat_nvg_housing', 'primary_surface', {
        color: pal.body, roughness: 0.68, metalness: 0.08,
        microTexture: true, microKind: colorway === 'cyber_carbon' ? 'carbon_weave' : 'panel_lines',
        weathering: 'subtle'
    });
    const matRubber = makeMat('mat_nvg_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_nvg_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_nvg_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_nvg_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.18,
        transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
    });
    const matPhosphor = makeMat('mat_nvg_phosphor', 'emissive_core', {
        color: pal.phosphor, roughness: 0.14, metalness: 0.10,
        emissive: pal.phosphor, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: pal.phosphor, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.phosphor, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_nvg_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(20, 24, 28, 0.86)';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E8EEF2';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('NVG-18 // GEN4', 24, h * 0.38, w - 48);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('IR-SAFE · MIL-STD', 24, h * 0.72, w - 110);
        ctx.fillStyle = '#39FF14';
        ctx.fillRect(w - 64, h * 0.62, 36, 20);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.spec_ops_matte;
        if (matByName.mat_nvg_housing) matByName.mat_nvg_housing.color.set(p.body);
        if (matByName.mat_nvg_rubber) matByName.mat_nvg_rubber.color.set(p.rubber);
        if (matByName.mat_nvg_metal) matByName.mat_nvg_metal.color.set(p.metal);
        if (matByName.mat_nvg_brass) matByName.mat_nvg_brass.color.set(p.brass);
        if (matByName.mat_nvg_glass) matByName.mat_nvg_glass.color.set(p.glass);
        if (matByName.mat_nvg_phosphor) {
            matByName.mat_nvg_phosphor.color.set(p.phosphor);
            setDayEmissive(matByName.mat_nvg_phosphor, p.phosphor, 0.28);
            setNightEmissive(matByName.mat_nvg_phosphor, p.phosphor, 1.65);
        }
    });

    // ---- 1. Stationary Host Frame & Brow Shroud (animGroup) ----
    const browPts = [
        [-L.templeHalfW, L.templeY + 0.008 * S, L.templeZ],
        [-L.templeHalfW * 0.86, L.browY - 0.008 * S, 0.002 * S],
        [-L.templeHalfW * 0.42, L.browY, L.bridgeZ + 0.006 * S],
        [0, L.browY + 0.006 * S, L.bridgeZ + 0.012 * S],
        [L.templeHalfW * 0.42, L.browY, L.bridgeZ + 0.006 * S],
        [L.templeHalfW * 0.86, L.browY - 0.008 * S, 0.002 * S],
        [L.templeHalfW, L.templeY + 0.008 * S, L.templeZ]
    ];
    const browBar = markNamedPart(makeMesh('goggle_brow_bar', makeTaperedTube(browPts, 0.014 * S, lodSeg(20, 12), lodSeg(10, 6), { profile: 'rect', aspect: 1.35 }), matHousing));
    animGroup.add(browBar);

    const cushionPts = [
        [-L.templeHalfW * 0.84, L.templeY, -0.016 * S],
        [-L.templeHalfW * 0.45, L.browY - 0.012 * S, 0.006 * S],
        [0, L.browY - 0.006 * S, 0.012 * S],
        [L.templeHalfW * 0.45, L.browY - 0.012 * S, 0.006 * S],
        [L.templeHalfW * 0.84, L.templeY, -0.016 * S]
    ];
    animGroup.add(makeMesh('brow_foam_cushion', makeTaperedTube(cushionPts, 0.011 * S, lodSeg(16, 10), lodSeg(8, 6), { profile: 'd_trim' }), matRubber));

    const noseBridge = markNamedPart(makeMesh('nose_bridge_arch', makeTaperedTube([
        [-0.026 * S, -0.016 * S, 0.004 * S],
        [-0.014 * S, 0.004 * S, 0.014 * S],
        [0, 0.012 * S, 0.018 * S],
        [0.014 * S, 0.004 * S, 0.014 * S],
        [0.026 * S, -0.016 * S, 0.004 * S]
    ], 0.0085 * S, lodSeg(12, 8), lodSeg(8, 6)), matRubber));
    animGroup.add(noseBridge);
    animGroup.add(makeStrutBetween('nose_center_post', [0, 0.008 * S, 0.018 * S], [0, L.browY + 0.004 * S, L.bridgeZ + 0.010 * S], 0.008 * S, matHousing, { embed: 0.008 * S }));

    // Central NVG Mount Shroud & Clevis Hinge Base
    const shroudPlate = markNamedPart(makeMesh('nvg_mount_shroud', makeRecessedPanel(0.064 * S, 0.056 * S, 0.026 * S, 0.008 * S, 0.006 * S, 0.004 * S, { upAxis: '+z' }), matMetal));
    shroudPlate.position.set(0, L.browY + 0.016 * S, L.bridgeZ + 0.014 * S);
    animGroup.add(shroudPlate);

    for (const sgn of [-1, 1]) {
        const earTag = sgn > 0 ? 'l' : 'r';
        const clevis = makeMesh(`hinge_clevis_${earTag}`, makeRoundedBox(0.012 * S, 0.026 * S, 0.028 * S, 0.003 * S, 2, 2.3), matMetal);
        clevis.position.set(sgn * 0.020 * S, L.flipY, L.flipZ - 0.008 * S);
        animGroup.add(clevis);

        const rivet = makeMesh(`shroud_bolt_${earTag}`, new THREE.CylinderGeometry(0.0042 * S, 0.0042 * S, 0.008 * S, 6), matBrass);
        rivet.rotation.x = Math.PI * 0.5;
        rivet.position.set(sgn * 0.024 * S, L.browY + 0.004 * S, L.bridgeZ + 0.028 * S);
        animGroup.add(rivet);

        const cheekBoss = makeMesh(`temple_hinge_boss_${earTag}`, makeRoundedBox(0.020 * S, 0.026 * S, 0.024 * S, 0.005 * S, 2, 2.3), matMetal);
        cheekBoss.position.set(sgn * L.templeHalfW, L.templeY, L.templeZ + 0.004 * S);
        animGroup.add(cheekBoss);
    }

    const hingePin = makeMesh('flip_hinge_axle', new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.058 * S, lodSeg(10, 6)), matBrass);
    hingePin.rotation.z = Math.PI * 0.5;
    hingePin.position.set(0, L.flipY, L.flipZ);
    animGroup.add(hingePin);

    // ---- 2. Foldable Left & Right Temple Arms ----
    const templeSpecs = [
        { side: 'l', sgn: 1, limits: { y: [0, 90] } },
        { side: 'r', sgn: -1, limits: { y: [-90, 0] } }
    ];
    for (const t of templeSpecs) {
        const tPivot = markNamedPart(mountPivotAtLocal(`temple_${t.side}_pivot`, animGroup, [t.sgn * L.templeHalfW, L.templeY, L.templeZ], {
            role: 'temple_fold', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: t.limits
        }));
        const barrel = makeMesh(`temple_barrel_${t.side}`, new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.024 * S, lodSeg(8, 6)), matBrass);
        tPivot.add(barrel);

        const armPts = [
            [0, 0, 0.002 * S],
            [t.sgn * 0.006 * S, 0.002 * S, -L.templeLen * 0.45],
            [t.sgn * 0.004 * S, -0.004 * S, -L.templeLen * 0.80],
            [-t.sgn * 0.010 * S, -0.028 * S, -L.templeLen]
        ];
        tPivot.add(markNamedPart(makeMesh(`temple_arm_${t.side}`, makeTaperedTube(armPts, [0.011 * S, 0.012 * S, 0.010 * S, 0.008 * S], lodSeg(14, 8), lodSeg(8, 6), { profile: 'rect', aspect: 1.45 }), matHousing)));

        const earPad = makeMesh(`temple_ear_pad_${t.side}`, makeRoundedBox(0.012 * S, 0.020 * S, 0.068 * S, 0.004 * S, 2, 2.4), matRubber);
        earPad.position.set(t.sgn * 0.002 * S, -0.006 * S, -L.templeLen * 0.72);
        earPad.rotation.x = -0.18;
        tPivot.add(earPad);

        const sideRail = makeMesh(`temple_rail_${t.side}`, makeRoundedBox(0.009 * S, 0.014 * S, 0.054 * S, 0.002 * S, 2, 2.2), matMetal);
        sideRail.position.set(t.sgn * 0.012 * S, 0.003 * S, -L.templeLen * 0.34);
        tPivot.add(sideRail);

        // Asymmetric Right-Side Tactical Battery / Comms Pack
        if (L.hasBatteryPack && t.side === 'r') {
            const battBody = markNamedPart(makeMesh('temple_battery_pack', makeRoundedBox(0.024 * S, 0.036 * S, 0.072 * S, 0.006 * S, 2, 2.4), matHousing));
            battBody.position.set(-0.022 * S, 0.004 * S, -L.templeLen * 0.56);
            tPivot.add(battBody);

            const battCap = makeMesh('battery_pack_cap', makeRoundedBox(0.018 * S, 0.028 * S, 0.016 * S, 0.004 * S, 2, 2.3), matMetal);
            battCap.position.set(-0.023 * S, 0.004 * S, -L.templeLen * 0.56 - 0.036 * S);
            tPivot.add(battCap);

            const battLed = makeMesh('battery_status_led', new THREE.SphereGeometry(0.0045 * S, 8, 6), matPhosphor, false);
            battLed.position.set(-0.033 * S, 0.012 * S, -L.templeLen * 0.56 + 0.020 * S);
            tPivot.add(battLed);

            const cablePts = [
                [-0.020 * S, 0.012 * S, -L.templeLen * 0.56 + 0.034 * S],
                [-0.026 * S, 0.020 * S, -L.templeLen * 0.32],
                [-0.012 * S, 0.014 * S, -L.templeLen * 0.10],
                [-0.004 * S, 0.006 * S, 0]
            ];
            tPivot.add(makeMesh('battery_power_cable', makeTaperedTube(cablePts, 0.0038 * S, lodSeg(12, 8), 6), matRubber));
        }
    }

    // ---- 3. Flip-Up Optical Assembly (frame_flip_pivot -> frame_flip_offset) ----
    const frameFlipPivot = markNamedPart(mountPivotAtLocal('frame_flip_pivot', animGroup, [0, L.flipY, L.flipZ], {
        role: 'nvg_flip', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const frameFlipOffset = makeOffsetGroup(frameFlipPivot, 'frame_flip_offset', { rot: [L.flipAngleRad, 0, 0] });

    // Articulated Drop Arm & Dovetail Carriage
    const hingeKnuckle = makeMesh('flip_arm_knuckle', makeRoundedBox(0.028 * S, 0.024 * S, 0.024 * S, 0.006 * S, 2, 2.4), matMetal);
    frameFlipOffset.add(hingeKnuckle);

    const dropArm = markNamedPart(makeMesh('nvg_drop_arm', makeTaperedTube([
        [0, -0.004 * S, 0.004 * S],
        [0, L.bridgeDropY * 0.45, L.bridgeFwdZ * 0.78],
        [0, L.bridgeDropY + 0.012 * S, L.bridgeFwdZ]
    ], [0.013 * S, 0.014 * S, 0.015 * S], lodSeg(10, 6), lodSeg(8, 6), { profile: 'rect', aspect: 1.3 }), matMetal));
    frameFlipOffset.add(dropArm);

    const releaseLever = makeMesh('flip_release_lever', makeRoundedBox(0.010 * S, 0.022 * S, 0.024 * S, 0.003 * S, 2, 2.3), matBrass);
    releaseLever.position.set(0.018 * S, -0.014 * S, 0.016 * S);
    releaseLever.rotation.z = -0.22;
    frameFlipOffset.add(releaseLever);

    // Main Horizontal Optical Bridge
    const bridgeW = (L.isQuad ? 0.148 : 0.096) * S;
    const opticalBridge = markNamedPart(makeMesh('nvg_optical_bridge', makeRoundedBox(bridgeW, 0.026 * S, 0.044 * S, 0.006 * S, 2, 2.4), matHousing));
    opticalBridge.position.set(0, L.bridgeDropY + 0.006 * S, L.bridgeFwdZ);
    frameFlipOffset.add(opticalBridge);

    mountSurfaceDecal('nvg_bridge_stencil', opticalBridge, matStencil, [0.056 * S, 0.028 * S], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: frameFlipOffset
    });

    // Rear-facing Power/Status Indicator Pod (Back-3/4 Polish)
    const rearStatusBox = makeMesh('bridge_rear_status_box', makeRoundedBox(0.032 * S, 0.016 * S, 0.014 * S, 0.004 * S, 2, 2.3), matMetal);
    rearStatusBox.position.set(0, L.bridgeDropY + 0.006 * S, L.bridgeFwdZ - 0.024 * S);
    frameFlipOffset.add(rearStatusBox);

    const rearLed = makeMesh('bridge_rear_led', new THREE.SphereGeometry(0.0038 * S, 8, 6), matPhosphor, false);
    rearLed.position.set(0.008 * S, L.bridgeDropY + 0.006 * S, L.bridgeFwdZ - 0.032 * S);
    frameFlipOffset.add(rearLed);

    // Central IR Flood Emitter Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', frameFlipOffset, [0, L.bridgeDropY + 0.006 * S, L.bridgeFwdZ + 0.024 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    }));
    const irBezel = makeMesh('ir_emitter_bezel', makeLatheProfile([
        [0, -0.004 * S], [0.010 * S, -0.004 * S], [0.011 * S, 0.006 * S], [0.008 * S, 0.008 * S], [0, 0.008 * S]
    ], lodSeg(14, 10)), matMetal);
    irBezel.rotation.x = Math.PI * 0.5;
    const irCore = makeMesh('ir_emitter_core', new THREE.SphereGeometry(0.0065 * S, 10, 8), matPhosphor, false);
    irCore.position.set(0, 0, 0.005 * S);
    corePivot.add(irBezel, irCore);

    // Knurled Interpupillary Adjustment Knobs
    for (const sgn of [-1, 1]) {
        const ipdKnob = makeMesh(`ipd_knob_${sgn > 0 ? 'l' : 'r'}`, makeLatheProfile([
            [0, 0], [0.009 * S, 0], [0.010 * S, 0.004 * S], [0.010 * S, 0.012 * S], [0.008 * S, 0.014 * S], [0, 0.014 * S]
        ], lodSeg(12, 8)), matRubber);
        ipdKnob.position.set(sgn * (L.innerTubeX * 0.72), L.bridgeDropY + 0.018 * S, L.bridgeFwdZ);
        frameFlipOffset.add(ipdKnob);
    }

    // Asymmetric Left-Side IR Illuminator / Laser Module
    if (L.hasBatteryPack) {
        const irPod = markNamedPart(makeMesh('ir_illuminator_pod', makeRoundedBox(0.022 * S, 0.022 * S, 0.044 * S, 0.005 * S, 2, 2.3), matMetal));
        irPod.position.set(L.innerTubeX + 0.014 * S, L.bridgeDropY + 0.024 * S, L.bridgeFwdZ + 0.004 * S);
        frameFlipOffset.add(irPod);

        const irDial = makeMesh('ir_mode_dial', new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.008 * S, 8), matBrass);
        irDial.position.set(L.innerTubeX + 0.014 * S, L.bridgeDropY + 0.036 * S, L.bridgeFwdZ - 0.004 * S);
        frameFlipOffset.add(irDial);

        const irLens = makeMesh('ir_pod_lens', new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.004 * S, 10), matPhosphor, false);
        irLens.rotation.x = Math.PI * 0.5;
        irLens.position.set(L.innerTubeX + 0.014 * S, L.bridgeDropY + 0.024 * S, L.bridgeFwdZ + 0.026 * S);
        frameFlipOffset.add(irLens);
    }

    // ---- 4. Sculpted Multi-Tube Optical Pods (2 Dual or 4 Panoramic) ----
    const rTube = L.rTubeOuter;
    const halfLen = L.tubeLen * 0.5;
    const tubeGeo = makeLatheProfile([
        [0, -halfLen],
        [rTube * 0.76, -halfLen],
        [rTube * 0.84, -halfLen * 0.55],
        [rTube * 0.92, -halfLen * 0.15],
        [rTube * 1.0, halfLen * 0.15],
        [rTube * 1.0, halfLen * 0.65],
        [rTube * 1.12, halfLen * 0.80],
        [rTube * 1.12, halfLen],
        [0, halfLen]
    ], lodSeg(18, 12));
    tubeGeo.rotateX(Math.PI * 0.5);

    const focusRingGeo = makeLatheProfile([
        [0, -0.010 * S],
        [rTube * 1.16, -0.010 * S],
        [rTube * 1.18, -0.005 * S],
        [rTube * 1.18, 0.005 * S],
        [rTube * 1.16, 0.010 * S],
        [0, 0.010 * S]
    ], lodSeg(16, 10));
    focusRingGeo.rotateX(Math.PI * 0.5);

    const eyecupGeo = makeLatheProfile([
        [0, -0.022 * S],
        [rTube * 0.94, -0.022 * S],
        [rTube * 0.82, -0.012 * S],
        [rTube * 0.90, -0.006 * S],
        [rTube * 0.78, 0],
        [0, 0]
    ], lodSeg(14, 10));
    eyecupGeo.rotateX(Math.PI * 0.5);

    const bezelGeo = makeLatheProfile([
        [0, -0.004 * S],
        [rTube * 1.14, -0.004 * S],
        [rTube * 1.16, 0.006 * S],
        [rTube * 1.02, 0.009 * S],
        [0, 0.009 * S]
    ], lodSeg(16, 10));
    bezelGeo.rotateX(Math.PI * 0.5);

    const tubeSpecs = [
        { tag: 'inner_l', x: L.innerTubeX, z: L.bridgeFwdZ + 0.014 * S, yaw: 0.0 },
        { tag: 'inner_r', x: -L.innerTubeX, z: L.bridgeFwdZ + 0.014 * S, yaw: 0.0 }
    ];
    if (L.isQuad) {
        tubeSpecs.push(
            { tag: 'outer_l', x: L.outerTubeX, z: L.bridgeFwdZ + 0.004 * S, yaw: 0.28 },
            { tag: 'outer_r', x: -L.outerTubeX, z: L.bridgeFwdZ + 0.004 * S, yaw: -0.28 }
        );
    }

    for (const spec of tubeSpecs) {
        const podGrp = makeGroup(`optic_pod_${spec.tag}`);
        podGrp.position.set(spec.x, L.bridgeDropY - 0.006 * S, spec.z);
        podGrp.rotation.y = spec.yaw;
        frameFlipOffset.add(podGrp);

        podGrp.add(markNamedPart(makeMesh(`nvg_tube_${spec.tag}`, tubeGeo, matHousing)));

        const focusRing = makeMesh(`nvg_focus_ring_${spec.tag}`, focusRingGeo, matRubber);
        focusRing.position.set(0, 0, halfLen * 0.42);
        podGrp.add(focusRing);

        const bezel = makeMesh(`nvg_bezel_${spec.tag}`, bezelGeo, matMetal);
        bezel.position.set(0, 0, halfLen + 0.001 * S);
        podGrp.add(bezel);

        const phosphorDisc = makeMesh(`nvg_phosphor_${spec.tag}`, new THREE.CylinderGeometry(L.rLens * 0.86, L.rLens * 0.86, 0.004 * S, lodSeg(16, 10)), matPhosphor, false);
        phosphorDisc.rotation.x = Math.PI * 0.5;
        phosphorDisc.position.set(0, 0, halfLen + 0.006 * S);
        podGrp.add(phosphorDisc);

        const lensGlass = makeMesh(`nvg_lens_${spec.tag}`, new THREE.SphereGeometry(L.rLens * 0.96, lodSeg(16, 10), 8, 0, Math.PI * 2, 0, Math.PI * 0.42), matGlass, false);
        lensGlass.rotation.x = Math.PI * 0.5;
        lensGlass.position.set(0, 0, halfLen + 0.003 * S);
        podGrp.add(lensGlass);

        const eyecup = makeMesh(`nvg_eyecup_${spec.tag}`, eyecupGeo, matRubber);
        eyecup.position.set(0, 0, -halfLen + 0.004 * S);
        podGrp.add(eyecup);

        const clampCollar = makeMesh(`nvg_clamp_${spec.tag}`, makeRoundedBox(rTube * 1.15, 0.018 * S, 0.024 * S, 0.004 * S, 2, 2.3), matMetal);
        clampCollar.position.set(0, rTube * 0.88, -0.008 * S);
        podGrp.add(clampCollar);
    }

    if (L.isQuad) {
        for (const sgn of [-1, 1]) {
            const wingArm = makeStrutBetween(
                `panoramic_bridge_arm_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * L.innerTubeX, L.bridgeDropY + 0.006 * S, L.bridgeFwdZ],
                [sgn * L.outerTubeX, L.bridgeDropY + 0.004 * S, L.bridgeFwdZ - 0.002 * S],
                0.011 * S, matMetal, { embed: 0.010 * S }
            );
            frameFlipOffset.add(wingArm);
        }
    }

    // ---- 5. Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear' });

    addCollider({
        name: 'col_nvg_frame', type: 'box', parentNode: animGroup,
        center: [0, 0.032 * S, 0.006 * S],
        halfExtents: [L.templeHalfW + 0.012 * S, 0.044 * S, 0.048 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_nvg_optics', type: 'box', parentNode: frameFlipPivot,
        center: [0, L.bridgeDropY, L.bridgeFwdZ + 0.018 * S],
        halfExtents: [(L.isQuad ? L.outerTubeX + L.rTubeOuter : L.innerTubeX + L.rTubeOuter) + 0.008 * S, 0.034 * S, 0.064 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_nvg_temples', type: 'box', parentNode: animGroup,
        center: [0, L.templeY - 0.006 * S, L.templeZ - L.templeLen * 0.5],
        halfExtents: [L.templeHalfW + 0.022 * S, 0.028 * S, L.templeLen * 0.52],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}