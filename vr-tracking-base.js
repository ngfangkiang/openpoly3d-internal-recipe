// Asset: vr_tracking_base | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial XR optical tracking base station with articulated ball-head gimbal, internal IR laser rotor core, and switchable studio tripod / weighted desk plinth.
export const meta = {
    id: 'vr_tracking_base',
    name: 'VR Tracking Base Station',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'optical_sensor', 'studio_hardware'],
    sceneTags: ['vr', 'xr', 'tracking', 'lighthouse', 'sensor', 'hardware', 'product', 'studio', 'minimal'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_pro', options: ['obsidian_pro', 'arctic_studio', 'stealth_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        standHeight: { type: 'number', group: 'proportion', default: 0.58, min: 0.36, max: 0.78, step: 0.06 },
        mountStyle: { type: 'select', group: 'structure', default: 'tripod_base', options: ['tripod_base', 'weighted_plinth'] },
        hasLaserHalo: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Pro Obsidian Tripod',
            values: { colorway: 'obsidian_pro', accentColor: '', standHeight: 0.58, mountStyle: 'tripod_base', hasLaserHalo: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Desk Plinth',
            values: { colorway: 'arctic_studio', accentColor: '', standHeight: 0.36, mountStyle: 'weighted_plinth', hasLaserHalo: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Tall Studio Lighthouse',
            values: { colorway: 'stealth_gold', accentColor: '', standHeight: 0.78, mountStyle: 'tripod_base', hasLaserHalo: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Active IR Night Sweep',
            values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', standHeight: 0.64, mountStyle: 'weighted_plinth', hasLaserHalo: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Arctic Tripod',
            values: { colorway: 'arctic_studio', accentColor: '#2F6FD6', standHeight: 0.52, mountStyle: 'tripod_base', hasLaserHalo: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['vr_headset_pro', 'vr_haptic_controller', 'studio_ring_light', 'holographic_telemetry_hub'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_pro', 'arctic_studio', 'stealth_gold'], 'obsidian_pro');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const standHeight = clamp(options.standHeight, 0.36, 0.78, 0.58);
    const mountStyle = pick(options.mountStyle, ['tripod_base', 'weighted_plinth'], 'tripod_base');
    const hasLaserHalo = options.hasLaserHalo !== undefined ? Boolean(options.hasLaserHalo) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, standHeight, mountStyle, hasLaserHalo, nightMode, scale: S });

    const PALETTES = {
        obsidian_pro: { body: '#2B313B', trim: '#1B1F27', metal: '#8E99A8', chrome: '#C8D2DE', rubber: '#1F232B', glass: '#162436', glow: '#00E5FF' },
        arctic_studio: { body: '#E6ECF2', trim: '#39424E', metal: '#A8B5C4', chrome: '#DCE4EE', rubber: '#2D343E', glass: '#182A40', glow: '#2F6FD6' },
        stealth_gold: { body: '#24272D', trim: '#191B20', metal: '#D4A24C', chrome: '#E6C27A', rubber: '#1E2025', glass: '#241D16', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_pro;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const isTripod = mountStyle === 'tripod_base';
    const baseTopY = (isTripod ? 0.25 : 0.14) * S;
    const colTopY = baseTopY + standHeight * S;
    const gimbalY = colTopY + 0.085 * S;

    const L = strictLayout({
        S,
        isTripod,
        baseTopY,
        colTopY,
        gimbalY,
        rPlinth: 0.28 * S,
        plinthH: 0.14 * S,
        rTripodSpread: 0.34 * S,
        rTripodHub: 0.072 * S,
        rColOuter: 0.036 * S,
        rColInner: 0.024 * S,
        rBall: 0.044 * S,
        headW: 0.36 * S,
        headH: 0.36 * S,
        headD: 0.24 * S,
        headCenterY: 0.24 * S,
        rRing: 0.245 * S
    });

    const matBody = makeMat('mat_vr_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.08, microKind: 'panel_lines', hdrClearcoat: 0.35
    });
    const matTrim = makeMat('mat_vr_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.14
    });
    const matRubber = makeMat('mat_vr_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_vr_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88
    });
    const matChrome = makeMat('mat_vr_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_vr_optical_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_vr_ir_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matFrontPlaque = makeCanvasDecal('mat_vr_front_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F141C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(54, h * 0.5, 16, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('XR-BASE 2.0', 92, h * 0.38, w - 120);
        ctx2d.fillStyle = '#9BA8B8';
        ctx2d.font = '600 26px monospace';
        ctx2d.fillText('CH-01  100Hz  SYNC', 92, h * 0.72, w - 120);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matTopDiagram = makeCanvasDecal('mat_vr_top_diagram', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#6C7A8C';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.52, 54, Math.PI * 1.15, Math.PI * 1.85);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.52, 86, Math.PI * 1.2, Math.PI * 1.8);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E6EDF5';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('150 DEG FOV', w * 0.5, h * 0.78, w - 48);
    }, { width: 384, height: 256, roughness: 0.35, metalness: 0.1 });

    const matRearLabel = makeCanvasDecal('mat_vr_rear_label', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#11151C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#556070';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OP3D-LH2 TRACKER', 28, h * 0.28, w - 56);
        ctx2d.fillStyle = '#9BA8B8';
        ctx2d.font = '600 24px monospace';
        ctx2d.fillText('12V DC  1.5A  USB-C', 28, h * 0.56, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillText('CLASS 1 IR LASER', 28, h * 0.80, w - 56);
    }, { width: 512, height: 192, roughness: 0.48, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_pro;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vr_body) matByName.mat_vr_body.color.set(p.body);
        if (matByName.mat_vr_trim) matByName.mat_vr_trim.color.set(p.trim);
        if (matByName.mat_vr_metal) matByName.mat_vr_metal.color.set(p.metal);
        if (matByName.mat_vr_chrome) matByName.mat_vr_chrome.color.set(p.chrome);
        if (matByName.mat_vr_rubber) matByName.mat_vr_rubber.color.set(p.rubber);
        if (matByName.mat_vr_optical_glass) matByName.mat_vr_optical_glass.color.set(p.glass);
        if (matByName.mat_vr_ir_glow) {
            matByName.mat_vr_ir_glow.color.set(g);
            setDayEmissive(matByName.mat_vr_ir_glow, g, 0.38);
            setNightEmissive(matByName.mat_vr_ir_glow, g, 1.55);
        }
        if (matByName.mat_vr_front_plaque) {
            setDayEmissive(matByName.mat_vr_front_plaque, g, 0.25);
            setNightEmissive(matByName.mat_vr_front_plaque, g, 1.25);
        }
    });

    const seg24 = lodSeg(24, 14);
    const seg16 = lodSeg(16, 10);

    if (L.isTripod) {
        const hubGeo = makeLatheProfile([
            [0, 0.16 * S],
            [0.056 * S, 0.16 * S],
            [L.rTripodHub, 0.175 * S],
            [L.rTripodHub, 0.235 * S],
            [0.058 * S, L.baseTopY],
            [0, L.baseTopY]
        ], seg24);
        const tripodHub = markNamedPart(makeMesh('tripod_center_hub', hubGeo, matMetal));
        animGroup.add(tripodHub);

        const spreaderRing = makeMesh('tripod_spreader_ring', makeLatheProfile([
            [0, 0.085 * S],
            [0.044 * S, 0.085 * S],
            [0.048 * S, 0.105 * S],
            [0.044 * S, 0.125 * S],
            [0, 0.125 * S]
        ], seg16), matTrim);
        animGroup.add(spreaderRing);

        const hubStem = makeMesh('tripod_lower_stem', makeLatheProfile([
            [0, 0.075 * S],
            [0.022 * S, 0.075 * S],
            [0.022 * S, 0.175 * S],
            [0, 0.175 * S]
        ], seg16), matChrome);
        animGroup.add(hubStem);

        const footGeo = makeLatheProfile([
            [0, 0],
            [0.036 * S, 0],
            [0.038 * S, 0.014 * S],
            [0.028 * S, 0.034 * S],
            [0, 0.034 * S]
        ], seg16);

        const legAngles = [Math.PI * 0.22, Math.PI * 0.78, Math.PI * 1.5];
        for (const [idx, ang] of legAngles.entries()) {
            const cx = Math.cos(ang);
            const cz = Math.sin(ang);
            const pHub = [cx * (L.rTripodHub * 0.85), 0.205 * S, cz * (L.rTripodHub * 0.85)];
            const pMid = [cx * (L.rTripodSpread * 0.56), 0.115 * S, cz * (L.rTripodSpread * 0.56)];
            const pFoot = [cx * L.rTripodSpread, 0.024 * S, cz * L.rTripodSpread];

            const knuckle = makeMesh(`tripod_knuckle_${idx}`, makeRoundedBox(0.038 * S, 0.042 * S, 0.038 * S, 0.008 * S, 2, roleProfile.smoothness), matTrim);
            knuckle.position.set(pHub[0], pHub[1], pHub[2]);
            knuckle.rotation.y = -ang;
            animGroup.add(knuckle);

            makeStrutBetween(`tripod_leg_upper_${idx}`, pHub, pMid, [0.017 * S, 0.015 * S], matBody, { embed: 0.012 * S, radialSeg: 10, parent: animGroup });
            makeStrutBetween(`tripod_leg_lower_${idx}`, pMid, pFoot, [0.012 * S, 0.010 * S], matChrome, { embed: 0.012 * S, radialSeg: 10, parent: animGroup });
            makeStrutBetween(`tripod_spreader_${idx}`, [cx * 0.038 * S, 0.105 * S, cz * 0.038 * S], pMid, [0.008 * S, 0.008 * S], matMetal, { embed: 0.010 * S, radialSeg: 8, parent: animGroup });

            const clampRing = makeMesh(`tripod_leg_clamp_${idx}`, makeRoundedBox(0.032 * S, 0.026 * S, 0.032 * S, 0.006 * S, 2, 2.4), matRubber);
            clampRing.position.set(pMid[0], pMid[1], pMid[2]);
            clampRing.rotation.y = -ang;
            animGroup.add(clampRing);

            const foot = makeMesh(`tripod_foot_${idx}`, footGeo, matRubber);
            foot.position.set(cx * L.rTripodSpread, 0, cz * L.rTripodSpread);
            animGroup.add(foot);
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh('base_plaque_bezel', makeRoundedBox(0.115 * S, 0.048 * S, 0.026 * S, 0.008 * S, 2, 2.6), matTrim));
        mountOnBounds(plaqueHousing, tripodHub, '+z', 0.008 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('base_plaque_face', plaqueHousing, matFrontPlaque, [0.098 * S, 0.036 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });
    } else {
        const plinthBody = markNamedPart(makeMesh('weighted_plinth_body', makeLatheProfile([
            [0, 0.014 * S],
            [L.rPlinth, 0.014 * S],
            [L.rPlinth, 0.055 * S],
            [L.rPlinth * 0.92, 0.088 * S],
            [L.rPlinth * 0.84, L.plinthH - 0.016 * S],
            [L.rPlinth * 0.78, L.plinthH],
            [0, L.plinthH]
        ], seg24), matBody));
        animGroup.add(plinthBody);

        const rubberPad = makeMesh('weighted_plinth_rubber', makeLatheProfile([
            [0, 0],
            [L.rPlinth * 0.96, 0],
            [L.rPlinth * 0.98, 0.018 * S],
            [0, 0.018 * S]
        ], seg24), matRubber);
        animGroup.add(rubberPad);

        const metalTrimRing = makeMesh('weighted_plinth_trim_ring', makeLatheProfile([
            [0, 0.084 * S],
            [L.rPlinth * 0.935, 0.084 * S],
            [L.rPlinth * 0.935, 0.098 * S],
            [L.rPlinth * 0.88, 0.102 * S],
            [0, 0.102 * S]
        ], seg24), matMetal);
        animGroup.add(metalTrimRing);

        const plinthGlowBar = makeMesh('weighted_plinth_status_bar', makeRoundedBox(0.16 * S, 0.012 * S, 0.018 * S, 0.004 * S, 2, 2.5), matGlow, false);
        plinthGlowBar.position.set(0, L.plinthH - 0.014 * S, L.rPlinth * 0.79);
        animGroup.add(plinthGlowBar);

        const plaqueHousing = markNamedPart(makeMesh('base_plaque_bezel', makeRoundedBox(0.22 * S, 0.068 * S, 0.036 * S, 0.010 * S, 2, 2.6), matMetal));
        mountOnBounds(plaqueHousing, plinthBody, '+z', 0.012 * S, [0, -0.014 * S, 0], animGroup);
        mountSurfaceDecal('base_plaque_face', plaqueHousing, matFrontPlaque, [0.188 * S, 0.052 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });
    }

    const colMidY = L.baseTopY + (L.colTopY - L.baseTopY) * 0.56;
    const colBaseCollar = makeMesh('column_base_collar', makeLatheProfile([
        [0, L.baseTopY - 0.010 * S],
        [0.058 * S, L.baseTopY - 0.010 * S],
        [0.056 * S, L.baseTopY + 0.022 * S],
        [0.044 * S, L.baseTopY + 0.036 * S],
        [0, L.baseTopY + 0.036 * S]
    ], seg24), matTrim);
    animGroup.add(colBaseCollar);

    const colOuter = markNamedPart(makeMesh('column_outer_mast', makeLatheProfile([
        [0, L.baseTopY],
        [L.rColOuter, L.baseTopY],
        [L.rColOuter, colMidY],
        [0, colMidY]
    ], seg24), matBody));
    animGroup.add(colOuter);

    const twistCollar = makeMesh('column_twist_lock', makeLatheProfile([
        [0, colMidY - 0.028 * S],
        [L.rColOuter + 0.008 * S, colMidY - 0.028 * S],
        [L.rColOuter + 0.012 * S, colMidY - 0.014 * S],
        [L.rColOuter + 0.012 * S, colMidY + 0.018 * S],
        [L.rColOuter + 0.005 * S, colMidY + 0.028 * S],
        [0, colMidY + 0.028 * S]
    ], seg24), matRubber);
    animGroup.add(twistCollar);

    const colInner = makeMesh('column_inner_rod', makeLatheProfile([
        [0, colMidY - 0.015 * S],
        [L.rColInner, colMidY - 0.015 * S],
        [L.rColInner, L.colTopY + 0.015 * S],
        [0, L.colTopY + 0.015 * S]
    ], seg24), matChrome);
    animGroup.add(colInner);

    const gimbalCup = markNamedPart(makeMesh('gimbal_cup_housing', makeLatheProfile([
        [0, L.colTopY - 0.008 * S],
        [0.042 * S, L.colTopY - 0.008 * S],
        [0.058 * S, L.colTopY + 0.016 * S],
        [0.060 * S, L.gimbalY - 0.004 * S],
        [0.048 * S, L.gimbalY + 0.012 * S],
        [0, L.gimbalY + 0.012 * S]
    ], seg24), matMetal));
    animGroup.add(gimbalCup);

    const lockKnobGeo = makeLatheProfile([
        [0, 0],
        [0.016 * S, 0],
        [0.018 * S, 0.026 * S],
        [0.028 * S, 0.032 * S],
        [0.028 * S, 0.052 * S],
        [0.022 * S, 0.058 * S],
        [0, 0.058 * S]
    ], seg16);
    const lockKnob = makeMesh('gimbal_tension_knob', lockKnobGeo, matTrim);
    lockKnob.rotation.z = -Math.PI * 0.5;
    lockKnob.position.set(0.048 * S, L.colTopY + 0.042 * S, 0);
    animGroup.add(lockKnob);

    const ballJoint = makeMesh('gimbal_ball_sphere', new THREE.SphereGeometry(L.rBall, seg16, 12), matChrome);
    ballJoint.position.set(0, L.gimbalY, 0);
    animGroup.add(ballJoint);

    const headTiltPivot = markNamedPart(mountPivotAtLocal('head_tilt_pivot', animGroup, [0, L.gimbalY, 0], {
        role: 'sensor_tilt', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-35, 35], y: [-60, 60] }
    }));
    const headTiltOffset = makeOffsetGroup(headTiltPivot, 'head_tilt_offset', { rot: [0.16, 0, 0] });

    const ballNeck = makeMesh('head_mount_neck', makeLatheProfile([
        [0, 0],
        [0.022 * S, 0],
        [0.024 * S, 0.058 * S],
        [0.052 * S, 0.066 * S],
        [0.052 * S, 0.088 * S],
        [0, 0.088 * S]
    ], seg16), matMetal);
    headTiltOffset.add(ballNeck);

    const headBody = markNamedPart(makeMesh('tracker_head_chassis', makeRoundedBox(L.headW, L.headH, L.headD, 0.064 * S, 3, 2.6), matBody));
    headBody.position.set(0, L.headCenterY, 0);
    headTiltOffset.add(headBody);

    const frontBay = markNamedPart(makeMesh('tracker_optical_bay', makeRecessedPanel(L.headW * 0.82, L.headH * 0.78, 0.056 * S, 0.028 * S, 0.036 * S, 0.008 * S, { upAxis: '+z' }), matTrim));
    frontBay.position.set(0, L.headCenterY - 0.008 * S, L.headD * 0.5 + 0.016 * S);
    headTiltOffset.add(frontBay);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', headTiltOffset, [0, L.headCenterY - 0.008 * S, L.headD * 0.5 + 0.024 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorDrum = makeMesh('ir_rotor_drum', bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.068 * S, 0.068 * S, 0.13 * S, 8))), matChrome);
    corePivot.add(rotorDrum);
    const rotorHubTop = makeMesh('ir_rotor_cap_top', makeLatheProfile([
        [0, 0.060 * S],
        [0.072 * S, 0.060 * S],
        [0.064 * S, 0.078 * S],
        [0, 0.078 * S]
    ], seg16), matMetal);
    const rotorHubBot = makeMesh('ir_rotor_cap_bot', makeLatheProfile([
        [0, -0.078 * S],
        [0.064 * S, -0.078 * S],
        [0.072 * S, -0.060 * S],
        [0, -0.060 * S]
    ], seg16), matMetal);
    corePivot.add(rotorHubTop, rotorHubBot);

    const emitterGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    for (const sx of [-1, 1]) {
        const diode = makeMesh(`ir_laser_diode_${sx > 0 ? 'l' : 'r'}`, emitterGeo, matGlow, false);
        diode.position.set(sx * 0.058 * S, 0, 0.016 * S);
        corePivot.add(diode);
    }
    emitterGeo.dispose();

    const frontGlass = markNamedPart(makeMesh('tracker_optical_faceplate', makeRoundedBox(L.headW * 0.75, L.headH * 0.71, 0.014 * S, 0.005 * S, 2, 2.6), matGlass, false));
    frontGlass.position.set(0, L.headCenterY - 0.008 * S, L.headD * 0.5 + 0.045 * S);
    headTiltOffset.add(frontGlass);

    const statusLedBezel = makeMesh('tracker_status_bezel', makeRoundedBox(0.088 * S, 0.022 * S, 0.016 * S, 0.006 * S, 2, 2.5), matTrim);
    statusLedBezel.position.set(0, L.headCenterY + L.headH * 0.415, L.headD * 0.5 + 0.004 * S);
    const statusLed = makeMesh('tracker_status_led', makeRoundedBox(0.062 * S, 0.010 * S, 0.012 * S, 0.004 * S, 2, 2.5), matGlow, false);
    statusLed.position.set(0, L.headCenterY + L.headH * 0.415, L.headD * 0.5 + 0.009 * S);
    headTiltOffset.add(statusLedBezel, statusLed);

    const screwGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.012 * S, 8);
    screwGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const screw = makeMesh(`front_bezel_fastener_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matMetal);
            screw.position.set(sx * (L.headW * 0.39), L.headCenterY - 0.008 * S + sy * (L.headH * 0.365), L.headD * 0.5 + 0.044 * S);
            headTiltOffset.add(screw);
        }

        const sideVent = makeMesh(`side_heatsink_bay_${sx > 0 ? 'l' : 'r'}`, makeRecessedPanel(0.032 * S, L.headH * 0.52, L.headD * 0.54, 0.018 * S, 0.016 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' }), matTrim);
        sideVent.position.set(sx * (L.headW * 0.5 + 0.008 * S), L.headCenterY, -0.01 * S);
        headTiltOffset.add(sideVent);

        for (let f = -1; f <= 1; f++) {
            const rib = makeMesh(`side_vent_rib_${sx > 0 ? 'l' : 'r'}_${f + 1}`, makeRoundedBox(0.012 * S, 0.014 * S, L.headD * 0.42, 0.003 * S, 2, 2.4), matMetal);
            rib.position.set(sx * (L.headW * 0.5 + 0.016 * S), L.headCenterY + f * 0.042 * S, -0.01 * S);
            headTiltOffset.add(rib);
        }
    }
    screwGeo.dispose();

    const topPlate = makeMesh('tracker_top_brand_plate', makeRoundedBox(L.headW * 0.62, 0.018 * S, L.headD * 0.58, 0.006 * S, 2, 2.5), matMetal);
    topPlate.position.set(0, L.headCenterY + L.headH * 0.5 + 0.004 * S, 0);
    headTiltOffset.add(topPlate);
    mountSurfaceDecal('tracker_top_diagram', topPlate, matTopDiagram, [L.headW * 0.52, L.headD * 0.46], { face: '+y', surfaceOffset: 0.0045 * S, parent: headTiltOffset });

    const rearIoBay = markNamedPart(makeMesh('tracker_rear_io_bay', makeRecessedPanel(L.headW * 0.68, L.headH * 0.58, 0.044 * S, 0.022 * S, 0.024 * S, 0.006 * S, { upAxis: '-z' }), matTrim));
    rearIoBay.position.set(0, L.headCenterY - 0.015 * S, -L.headD * 0.5 - 0.012 * S);
    headTiltOffset.add(rearIoBay);

    const rearThreadBoss = makeMesh('rear_wallmount_boss', makeLatheProfile([
        [0, 0],
        [0.032 * S, 0],
        [0.032 * S, 0.018 * S],
        [0.024 * S, 0.024 * S],
        [0, 0.024 * S]
    ], seg16), matMetal);
    rearThreadBoss.rotation.x = -Math.PI * 0.5;
    rearThreadBoss.position.set(0, L.headCenterY + 0.018 * S, -L.headD * 0.5 - 0.008 * S);
    headTiltOffset.add(rearThreadBoss);

    const dcJack = makeMesh('rear_dc_power_jack', makeLatheProfile([
        [0, 0],
        [0.015 * S, 0],
        [0.015 * S, 0.022 * S],
        [0.011 * S, 0.026 * S],
        [0, 0.026 * S]
    ], 12), matChrome);
    dcJack.rotation.x = -Math.PI * 0.5;
    dcJack.position.set(-0.062 * S, L.headCenterY - 0.055 * S, -L.headD * 0.5 - 0.008 * S);
    headTiltOffset.add(dcJack);

    const usbcPort = makeMesh('rear_usbc_port', makeRoundedBox(0.036 * S, 0.016 * S, 0.018 * S, 0.005 * S, 2, 2.5), matChrome);
    usbcPort.position.set(0.056 * S, L.headCenterY - 0.055 * S, -L.headD * 0.5 - 0.014 * S);
    const syncBtn = makeMesh('rear_channel_button', makeRoundedBox(0.022 * S, 0.022 * S, 0.016 * S, 0.006 * S, 2, 2.5), matGlow, false);
    syncBtn.position.set(0, L.headCenterY - 0.055 * S, -L.headD * 0.5 - 0.014 * S);
    headTiltOffset.add(usbcPort, syncBtn);

    const rearSpecPlate = makeMesh('rear_spec_plate', makeRoundedBox(L.headW * 0.56, 0.064 * S, 0.014 * S, 0.004 * S, 2, 2.5), matTrim);
    rearSpecPlate.position.set(0, L.headCenterY + L.headH * 0.34, -L.headD * 0.5 - 0.006 * S);
    headTiltOffset.add(rearSpecPlate);
    mountSurfaceDecal('rear_spec_label', rearSpecPlate, matRearLabel, [L.headW * 0.50, 0.052 * S], { face: '-z', surfaceOffset: 0.0045 * S, parent: headTiltOffset });

    const cableCurve = [
        [-0.062 * S, L.headCenterY - 0.055 * S, -L.headD * 0.5 - 0.022 * S],
        [-0.068 * S, L.headCenterY - 0.075 * S, -L.headD * 0.5 - 0.062 * S],
        [-0.048 * S, L.headCenterY - 0.16 * S, -L.headD * 0.5 - 0.048 * S],
        [-0.026 * S, 0.035 * S, -0.046 * S]
    ];
    const powerCable = makeMesh('rear_power_cable', makeTaperedTube(cableCurve, [0.011 * S, 0.009 * S, 0.009 * S, 0.009 * S], 14, 8, { profile: 'round' }), matRubber);
    headTiltOffset.add(powerCable);

    if (hasLaserHalo) {
        const finPts = [
            [0, -0.08 * S],
            [0.052 * S, -0.055 * S],
            [0.062 * S, 0.035 * S],
            [0.018 * S, 0.085 * S],
            [0, 0.085 * S]
        ];
        const finGeoL = makeBeveledExtrude(finPts, 0.024 * S, 0.005 * S, { bevelSegments: 2, cornerRadius: 0.006 * S });
        for (const sx of [-1, 1]) {
            const fin = makeMesh(`ir_sync_fin_${sx > 0 ? 'l' : 'r'}`, finGeoL, matMetal);
            fin.position.set(sx * (L.headW * 0.5 + 0.014 * S), L.headCenterY, 0.025 * S);
            if (sx < 0) fin.rotation.y = Math.PI;
            headTiltOffset.add(fin);
        }

        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', headTiltOffset, [0, L.headCenterY - 0.008 * S, L.headD * 0.5 + 0.052 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const haloRingGeo = new THREE.TorusGeometry(L.rRing, 0.011 * S, 8, seg24);
        const haloRing = makeMesh('ir_sweep_halo_ring', haloRingGeo, matMetal);
        ringPivot.add(haloRing);
        haloRingGeo.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
        for (const [idx, ang] of [0, Math.PI].entries()) {
            const node = makeMesh(`ir_sweep_node_${idx}`, nodeGeo, matGlow, false);
            node.position.set(Math.cos(ang) * L.rRing, Math.sin(ang) * L.rRing, 0);
            ringPivot.add(node);
        }
        nodeGeo.dispose();
    }

    const topSocketY = L.gimbalY + L.headCenterY + L.headH * 0.5 + 0.14 * S;
    addSocket('label_anchor', animGroup, [0, topSocketY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('vfx_emitter', headTiltOffset, [0, L.headCenterY - 0.008 * S, L.headD * 0.5 + 0.06 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_vr_base_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(headTiltOffset, { name: 'col_vr_sensor_head', type: 'box', parentNode: headTiltOffset, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}