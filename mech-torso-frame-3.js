// Asset: mech_torso_frame | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Modular industrial mech torso frame on waist slew-ring pedestal with articulated cockpit hatch,
// telescoping hydraulic pistons, spinning dorsal cooling turbine, and removable chamfered armor cladding.

export const meta = {
    id: 'mech_torso_frame',
    name: 'Mech Torso Frame',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.25,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['rotary_machinery', 'openable_cockpit', 'modular_mech_frame', 'pipe_ports'],
    sceneTags: ['mech', 'torso', 'frame', 'chassis', 'factory', 'scifi', 'industrial', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'industrial_amber',
            options: ['industrial_amber', 'prototype_titanium', 'tactical_slate']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        armorCladding: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Industrial Assembly',
            values: {
                colorway: 'industrial_amber',
                accentColor: '',
                chassisWidth: 1.0,
                armorCladding: true,
                openAmount: 0.0,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Bare Frame',
            values: {
                colorway: 'prototype_titanium',
                accentColor: '',
                chassisWidth: 0.85,
                armorCladding: false,
                openAmount: 0.0,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Heavy Titan Core',
            values: {
                colorway: 'tactical_slate',
                accentColor: '',
                chassisWidth: 1.2,
                armorCladding: true,
                openAmount: 0.35,
                nightMode: false,
                scale: 1.18
            }
        },
        night_or_state: {
            label: 'Night Bay Diagnostics',
            values: {
                colorway: 'industrial_amber',
                accentColor: '#00E5FF',
                chassisWidth: 1.05,
                armorCladding: true,
                openAmount: 0.65,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Exposed Endoskeleton',
            values: {
                colorway: 'prototype_titanium',
                accentColor: '#FF3B6B',
                chassisWidth: 1.1,
                armorCladding: false,
                openAmount: 0.5,
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: ['mech_arm_assembly', 'mech_leg_actuator', 'mech_head_sensor_unit', 'mech_gantry_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
        makeLatheProfile, makeStrutBetween, buildTelescopingPiston,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_amber', 'prototype_titanium', 'tactical_slate'], 'industrial_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisWidth = clamp(options.chassisWidth, 0.85, 1.2, 1.0);
    const armorCladding = options.armorCladding !== undefined ? Boolean(options.armorCladding) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisWidth, armorCladding, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        industrial_amber: {
            armor: '#D48A2C',
            trim: '#464E59',
            frame: '#2C313A',
            base: '#23272E',
            chrome: '#C2CDD8',
            turbine: '#D4A24C',
            glass: '#7CC6E8',
            glow: '#00E5FF'
        },
        prototype_titanium: {
            armor: '#D8E0E8',
            trim: '#4E5866',
            frame: '#2B3038',
            base: '#21252C',
            chrome: '#CFD9E3',
            turbine: '#B8C4D0',
            glass: '#8FD3F4',
            glow: '#FF9E2C'
        },
        tactical_slate: {
            armor: '#4E5C68',
            trim: '#353E47',
            frame: '#242930',
            base: '#1E2228',
            chrome: '#B8C4D0',
            turbine: '#C99742',
            glass: '#6EB8D6',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.48 * S,
        baseH: 0.16 * S,
        baseD: 1.24 * S,
        rSlew: 0.44 * S,
        slewH: 0.18 * S,
        waistY: 0.34 * S,
        torsoW: 1.18 * S * chassisWidth,
        torsoH: 1.14 * S,
        torsoD: 0.92 * S,
        bayW: 0.62 * S * chassisWidth,
        bayH: 0.58 * S,
        bayY: 0.62 * S,
        hatchHingeY: 0.98 * S,
        hatchHingeZ: 0.44 * S,
        rShoulder: 0.21 * S,
        shoulderX: (0.64 * chassisWidth + 0.12) * S,
        shoulderY: 0.86 * S,
        rNeck: 0.23 * S,
        neckY: 1.14 * S,
        packW: 0.78 * S * chassisWidth,
        packH: 0.74 * S,
        packD: 0.34 * S,
        rTurbine: 0.23 * S,
        rGauge: 0.105 * S,
        rCore: 0.115 * S,
        armorCladding
    });

    const matBase = makeMat('mat_frame_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04,
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_frame_skeleton', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.42,
        metalness: 0.54,
        hdrMetalness: 0.86,
        microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_frame_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.36,
        metalness: 0.42,
        hdrMetalness: 0.72,
        microKind: 'carbon_weave'
    });
    const matArmor = makeMat('mat_frame_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.26,
        metalness: 0.24,
        hdrMetalness: 0.48,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matChrome = makeMat('mat_frame_chrome', 'metal_hardware', {
        color: pal.chrome,
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.94
    });
    const matTurbine = makeMat('mat_frame_turbine', 'metal_hardware', {
        color: pal.turbine,
        roughness: 0.22,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_frame_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.44,
        depthWrite: false
    });
    const matGlow = makeMat('mat_frame_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_frame_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = 'rgba(20, 24, 30, 0.78)';
        ctx2d.fillRect(16, 16, w - 32, h - 32);
        ctx2d.strokeStyle = '#E6EDF3';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.fillStyle = '#FF9E2C';
        for (let i = 0; i < 6; i++) {
            ctx2d.fillRect(36 + i * 74, 36, 42, 22);
        }
        ctx2d.fillStyle = '#F0F6FC';
        ctx2d.font = 'bold 78px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MK-04', w * 0.5, h * 0.46, w - 90);
        ctx2d.fillStyle = '#9FB1C4';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('TORSO CORE FRAME', w * 0.5, h * 0.76, w - 90);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.12 });

    const matHud = makeCanvasDecal('mat_frame_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.32, h * 0.52, h * 0.26, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        for (let i = 0; i < 4; i++) {
            ctx2d.fillRect(w * 0.60, h * (0.24 + i * 0.15), w * (0.26 - i * 0.03), 16);
        }
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('SYS OK', 28, 48, w - 56);
    }, {
        width: 256,
        height: 192,
        transparent: false,
        roughness: 0.14,
        metalness: 0.06,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.4,
        nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_frame_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 9; i++) {
            const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = i >= 7 ? '#FF3B6B' : '#B8C4D0';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.38, h * 0.5 + Math.sin(a) * h * 0.38);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        roughness: 0.18,
        metalness: 0.08,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_frame_armor) matByName.mat_frame_armor.color.set(p.armor);
        if (matByName.mat_frame_trim) matByName.mat_frame_trim.color.set(p.trim);
        if (matByName.mat_frame_skeleton) matByName.mat_frame_skeleton.color.set(p.frame);
        if (matByName.mat_frame_base) matByName.mat_frame_base.color.set(p.base);
        if (matByName.mat_frame_turbine) matByName.mat_frame_turbine.color.set(p.turbine);
        if (matByName.mat_frame_glass) matByName.mat_frame_glass.color.set(p.glass);
        if (matByName.mat_frame_glow) {
            matByName.mat_frame_glow.color.set(g);
            setDayEmissive(matByName.mat_frame_glow, g, 0.35);
            setNightEmissive(matByName.mat_frame_glow, g, 1.55);
        }
        if (matByName.mat_frame_hud) {
            setDayEmissive(matByName.mat_frame_hud, g, 0.45);
            setNightEmissive(matByName.mat_frame_hud, g, 1.4);
        }
        if (matByName.mat_frame_gauge) {
            setDayEmissive(matByName.mat_frame_gauge, g, 0.22);
            setNightEmissive(matByName.mat_frame_gauge, g, 1.15);
        }
    });

    // ---- 1. Static Assembly Pedestal & Waist Slew-Ring Base ----
    const basePlinth = markNamedPart(makeMesh(
        'frame_pedestal_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.5)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const deckPlate = makeMesh(
        'frame_pedestal_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.14 * S, 0.045 * S, L.baseD - 0.14 * S, 0.014 * S, 2, 2.55)),
        matFrame
    );
    deckPlate.position.set(0, L.baseH + 0.015 * S, 0);
    animGroup.add(deckPlate);

    const footGeo = makeRoundedBox(0.22 * S, 0.075 * S, 0.22 * S, 0.018 * S, 2, 2.5);
    const boltGeo = makeRoundedBox(0.055 * S, 0.038 * S, 0.055 * S, 0.010 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`pedestal_foot_${tag}`, footGeo, matTrim);
            pad.position.set(sx * (L.baseW * 0.44), 0.038 * S, sz * (L.baseD * 0.42));
            const bolt = makeMesh(`pedestal_bolt_${tag}`, boltGeo, matChrome);
            bolt.position.set(sx * (L.baseW * 0.44), 0.082 * S, sz * (L.baseD * 0.42));
            animGroup.add(pad, bolt);
        }
    }
    footGeo.dispose();
    boltGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.14 * S, 0], [0.14 * S, 0.038 * S],
        [0.105 * S, 0.038 * S], [0.105 * S, 0.16 * S], [0, 0.16 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`coolant_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matTrim);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.baseW * 0.48), L.baseH * 0.55, -0.10 * S);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const slewGeo = makeLatheProfile([
        [0, 0], [L.rSlew * 1.12, 0], [L.rSlew * 1.12, 0.055 * S],
        [L.rSlew, 0.08 * S], [L.rSlew, L.slewH], [0, L.slewH]
    ], 20);
    const slewRing = markNamedPart(makeMesh('waist_slew_ring', slewGeo, matFrame));
    slewRing.position.set(0, L.baseH + 0.02 * S, 0);
    animGroup.add(slewRing);
    slewGeo.dispose();

    const slewBoltGeo = makeRoundedBox(0.036 * S, 0.032 * S, 0.036 * S, 0.008 * S, 1, 2.6);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const sb = makeMesh(`slew_bolt_${i + 1}`, slewBoltGeo, matChrome);
        sb.position.set(Math.cos(ang) * L.rSlew * 1.02, L.baseH + 0.085 * S, Math.sin(ang) * L.rSlew * 1.02);
        animGroup.add(sb);
    }
    slewBoltGeo.dispose();

    // ---- 2. Articulated Waist Turntable (`turret_yaw_pivot`) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.waistY, 0], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const waistGimbal = markNamedPart(makeMesh(
        'waist_gimbal_block',
        bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S * chassisWidth, 0.24 * S, 0.58 * S, 0.04 * S, 2, 2.55)),
        matFrame
    ));
    waistGimbal.position.set(0, 0.12 * S, 0);
    turretYaw.add(waistGimbal);

    const spineColumn = markNamedPart(makeMesh(
        'torso_spine_column',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S * chassisWidth, L.torsoH * 0.92, 0.44 * S, 0.042 * S, 2, 2.55)),
        matFrame
    ));
    spineColumn.position.set(0, L.torsoH * 0.52, -0.14 * S);
    turretYaw.add(spineColumn);

    const ribHeights = [0.34 * S, 0.62 * S, 0.90 * S];
    const ribWidths = [0.84, 1.0, 0.94];
    for (let r = 0; r < 3; r++) {
        const rib = makeMesh(
            `endoskeleton_rib_${r + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * ribWidths[r], 0.11 * S, L.torsoD * 0.78, 0.028 * S, 2, 2.55)),
            matTrim
        );
        rib.position.set(0, ribHeights[r], -0.02 * S);
        turretYaw.add(rib);
    }

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `waist_actuator_strut_${sideTag}`,
            [sgn * 0.26 * S * chassisWidth, 0.06 * S, 0.10 * S],
            [sgn * (L.torsoW * 0.42), 0.42 * S, 0.14 * S],
            [0.042 * S, 0.032 * S],
            matChrome,
            { embed: 0.02 * S, parent: turretYaw }
        );
        makeStrutBetween(
            `dorsal_load_brace_${sideTag}`,
            [sgn * 0.22 * S * chassisWidth, 0.12 * S, -0.24 * S],
            [sgn * (L.torsoW * 0.38), 0.88 * S, -0.28 * S],
            [0.038 * S, 0.032 * S],
            matFrame,
            { embed: 0.02 * S, parent: turretYaw }
        );
    }

    // ---- 3. Recessed Cockpit Bay, Pilot Seat, HUD & Reactor Core ----
    const cockpitBay = markNamedPart(makeMesh(
        'cockpit_bay_recess',
        makeRecessedPanel(L.bayW, L.bayH, 0.30 * S, 0.065 * S, 0.20 * S, 0.016 * S),
        matFrame
    ));
    cockpitBay.position.set(0, L.bayY, 0.26 * S);
    turretYaw.add(cockpitBay);

    const seatBase = makeMesh('pilot_seat_base', makeRoundedBox(0.32 * S, 0.075 * S, 0.24 * S, 0.02 * S, 2, 2.5), matTrim);
    seatBase.position.set(0, L.bayY - 0.16 * S, 0.24 * S);
    const seatBack = makeMesh('pilot_seat_back', makeRoundedBox(0.30 * S, 0.34 * S, 0.075 * S, 0.02 * S, 2, 2.5), matTrim);
    seatBack.position.set(0, L.bayY + 0.02 * S, 0.14 * S);
    seatBack.rotation.x = -0.14;
    const seatHeadrest = makeMesh('pilot_seat_headrest', makeRoundedBox(0.20 * S, 0.11 * S, 0.07 * S, 0.02 * S, 2, 2.5), matArmor);
    seatHeadrest.position.set(0, L.bayY + 0.22 * S, 0.13 * S);
    const hudConsole = makeMesh('pilot_hud_console', makeRoundedBox(0.34 * S, 0.15 * S, 0.08 * S, 0.015 * S, 2, 2.5), matFrame);
    hudConsole.position.set(0, L.bayY - 0.06 * S, 0.34 * S);
    hudConsole.rotation.x = -0.32;
    turretYaw.add(seatBase, seatBack, seatHeadrest, hudConsole);

    mountSurfaceDecal('pilot_hud_screen', hudConsole, matHud, [0.28 * S, 0.11 * S], {
        face: '+z',
        surfaceOffset: 0.005 * S,
        parent: turretYaw
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYaw, [0, 0.27 * S, 0.35 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreRingGeo = new THREE.TorusGeometry(L.rCore, 0.024 * S, 10, 20);
    const coreRing = makeMesh('reactor_core_ring', coreRingGeo, matChrome);
    const coreLensGeo = makeLatheProfile([
        [0, -0.03 * S], [L.rCore * 0.85, -0.03 * S], [L.rCore * 0.85, 0.025 * S],
        [L.rCore * 0.55, 0.055 * S], [0, 0.06 * S]
    ], 16);
    coreLensGeo.rotateX(Math.PI * 0.5);
    const coreLens = makeMesh('reactor_core_lens', coreLensGeo, matGlow, false);
    corePivot.add(coreRing, coreLens);
    coreRingGeo.dispose();
    coreLensGeo.dispose();

    // ---- 4. Articulated Front Cockpit Hatch (`lid_pivot`) + Telescoping Pistons ----
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', turretYaw, [0, L.hatchHingeY, L.hatchHingeZ], {
        role: 'cockpit_hatch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-65, 0] },
        defaultOpenRatio: openAmount
    }));
    const hatchOffset = makeOffsetGroup(lidPivot, 'cockpit_hatch_offset', { rot: [-openAmount * 1.05, 0, 0] });

    const hatchShell = markNamedPart(makeMesh(
        'cockpit_hatch_shell',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.08 * S, L.bayH + 0.04 * S, 0.14 * S, 0.032 * S, 2, 2.55)),
        armorCladding ? matArmor : matTrim
    ));
    hatchShell.position.set(0, -L.bayH * 0.52, 0.05 * S);
    hatchOffset.add(hatchShell);

    const hatchViewportFrame = makeMesh(
        'cockpit_viewport_frame',
        makeRecessedPanel(L.bayW * 0.72, 0.18 * S, 0.07 * S, 0.024 * S, 0.038 * S, 0.008 * S),
        matFrame
    );
    hatchViewportFrame.position.set(0, -0.15 * S, 0.115 * S);
    const hatchGlass = makeMesh(
        'cockpit_viewport_glass',
        makeRoundedBox(L.bayW * 0.62, 0.125 * S, 0.024 * S, 0.006 * S, 1, 2.5),
        matGlass,
        false
    );
    hatchGlass.position.set(0, -0.15 * S, 0.128 * S);
    const hatchBrowSensor = makeMesh(
        'cockpit_brow_sensor',
        makeRoundedBox(L.bayW * 0.44, 0.034 * S, 0.045 * S, 0.008 * S, 1, 2.5),
        matGlow,
        false
    );
    hatchBrowSensor.position.set(0, -0.025 * S, 0.125 * S);
    hatchOffset.add(hatchViewportFrame, hatchGlass, hatchBrowSensor);

    mountSurfaceDecal('hatch_unit_stencil', hatchShell, matStencil, [L.bayW * 0.78, 0.24 * S], {
        face: '+z',
        offsetUV: [0, -0.14 * S],
        surfaceOffset: 0.005 * S,
        parent: hatchOffset
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeKnuckle = makeMesh(`hatch_hinge_${tag}`, makeRoundedBox(0.08 * S, 0.07 * S, 0.10 * S, 0.015 * S, 1, 2.5), matChrome);
        hingeKnuckle.position.set(sgn * (L.bayW * 0.36), 0, -0.01 * S);
        lidPivot.add(hingeKnuckle);

        buildTelescopingPiston(
            `hatch_piston_${tag}`,
            turretYaw,
            [sgn * (L.bayW * 0.42), L.hatchHingeY - 0.38 * S, 0.36 * S],
            hatchOffset,
            [sgn * (L.bayW * 0.42), -0.32 * S, 0.01 * S],
            [0.026 * S, 0.015 * S],
            { cylinder: matFrame, rod: matChrome },
            { maxStrokeRatio: 1.9 }
        );
    }

    // ---- 5. Cervical Neck Gimbal & Articulated Shoulder Hardpoints ----
    const neckGeo = makeLatheProfile([
        [0, 0], [L.rNeck * 1.18, 0], [L.rNeck * 1.18, 0.055 * S],
        [L.rNeck, 0.085 * S], [L.rNeck, 0.16 * S], [L.rNeck * 0.82, 0.18 * S], [0, 0.18 * S]
    ], 18);
    const neckGimbal = markNamedPart(makeMesh('neck_gimbal_ring', neckGeo, matFrame));
    neckGimbal.position.set(0, L.neckY - 0.05 * S, -0.04 * S);
    turretYaw.add(neckGimbal);
    neckGeo.dispose();

    const neckCollar = makeMesh(
        'neck_collar_guard',
        bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S * chassisWidth, 0.12 * S, 0.50 * S, 0.03 * S, 2, 2.55)),
        armorCladding ? matArmor : matTrim
    );
    neckCollar.position.set(0, L.neckY - 0.06 * S, -0.06 * S);
    turretYaw.add(neckCollar);

    const shoulderDrumGeo = makeLatheProfile([
        [0, -0.14 * S], [L.rShoulder, -0.14 * S], [L.rShoulder, 0.14 * S],
        [L.rShoulder * 0.78, 0.17 * S], [0, 0.17 * S]
    ], 18);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const drum = markNamedPart(makeMesh(`shoulder_drum_${tag}`, shoulderDrumGeo, matFrame));
        drum.rotation.z = -sgn * Math.PI * 0.5;
        drum.position.set(sgn * L.shoulderX, L.shoulderY, -0.04 * S);
        turretYaw.add(drum);

        makeStrutBetween(
            `shoulder_truss_${tag}`,
            [sgn * (L.torsoW * 0.28), L.shoulderY - 0.14 * S, -0.04 * S],
            [sgn * (L.shoulderX - 0.06 * S), L.shoulderY, -0.04 * S],
            [0.065 * S, 0.055 * S],
            matTrim,
            { embed: 0.025 * S, parent: turretYaw }
        );

        const pauldronPivot = markNamedPart(mountPivotAtLocal(
            `pauldron_${tag}_pivot`,
            turretYaw,
            [sgn * (L.shoulderX - 0.08 * S), L.shoulderY + 0.16 * S, -0.04 * S],
            {
                role: 'shoulder_armor',
                order: 'XYZ',
                axes: ['z'],
                limitsDeg: sgn > 0 ? { z: [-10, 38] } : { z: [-38, 10] }
            }
        ));
        const cageBar = makeMesh(
            `shoulder_cage_${tag}`,
            makeRoundedBox(0.32 * S, 0.065 * S, 0.42 * S, 0.016 * S, 2, 2.5),
            matFrame
        );
        cageBar.position.set(sgn * 0.14 * S, 0.08 * S, 0);
        pauldronPivot.add(cageBar);

        if (armorCladding) {
            const cowl = makeMesh(
                `shoulder_pauldron_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.18 * S, 0.56 * S, 0.04 * S, 2, 2.55)),
                matArmor
            );
            cowl.position.set(sgn * 0.18 * S, 0.14 * S, 0);
            cowl.rotation.z = -sgn * 0.22;
            pauldronPivot.add(cowl);
        }
    }
    shoulderDrumGeo.dispose();

    // ---- 6. Optional Chamfered Outer Armor Cladding (`armorCladding`) ----
    if (armorCladding) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const chestPlate = makeMesh(
                `chest_flank_armor_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S * chassisWidth, 0.64 * S, 0.68 * S, 0.042 * S, 2, 2.55)),
                matArmor
            );
            chestPlate.position.set(sgn * (L.torsoW * 0.43), 0.68 * S, 0.02 * S);
            chestPlate.rotation.z = sgn * 0.06;
            turretYaw.add(chestPlate);

            const sideIntake = makeMesh(
                `side_intake_scoop_${tag}`,
                makeRecessedPanel(0.11 * S, 0.28 * S, 0.36 * S, 0.025 * S, 0.055 * S, 0.01 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
                matTrim
            );
            sideIntake.position.set(sgn * (L.torsoW * 0.54), 0.64 * S, 0.02 * S);
            turretYaw.add(sideIntake);
        }
        const abdomenSkirt = makeMesh(
            'abdomen_armor_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S * chassisWidth, 0.18 * S, 0.22 * S, 0.03 * S, 2, 2.55)),
            matArmor
        );
        abdomenSkirt.position.set(0, 0.18 * S, 0.28 * S);
        turretYaw.add(abdomenSkirt);
    }

    // ---- 7. Hero Asymmetry: Left Comms Sensor Mast + Right Pressure Gauge & Beacon ----
    const sensorPod = makeMesh('comms_sensor_pod_l', makeRoundedBox(0.16 * S, 0.14 * S, 0.22 * S, 0.025 * S, 2, 2.5), matTrim);
    sensorPod.position.set(L.torsoW * 0.34, L.neckY + 0.05 * S, -0.14 * S);
    const antennaMast = makeMesh('comms_antenna_mast_l', makeRoundedBox(0.028 * S, 0.44 * S, 0.028 * S, 0.008 * S, 1, 2.6), matChrome);
    antennaMast.position.set(L.torsoW * 0.38, L.neckY + 0.28 * S, -0.18 * S);
    const beaconTip = makeMesh('comms_beacon_tip_l', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlow, false);
    beaconTip.position.set(L.torsoW * 0.38, L.neckY + 0.50 * S, -0.18 * S);
    turretYaw.add(sensorPod, antennaMast, beaconTip);

    const gaugeGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.065 * S], [0, 0.065 * S]
    ], 16);
    gaugeGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = makeMesh('pressure_gauge_r', gaugeGeo, matChrome);
    gaugeBody.position.set(-L.torsoW * 0.34, 0.96 * S, 0.36 * S);
    turretYaw.add(gaugeBody);
    gaugeGeo.dispose();

    mountSurfaceDecal('pressure_gauge_dial_r', gaugeBody, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: turretYaw
    });

    // ---- 8. Dorsal Reactor Pack, Spinning Cooling Turbine (`rotor_pivot`) & Hoist Lugs ----
    const dorsalPack = markNamedPart(makeMesh(
        'dorsal_power_pack',
        bakeConvexEdgeHighlight(makeRoundedBox(L.packW, L.packH, L.packD, 0.045 * S, 2, 2.55)),
        matFrame
    ));
    dorsalPack.position.set(0, 0.72 * S, -0.46 * S);
    turretYaw.add(dorsalPack);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYaw, [0, 0.72 * S, -0.66 * S], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rTurbine, L.rTurbine * 0.76, 0.44), 0.075 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
    rotorPivot.add(markNamedPart(makeMesh('dorsal_cooling_turbine', cogGeo, matTurbine)));
    cogGeo.dispose();
    const rotorHubGeo = makeLatheProfile([[0, -0.055 * S], [0.08 * S, -0.055 * S], [0.08 * S, 0.055 * S], [0, 0.055 * S]], 12);
    rotorHubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('dorsal_turbine_hub', rotorHubGeo, matChrome));
    rotorHubGeo.dispose();

    const nozzleGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.145 * S, 0.14 * S], [0.115 * S, 0.16 * S], [0, 0.12 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const vent = makeMesh(`dorsal_thruster_${tag}`, nozzleGeo, matTrim);
        vent.rotation.x = Math.PI * 0.78;
        vent.position.set(sgn * (L.packW * 0.34), 0.38 * S, -0.58 * S);
        turretYaw.add(vent);

        const lug = makeMesh(`crane_hoist_lug_${tag}`, makeRoundedBox(0.065 * S, 0.14 * S, 0.12 * S, 0.015 * S, 2, 2.5), matChrome);
        lug.position.set(sgn * (L.packW * 0.36), 1.12 * S, -0.44 * S);
        turretYaw.add(lug);
    }
    nozzleGeo.dispose();

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-L.baseW * 0.56, L.baseH * 0.55, -0.10 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.baseW * 0.56, L.baseH * 0.55, -0.10 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('head_top', turretYaw, [0, L.neckY + 0.14 * S, -0.04 * S], [0, 0, 0], { accepts: ['helmet'] });
    addSocket('back_mount', turretYaw, [0, 0.74 * S, -0.68 * S], [0, Math.PI, 0], { accepts: ['backpack', 'wings'] });
    addSocket('shoulder_mount_l', turretYaw, [L.shoulderX + 0.18 * S, L.shoulderY, -0.04 * S], [0, Math.PI * 0.5, 0], { accepts: ['weapon_ranged', 'tool'] });
    addSocket('shoulder_mount_r', turretYaw, [-(L.shoulderX + 0.18 * S), L.shoulderY, -0.04 * S], [0, -Math.PI * 0.5, 0], { accepts: ['weapon_ranged', 'tool'] });
    addSocket('thruster_fx_1', turretYaw, [L.packW * 0.34, 0.25 * S, -0.68 * S], [Math.PI * 0.78, 0, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', turretYaw, [-L.packW * 0.34, 0.25 * S, -0.68 * S], [Math.PI * 0.78, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider([basePlinth, slewRing], { name: 'col_torso_pedestal', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([spineColumn, cockpitBay, dorsalPack], { name: 'col_torso_chassis', type: 'box', parentNode: turretYaw, layer: 'mechanism' });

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