// Asset: diving_mask | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Face-wear scuba diving mask with dual/panoramic lens swap, contoured silicone skirt,
// flip-up frame kinematics, split rear strap, dive torch, and optional articulated J-snorkel.

export const meta = {
    id: 'diving_mask',
    name: 'Reef Diving Mask',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.24,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['equippable_face', 'flip_up_goggles', 'attachable_snorkel'],
    sceneTags: ['diving_mask', 'goggles', 'underwater', 'wearable', 'face_wear', 'scuba'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coral_rescue', options: ['coral_rescue', 'abyss_tactical', 'lagoon_explorer'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        lensStyle: { type: 'select', group: 'structure', default: 'dual_teardrop', options: ['dual_teardrop', 'panoramic_single'] },
        hasSnorkel: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Coral Rescue Diver',
            values: { colorway: 'coral_rescue', fitClearance: 1.0, lensStyle: 'dual_teardrop', hasSnorkel: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Freediver',
            values: { colorway: 'lagoon_explorer', fitClearance: 0.9, lensStyle: 'dual_teardrop', hasSnorkel: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Abyss Panoramic Kit',
            values: { colorway: 'abyss_tactical', fitClearance: 1.15, lensStyle: 'panoramic_single', hasSnorkel: true, openAmount: 0.0, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Dive Flipped',
            values: { colorway: 'abyss_tactical', fitClearance: 1.05, lensStyle: 'dual_teardrop', hasSnorkel: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Lagoon Wide View',
            values: { colorway: 'lagoon_explorer', fitClearance: 1.0, lensStyle: 'panoramic_single', hasSnorkel: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['scuba_oxygen_tank', 'coral_reef_flippers', 'underwater_dive_computer', 'explorer_wetsuit_diver'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coral_rescue', 'abyss_tactical', 'lagoon_explorer'], 'coral_rescue');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const lensStyle = pick(options.lensStyle, ['dual_teardrop', 'panoramic_single'], 'dual_teardrop');
    const hasSnorkel = options.hasSnorkel !== undefined ? Boolean(options.hasSnorkel) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, lensStyle, hasSnorkel, openAmount, nightMode, scale: S });

    const PALETTES = {
        coral_rescue: {
            frame: '#E0533C',
            skirt: '#262C34',
            hardware: '#D4A24C',
            trim: '#FFF6E5',
            glass: '#8FD3F4',
            liner: '#181C22',
            emissive: '#00E5FF'
        },
        abyss_tactical: {
            frame: '#3A414A',
            skirt: '#1E2329',
            hardware: '#B8C4D0',
            trim: '#525964',
            glass: '#7CE8D8',
            liner: '#14181D',
            emissive: '#FF9E2C'
        },
        lagoon_explorer: {
            frame: '#2B8A9E',
            skirt: '#2C3540',
            hardware: '#D4A24C',
            trim: '#F2B84B',
            glass: '#9EE6FF',
            liner: '#182028',
            emissive: '#3BFFB8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.coral_rescue;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('face_wear', { fitClearance, buildWidth: roleProfile.hostBuildWidth });

    const rawTempleHalfW = Math.max(0.118, clr.templeHalfW || 0.138) * S;
    const rawTempleLen = Math.max(0.175, clr.templeLen || 0.195) * S;
    const rawBridgeZ = Math.max(0.032, clr.bridgeZ || 0.038) * S;
    const rawBrowY = 0.066 * S;

    const L = strictLayout({
        S,
        templeHalfW: rawTempleHalfW,
        frameHalfW: rawTempleHalfW - 0.014 * S,
        templeLen: rawTempleLen,
        bridgeZ: rawBridgeZ,
        browY: rawBrowY,
        centerY: -rawBrowY,
        frontZ: 0.018 * S,
        frameD: 0.026 * S,
        skirtD: 0.048 * S,
        frameH: 0.118 * S,
        rStrap: 0.0085 * S,
        rTube: 0.0145 * S,
        rTorch: 0.016 * S,
        rBolt: 0.0042 * S
    });

    const matFrame = makeMat('mat_mask_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.42, metalness: 0.06, aoAxis: 'y', aoBottom: 0.86, aoTop: 1.04
    });
    const matSkirt = makeMat('mat_silicone_skirt', 'secondary_trim', {
        color: pal.skirt, roughness: 0.78, metalness: 0.02, microKind: 'rubber', aoAxis: 'y'
    });
    const matHardware = makeMat('mat_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matTrim = makeMat('mat_strap_trim', 'cloth_accent', {
        color: pal.trim, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLiner = makeMat('mat_inner_liner', 'secondary_trim', {
        color: pal.liner, roughness: 0.88, metalness: 0.02
    });
    const matGlass = makeMat('mat_lens_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.09, metalness: 0.14, transparent: true, opacity: 0.42,
        depthWrite: false, side: THREE.FrontSide, renderOrder: 6
    });
    const matEmissive = makeMat('mat_emissive_hud', 'emissive_core', {
        color: pal.emissive, roughness: 0.12, metalness: 0.10,
        emissive: pal.emissive, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: pal.emissive, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.emissive, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matHudDecal = makeCanvasDecal('mat_brow_hud_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0D1821';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#38E8FF';
        ctx.lineWidth = 4;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#7CE8FF';
        ctx.font = 'bold 38px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('18.4M  O2 94%', w * 0.5, h * 0.52, w - 24);
    }, {
        width: 256, height: 64, transparent: false, roughness: 0.22, metalness: 0.10,
        emissive: pal.emissive, emissiveIntensity: nightMode ? 1.2 : 0.35,
        dayEmissive: pal.emissive, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.emissive, nightEmissiveIntensity: 1.2, nightUseAccent: true
    });

    const matStrapDecal = makeCanvasDecal('mat_rear_strap_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(255,246,229,0.92)';
        ctx.strokeStyle = 'rgba(255,246,229,0.92)';
        ctx.lineWidth = 5;
        ctx.strokeRect(10, 14, w - 20, h - 28);
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('REEF PRO 30M', w * 0.5, h * 0.52, w - 34);
    }, { width: 256, height: 96, roughness: 0.72, metalness: 0.04, transparent: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coral_rescue;
        if (matByName.mat_mask_frame) matByName.mat_mask_frame.color.set(p.frame);
        if (matByName.mat_silicone_skirt) matByName.mat_silicone_skirt.color.set(p.skirt);
        if (matByName.mat_hardware) matByName.mat_hardware.color.set(p.hardware);
        if (matByName.mat_strap_trim) matByName.mat_strap_trim.color.set(p.trim);
        if (matByName.mat_inner_liner) matByName.mat_inner_liner.color.set(p.liner);
        if (matByName.mat_lens_glass) matByName.mat_lens_glass.color.set(p.glass);
        if (matByName.mat_emissive_hud) {
            matByName.mat_emissive_hud.color.set(p.emissive);
            setDayEmissive(matByName.mat_emissive_hud, p.emissive, 0.25);
            setNightEmissive(matByName.mat_emissive_hud, p.emissive, 1.55);
        }
        if (matByName.mat_brow_hud_decal) {
            setDayEmissive(matByName.mat_brow_hud_decal, p.emissive, 0.35);
            setNightEmissive(matByName.mat_brow_hud_decal, p.emissive, 1.2);
        }
    });

    const makeTeardropLoop = (cx, rx, ry, inset = 0) => {
        const pts = [];
        const segs = 16;
        const w = Math.max(0.012 * S, rx - inset);
        const h = Math.max(0.012 * S, ry - inset);
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            const c = Math.cos(a);
            const s = Math.sin(a);
            const drop = s < 0 ? 1.0 - 0.14 * Math.abs(c) : 1.0;
            const pinchX = s < 0 ? 1.0 - 0.12 * Math.abs(s) : 1.0;
            pts.push([cx + c * w * pinchX, s * h * drop]);
        }
        return pts;
    };

    const makePanoramicLoop = (halfW, topY, botY, noseW, noseH, inset = 0) => {
        const w = Math.max(0.03 * S, halfW - inset);
        const tY = topY - inset;
        const bY = botY + inset;
        const nW = Math.max(0.012 * S, noseW + inset * 0.65);
        const nH = noseH + inset * 0.5;
        return [
            [-w * 0.88, tY],
            [0, tY + 0.006 * S],
            [w * 0.88, tY],
            [w, tY * 0.35],
            [w * 0.94, bY * 0.72],
            [w * 0.56, bY],
            [nW, bY * 0.78],
            [nW * 0.55, nH],
            [-nW * 0.55, nH],
            [-nW, bY * 0.78],
            [-w * 0.56, bY],
            [-w * 0.94, bY * 0.72],
            [-w, tY * 0.35]
        ];
    };

    const frameFlipPivot = markNamedPart(mountPivotAtLocal('frame_flip_pivot', animGroup, [0, L.browY, L.bridgeZ - 0.018 * S], {
        role: 'visor_flip', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }
    }));
    const frameFlipOffset = makeOffsetGroup(frameFlipPivot, 'frame_flip_offset', { rot: [-openAmount * 1.15, 0, 0] });

    const cy = L.centerY;
    const fz = L.frontZ;

    if (lensStyle === 'dual_teardrop') {
        const eyeCx = L.frameHalfW * 0.50;
        const eyeRx = L.frameHalfW * 0.44;
        const eyeRy = L.frameH * 0.48;
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const outerPts = makeTeardropLoop(sgn * eyeCx, eyeRx, eyeRy, 0);
            const innerPts = makeTeardropLoop(sgn * eyeCx, eyeRx, eyeRy, 0.014 * S);
            const bezelGeo = makeBeveledExtrude(outerPts, L.frameD, 0.005 * S, {
                axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2, holes: [innerPts]
            });
            const bezelMesh = markNamedPart(makeMesh(`mask_bezel_${side}`, bezelGeo, matFrame));
            bezelMesh.position.set(0, cy, fz);
            frameFlipOffset.add(bezelMesh);

            const lensPts = makeTeardropLoop(sgn * eyeCx, eyeRx, eyeRy, 0.012 * S);
            const lensGeo = makeBeveledExtrude(lensPts, 0.005 * S, 0.0012 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 });
            const lensMesh = markNamedPart(makeMesh(`mask_lens_${side}`, lensGeo, matGlass, false));
            lensMesh.position.set(0, cy, fz + 0.004 * S);
            frameFlipOffset.add(lensMesh);
        }

        const bridgeBar = markNamedPart(makeMesh('mask_nose_bridge', makeRoundedBox(L.frameHalfW * 0.42, 0.032 * S, L.frameD * 0.96, 0.007 * S, 2, 2.4), matFrame));
        bridgeBar.position.set(0, cy + 0.016 * S, fz + 0.002 * S);
        frameFlipOffset.add(bridgeBar);

        for (const [tag, bx] of [['l', 0.012 * S], ['r', -0.012 * S]]) {
            const bolt = makeMesh(`bridge_bolt_${tag}`, new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.008 * S, 6), matHardware);
            bolt.rotation.x = Math.PI * 0.5;
            bolt.position.set(bx, cy + 0.016 * S, fz + L.frameD * 0.5 + 0.001 * S);
            frameFlipOffset.add(bolt);
        }
    } else {
        const panOuter = makePanoramicLoop(L.frameHalfW * 0.96, L.frameH * 0.50, -L.frameH * 0.48, 0.022 * S, -0.014 * S, 0);
        const panInner = makePanoramicLoop(L.frameHalfW * 0.96, L.frameH * 0.50, -L.frameH * 0.48, 0.022 * S, -0.014 * S, 0.015 * S);
        const panFrame = markNamedPart(makeMesh('mask_panoramic_frame', makeBeveledExtrude(panOuter, L.frameD, 0.0055 * S, {
            axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2, holes: [panInner]
        }), matFrame));
        panFrame.position.set(0, cy, fz);
        frameFlipOffset.add(panFrame);

        const panLensPts = makePanoramicLoop(L.frameHalfW * 0.96, L.frameH * 0.50, -L.frameH * 0.48, 0.022 * S, -0.014 * S, 0.013 * S);
        const panLens = markNamedPart(makeMesh('mask_panoramic_lens', makeBeveledExtrude(panLensPts, 0.005 * S, 0.0012 * S, {
            axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1
        }), matGlass, false));
        panLens.position.set(0, cy, fz + 0.004 * S);
        frameFlipOffset.add(panLens);

        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const sideClamp = makeMesh(`panoramic_clamp_${side}`, makeRoundedBox(0.012 * S, 0.046 * S, L.frameD * 0.72, 0.004 * S, 2, 2.3), matHardware);
            sideClamp.position.set(sgn * (L.frameHalfW * 0.94), cy + 0.002 * S, fz + 0.004 * S);
            frameFlipOffset.add(sideClamp);
        }
    }

    const browGuard = markNamedPart(makeMesh('mask_brow_bumper', makeRoundedBox(L.frameHalfW * 1.48, 0.024 * S, L.frameD * 1.12, 0.008 * S, 2, 2.4), matFrame));
    browGuard.position.set(0, cy + L.frameH * 0.49, fz - 0.002 * S);
    frameFlipOffset.add(browGuard);

    const hudPod = markNamedPart(makeMesh('brow_telemetry_pod', makeRecessedPanel(0.072 * S, 0.024 * S, 0.020 * S, 0.004 * S, 0.005 * S, 0.003 * S, { upAxis: '+z' }), matHardware));
    hudPod.position.set(0, cy + L.frameH * 0.58, fz + 0.003 * S);
    frameFlipOffset.add(hudPod);
    mountSurfaceDecal('brow_hud_screen', hudPod, matHudDecal, [0.056 * S, 0.014 * S], {
        face: '+z', surfaceOffset: 0.0025 * S, insideRecess: true, recessDepth: 0.0045 * S, parent: frameFlipOffset
    });

    const hudLed = makeMesh('brow_status_led', makeRoundedBox(0.018 * S, 0.0055 * S, 0.006 * S, 0.002 * S, 2, 2.2), matEmissive, false);
    hudLed.position.set(0.046 * S, cy + L.frameH * 0.56, fz + 0.010 * S);
    frameFlipOffset.add(hudLed);

    const skirtOuterPts = makePanoramicLoop(L.frameHalfW * 1.03, L.frameH * 0.55, -L.frameH * 0.52, 0.028 * S, -0.024 * S, 0);
    const skirtInnerPts = makePanoramicLoop(L.frameHalfW * 1.03, L.frameH * 0.55, -L.frameH * 0.52, 0.028 * S, -0.024 * S, 0.016 * S);
    const skirtMesh = markNamedPart(makeMesh('silicone_face_skirt', makeBeveledExtrude(skirtOuterPts, L.skirtD, 0.006 * S, {
        axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2, holes: [skirtInnerPts]
    }), matSkirt));
    skirtMesh.position.set(0, cy, fz - L.skirtD * 0.5 - 0.005 * S);
    frameFlipOffset.add(skirtMesh);

    const featherPts = makePanoramicLoop(L.frameHalfW * 1.06, L.frameH * 0.58, -L.frameH * 0.55, 0.030 * S, -0.026 * S, 0);
    const featherInnerPts = makePanoramicLoop(L.frameHalfW * 1.06, L.frameH * 0.58, -L.frameH * 0.55, 0.030 * S, -0.026 * S, 0.012 * S);
    const featherSeal = makeMesh('silicone_feather_seal', makeBeveledExtrude(featherPts, 0.012 * S, 0.004 * S, {
        axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2, holes: [featherInnerPts]
    }), matSkirt);
    featherSeal.position.set(0, cy, fz - L.skirtD - 0.006 * S);
    frameFlipOffset.add(featherSeal);

    const linerPts = makePanoramicLoop(L.frameHalfW * 0.88, L.frameH * 0.42, -L.frameH * 0.40, 0.024 * S, -0.016 * S, 0);
    const linerMesh = makeMesh('mask_inner_baffle', makeBeveledExtrude(linerPts, 0.008 * S, 0.002 * S, {
        axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1
    }), matLiner, false);
    linerMesh.position.set(0, cy, fz - 0.016 * S);
    frameFlipOffset.add(linerMesh);

    const nosePocket = markNamedPart(makeMesh('silicone_nose_pocket', makeRoundedBox(0.044 * S, 0.052 * S, 0.050 * S, 0.014 * S, 2, 2.5, 0.72), matSkirt));
    nosePocket.position.set(0, cy - L.frameH * 0.34, fz - 0.004 * S);
    nosePocket.rotation.x = 0.22;
    frameFlipOffset.add(nosePocket);

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const gripRidge = makeMesh(`nose_pinch_ridge_${side}`, makeRoundedBox(0.008 * S, 0.024 * S, 0.022 * S, 0.003 * S, 2, 2.2), matTrim);
        gripRidge.position.set(sgn * 0.021 * S, cy - L.frameH * 0.35, fz + 0.004 * S);
        frameFlipOffset.add(gripRidge);
    }

    const purgeCapGeo = makeLatheProfile([
        [0, -0.006 * S], [0.011 * S, -0.006 * S], [0.013 * S, 0], [0.010 * S, 0.007 * S], [0, 0.007 * S]
    ], 14);
    const purgeValve = markNamedPart(makeMesh('mask_purge_valve', purgeCapGeo, matHardware));
    purgeValve.position.set(0, cy - L.frameH * 0.56, fz - 0.004 * S);
    frameFlipOffset.add(purgeValve);

    const torchBracket = markNamedPart(makeMesh('dive_torch_bracket', makeRoundedBox(0.028 * S, 0.024 * S, 0.024 * S, 0.006 * S, 2, 2.3), matHardware));
    torchBracket.position.set(-(L.frameHalfW + 0.008 * S), cy + 0.030 * S, fz - 0.008 * S);
    frameFlipOffset.add(torchBracket);

    const torchGeo = makeLatheProfile([
        [0, -0.042 * S], [L.rTorch * 0.72, -0.042 * S], [L.rTorch * 0.85, -0.032 * S],
        [L.rTorch * 0.82, 0.010 * S], [L.rTorch * 1.06, 0.018 * S], [L.rTorch * 1.06, 0.034 * S],
        [L.rTorch * 0.88, 0.038 * S], [0, 0.038 * S]
    ], 16);
    const torchBarrel = markNamedPart(makeMesh('dive_torch_barrel', torchGeo, matFrame));
    torchBarrel.rotation.x = Math.PI * 0.5;
    torchBarrel.position.set(-(L.frameHalfW + 0.022 * S), cy + 0.032 * S, fz - 0.006 * S);
    frameFlipOffset.add(torchBarrel);

    const torchBezel = makeMesh('dive_torch_bezel', makeLatheProfile([
        [0, -0.005 * S], [L.rTorch * 1.12, -0.005 * S], [L.rTorch * 1.12, 0.005 * S], [0, 0.005 * S]
    ], 16), matHardware);
    torchBezel.rotation.x = Math.PI * 0.5;
    torchBezel.position.set(-(L.frameHalfW + 0.022 * S), cy + 0.032 * S, fz + 0.020 * S);
    frameFlipOffset.add(torchBezel);

    const torchEmitter = makeMesh('dive_torch_led', makeLatheProfile([
        [0, -0.003 * S], [L.rTorch * 0.76, -0.003 * S], [L.rTorch * 0.76, 0.003 * S], [0, 0.003 * S]
    ], 14), matEmissive, false);
    torchEmitter.rotation.x = Math.PI * 0.5;
    torchEmitter.position.set(-(L.frameHalfW + 0.022 * S), cy + 0.032 * S, fz + 0.031 * S);
    frameFlipOffset.add(torchEmitter);

    addSocket('light_fx', frameFlipOffset, [-(L.frameHalfW + 0.022 * S), cy + 0.032 * S, fz + 0.036 * S], [0, 0, 0], {
        accepts: ['vfx_status']
    });

    let leftTemplePivot = null;
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const lug = makeMesh(`strap_lug_${side}`, makeRoundedBox(0.026 * S, 0.036 * S, 0.024 * S, 0.006 * S, 2, 2.3), matFrame);
        lug.position.set(sgn * (L.frameHalfW + 0.006 * S), cy + 0.004 * S, fz - 0.010 * S);
        frameFlipOffset.add(lug);

        const templePivot = markNamedPart(mountPivotAtLocal(`temple_${side}_pivot`, frameFlipOffset, [sgn * L.templeHalfW, cy + 0.004 * S, fz - 0.016 * S], {
            role: 'temple_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: side === 'l' ? { y: [0, 90] } : { y: [-90, 0] }
        }));
        if (side === 'l') leftTemplePivot = templePivot;

        const buckleBody = markNamedPart(makeMesh(`buckle_housing_${side}`, makeRoundedBox(0.016 * S, 0.038 * S, 0.032 * S, 0.005 * S, 2, 2.4), matHardware));
        buckleBody.position.set(sgn * 0.004 * S, 0, -0.008 * S);
        templePivot.add(buckleBody);

        const releaseBtn = makeMesh(`buckle_button_${side}`, makeRoundedBox(0.012 * S, 0.014 * S, 0.014 * S, 0.003 * S, 2, 2.2), matTrim);
        releaseBtn.position.set(sgn * 0.010 * S, 0, -0.008 * S);
        templePivot.add(releaseBtn);

        const hingePin = makeMesh(`buckle_pin_${side}`, new THREE.CylinderGeometry(L.rBolt * 0.9, L.rBolt * 0.9, 0.042 * S, 8), matHardware);
        hingePin.position.set(0, 0, 0);
        templePivot.add(hingePin);

        for (const [bandTag, ySplit, rearY] of [['upper', 0.009 * S, 0.016 * S], ['lower', -0.009 * S, -0.016 * S]]) {
            const strapPts = [
                [sgn * 0.004 * S, ySplit, -0.012 * S],
                [sgn * 0.010 * S, ySplit * 1.15, -L.templeLen * 0.36],
                [sgn * 0.002 * S, rearY * 0.92, -L.templeLen * 0.72],
                [-sgn * L.templeHalfW * 0.35, rearY, -L.templeLen * 0.96],
                [-sgn * (L.templeHalfW - 0.020 * S), rearY, -L.templeLen]
            ];
            const strapGeo = makeTaperedTube(strapPts, L.rStrap, 18, 8, {
                profile: 'strap', aspect: 0.34, normalHint: [0, 1, 0]
            });
            templePivot.add(makeMesh(`head_strap_${bandTag}_${side}`, strapGeo, matSkirt));
        }
    }

    if (leftTemplePivot) {
        const rearPad = markNamedPart(makeMesh('rear_strap_comfort_pad', makeCurvedPatch(0.118 * S, 0.056 * S, 0.012 * S, 2.2, 0.4, { segX: 12, segY: 6, oval: 0.25 }), matTrim));
        rearPad.rotation.y = Math.PI;
        rearPad.position.set(-L.templeHalfW, 0, -L.templeLen - 0.005 * S);
        leftTemplePivot.add(rearPad);

        mountSurfaceDecal('rear_strap_emblem', rearPad, matStrapDecal, [0.088 * S, 0.032 * S], {
            face: '-z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: leftTemplePivot
        });

        if (hasSnorkel) {
            const keeperClip = markNamedPart(makeMesh('snorkel_keeper_clip', makeRoundedBox(0.026 * S, 0.034 * S, 0.028 * S, 0.006 * S, 2, 2.3), matHardware));
            keeperClip.position.set(0.012 * S, 0, -0.052 * S);
            leftTemplePivot.add(keeperClip);

            const snorkelPivot = markNamedPart(mountPivotAtLocal('snorkel_pivot', leftTemplePivot, [0.026 * S, 0, -0.052 * S], {
                role: 'snorkel_swivel', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 35] }
            }));

            const upperTubePts = [
                [0, -0.028 * S, 0],
                [0.006 * S, 0.065 * S, -0.006 * S],
                [0.012 * S, 0.155 * S, -0.018 * S],
                [0.014 * S, 0.232 * S, -0.030 * S]
            ];
            snorkelPivot.add(markNamedPart(makeMesh('snorkel_upper_tube', makeTaperedTube(upperTubePts, [L.rTube, L.rTube * 0.96, L.rTube * 0.94, L.rTube * 0.92], 16, 12), matFrame)));

            const dryTopCap = markNamedPart(makeMesh('snorkel_dry_top', makeLatheProfile([
                [0, -0.012 * S], [L.rTube * 1.05, -0.012 * S], [L.rTube * 1.24, 0.006 * S],
                [L.rTube * 1.18, 0.034 * S], [L.rTube * 0.85, 0.044 * S], [0, 0.044 * S]
            ], 14), matSkirt));
            dryTopCap.position.set(0.014 * S, 0.236 * S, -0.031 * S);
            dryTopCap.rotation.x = -0.14;
            snorkelPivot.add(dryTopCap);

            const beaconBand = makeMesh('snorkel_beacon_ring', makeLatheProfile([
                [0, -0.006 * S], [L.rTube * 1.28, -0.006 * S], [L.rTube * 1.28, 0.006 * S], [0, 0.006 * S]
            ], 14), matEmissive, false);
            beaconBand.position.set(0.014 * S, 0.252 * S, -0.033 * S);
            beaconBand.rotation.x = -0.14;
            snorkelPivot.add(beaconBand);

            const flexPts = [
                [0, -0.020 * S, 0],
                [-0.004 * S, -0.072 * S, 0.018 * S],
                [-0.022 * S, -0.112 * S, 0.046 * S],
                [-0.052 * S, -0.118 * S, 0.068 * S]
            ];
            snorkelPivot.add(markNamedPart(makeMesh('snorkel_flex_hose', makeTaperedTube(flexPts, [L.rTube * 0.96, L.rTube * 0.92, L.rTube * 0.90, L.rTube * 0.88], 16, 10), matSkirt)));

            for (let i = 0; i < 3; i++) {
                const t = 0.25 + i * 0.24;
                const rib = makeMesh(`snorkel_flex_rib_${i + 1}`, makeRoundedBox(L.rTube * 2.15, 0.009 * S, L.rTube * 2.15, 0.003 * S, 2, 2.2), matHardware);
                rib.position.set(-0.004 * S - i * 0.006 * S, -0.048 * S - i * 0.022 * S, 0.012 * S + i * 0.012 * S);
                rib.rotation.x = 0.35 + t * 0.3;
                snorkelPivot.add(rib);
            }

            const purgeSump = markNamedPart(makeMesh('snorkel_purge_sump', makeLatheProfile([
                [0, -0.024 * S], [L.rTube * 0.88, -0.024 * S], [L.rTube * 1.16, -0.008 * S],
                [L.rTube * 1.12, 0.016 * S], [0, 0.016 * S]
            ], 14), matFrame));
            purgeSump.position.set(-0.056 * S, -0.122 * S, 0.072 * S);
            snorkelPivot.add(purgeSump);

            const mouthpiece = markNamedPart(makeMesh('snorkel_mouthpiece', makeRoundedBox(0.036 * S, 0.024 * S, 0.026 * S, 0.008 * S, 2, 2.4), matSkirt));
            mouthpiece.position.set(-0.080 * S, -0.116 * S, 0.062 * S);
            mouthpiece.rotation.y = -0.35;
            snorkelPivot.add(mouthpiece);

            addCollider({
                name: 'col_snorkel', type: 'capsule', parentNode: snorkelPivot,
                center: [0, 0.07 * S, -0.01 * S], radius: 0.032 * S, height: 0.36 * S, axis: 'y', layer: 'equipment'
            });
        }
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear' });

    addCollider({
        name: 'col_mask_frame', type: 'box', parentNode: frameFlipOffset,
        center: [0, cy, fz - 0.018 * S],
        halfExtents: [L.templeHalfW + 0.025 * S, L.frameH * 0.62, 0.046 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_head_strap', type: 'box', parentNode: frameFlipOffset,
        center: [0, cy + 0.004 * S, fz - 0.016 * S - L.templeLen * 0.55],
        halfExtents: [L.templeHalfW + 0.015 * S, 0.036 * S, L.templeLen * 0.52],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}