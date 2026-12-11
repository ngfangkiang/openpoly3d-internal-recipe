// Asset: mech_radar_dish | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Blueprint: Armored rotary mech radar dish with pedestal slew-ring, elevation yoke, telescoping hydraulic actuator, and spinning feed emitter.
// Rig: rotary_mechanism (turret_yaw_pivot -> barrel_pitch_pivot -> rotor_pivot / core_pivot + look_at_pair piston)

export const meta = {
    id: 'mech_radar_dish',
    name: 'Mech Radar Dish',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'radar_scanner', 'pipe_ports'],
    sceneTags: ['mech', 'radar', 'dish', 'sensor', 'array', 'mecha', 'machinery', 'comms'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'ace_white', 'hazard_gunmetal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dishRadius: { type: 'number', group: 'proportion', default: 0.78, min: 0.62, max: 0.96, step: 0.04 },
        finCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasSideTransceiver: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tactical Olive Array',
            values: { colorway: 'tactical_olive', accentColor: '', dishRadius: 0.78, finCount: 6, hasSideTransceiver: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Recon Dish',
            values: { colorway: 'hazard_gunmetal', accentColor: '', dishRadius: 0.62, finCount: 4, hasSideTransceiver: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Deep-Scan Array',
            values: { colorway: 'ace_white', accentColor: '', dishRadius: 0.96, finCount: 8, hasSideTransceiver: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Active Scanner',
            values: { colorway: 'tactical_olive', accentColor: '#00E5FF', dishRadius: 0.82, finCount: 6, hasSideTransceiver: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Ace White Array',
            values: { colorway: 'ace_white', accentColor: '#FF9E2C', dishRadius: 0.74, finCount: 8, hasSideTransceiver: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['mech_shoulder_cannon', 'mech_power_generator', 'mech_repair_gantry', 'mech_targeting_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        buildTelescopingPiston, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'ace_white', 'hazard_gunmetal'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dishRadius = clamp(options.dishRadius, 0.62, 0.96, 0.78);
    const finCount = clampInt(options.finCount, 4, 8, 6);
    const hasSideTransceiver = options.hasSideTransceiver !== undefined ? Boolean(options.hasSideTransceiver) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, dishRadius, finCount, hasSideTransceiver, nightMode, scale: S });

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
        tactical_olive: { armor: '#4E5D47', dish: '#D8DFD4', frame: '#343B44', brass: '#D4A24C', steel: '#B8C4D0', base: '#272C34', glow: '#00E5FF' },
        ace_white: { armor: '#DCE4EC', dish: '#EEF3F8', frame: '#3A414A', brass: '#D4A24C', steel: '#C2CEDB', base: '#2B303A', glow: '#FF9E2C' },
        hazard_gunmetal: { armor: '#464F5B', dish: '#B8C4D0', frame: '#2D323A', brass: '#E0A83E', steel: '#A8B5C4', base: '#22262E', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.46 * S,
        baseH: 0.18 * S,
        baseD: 1.46 * S,
        pedestalH: 0.58 * S,
        rPedestal: 0.44 * S,
        slewY: 0.76 * S,
        rSlew: 0.42 * S,
        deckW: 0.92 * S,
        deckH: 0.16 * S,
        deckD: 0.96 * S,
        yokeHalfW: 0.36 * S,
        yokeH: 0.62 * S,
        rDish: dishRadius * S,
        dishDepth: dishRadius * 0.34 * S,
        dishWall: 0.055 * S,
        dishOffsetZ: 0.10 * S,
        feedZ: (0.10 + dishRadius * 0.56) * S,
        rFeed: 0.115 * S,
        rDial: 0.095 * S,
        portY: 0.46 * S,
        finCount,
        hasSideTransceiver
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matBase = makeMat('mat_radar_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: 'subtle'
    });
    const matArmor = makeMat('mat_radar_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.22, hdrMetalness: 0.48, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matDish = makeMat('mat_radar_dish', 'primary_surface', {
        color: pal.dish, roughness: 0.34, metalness: 0.18, hdrMetalness: 0.38, aoAxis: 'radial_z', microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_radar_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matSlew = makeMat('mat_radar_slew', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matSteel = makeMat('mat_radar_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_radar_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_radar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matTelemetry = makeCanvasDecal('mat_radar_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#384656';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.34, h * 0.54, h * 0.28, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.34, h * 0.54);
        ctx2d.lineTo(w * 0.54, h * 0.34);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.64, h * 0.28, w * 0.24, h * 0.09);
        ctx2d.fillRect(w * 0.64, h * 0.44, w * 0.18, h * 0.09);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('SYNC OK', w * 0.60, h * 0.78, w * 0.34);
    }, {
        width: 256, height: 192, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matDial = makeCanvasDecal('mat_radar_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#171C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.30, h * 0.5 + Math.sin(ang) * w * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.39, h * 0.5 + Math.sin(ang) * w * 0.39);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_radar_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#E0A83E';
        ctx2d.fillRect(10, 14, w - 20, 22);
        ctx2d.fillStyle = '#1C2028';
        for (let x = 18; x < w - 28; x += 36) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 14); ctx2d.lineTo(x + 18, 14);
            ctx2d.lineTo(x + 8, 36); ctx2d.lineTo(x - 10, 36);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 44px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RD-07', w * 0.5, 92, w - 24);
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('MECH ARRAY', w * 0.5, 122, w - 24);
    }, { width: 256, height: 144, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_radar_armor) matByName.mat_radar_armor.color.set(p.armor);
        if (matByName.mat_radar_dish) matByName.mat_radar_dish.color.set(p.dish);
        if (matByName.mat_radar_frame) matByName.mat_radar_frame.color.set(p.frame);
        if (matByName.mat_radar_slew) matByName.mat_radar_slew.color.set(p.brass);
        if (matByName.mat_radar_steel) matByName.mat_radar_steel.color.set(p.steel);
        if (matByName.mat_radar_base) matByName.mat_radar_base.color.set(p.base);
        if (matByName.mat_radar_glow) {
            matByName.mat_radar_glow.color.set(g);
            setDayEmissive(matByName.mat_radar_glow, g, 0.32);
            setNightEmissive(matByName.mat_radar_glow, g, 1.55);
        }
        if (matByName.mat_radar_telemetry) {
            setDayEmissive(matByName.mat_radar_telemetry, g, 0.28);
            setNightEmissive(matByName.mat_radar_telemetry, g, 1.25);
        }
        if (matByName.mat_radar_dial) {
            setDayEmissive(matByName.mat_radar_dial, g, 0.22);
            setNightEmissive(matByName.mat_radar_dial, g, 1.15);
        }
    });

    // ---- 1. Static Plinth & Pedestal Base (animGroup) ----
    const plinth = markNamedPart(makeMesh(
        'radar_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.04 * S, 2, smooth)),
        matBase
    ));
    plinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.32 * S, 0.08 * S, 0.32 * S, 0.02 * S, 2, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.036 * S], [0.032 * S, 0.046 * S], [0, 0.046 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`radar_anchor_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matFrame);
            foot.position.set(sx * (L.baseW * 0.40), L.baseH + 0.03 * S, sz * (L.baseD * 0.40));
            animGroup.add(foot);
            const bolt = makeMesh(`radar_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSlew);
            bolt.position.set(sx * (L.baseW * 0.40), L.baseH + 0.068 * S, sz * (L.baseD * 0.40));
            animGroup.add(bolt);
        }
    }
    footGeo.dispose();
    boltGeo.dispose();

    const pedestalGeo = makeLatheProfile([
        [0, 0],
        [L.rPedestal * 1.14, 0],
        [L.rPedestal * 1.14, 0.08 * S],
        [L.rPedestal * 1.02, 0.14 * S],
        [L.rPedestal * 0.96, L.pedestalH - 0.10 * S],
        [L.rPedestal * 1.06, L.pedestalH - 0.04 * S],
        [L.rPedestal * 1.06, L.pedestalH],
        [0, L.pedestalH]
    ], 12);
    const pedestal = markNamedPart(makeMesh('radar_pedestal_drum', bakeConvexEdgeHighlight(pedestalGeo), matArmor));
    pedestal.position.set(0, L.baseH - 0.015 * S, 0);
    animGroup.add(pedestal);
    pedestalGeo.dispose();

    const buttressPts = [
        [-0.08 * S, 0], [0.22 * S, 0], [0.20 * S, 0.09 * S], [0.04 * S, 0.42 * S], [-0.08 * S, 0.42 * S]
    ];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.12 * S, 0.014 * S, { axis: 'z', bevelSegments: 1 }));
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const buttress = makeMesh(`radar_buttress_${i + 1}`, buttressGeo, matFrame);
        buttress.position.set(Math.cos(ang) * L.rPedestal * 0.94, L.baseH - 0.01 * S, Math.sin(ang) * L.rPedestal * 0.94);
        buttress.rotation.y = -ang;
        animGroup.add(buttress);
    }
    buttressGeo.dispose();

    const diagBox = markNamedPart(makeMesh(
        'radar_front_console',
        makeRecessedPanel(0.42 * S, 0.32 * S, 0.16 * S, 0.036 * S, 0.032 * S, 0.012 * S, { face: '+z' }),
        matFrame
    ));
    diagBox.position.set(0, L.baseH + 0.30 * S, L.rPedestal * 0.92);
    animGroup.add(diagBox);
    mountSurfaceDecal('radar_telemetry_screen', diagBox, matTelemetry, [0.31 * S, 0.22 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.032 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const dialBezelGeo = makeLatheProfile([
        [0, 0], [L.rDial, 0], [L.rDial, 0.05 * S], [L.rDial * 0.86, 0.056 * S], [0, 0.056 * S]
    ], 16);
    dialBezelGeo.rotateX(Math.PI * 0.5);
    const dialBezel = makeMesh('radar_dial_bezel', dialBezelGeo, matSlew);
    dialBezel.position.set(0.32 * S, L.baseH + 0.30 * S, L.rPedestal * 0.86);
    animGroup.add(dialBezel);
    dialBezelGeo.dispose();
    mountSurfaceDecal('radar_pressure_dial', dialBezel, matDial, [L.rDial * 1.62, L.rDial * 1.62], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearVentBox = makeMesh(
        'radar_rear_radiator_box',
        makeRoundedBox(0.46 * S, 0.36 * S, 0.14 * S, 0.024 * S, 2, 2.5),
        matFrame
    );
    rearVentBox.position.set(0, L.baseH + 0.30 * S, -L.rPedestal * 0.92);
    animGroup.add(rearVentBox);
    const finBarGeo = makeRoundedBox(0.38 * S, 0.026 * S, 0.045 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const finBar = makeMesh(`radar_rear_cooling_fin_${f + 1}`, finBarGeo, matSteel);
        finBar.position.set(0, L.baseH + 0.19 * S + f * 0.072 * S, -L.rPedestal * 0.92 - 0.075 * S);
        animGroup.add(finBar);
    }
    finBarGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.135 * S, 0], [0.135 * S, 0.04 * S], [0.105 * S, 0.04 * S], [0.105 * S, 0.17 * S], [0, 0.17 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`radar_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rPedestal * 0.92), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // ---- 2. Slew Ring & Rotating Turret Yoke (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(18, L.rSlew, L.rSlew * 0.88, 0.46),
        0.09 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const slewGear = markNamedPart(makeMesh('radar_slew_gear', slewGearGeo, matSlew));
    slewGear.position.set(0, 0.04 * S, 0);
    turretYaw.add(slewGear);
    slewGearGeo.dispose();

    const turntableDeck = markNamedPart(makeMesh(
        'radar_turntable_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.036 * S, 2, smooth)),
        matArmor
    ));
    turntableDeck.position.set(0, 0.14 * S, -0.04 * S);
    turretYaw.add(turntableDeck);

    const counterweight = markNamedPart(makeMesh(
        'radar_counterweight_pack',
        bakeConvexEdgeHighlight(makeRoundedBox(0.70 * S, 0.34 * S, 0.34 * S, 0.032 * S, 2, smooth)),
        matFrame
    ));
    counterweight.position.set(0, 0.34 * S, -0.36 * S);
    turretYaw.add(counterweight);
    mountSurfaceDecal('radar_rear_stencil', counterweight, matStencil, [0.42 * S, 0.22 * S], {
        face: '-z', surfaceOffset: 0.005 * S, parent: turretYaw
    });

    const beaconBase = makeMesh(
        'radar_beacon_base',
        makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.035 * S], [0.048 * S, 0.055 * S], [0, 0.055 * S]], 10),
        matFrame
    );
    beaconBase.position.set(-0.22 * S, 0.50 * S, -0.36 * S);
    const beaconBulb = markNamedPart(makeMesh('radar_warning_beacon', new THREE.SphereGeometry(0.055 * S, 10, 8), matGlow, false));
    beaconBulb.position.set(-0.22 * S, 0.565 * S, -0.36 * S);
    turretYaw.add(beaconBase, beaconBulb);

    const yokePts = [
        [-0.22 * S, 0], [0.22 * S, 0], [0.16 * S, L.yokeH + 0.06 * S], [-0.14 * S, L.yokeH + 0.06 * S]
    ];
    const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokePts, 0.12 * S, 0.016 * S, { axis: 'x', bevelSegments: 1 }));
    const trunnionCapGeo = makeLatheProfile([
        [0, -0.08 * S], [0.14 * S, -0.08 * S], [0.14 * S, 0.08 * S], [0, 0.08 * S]
    ], 14);
    trunnionCapGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const arm = markNamedPart(makeMesh(`radar_yoke_arm_${sgn > 0 ? 'l' : 'r'}`, yokeGeo, matArmor));
        arm.position.set(sgn * L.yokeHalfW, 0.14 * S, 0);
        turretYaw.add(arm);
        const cap = makeMesh(`radar_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, trunnionCapGeo, matSlew);
        cap.position.set(sgn * (L.yokeHalfW + 0.04 * S), L.yokeH, 0);
        turretYaw.add(cap);
    }
    yokeGeo.dispose();
    trunnionCapGeo.dispose();

    if (L.hasSideTransceiver) {
        const podHostX = L.yokeHalfW + 0.16 * S;
        const podBox = markNamedPart(makeMesh(
            'radar_side_transceiver_pod',
            bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.30 * S, 0.34 * S, 0.025 * S, 2, smooth)),
            matArmor
        ));
        podBox.position.set(podHostX, 0.36 * S, -0.08 * S);
        turretYaw.add(podBox);
        const podMount = makeMesh('radar_pod_bracket', makeRoundedBox(0.14 * S, 0.14 * S, 0.18 * S, 0.015 * S, 1, 2.5), matFrame);
        podMount.position.set(L.yokeHalfW + 0.06 * S, 0.36 * S, -0.08 * S);
        turretYaw.add(podMount);
        const podLed = makeMesh('radar_pod_status_led', makeRoundedBox(0.03 * S, 0.14 * S, 0.035 * S, 0.008 * S, 1, 2.4), matGlow, false);
        podLed.position.set(podHostX + 0.095 * S, 0.38 * S, 0.02 * S);
        turretYaw.add(podLed);
        const whipGeo = makeTaperedTube(
            [[0, 0, 0], [0.03 * S, 0.32 * S, -0.04 * S], [0.05 * S, 0.68 * S, -0.10 * S]],
            [0.022 * S, 0.014 * S, 0.006 * S], 10, 8
        );
        const whip = markNamedPart(makeMesh('radar_whip_antenna', whipGeo, matSteel));
        whip.position.set(podHostX, 0.49 * S, -0.16 * S);
        turretYaw.add(whip);
        whipGeo.dispose();
    }

    // ---- 3. Elevation Pitch Assembly & Parabolic Mech Dish (barrel_pitch_pivot) ----
    const pitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.yokeH, 0], {
        role: 'turret_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 10] }
    }));
    const dishTiltOffset = makeOffsetGroup(pitchPivot, 'radar_dish_tilt_offset', [-0.28, 0, 0], [0, 0, 0]);

    const axleShaftGeo = makeLatheProfile([
        [0, -L.yokeHalfW], [0.075 * S, -L.yokeHalfW], [0.075 * S, L.yokeHalfW], [0, L.yokeHalfW]
    ], 12);
    axleShaftGeo.rotateZ(Math.PI * 0.5);
    dishTiltOffset.add(makeMesh('radar_trunnion_axle', axleShaftGeo, matFrame));
    axleShaftGeo.dispose();

    const cradleSpine = markNamedPart(makeMesh(
        'radar_dish_cradle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.34 * S, 0.24 * S, 0.032 * S, 2, smooth)),
        matFrame
    ));
    cradleSpine.position.set(0, 0, 0.02 * S);
    dishTiltOffset.add(cradleSpine);

    // Telescoping elevation hydraulic actuator linking turntable deck to tilting dish cradle
    buildTelescopingPiston(
        'radar_elev_piston',
        turretYaw, [0, 0.20 * S, 0.32 * S],
        dishTiltOffset, [0, -0.15 * S, 0.08 * S],
        [0.052 * S, 0.028 * S],
        { cylinder: matFrame, rod: matSteel },
        { embed: 0.025 * S, maxStrokeRatio: 0.85 }
    );

    // Watertight double-walled parabolic dish shell revolved around +Y then rotated +90 deg X so concave face opens +Z
    const dishPts = [[0, 0]];
    const dishSegs = 8;
    for (let i = 1; i <= dishSegs; i++) {
        const u = i / dishSegs;
        dishPts.push([L.rDish * u, L.dishDepth * u * u]);
    }
    dishPts.push([L.rDish * 1.02, L.dishDepth + L.dishWall * 0.45]);
    dishPts.push([L.rDish * 0.97, L.dishDepth + L.dishWall * 0.92]);
    for (let i = dishSegs - 1; i >= 1; i--) {
        const u = i / dishSegs;
        dishPts.push([L.rDish * 0.96 * u, L.dishDepth * u * u + L.dishWall]);
    }
    dishPts.push([0, L.dishWall]);
    const dishGeo = makeLatheProfile(dishPts, 24);
    dishGeo.rotateX(Math.PI * 0.5);
    const dishShell = markNamedPart(makeMesh('radar_parabolic_dish', dishGeo, matDish));
    dishShell.position.set(0, 0, L.dishOffsetZ);
    dishTiltOffset.add(dishShell);
    dishGeo.dispose();

    const rimGeo = new THREE.TorusGeometry(L.rDish * 0.99, 0.034 * S, 8, 28);
    const rimMesh = markNamedPart(makeMesh('radar_dish_armor_rim', rimGeo, matArmor));
    rimMesh.position.set(0, 0, L.dishOffsetZ + L.dishDepth + L.dishWall * 0.55);
    dishTiltOffset.add(rimMesh);
    rimGeo.dispose();

    // Radial structural mech ribs on dish back & rim
    const ribLen = L.rDish * 0.86;
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, ribLen, 0.075 * S, 0.012 * S, 1, 2.5));
    for (let i = 0; i < L.finCount; i++) {
        const ang = (i / L.finCount) * Math.PI * 2;
        const rib = makeMesh(`radar_dish_rib_${i + 1}`, ribGeo, matArmor);
        const midR = L.rDish * 0.50;
        const midZ = L.dishOffsetZ + L.dishDepth * 0.28;
        rib.position.set(Math.cos(ang) * midR, Math.sin(ang) * midR, midZ);
        rib.rotation.z = ang - Math.PI * 0.5;
        rib.rotation.x = 0.24;
        dishTiltOffset.add(rib);
    }
    ribGeo.dispose();

    const innerRingGeo = new THREE.TorusGeometry(L.rDish * 0.44, 0.022 * S, 8, 24);
    const innerRing = makeMesh('radar_inner_receiver_ring', innerRingGeo, matSlew);
    innerRing.position.set(0, 0, L.dishOffsetZ + L.dishDepth * 0.20 + L.dishWall);
    dishTiltOffset.add(innerRing);
    innerRingGeo.dispose();

    const centerHubGeo = makeLatheProfile([
        [0, 0], [0.19 * S, 0], [0.19 * S, 0.06 * S], [0.14 * S, 0.12 * S], [0, 0.12 * S]
    ], 12);
    centerHubGeo.rotateX(Math.PI * 0.5);
    const centerHub = makeMesh('radar_center_hub', centerHubGeo, matFrame);
    centerHub.position.set(0, 0, L.dishOffsetZ + L.dishWall * 0.6);
    dishTiltOffset.add(centerHub);
    centerHubGeo.dispose();

    // ---- 4. Feed-Horn Tripod, Spinning Emitter Ring (rotor_pivot) & Energy Core (core_pivot) ----
    const feedBodyGeo = makeLatheProfile([
        [0, -0.08 * S], [0.09 * S, -0.08 * S], [L.rFeed, 0.02 * S], [L.rFeed * 0.85, 0.10 * S], [0, 0.10 * S]
    ], 14);
    feedBodyGeo.rotateX(Math.PI * 0.5);
    const feedHousing = markNamedPart(makeMesh('radar_feed_housing', feedBodyGeo, matFrame));
    feedHousing.position.set(0, 0, L.feedZ);
    dishTiltOffset.add(feedHousing);
    feedBodyGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2 + Math.PI * 0.5;
        const pA = [Math.cos(ang) * L.rDish * 0.72, Math.sin(ang) * L.rDish * 0.72, L.dishOffsetZ + L.dishDepth * 0.52 + L.dishWall * 0.5];
        const pB = [Math.cos(ang) * L.rFeed * 0.76, Math.sin(ang) * L.rFeed * 0.76, L.feedZ - 0.02 * S];
        makeStrutBetween(`radar_feed_strut_${i + 1}`, pA, pB, [0.024 * S, 0.018 * S], matSteel, { embed: 0.025 * S, parent: dishTiltOffset });
    }

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', dishTiltOffset, [0, 0, L.feedZ + 0.08 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const spinnerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(8, L.rFeed * 1.12, L.rFeed * 0.86, 0.42),
        0.036 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }
    ));
    rotorPivot.add(markNamedPart(makeMesh('radar_emitter_spinner', spinnerGeo, matSteel)));
    spinnerGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', dishTiltOffset, [0, 0, L.feedZ + 0.11 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const emitterCore = markNamedPart(makeMesh('radar_emitter_core', new THREE.SphereGeometry(0.056 * S, 12, 10), matGlow, false));
    corePivot.add(emitterCore);
    const emitterLens = makeMesh('radar_emitter_lens', new THREE.SphereGeometry(0.076 * S, 14, 10), matGlass, false);
    corePivot.add(emitterLens);

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-(L.rPedestal * 0.92 + 0.17 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rPedestal * 0.92 + 0.17 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', dishTiltOffset, [0, 0, L.feedZ + 0.18 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_status'] });

    addAutoCollider([plinth, pedestal], { name: 'col_radar_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([turntableDeck, counterweight], { name: 'col_radar_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider([dishShell, feedHousing], { name: 'col_radar_dish', type: 'box', parentNode: dishTiltOffset, layer: 'mechanism' });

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