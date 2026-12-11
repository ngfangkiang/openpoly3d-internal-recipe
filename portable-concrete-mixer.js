// Asset: portable_concrete_mixer | Pack: construction | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Blueprint: Tubular wheeled A-frame, asymmetric side motor + beacon, tilted yoke cradle, spinning double-wall concrete drum + ring gear.

export const meta = {
    id: 'portable_concrete_mixer',
    name: 'Portable Concrete Mixer',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'tilt_drum', 'construction_tool', 'pipe_ports'],
    sceneTags: ['concrete_mixer', 'cement', 'construction', 'machinery', 'industrial', 'site_equipment'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'site_orange', 'industrial_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        drumTiltDeg: { type: 'number', group: 'proportion', default: 28, min: 10, max: 48, step: 2 },
        hasSplashGuard: { type: 'boolean', group: 'structure', default: true },
        hasTowBar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Yellow Site Mixer',
            values: { colorway: 'hazard_yellow', accentColor: '', drumTiltDeg: 28, hasSplashGuard: true, hasTowBar: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Utility Mixer',
            values: { colorway: 'site_orange', accentColor: '', drumTiltDeg: 16, hasSplashGuard: false, hasTowBar: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Duty 180L Mixer',
            values: { colorway: 'hazard_yellow', accentColor: '#FF6A00', drumTiltDeg: 40, hasSplashGuard: true, hasTowBar: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Shift Active Beacon',
            values: { colorway: 'industrial_blue', accentColor: '#FF9E2C', drumTiltDeg: 32, hasSplashGuard: true, hasTowBar: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'High-Tilt Pouring Mode',
            values: { colorway: 'site_orange', accentColor: '#00E5FF', drumTiltDeg: 46, hasSplashGuard: false, hasTowBar: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['plate_compactor', 'site_generator_trailer', 'heavy_site_wheelbarrow', 'concrete_power_trowel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'site_orange', 'industrial_blue'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const drumTiltDeg = clamp(options.drumTiltDeg, 10, 48, 28);
    const hasSplashGuard = options.hasSplashGuard !== undefined ? Boolean(options.hasSplashGuard) : true;
    const hasTowBar = options.hasTowBar !== undefined ? Boolean(options.hasTowBar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, drumTiltDeg, hasSplashGuard, hasTowBar, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_yellow: { paint: '#E8A81E', frame: '#2E343D', glow: '#FF9E2C', stripe: '#1D2128' },
        site_orange: { paint: '#DF5A26', frame: '#323842', glow: '#FF9E2C', stripe: '#1F232A' },
        industrial_blue: { paint: '#2D6DB4', frame: '#2B313A', glow: '#00E5FF', stripe: '#E8A81E' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rWheel: 0.21 * S,
        tireW: 0.085 * S,
        wheelTrackHalf: 0.49 * S,
        rearAxleZ: -0.36 * S,
        frontLegZ: 0.39 * S,
        frameY: 0.30 * S,
        frameHalfW: 0.30 * S,
        trunnionY: 0.88 * S,
        trunnionZ: 0.02 * S,
        yokeHalfW: 0.42 * S,
        rDrumBase: 0.24 * S,
        rDrumMax: 0.36 * S,
        rDrumMouth: 0.21 * S,
        drumH: 0.72 * S,
        rRingGear: 0.388 * S,
        rTiltWheel: 0.20 * S,
        rPinion: 0.085 * S,
        motorX: -0.58 * S,
        motorY: 0.66 * S,
        motorZ: -0.02 * S,
        motorW: 0.26 * S,
        motorH: 0.36 * S,
        motorD: 0.38 * S,
        tiltRad: (drumTiltDeg * Math.PI) / 180
    });

    const smooth = roleProfile.smoothness || 2.4;

    const matPaint = makeMat('mat_mixer_paint', 'primary_surface', {
        color: pal.paint, roughness: 0.36, metalness: 0.32, hdrMetalness: 0.56,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matDrumPaint = makeMat('mat_mixer_drum_paint', 'primary_surface', {
        color: pal.paint, roughness: 0.36, metalness: 0.34, hdrMetalness: 0.58,
        aoAxis: 'radial_y', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_mixer_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.46, metalness: 0.46, hdrMetalness: 0.80,
        microKind: 'panel_lines'
    });
    const matSpinIron = makeMat('mat_mixer_spin_iron', 'metal_hardware', {
        color: '#464E5A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        aoAxis: 'radial_y'
    });
    const matPinionSteel = makeMat('mat_mixer_pinion', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matSteel = makeMat('mat_mixer_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_mixer_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_mixer_rubber', 'secondary_trim', {
        color: '#252930', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matWheelTire = makeMat('mat_mixer_tire', 'secondary_trim', {
        color: '#23272E', roughness: 0.88, metalness: 0.02, microKind: 'rubber',
        aoAxis: 'radial_x'
    });
    const matWheelRim = makeMat('mat_mixer_wheel_rim', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_x'
    });
    const matConcrete = makeMat('mat_mixer_concrete', 'stone_mineral', {
        color: '#808790', roughness: 0.64, metalness: 0.04, microKind: 'stone',
        aoAxis: 'radial_y'
    });
    const matGlow = makeMat('mat_mixer_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matGlass = makeMat('mat_mixer_glass', 'glass_clear', {
        color: '#E6F4FA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mixer_paint) matByName.mat_mixer_paint.color.set(p.paint);
        if (matByName.mat_mixer_drum_paint) matByName.mat_mixer_drum_paint.color.set(p.paint);
        if (matByName.mat_mixer_frame) matByName.mat_mixer_frame.color.set(p.frame);
        if (matByName.mat_mixer_beacon) {
            matByName.mat_mixer_beacon.color.set(g);
            setDayEmissive(matByName.mat_mixer_beacon, g, 0.28);
            setNightEmissive(matByName.mat_mixer_beacon, g, 1.55);
        }
    });

    // ---- 1. Tubular Base Chassis & Support Stand ----
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.064 * S, 0.84 * S, 0.012 * S, 2, smooth));
    for (const sx of [-1, 1]) {
        const rail = markNamedPart(makeMesh(`mixer_frame_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matFrame));
        rail.position.set(sx * L.frameHalfW, L.frameY, 0.01 * S);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const crossGeo = makeRoundedBox(L.frameHalfW * 2 + 0.06 * S, 0.056 * S, 0.056 * S, 0.012 * S, 1, smooth);
    for (const [idx, zPos] of [[1, -0.32 * S], [2, 0.02 * S], [3, 0.36 * S]]) {
        const bar = makeMesh(`mixer_frame_cross_${idx}`, crossGeo, matFrame);
        bar.position.set(0, L.frameY, zPos);
        animGroup.add(bar);
    }
    crossGeo.dispose();

    // Front T-stand leg & rubber anti-vibration pads (bottom strictly at y = 0)
    const frontFootBar = markNamedPart(makeMesh('mixer_front_foot_bar', makeRoundedBox(0.54 * S, 0.048 * S, 0.058 * S, 0.012 * S, 2, smooth), matFrame));
    frontFootBar.position.set(0, 0.052 * S, L.frontLegZ);
    animGroup.add(frontFootBar);

    const padGeo = makeRoundedBox(0.11 * S, 0.040 * S, 0.10 * S, 0.012 * S, 2, smooth);
    for (const sx of [-1, 1]) {
        const pad = makeMesh(`mixer_front_foot_pad_${sx > 0 ? 'l' : 'r'}`, padGeo, matRubber);
        pad.position.set(sx * 0.21 * S, 0.020 * S, L.frontLegZ);
        animGroup.add(pad);
        makeStrutBetween(`mixer_front_leg_${sx > 0 ? 'l' : 'r'}`, [sx * 0.22 * S, 0.055 * S, L.frontLegZ], [sx * L.frameHalfW, L.frameY, 0.35 * S], [0.026 * S, 0.026 * S], matFrame, { embed: 0.02 * S, radialSeg: 10, parent: animGroup });
        makeStrutBetween(`mixer_front_brace_${sx > 0 ? 'l' : 'r'}`, [sx * 0.21 * S, 0.08 * S, L.frontLegZ], [sx * L.frameHalfW, L.frameY, 0.14 * S], [0.018 * S, 0.018 * S], matFrame, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
    }
    padGeo.dispose();

    // Rear axle, brackets & heavy utility wheels
    const axleBracketGeo = makeRoundedBox(0.05 * S, 0.13 * S, 0.08 * S, 0.01 * S, 1, smooth);
    for (const sx of [-1, 1]) {
        const brk = makeMesh(`mixer_axle_bracket_${sx > 0 ? 'l' : 'r'}`, axleBracketGeo, matFrame);
        brk.position.set(sx * L.frameHalfW, 0.24 * S, L.rearAxleZ);
        animGroup.add(brk);
    }
    axleBracketGeo.dispose();

    makeStrutBetween('mixer_rear_axle_shaft', [-L.wheelTrackHalf, L.rWheel, L.rearAxleZ], [L.wheelTrackHalf, L.rWheel, L.rearAxleZ], [0.022 * S, 0.022 * S], matSteel, { embed: 0.02 * S, radialSeg: 12, parent: animGroup });

    const tirePts = [
        [0, -L.tireW * 0.42],
        [L.rWheel * 0.56, -L.tireW * 0.42],
        [L.rWheel * 0.58, -L.tireW * 0.50],
        [L.rWheel * 0.88, -L.tireW * 0.50],
        [L.rWheel, -L.tireW * 0.36],
        [L.rWheel, L.tireW * 0.36],
        [L.rWheel * 0.88, L.tireW * 0.50],
        [L.rWheel * 0.58, L.tireW * 0.50],
        [L.rWheel * 0.56, L.tireW * 0.42],
        [0, L.tireW * 0.42]
    ];
    const tireGeo = makeLatheProfile(tirePts, lodSeg(20, 14));
    tireGeo.rotateZ(Math.PI * 0.5);

    const rimPts = [
        [0, -L.tireW * 0.46],
        [L.rWheel * 0.57, -L.tireW * 0.46],
        [L.rWheel * 0.57, L.tireW * 0.46],
        [0, L.tireW * 0.46]
    ];
    const rimGeo = makeLatheProfile(rimPts, lodSeg(16, 12));
    rimGeo.rotateZ(Math.PI * 0.5);

    const hubCapGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.042 * S, 0.032 * S], [0, 0.036 * S]
    ], 12);

    const lugGeo = makeRoundedBox(0.024 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.5);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const wheelPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, animGroup, [sx * L.wheelTrackHalf, L.rWheel, L.rearAxleZ], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        wheelPivot.add(makeMesh(`mixer_tire_${tag}`, tireGeo, matWheelTire));
        wheelPivot.add(makeMesh(`mixer_rim_${tag}`, rimGeo, matWheelRim));
        const cap = makeMesh(`mixer_hubcap_${tag}`, hubCapGeo, matBrass);
        cap.rotation.z = -sx * Math.PI * 0.5;
        cap.position.set(sx * (L.tireW * 0.44), 0, 0);
        wheelPivot.add(cap);
        for (let b = 0; b < 4; b++) {
            const ang = (b * Math.PI) / 2;
            const lug = makeMesh(`mixer_wheel_lug_${tag}_${b + 1}`, lugGeo, matWheelRim);
            lug.position.set(sx * (L.tireW * 0.47), Math.cos(ang) * 0.075 * S, Math.sin(ang) * 0.075 * S);
            wheelPivot.add(lug);
        }
    }
    tireGeo.dispose();
    rimGeo.dispose();
    hubCapGeo.dispose();
    lugGeo.dispose();

    // Rear cable hook & junction box (back-3/4 detail)
    const rearBox = makeMesh('mixer_rear_junction_box', makeRoundedBox(0.16 * S, 0.10 * S, 0.08 * S, 0.012 * S, 2, smooth), matFrame);
    rearBox.position.set(0, L.frameY + 0.06 * S, -0.34 * S);
    animGroup.add(rearBox);

    const waterPortGeo = makeLatheProfile([[0.018 * S, 0], [0.036 * S, 0], [0.036 * S, 0.022 * S], [0.026 * S, 0.022 * S], [0.026 * S, 0.068 * S], [0.018 * S, 0.068 * S]], 12);
    const waterPort = makeMesh('mixer_water_inlet_port', waterPortGeo, matBrass);
    waterPort.rotation.x = -Math.PI * 0.5;
    waterPort.position.set(0.14 * S, L.frameY + 0.05 * S, -0.35 * S);
    animGroup.add(waterPort);
    waterPortGeo.dispose();

    // ---- 2. Twin A-Frame Uprights & Trunnion Pillow Blocks ----
    const pillowGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.11 * S, 0.13 * S, 0.016 * S, 2, smooth));
    const boltGeo = makeRoundedBox(0.034 * S, 0.024 * S, 0.034 * S, 0.006 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const topX = sx * (L.yokeHalfW + 0.025 * S);
        makeStrutBetween(`mixer_aframe_front_${tag}`, [sx * L.frameHalfW, L.frameY, 0.25 * S], [topX, L.trunnionY, L.trunnionZ], [0.026 * S, 0.024 * S], matFrame, { embed: 0.025 * S, radialSeg: 10, parent: animGroup });
        makeStrutBetween(`mixer_aframe_rear_${tag}`, [sx * L.frameHalfW, L.frameY, -0.22 * S], [topX, L.trunnionY, L.trunnionZ], [0.026 * S, 0.024 * S], matFrame, { embed: 0.025 * S, radialSeg: 10, parent: animGroup });
        const pillow = markNamedPart(makeMesh(`mixer_pillow_block_${tag}`, pillowGeo, matFrame));
        pillow.position.set(topX, L.trunnionY, L.trunnionZ);
        animGroup.add(pillow);
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`mixer_pillow_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
            bolt.position.set(topX, L.trunnionY + 0.056 * S, L.trunnionZ + sz * 0.038 * S);
            animGroup.add(bolt);
        }
    }
    pillowGeo.dispose();
    boltGeo.dispose();

    // ---- 3. Asymmetric Side Motor Housing, Pinion Drive, Gauge & Warning Beacon ----
    const motorHousing = markNamedPart(makeMesh('mixer_motor_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.motorW, L.motorH, L.motorD, 0.032 * S, 2, smooth)), matPaint));
    motorHousing.position.set(L.motorX, L.motorY, L.motorZ);
    animGroup.add(motorHousing);

    makeStrutBetween('mixer_motor_mount_top', [-L.yokeHalfW - 0.02 * S, L.trunnionY - 0.06 * S, L.trunnionZ], [L.motorX + 0.08 * S, L.motorY + 0.10 * S, L.motorZ], [0.024 * S, 0.024 * S], matFrame, { embed: 0.03 * S, radialSeg: 10, parent: animGroup });
    makeStrutBetween('mixer_motor_mount_bot', [-L.frameHalfW, L.frameY + 0.04 * S, -0.06 * S], [L.motorX + 0.06 * S, L.motorY - 0.12 * S, L.motorZ], [0.024 * S, 0.024 * S], matFrame, { embed: 0.03 * S, radialSeg: 10, parent: animGroup });

    // Side recessed cooling louver on outer -X face (proud of motor housing -X face at -0.71*S)
    const louverPanel = makeMesh('mixer_motor_louver', makeRecessedPanel(0.032 * S, 0.13 * S, 0.24 * S, 0.018 * S, 0.014 * S, 0.005 * S, { upAxis: '-x' }), matFrame);
    louverPanel.position.set(L.motorX - L.motorW * 0.5 - 0.006 * S, L.motorY - 0.08 * S, L.motorZ);
    animGroup.add(louverPanel);

    // Rear cooling fins on -Z face of motor housing
    const finGeo = makeRoundedBox(0.18 * S, 0.022 * S, 0.036 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`mixer_motor_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(L.motorX, L.motorY - 0.09 * S + f * 0.062 * S, L.motorZ - L.motorD * 0.5 - 0.012 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Motor rating plate decal on upper -X face
    const matPlateDecal = makeCanvasDecal('mat_mixer_rating_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C2027';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E8A81E';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 42, 0);
            ctx2d.lineTo(i * 42 + 20, 0);
            ctx2d.lineTo(i * 42 - 12, 34);
            ctx2d.lineTo(i * 42 - 32, 34);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MIX-180L', w * 0.5, h * 0.68, w * 0.88);
        ctx2d.fillStyle = '#9EA8B4';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('24 RPM · IP55', w * 0.5, h * 0.90, w * 0.88);
    }, { width: 320, height: 160, roughness: 0.38, metalness: 0.20 });
    mountSurfaceDecal('mixer_rating_plate', motorHousing, matPlateDecal, [0.22 * S, 0.11 * S], {
        face: '-x', offsetUV: [0, 0.088 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });

    // Circular RPM/load gauge on front +Z face of motor housing
    const matGaugeDecal = makeCanvasDecal('mat_mixer_rpm_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151920';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 0.75, Math.PI * 2.25); ctx2d.stroke();
        ctx2d.strokeStyle = '#E05A26';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 1.90, Math.PI * 2.25); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.08, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10
    });
    mountSurfaceDecal('mixer_rpm_gauge', motorHousing, matGaugeDecal, [0.115 * S, 0.115 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, 0.055 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const gaugeBezel = makeMesh('mixer_gauge_bezel', new THREE.TorusGeometry(0.062 * S, 0.010 * S, 8, 18), matBrass);
    gaugeBezel.position.set(L.motorX, L.motorY + 0.055 * S, L.motorZ + L.motorD * 0.5 + 0.006 * S);
    animGroup.add(gaugeBezel);

    // Power switch box & spinning drive flywheel gear (gear_pivot) on front +Z face
    const switchBox = makeMesh('mixer_switch_box', makeRoundedBox(0.095 * S, 0.075 * S, 0.038 * S, 0.008 * S, 1, smooth), matFrame);
    switchBox.position.set(L.motorX, L.motorY - 0.085 * S, L.motorZ + L.motorD * 0.5 + 0.014 * S);
    animGroup.add(switchBox);

    const powerLed = makeMesh('mixer_power_led', new THREE.SphereGeometry(0.014 * S, 8, 6), matGlow, false);
    powerLed.position.set(L.motorX + 0.022 * S, L.motorY - 0.085 * S, L.motorZ + L.motorD * 0.5 + 0.034 * S);
    animGroup.add(powerLed);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.motorX + 0.13 * S, L.motorY + 0.04 * S, L.motorZ + L.motorD * 0.5 + 0.032 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 72, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const pinionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rPinion, L.rPinion * 0.76, 0.46), 0.036 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(makeMesh('mixer_drive_pinion', pinionGeo, matPinionSteel));
    pinionGeo.dispose();

    // Warning beacon on top of motor housing
    const beaconBase = makeMesh('mixer_beacon_base', makeLatheProfile([
        [0, 0], [0.058 * S, 0], [0.058 * S, 0.028 * S], [0.046 * S, 0.042 * S], [0, 0.042 * S]
    ], 12), matFrame);
    beaconBase.position.set(L.motorX, L.motorY + L.motorH * 0.5 - 0.005 * S, L.motorZ + 0.04 * S);
    animGroup.add(beaconBase);

    const beaconCore = makeMesh('mixer_beacon_core', new THREE.SphereGeometry(0.038 * S, 10, 8), matGlow, false);
    beaconCore.position.set(L.motorX, L.motorY + L.motorH * 0.5 + 0.055 * S, L.motorZ + 0.04 * S);
    animGroup.add(beaconCore);

    const beaconDome = makeMesh('mixer_beacon_dome', makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.048 * S, 0.048 * S], [0.038 * S, 0.072 * S], [0.018 * S, 0.084 * S], [0, 0.086 * S]
    ], 12), matGlass, false);
    beaconDome.position.set(L.motorX, L.motorY + L.motorH * 0.5 + 0.032 * S, L.motorZ + 0.04 * S);
    animGroup.add(beaconDome);

    const liftEye = makeMesh('mixer_lifting_eye', new THREE.TorusGeometry(0.036 * S, 0.010 * S, 8, 14), matSteel);
    liftEye.position.set(L.motorX, L.motorY + L.motorH * 0.5 + 0.028 * S, L.motorZ - 0.08 * S);
    animGroup.add(liftEye);

    // ---- 4. Tilting Cradle Yoke, Locking Quadrant & Handwheel ----
    const quadrantGeo = makeBeveledExtrude(makeCogPoints(14, 0.135 * S, 0.112 * S, 0.48), 0.018 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 });
    const quadrant = makeMesh('mixer_tilt_quadrant', quadrantGeo, matBrass);
    quadrant.position.set(L.yokeHalfW + 0.068 * S, L.trunnionY, L.trunnionZ);
    animGroup.add(quadrant);
    quadrantGeo.dispose();

    const drumTiltPivot = markNamedPart(mountPivotAtLocal('drum_tilt_pivot', animGroup, [0, L.trunnionY, L.trunnionZ], {
        role: 'drum_tilt', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 55] }
    }));
    const drumTiltOffset = makeOffsetGroup(drumTiltPivot, 'drum_tilt_offset', { rot: [L.tiltRad, 0, 0] });

    // U-shaped cradle yoke hugging the drum base
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(`mixer_yoke_trunnion_${tag}`, [sx * (L.yokeHalfW + 0.09 * S), 0, 0], [sx * L.yokeHalfW, 0, 0], [0.024 * S, 0.024 * S], matSteel, { embed: 0.02 * S, radialSeg: 10, parent: drumTiltOffset });
        makeStrutBetween(`mixer_yoke_arm_${tag}`, [sx * L.yokeHalfW, 0, 0], [sx * (L.rDrumBase + 0.07 * S), -0.24 * S, 0], [0.026 * S, 0.026 * S], matFrame, { embed: 0.025 * S, radialSeg: 10, parent: drumTiltOffset });
    }
    const yokeBeam = markNamedPart(makeMesh('mixer_yoke_bottom_beam', bakeConvexEdgeHighlight(makeRoundedBox((L.rDrumBase + 0.09 * S) * 2, 0.064 * S, 0.095 * S, 0.014 * S, 2, smooth)), matFrame));
    yokeBeam.position.set(0, -0.245 * S, 0);
    drumTiltOffset.add(yokeBeam);

    const spindleHousing = makeMesh('mixer_spindle_housing', makeLatheProfile([
        [0, -0.06 * S], [0.088 * S, -0.06 * S], [0.088 * S, 0.055 * S], [0.062 * S, 0.065 * S], [0, 0.065 * S]
    ], 14), matSteel);
    spindleHousing.position.set(0, -0.24 * S, 0);
    drumTiltOffset.add(spindleHousing);

    // Spoked tilt handwheel on +X side of cradle
    const handwheelX = L.yokeHalfW + 0.115 * S;
    const hwRim = makeMesh('mixer_tilt_handwheel_rim', new THREE.TorusGeometry(L.rTiltWheel, 0.019 * S, 10, lodSeg(22, 16)), matFrame);
    hwRim.rotation.y = Math.PI * 0.5;
    hwRim.position.set(handwheelX, 0, 0);
    drumTiltOffset.add(hwRim);

    const hwHub = makeMesh('mixer_tilt_handwheel_hub', makeLatheProfile([[0, -0.03 * S], [0.044 * S, -0.03 * S], [0.044 * S, 0.03 * S], [0, 0.03 * S]], 12), matBrass);
    hwHub.rotation.z = Math.PI * 0.5;
    hwHub.position.set(handwheelX, 0, 0);
    drumTiltOffset.add(hwHub);

    for (let sp = 0; sp < 3; sp++) {
        const ang = (sp * Math.PI * 2) / 3;
        makeStrutBetween(`mixer_tilt_spoke_${sp + 1}`, [handwheelX, 0, 0], [handwheelX, Math.cos(ang) * L.rTiltWheel, Math.sin(ang) * L.rTiltWheel], [0.014 * S, 0.014 * S], matFrame, { embed: 0.015 * S, radialSeg: 8, parent: drumTiltOffset });
    }
    const hwKnob = makeMesh('mixer_tilt_wheel_knob', makeLatheProfile([[0, 0], [0.020 * S, 0], [0.024 * S, 0.068 * S], [0, 0.074 * S]], 10), matRubber);
    hwKnob.rotation.z = -Math.PI * 0.5;
    hwKnob.position.set(handwheelX + 0.01 * S, L.rTiltWheel, 0);
    drumTiltOffset.add(hwKnob);

    // ---- 5. Rotating Concrete Mixing Drum (rotor_pivot) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', drumTiltOffset, [0, -0.19 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const drumPts = [
        [0, 0],
        [L.rDrumBase * 0.72, 0],
        [L.rDrumBase, 0.032 * S],
        [L.rDrumMax, 0.23 * S],
        [L.rDrumMax + 0.014 * S, 0.26 * S],
        [L.rDrumMax, 0.29 * S],
        [L.rDrumMouth + 0.016 * S, L.drumH - 0.032 * S],
        [L.rDrumMouth + 0.024 * S, L.drumH - 0.010 * S],
        [L.rDrumMouth + 0.008 * S, L.drumH],
        [L.rDrumMouth - 0.014 * S, L.drumH - 0.014 * S],
        [L.rDrumMax - 0.034 * S, 0.28 * S],
        [L.rDrumBase - 0.036 * S, 0.105 * S],
        [0, 0.098 * S]
    ];
    const drumGeo = makeLatheProfile(drumPts, lodSeg(26, 18));
    rotorPivot.add(markNamedPart(makeMesh('mixer_drum_shell', drumGeo, matDrumPaint)));
    drumGeo.dispose();

    // Cast-iron toothed ring gear encircling the drum belly
    const ringGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(24, L.rRingGear, L.rDrumMax - 0.005 * S, 0.48), 0.052 * S, 0.006 * S, { axis: 'y', bevelSegments: 1 }));
    const ringGear = markNamedPart(makeMesh('mixer_drum_ring_gear', ringGearGeo, matSpinIron));
    ringGear.position.set(0, 0.26 * S, 0);
    rotorPivot.add(ringGear);
    ringGearGeo.dispose();

    // 4 lower drum reinforcement gussets
    const gussetGeo = makeRoundedBox(0.024 * S, 0.14 * S, 0.065 * S, 0.006 * S, 1, 2.5);
    for (let g = 0; g < 4; g++) {
        const ang = (g * Math.PI) / 2;
        const gus = makeMesh(`mixer_drum_gusset_${g + 1}`, gussetGeo, matSpinIron);
        gus.position.set(Math.sin(ang) * (L.rDrumBase * 0.92), 0.075 * S, Math.cos(ang) * (L.rDrumBase * 0.92));
        gus.rotation.y = ang;
        rotorPivot.add(gus);
    }
    gussetGeo.dispose();

    // 3 internal helical mixing paddles visible inside the drum mouth
    const paddleGeo = makeRoundedBox(0.024 * S, 0.34 * S, 0.088 * S, 0.006 * S, 1, 2.5);
    for (let p = 0; p < 3; p++) {
        const ang = (p * Math.PI * 2) / 3;
        const pad = makeMesh(`mixer_drum_paddle_${p + 1}`, paddleGeo, matSpinIron);
        pad.position.set(Math.sin(ang) * 0.22 * S, 0.39 * S, Math.cos(ang) * 0.22 * S);
        pad.rotation.y = ang + 0.28;
        pad.rotation.x = 0.26;
        rotorPivot.add(pad);
    }
    paddleGeo.dispose();

    // Wet concrete slurry mound inside lower drum cavity
    const slurryPts = [
        [0, 0.095 * S],
        [L.rDrumBase - 0.032 * S, 0.105 * S],
        [L.rDrumMax - 0.032 * S, 0.22 * S],
        [L.rDrumMax * 0.62, 0.255 * S],
        [L.rDrumMax * 0.25, 0.23 * S],
        [0, 0.245 * S]
    ];
    const slurryGeo = makeLatheProfile(slurryPts, lodSeg(18, 12));
    rotorPivot.add(makeMesh('mixer_concrete_slurry', slurryGeo, matConcrete));
    slurryGeo.dispose();

    // ---- 6. Optional Structure: Discharge Splash Guard & Chute ----
    if (hasSplashGuard) {
        const chutePts = [
            [-0.17 * S, 0.56 * S, 0.18 * S],
            [-0.12 * S, 0.54 * S, 0.26 * S],
            [0, 0.53 * S, 0.29 * S],
            [0.12 * S, 0.54 * S, 0.26 * S],
            [0.17 * S, 0.56 * S, 0.18 * S]
        ];
        const chuteGeo = makeTaperedTube(chutePts, 0.026 * S, 14, 8, { profile: 'strap', aspect: 2.2, normalHint: [0, 1, 0] });
        drumTiltOffset.add(markNamedPart(makeMesh('mixer_splash_guard_lip', chuteGeo, matFrame)));
        chuteGeo.dispose();

        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `mixer_splash_strut_${sx > 0 ? 'l' : 'r'}`,
                [sx * L.yokeHalfW, -0.02 * S, 0.01 * S],
                [sx * 0.16 * S, 0.55 * S, 0.19 * S],
                [0.012 * S, 0.012 * S], matSteel, { embed: 0.018 * S, radialSeg: 8, parent: drumTiltOffset }
            );
        }
    }

    // ---- 7. Optional Structure: Front Pull/Tow Bar with Rubber Grips ----
    if (hasTowBar) {
        makeStrutBetween('mixer_tow_drawbar', [0, L.frameY, 0.36 * S], [0, L.frameY + 0.06 * S, 0.78 * S], [0.022 * S, 0.020 * S], matFrame, { embed: 0.025 * S, radialSeg: 10, parent: animGroup });
        const handleBar = markNamedPart(makeMesh('mixer_tow_handle_bar', makeRoundedBox(0.36 * S, 0.032 * S, 0.032 * S, 0.010 * S, 1, smooth), matSteel));
        handleBar.position.set(0, L.frameY + 0.06 * S, 0.78 * S);
        animGroup.add(handleBar);

        const gripGeo = makeLatheProfile([[0, -0.065 * S], [0.022 * S, -0.065 * S], [0.024 * S, 0], [0.022 * S, 0.065 * S], [0, 0.065 * S]], 10);
        gripGeo.rotateZ(Math.PI * 0.5);
        for (const sx of [-1, 1]) {
            const grip = makeMesh(`mixer_tow_grip_${sx > 0 ? 'l' : 'r'}`, gripGeo, matRubber);
            grip.position.set(sx * 0.125 * S, L.frameY + 0.06 * S, 0.78 * S);
            animGroup.add(grip);
        }
        gripGeo.dispose();

        const hitchLoop = makeMesh('mixer_tow_hitch_ring', new THREE.TorusGeometry(0.032 * S, 0.009 * S, 8, 14), matBrass);
        hitchLoop.rotation.x = Math.PI * 0.5;
        hitchLoop.position.set(0, L.frameY + 0.06 * S, 0.815 * S);
        animGroup.add(hitchLoop);
    }

    // ---- 8. Standard Sockets & Colliders ----
    addSocket('port_a', animGroup, [0.14 * S, L.frameY + 0.05 * S, -0.42 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0, L.trunnionY + 0.25 * S, 0.44 * S], [0, 0, 0], { accepts: ['pipe_port'] });

    addAutoCollider(animGroup, { name: 'col_mixer_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_mixer_drum', type: 'capsule', parentNode: rotorPivot, axis: 'y', layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}