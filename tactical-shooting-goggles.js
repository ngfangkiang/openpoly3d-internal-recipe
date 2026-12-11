// Asset: tactical_shooting_goggles | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (face_wear) | Rig: hinge_mechanism | Pivot: attach-point
// Kinematics: frame_flip_pivot (-X flip-up visor), temple_l_pivot (+Y fold), temple_r_pivot (-Y fold)

export const meta = {
    id: 'tactical_shooting_goggles',
    name: 'Tactical Shooting Goggles',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_face', 'flip_up_goggles', 'foldable_temples'],
    sceneTags: ['goggles', 'tactical', 'shooting', 'eyewear', 'wearable', 'face_wear', 'scifi_trooper'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_matte', options: ['ranger_matte', 'desert_tan', 'specops_obsidian'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.16, step: 0.04 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasLaserModule: { type: 'boolean', group: 'structure', default: true },
        hasRetentionStrap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ranger Ballistic Ready',
            values: { colorway: 'ranger_matte', fitClearance: 1.0, openAmount: 0.0, hasLaserModule: true, hasRetentionStrap: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimalist Range Glasses',
            values: { colorway: 'desert_tan', fitClearance: 0.92, openAmount: 0.0, hasLaserModule: false, hasRetentionStrap: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Heavy Helmet Over-Goggles',
            values: { colorway: 'specops_obsidian', fitClearance: 1.12, openAmount: 0.0, hasLaserModule: true, hasRetentionStrap: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Ops Flipped HUD',
            values: { colorway: 'specops_obsidian', fitClearance: 1.04, openAmount: 0.6, hasLaserModule: true, hasRetentionStrap: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Desert Patrol Visor',
            values: { colorway: 'desert_tan', fitClearance: 1.0, openAmount: 0.4, hasLaserModule: false, hasRetentionStrap: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_combat_helmet', 'ballistic_half_mask', 'tactical_ammo_pouch', 'laser_rangefinder_optic'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
        makeCurvedPatch, makeLatheProfile, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_matte', 'desert_tan', 'specops_obsidian'], 'ranger_matte');
    const fitClearance = clamp(options.fitClearance, 0.92, 1.16, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasLaserModule = options.hasLaserModule !== undefined ? Boolean(options.hasLaserModule) : true;
    const hasRetentionStrap = options.hasRetentionStrap !== undefined ? Boolean(options.hasRetentionStrap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, openAmount, hasLaserModule, hasRetentionStrap, nightMode, scale: S });

    const PALETTES = {
        ranger_matte: { frame: '#3B5241', trim: '#2E333B', foam: '#262A30', strap: '#4C5646', metal: '#B8C4D0', lens: '#FF9E2C', glow: '#00E5FF' },
        desert_tan: { frame: '#C2A374', trim: '#5A4A36', foam: '#342D26', strap: '#9E855E', metal: '#D4A24C', lens: '#8FD3F4', glow: '#FF9E2C' },
        specops_obsidian: { frame: '#2E333B', trim: '#1E2228', foam: '#1A1D22', strap: '#3A414A', metal: '#8E9AA8', lens: '#56C8FF', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_matte;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });
    const clr = evalWearableClearance('face_wear', {
        headH: 0.42, fitClearance, buildWidth: roleProfile.hostBuildWidth
    });

    const templeHalfWBase = Math.max(0.168, clr.templeHalfW || 0.176);
    const templeLenBase = Math.max(0.205, clr.templeLen || 0.22);
    const bridgeZBase = Math.max(0.026, clr.bridgeZ !== undefined ? clr.bridgeZ : 0.032);

    const L = strictLayout({
        S,
        templeHalfW: templeHalfWBase * S,
        templeLen: templeLenBase * S,
        bridgeZ: bridgeZBase * S,
        browY: 0.044 * S,
        browZ: (bridgeZBase + 0.018) * S,
        hingeY: 0.018 * S,
        hingeZ: -0.018 * S,
        lensW: templeHalfWBase * 1.84 * S,
        lensH: 0.088 * S,
        lensCenterY: -0.002 * S,
        lensCenterZ: (bridgeZBase + 0.016) * S,
        strapY: 0.008 * S,
        strapRearZ: -(templeLenBase + 0.095) * S,
        rPin: 0.0045 * S,
        rDial: 0.012 * S,
        rEmitter: 0.011 * S
    });

    const matFrame = makeMat('mat_goggle_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.50, metalness: 0.06, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_goggle_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.70, metalness: 0.05, microKind: 'knurled_grip'
    });
    const matFoam = makeMat('mat_foam_rubber', 'secondary_trim', {
        color: pal.foam, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matStrap = makeMat('mat_strap_fabric', 'cloth_accent', {
        color: pal.strap, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_metal_hw', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLens = makeMat('mat_ballistic_lens', 'glass_clear', {
        color: pal.lens, roughness: 0.10, metalness: 0.24,
        transparent: true, opacity: 0.60, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_optic_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.10,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matHudDecal = makeCanvasDecal('mat_hud_reticle', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E8FCFF';
        ctx.fillStyle = '#E8FCFF';
        ctx.lineWidth = 4;
        const cx = w * 0.5;
        const cy = h * 0.52;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.12, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.22, cy);
        ctx.lineTo(cx - w * 0.14, cy);
        ctx.moveTo(cx + w * 0.14, cy);
        ctx.lineTo(cx + w * 0.22, cy);
        ctx.moveTo(cx, cy - h * 0.22);
        ctx.lineTo(cx, cy - h * 0.14);
        ctx.moveTo(cx, cy + h * 0.14);
        ctx.lineTo(cx, cy + h * 0.26);
        ctx.stroke();
        for (let i = 1; i <= 3; i++) {
            const ty = cy + h * (0.14 + i * 0.04);
            const tw = w * (0.045 - i * 0.008);
            ctx.beginPath();
            ctx.moveTo(cx - tw, ty);
            ctx.lineTo(cx + tw, ty);
            ctx.stroke();
        }
        ctx.font = 'bold 20px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('RNG 125M', w * 0.08, h * 0.24, w * 0.34);
        ctx.textAlign = 'right';
        ctx.fillText('Z87+ BAL', w * 0.92, h * 0.24, w * 0.34);
    }, {
        width: 512, height: 256, transparent: true, alphaTest: 0.15, roughness: 0.18,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.1 : 0.15,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.15,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.1, nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('mat_brow_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#E6ECF2';
        ctx.strokeStyle = '#E6ECF2';
        ctx.lineWidth = 4;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OP3D // TAC-09', w * 0.5, h * 0.52, w - 44);
    }, {
        width: 256, height: 96, transparent: true, alphaTest: 0.25, roughness: 0.45
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_matte;
        if (matByName.mat_goggle_frame) matByName.mat_goggle_frame.color.set(p.frame);
        if (matByName.mat_goggle_trim) matByName.mat_goggle_trim.color.set(p.trim);
        if (matByName.mat_foam_rubber) matByName.mat_foam_rubber.color.set(p.foam);
        if (matByName.mat_strap_fabric) matByName.mat_strap_fabric.color.set(p.strap);
        if (matByName.mat_metal_hw) matByName.mat_metal_hw.color.set(p.metal);
        if (matByName.mat_ballistic_lens) matByName.mat_ballistic_lens.color.set(p.lens);
        if (matByName.mat_optic_glow) {
            matByName.mat_optic_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_optic_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_optic_glow, p.glow, 1.45);
        }
        if (matByName.mat_hud_reticle) {
            setDayEmissive(matByName.mat_hud_reticle, p.glow, 0.15);
            setNightEmissive(matByName.mat_hud_reticle, p.glow, 1.1);
        }
    });

    // ---- 1. Stationary Inner Brow Chassis, Gasket & Nose Bridge ----
    const browPts = [
        [-L.templeHalfW, L.hingeY + 0.012 * S, L.hingeZ + 0.008 * S],
        [-L.templeHalfW * 0.82, L.browY - 0.006 * S, L.bridgeZ * 0.72],
        [-L.templeHalfW * 0.42, L.browY, L.bridgeZ + 0.010 * S],
        [0, L.browY + 0.004 * S, L.bridgeZ + 0.014 * S],
        [L.templeHalfW * 0.42, L.browY, L.bridgeZ + 0.010 * S],
        [L.templeHalfW * 0.82, L.browY - 0.006 * S, L.bridgeZ * 0.72],
        [L.templeHalfW, L.hingeY + 0.012 * S, L.hingeZ + 0.008 * S]
    ];
    const browChassis = markNamedPart(makeMesh(
        'goggle_brow_chassis',
        makeTaperedTube(browPts, [0.014 * S, 0.017 * S, 0.019 * S, 0.020 * S, 0.019 * S, 0.017 * S, 0.014 * S], 22, 8, { profile: 'rect', aspect: 1.15, normalHint: [0, 1, 0] }),
        matFrame
    ));
    animGroup.add(browChassis);

    const gasketPts = [
        [-L.templeHalfW * 0.86, L.hingeY - 0.004 * S, L.hingeZ + 0.012 * S],
        [-L.templeHalfW * 0.72, L.browY - 0.012 * S, L.bridgeZ * 0.42],
        [-L.templeHalfW * 0.36, L.browY - 0.008 * S, L.bridgeZ - 0.006 * S],
        [0, L.browY - 0.006 * S, L.bridgeZ - 0.004 * S],
        [L.templeHalfW * 0.36, L.browY - 0.008 * S, L.bridgeZ - 0.006 * S],
        [L.templeHalfW * 0.72, L.browY - 0.012 * S, L.bridgeZ * 0.42],
        [L.templeHalfW * 0.86, L.hingeY - 0.004 * S, L.hingeZ + 0.012 * S]
    ];
    animGroup.add(makeMesh(
        'goggle_foam_gasket',
        makeTaperedTube(gasketPts, [0.011 * S, 0.013 * S, 0.014 * S, 0.013 * S, 0.014 * S, 0.013 * S, 0.011 * S], 20, 8, { profile: 'd_trim', aspect: 1.1, normalHint: [0, 0, -1] }),
        matFoam
    ));

    const noseBridge = markNamedPart(makeMesh(
        'nose_bridge_saddle',
        makeRoundedBox(0.036 * S, 0.044 * S, 0.022 * S, 0.006 * S, 2, 2.4),
        matTrim
    ));
    noseBridge.position.set(0, 0.016 * S, L.bridgeZ + 0.002 * S);
    animGroup.add(noseBridge);

    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const pad = makeMesh(`nose_pad_${tag}`, makeRoundedBox(0.014 * S, 0.024 * S, 0.012 * S, 0.004 * S, 2, 2.5), matFoam);
        pad.position.set(sgn * 0.018 * S, -0.004 * S, L.bridgeZ - 0.005 * S);
        pad.rotation.set(0.12, -sgn * 0.32, sgn * 0.18);
        animGroup.add(pad);

        const vent = makeMesh(`brow_vent_${tag}`, makeRecessedPanel(0.056 * S, 0.012 * S, 0.018 * S, 0.004 * S, 0.005 * S, 0.002 * S, { upAxis: '+y' }), matTrim);
        vent.position.set(sgn * 0.072 * S, L.browY + 0.014 * S, L.bridgeZ + 0.008 * S);
        vent.rotation.y = -sgn * 0.16;
        animGroup.add(vent);

        const trunnion = makeMesh(`flip_trunnion_${tag}`, makeRoundedBox(0.022 * S, 0.020 * S, 0.024 * S, 0.005 * S, 2, 2.4), matMetal);
        trunnion.position.set(sgn * 0.052 * S, L.browY + 0.002 * S, L.browZ - 0.002 * S);
        animGroup.add(trunnion);

        const hingeBlock = makeMesh(`temple_hinge_housing_${tag}`, makeRoundedBox(0.024 * S, 0.032 * S, 0.034 * S, 0.005 * S, 2, 2.3), matMetal);
        hingeBlock.position.set(sgn * (L.templeHalfW - 0.004 * S), L.hingeY + 0.004 * S, L.hingeZ + 0.008 * S);
        animGroup.add(hingeBlock);

        const hingePin = makeMesh(`temple_hinge_pin_${tag}`, new THREE.CylinderGeometry(L.rPin, L.rPin, 0.038 * S, 8), matTrim);
        hingePin.position.set(sgn * L.templeHalfW, L.hingeY + 0.004 * S, L.hingeZ);
        animGroup.add(hingePin);
    }

    // ---- 2. Articulated Flip-Up Ballistic Visor Carriage (frame_flip_pivot) ----
    const frameFlipPivot = markNamedPart(mountPivotAtLocal('frame_flip_pivot', animGroup, [0, L.browY + 0.002 * S, L.browZ], {
        role: 'visor_flip', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const frameFlipOffset = makeOffsetGroup(frameFlipPivot, 'frame_flip_offset', { rot: [-openAmount * (Math.PI * 0.46), 0, 0] });

    const dyFlip = L.lensCenterY - (L.browY + 0.002 * S);
    const dzFlip = L.lensCenterZ - L.browZ;

    const visorCrest = markNamedPart(makeMesh(
        'visor_brow_shroud',
        makeRoundedBox(L.lensW * 0.56, 0.022 * S, 0.026 * S, 0.006 * S, 2, 2.4),
        matFrame
    ));
    visorCrest.position.set(0, 0.006 * S, dzFlip + 0.014 * S);
    frameFlipOffset.add(visorCrest);

    const upperVisorPts = [
        [-L.templeHalfW * 0.94, dyFlip + 0.034 * S, dzFlip - 0.026 * S],
        [-L.templeHalfW * 0.62, dyFlip + 0.044 * S, dzFlip + 0.008 * S],
        [0, dyFlip + 0.048 * S, dzFlip + 0.018 * S],
        [L.templeHalfW * 0.62, dyFlip + 0.044 * S, dzFlip + 0.008 * S],
        [L.templeHalfW * 0.94, dyFlip + 0.034 * S, dzFlip - 0.026 * S]
    ];
    frameFlipOffset.add(makeMesh(
        'visor_upper_frame',
        makeTaperedTube(upperVisorPts, [0.011 * S, 0.014 * S, 0.015 * S, 0.014 * S, 0.011 * S], 20, 8, { profile: 'rect', aspect: 1.2, normalHint: [0, 1, 0] }),
        matFrame
    ));

    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const lowerRimPts = [
            [sgn * 0.018 * S, dyFlip - 0.024 * S, dzFlip + 0.014 * S],
            [sgn * L.templeHalfW * 0.36, dyFlip - 0.046 * S, dzFlip + 0.010 * S],
            [sgn * L.templeHalfW * 0.74, dyFlip - 0.038 * S, dzFlip - 0.008 * S],
            [sgn * L.templeHalfW * 0.94, dyFlip - 0.012 * S, dzFlip - 0.026 * S],
            [sgn * L.templeHalfW * 0.94, dyFlip + 0.034 * S, dzFlip - 0.026 * S]
        ];
        frameFlipOffset.add(makeMesh(
            `visor_lower_rim_${tag}`,
            makeTaperedTube(lowerRimPts, [0.009 * S, 0.011 * S, 0.011 * S, 0.010 * S, 0.010 * S], 16, 8, { profile: 'rect', aspect: 1.1, normalHint: [0, 0, 1] }),
            matTrim
        ));

        const sideShield = makeMesh(`visor_side_shield_${tag}`, makeRoundedBox(0.014 * S, 0.056 * S, 0.044 * S, 0.004 * S, 2, 2.3), matFrame);
        sideShield.position.set(sgn * (L.templeHalfW * 0.93), dyFlip + 0.008 * S, dzFlip - 0.032 * S);
        sideShield.rotation.y = sgn * 0.16;
        frameFlipOffset.add(sideShield);

        const rivet = makeMesh(`visor_rivet_${tag}`, new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.012 * S, 8), matMetal);
        rivet.rotation.z = Math.PI * 0.5;
        rivet.position.set(sgn * (L.templeHalfW * 0.955), dyFlip + 0.012 * S, dzFlip - 0.024 * S);
        frameFlipOffset.add(rivet);
    }

    const noseGuard = makeMesh('visor_nose_guard', makeRoundedBox(0.022 * S, 0.048 * S, 0.018 * S, 0.005 * S, 2, 2.4), matTrim);
    noseGuard.position.set(0, dyFlip + 0.014 * S, dzFlip + 0.018 * S);
    frameFlipOffset.add(noseGuard);

    const lensShield = markNamedPart(makeMesh(
        'ballistic_lens_shield',
        makeCurvedPatch(L.lensW, L.lensH, 0.007 * S, 0.28, 0.08, { segX: 18, segY: 8, oval: 0.20 }),
        matLens, false
    ));
    lensShield.position.set(0, dyFlip + 0.004 * S, dzFlip + 0.013 * S);
    frameFlipOffset.add(lensShield);

    mountSurfaceDecal('hud_reticle_decal', lensShield, matHudDecal, [L.lensW * 0.62, L.lensH * 0.66], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: frameFlipOffset
    });
    mountSurfaceDecal('brow_stencil_decal', visorCrest, matStencilDecal, [L.lensW * 0.34, 0.015 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: frameFlipOffset
    });

    // ---- 3. Asymmetric Tactical Laser Rangefinder & HUD Pod (Structure Knob) ----
    if (hasLaserModule) {
        const podX = -(L.templeHalfW * 0.98 + 0.020 * S);
        const podY = dyFlip + 0.016 * S;
        const podZ = dzFlip - 0.022 * S;

        const podMount = makeMesh('laser_pod_mount', makeRoundedBox(0.028 * S, 0.024 * S, 0.036 * S, 0.005 * S, 2, 2.3), matMetal);
        podMount.position.set(podX + 0.014 * S, podY, podZ);
        frameFlipOffset.add(podMount);

        const podBody = markNamedPart(makeMesh('laser_pod_housing', makeRoundedBox(0.036 * S, 0.040 * S, 0.072 * S, 0.008 * S, 2, 2.4), matTrim));
        podBody.position.set(podX - 0.006 * S, podY, podZ + 0.006 * S);
        frameFlipOffset.add(podBody);

        const podBezel = makeMesh('laser_emitter_bezel', makeRecessedPanel(0.028 * S, 0.028 * S, 0.014 * S, 0.004 * S, 0.006 * S, 0.002 * S, { upAxis: '+z' }), matMetal);
        podBezel.position.set(podX - 0.006 * S, podY, podZ + 0.044 * S);
        frameFlipOffset.add(podBezel);

        const diode = makeMesh('laser_emitter_diode', new THREE.CylinderGeometry(L.rEmitter, L.rEmitter, 0.008 * S, 10), matGlow, false);
        diode.rotation.x = Math.PI * 0.5;
        diode.position.set(podX - 0.006 * S, podY, podZ + 0.046 * S);
        frameFlipOffset.add(diode);

        const dialGeo = makeLatheProfile([
            [0, 0], [L.rDial, 0], [L.rDial, 0.008 * S], [L.rDial * 0.85, 0.012 * S], [0, 0.012 * S]
        ], 10);
        const dial = makeMesh('laser_zero_dial', dialGeo, matMetal);
        dial.position.set(podX - 0.006 * S, podY + 0.018 * S, podZ + 0.006 * S);
        frameFlipOffset.add(dial);

        const statusLed = makeMesh('laser_status_led', makeRoundedBox(0.010 * S, 0.006 * S, 0.008 * S, 0.002 * S, 2, 2.4), matGlow, false);
        statusLed.position.set(podX - 0.006 * S, podY + 0.012 * S, podZ - 0.032 * S);
        frameFlipOffset.add(statusLed);
    }

    // ---- 4. Foldable Temple Arms (temple_l_pivot / temple_r_pivot) ----
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const templePivot = markNamedPart(mountPivotAtLocal(`temple_${tag}_pivot`, animGroup, [sgn * L.templeHalfW, L.hingeY + 0.004 * S, L.hingeZ], {
            role: 'temple_fold', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: idx === 0 ? [0, 90] : [-90, 0] }
        }));

        const armPts = [
            [0, 0, 0.006 * S],
            [0, -0.002 * S, -L.templeLen * 0.35],
            [0, -0.006 * S, -L.templeLen * 0.72],
            [-sgn * 0.006 * S, -0.014 * S, -L.templeLen]
        ];
        templePivot.add(makeMesh(
            `temple_arm_${tag}`,
            makeTaperedTube(armPts, [0.012 * S, 0.011 * S, 0.009 * S, 0.008 * S], 14, 8, { profile: 'rect', aspect: 1.55, normalHint: [0, 1, 0] }),
            matFrame
        ));

        const sockPts = [
            [0, -0.005 * S, -L.templeLen * 0.52],
            [0, -0.008 * S, -L.templeLen * 0.76],
            [-sgn * 0.007 * S, -0.016 * S, -L.templeLen * 1.02]
        ];
        templePivot.add(makeMesh(
            `temple_rubber_sleeve_${tag}`,
            makeTaperedTube(sockPts, [0.011 * S, 0.010 * S, 0.009 * S], 10, 8, { profile: 'rect', aspect: 1.45, normalHint: [0, 1, 0] }),
            matFoam
        ));

        const badge = makeMesh(`temple_badge_plate_${tag}`, makeRoundedBox(0.006 * S, 0.016 * S, 0.048 * S, 0.002 * S, 2, 2.3), matMetal);
        badge.position.set(sgn * 0.009 * S, -0.002 * S, -L.templeLen * 0.28);
        templePivot.add(badge);

        const strapLoop = makeMesh(`temple_strap_loop_${tag}`, makeRoundedBox(0.014 * S, 0.022 * S, 0.016 * S, 0.004 * S, 2, 2.3), matMetal);
        strapLoop.position.set(-sgn * 0.006 * S, -0.014 * S, -L.templeLen);
        templePivot.add(strapLoop);
    }

    // ---- 5. Rear Elastic Retention Strap & Adjustment Buckle (Structure Knob) ----
    if (hasRetentionStrap) {
        const strapPts = [
            [-L.templeHalfW + 0.006 * S, L.strapY, -L.templeLen + 0.006 * S],
            [-L.templeHalfW * 0.86, L.strapY, -L.templeLen - 0.048 * S],
            [-L.templeHalfW * 0.45, L.strapY, L.strapRearZ + 0.012 * S],
            [0, L.strapY, L.strapRearZ],
            [L.templeHalfW * 0.45, L.strapY, L.strapRearZ + 0.012 * S],
            [L.templeHalfW * 0.86, L.strapY, -L.templeLen - 0.048 * S],
            [L.templeHalfW - 0.006 * S, L.strapY, -L.templeLen + 0.006 * S]
        ];
        animGroup.add(markNamedPart(makeMesh(
            'retention_strap_band',
            makeTaperedTube(strapPts, [0.014 * S, 0.016 * S, 0.017 * S, 0.018 * S, 0.017 * S, 0.016 * S, 0.014 * S], 22, 8, { profile: 'strap', aspect: 2.2, normalHint: [0, 1, 0] }),
            matStrap
        )));

        const rearBuckle = markNamedPart(makeMesh(
            'retention_buckle_center',
            makeRecessedPanel(0.068 * S, 0.042 * S, 0.018 * S, 0.008 * S, 0.006 * S, 0.003 * S, { upAxis: '-z' }),
            matTrim
        ));
        rearBuckle.position.set(0, L.strapY, L.strapRearZ - 0.004 * S);
        animGroup.add(rearBuckle);

        const buckleBar = makeMesh('retention_buckle_bar', makeRoundedBox(0.012 * S, 0.036 * S, 0.022 * S, 0.003 * S, 2, 2.3), matMetal);
        buckleBar.position.set(0, L.strapY, L.strapRearZ - 0.004 * S);
        animGroup.add(buckleBar);

        for (const [idx, sgn] of [1, -1].entries()) {
            const tag = idx === 0 ? 'l' : 'r';
            const adjuster = makeMesh(`retention_adjuster_${tag}`, makeRoundedBox(0.014 * S, 0.038 * S, 0.024 * S, 0.004 * S, 2, 2.3), matTrim);
            adjuster.position.set(sgn * L.templeHalfW * 0.86, L.strapY, -L.templeLen - 0.048 * S);
            adjuster.rotation.y = sgn * 0.58;
            animGroup.add(adjuster);
        }
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear' });
    addSocket('optic_rail', frameFlipOffset, [-(L.templeHalfW * 0.96), dyFlip + 0.016 * S, dzFlip - 0.022 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addCollider({
        name: 'col_goggle_front', type: 'box', parentNode: frameFlipOffset,
        center: [0, dyFlip + 0.004 * S, dzFlip],
        halfExtents: [L.templeHalfW * 1.05, 0.055 * S, 0.045 * S], layer: 'equipment'
    });
    addCollider({
        name: 'col_goggle_frame_wrap', type: 'box', parentNode: animGroup,
        center: [0, L.hingeY, -(L.templeLen * 0.52)],
        halfExtents: [L.templeHalfW * 1.04, 0.048 * S, (hasRetentionStrap ? L.templeLen * 0.72 : L.templeLen * 0.52)],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}