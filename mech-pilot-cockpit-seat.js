// Asset: mech_pilot_cockpit_seat | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'mech_pilot_cockpit_seat',
    name: 'Mech Pilot Cockpit Seat',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'ergonomic_cockpit_seat', 'recline_hinge', 'openable_drawer', 'hotas_controls'],
    sceneTags: ['mech', 'cockpit', 'seat', 'pilot', 'chair', 'scifi', 'workstation', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_slate', options: ['vanguard_slate', 'hazard_amber', 'orbital_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.62, min: 0.54, max: 0.72, step: 0.04 },
        hasNeuralHalo: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.04 }
    },
    presets: {
        default_hero: {
            label: 'Vanguard Cockpit Seat',
            values: { colorway: 'vanguard_slate', accentColor: '', seatWidth: 0.62, hasNeuralHalo: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Recon Seat',
            values: { colorway: 'orbital_white', accentColor: '', seatWidth: 0.54, hasNeuralHalo: false, openAmount: 0.0, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Heavy Titan Boarding',
            values: { colorway: 'hazard_amber', accentColor: '', seatWidth: 0.72, hasNeuralHalo: true, openAmount: 0.8, nightMode: false, scale: 1.12 }
        },
        night_or_state: {
            label: 'Night Telemetry Active',
            values: { colorway: 'vanguard_slate', accentColor: '#00E5FF', seatWidth: 0.66, hasNeuralHalo: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Canopy Trainer',
            values: { colorway: 'orbital_white', accentColor: '#FF9E2C', seatWidth: 0.62, hasNeuralHalo: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['mech_command_console', 'pilot_flight_helmet_stand', 'tactical_hud_workstation', 'hydraulic_loader_exosuit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, buildTelescopingPiston, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_slate', 'hazard_amber', 'orbital_white'], 'vanguard_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.54, 0.72, 0.62);
    const hasNeuralHalo = options.hasNeuralHalo !== undefined ? Boolean(options.hasNeuralHalo) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.12, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasNeuralHalo, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        vanguard_slate: { shell: '#475262', cushion: '#2B303A', frame: '#2E343D', hardware: '#C4CDD8', strap: '#C93B4B', glow: '#00E5FF' },
        hazard_amber: { shell: '#D98E2B', cushion: '#32353B', frame: '#2A2E35', hardware: '#B8C4D0', strap: '#2E343E', glow: '#FF9E2C' },
        orbital_white: { shell: '#DCE3EC', cushion: '#344154', frame: '#3C4554', hardware: '#D4A24C', strap: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        seatW: seatWidth * S,
        seatD: 0.56 * S,
        seatTopY: 0.46 * S,
        carriageY: 0.34 * S,
        carriageH: 0.13 * S,
        plinthH: 0.075 * S,
        plinthSpan: (seatWidth * 0.56 + 0.18) * S,
        backH: 0.84 * S,
        backW: (seatWidth * 0.92) * S,
        backThick: 0.11 * S,
        headW: (seatWidth * 0.52) * S,
        headH: 0.24 * S,
        drawerW: (seatWidth * 0.62) * S,
        drawerH: 0.085 * S,
        drawerD: 0.36 * S,
        drawerStroke: 0.24 * S,
        consoleY: 0.61 * S,
        consoleLen: 0.44 * S,
        consoleW: 0.135 * S,
        rCol: 0.088 * S,
        rCan: 0.046 * S,
        rGrip: 0.022 * S,
        smooth: roleProfile.smoothness || 2.4
    });

    const matShell = makeMat('mat_seat_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.42, metalness: 0.10, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matCushion = makeMat('mat_seat_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.82, metalness: 0.02, microKind: 'leather'
    });
    const matFrame = makeMat('mat_seat_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matHardware = makeMat('mat_seat_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matStrap = makeMat('mat_seat_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRubber = makeMat('mat_seat_rubber', 'secondary_trim', {
        color: '#252930', roughness: 0.88, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_seat_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.32, depthWrite: false
    });
    const matGlow = makeMat('mat_seat_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matDecalMfd = makeCanvasDecal('mat_seat_mfd_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0A1622';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 5;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.beginPath();
        ctx.arc(w * 0.34, h * 0.48, w * 0.20, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.48); ctx.lineTo(w * 0.54, h * 0.48);
        ctx.moveTo(w * 0.34, h * 0.28); ctx.lineTo(w * 0.34, h * 0.68);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        for (let i = 0; i < 4; i++) {
            const barW = (0.28 - i * 0.03) * w;
            ctx.fillRect(w * 0.60, h * (0.26 + i * 0.12), barW, h * 0.065);
        }
        ctx.font = 'bold 34px monospace';
        ctx.fillStyle = '#E8F7FF';
        ctx.fillText('SYNC 98.4%', 34, h - 46, w - 68);
        ctx.font = 'bold 26px monospace';
        ctx.fillStyle = glowHex;
        ctx.fillText('MECH-SYS OK', 34, 66, w - 68);
    }, {
        width: 512, height: 512, transparent: false, roughness: 0.22, metalness: 0.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matDecalStencil = makeCanvasDecal('mat_seat_stencil_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#DCE4EE';
        ctx.lineWidth = 6;
        ctx.strokeRect(16, 24, w - 32, h - 48);
        ctx.fillStyle = '#DCE4EE';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('UNIT 04', w * 0.5, h * 0.46, w - 48);
        ctx.fillStyle = pal.strap;
        ctx.fillRect(42, h * 0.58, w - 84, 14);
        ctx.fillStyle = '#DCE4EE';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('EJECTION ARMED', w * 0.5, h * 0.80, w - 48);
    }, { width: 256, height: 256, roughness: 0.55, metalness: 0.05, alphaTest: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_seat_shell) matByName.mat_seat_shell.color.set(p.shell);
        if (matByName.mat_seat_cushion) matByName.mat_seat_cushion.color.set(p.cushion);
        if (matByName.mat_seat_frame) matByName.mat_seat_frame.color.set(p.frame);
        if (matByName.mat_seat_hardware) matByName.mat_seat_hardware.color.set(p.hardware);
        if (matByName.mat_seat_strap) matByName.mat_seat_strap.color.set(p.strap);
        if (matByName.mat_seat_glow) {
            matByName.mat_seat_glow.color.set(g);
            setDayEmissive(matByName.mat_seat_glow, g, 0.26);
            setNightEmissive(matByName.mat_seat_glow, g, 1.45);
        }
        if (matByName.mat_seat_mfd_decal) {
            setDayEmissive(matByName.mat_seat_mfd_decal, g, 0.32);
            setNightEmissive(matByName.mat_seat_mfd_decal, g, 1.25);
        }
    });

    // 1. Floor Shock-Mount Plinth & Hydraulic Pedestal
    const plinthCore = markNamedPart(makeMesh('seat_plinth_core',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, L.plinthH, 0.42 * S, 0.018 * S, 2, L.smooth, 0.88)), matFrame));
    plinthCore.position.set(0, L.plinthH * 0.5, -0.02 * S);
    animGroup.add(plinthCore);

    const outriggerDirs = [
        { tag: 'fl', x: 1, z: 1 }, { tag: 'fr', x: -1, z: 1 },
        { tag: 'rl', x: 1, z: -1 }, { tag: 'rr', x: -1, z: -1 }
    ];
    for (const d of outriggerDirs) {
        const tipX = d.x * (L.plinthSpan * 0.52);
        const tipZ = d.z * (0.31 * S) - 0.02 * S;
        makeStrutBetween(`seat_outrigger_${d.tag}`, [d.x * 0.12 * S, 0.048 * S, d.z * 0.12 * S - 0.02 * S],
            [tipX, 0.030 * S, tipZ], [0.036 * S, 0.026 * S], matFrame, { parent: animGroup, embed: 0.018 * S });
        const footPad = makeMesh(`seat_foot_pad_${d.tag}`,
            makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.008 * S, 2, 2.5), matRubber);
        footPad.position.set(tipX, 0.013 * S, tipZ);
        const boltCap = makeMesh(`seat_foot_bolt_${d.tag}`,
            makeLatheProfile([[0, 0], [0.020 * S, 0], [0.020 * S, 0.016 * S], [0.014 * S, 0.022 * S], [0, 0.022 * S]], 8), matHardware);
        boltCap.position.set(tipX, 0.024 * S, tipZ);
        animGroup.add(footPad, boltCap);
    }

    const colGeo = makeLatheProfile([
        [0, 0], [L.rCol * 1.28, 0], [L.rCol * 1.22, 0.035 * S],
        [L.rCol, 0.055 * S], [L.rCol, 0.155 * S], [L.rCol * 0.72, 0.165 * S],
        [L.rCol * 0.72, 0.285 * S], [0, 0.285 * S]
    ], 14);
    const pedestalCol = markNamedPart(makeMesh('seat_hydraulic_column', colGeo, matHardware));
    pedestalCol.position.set(0, L.plinthH - 0.012 * S, -0.02 * S);
    animGroup.add(pedestalCol);
    colGeo.dispose();

    const collarRing = makeMesh('seat_column_collar',
        makeLatheProfile([[0, 0], [L.rCol * 1.12, 0], [L.rCol * 1.12, 0.042 * S], [0, 0.042 * S]], 12), matShell);
    collarRing.position.set(0, L.plinthH + 0.10 * S, -0.02 * S);
    animGroup.add(collarRing);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`seat_shock_strut_${tag}`,
            [sgn * 0.16 * S, L.plinthH - 0.01 * S, -0.14 * S],
            [sgn * (L.seatW * 0.34), L.carriageY - 0.02 * S, -0.16 * S],
            0.020 * S, matFrame, { parent: animGroup, embed: 0.018 * S });
    }

    // Forward Footrest / Mech Stride Rudder Pedals
    const footBar = markNamedPart(makeMesh('seat_footrest_beam',
        makeRoundedBox(0.11 * S, 0.044 * S, 0.34 * S, 0.012 * S, 2, 2.5), matFrame));
    footBar.position.set(0, 0.034 * S, 0.31 * S);
    const footCross = makeMesh('seat_footrest_crossbar',
        makeRoundedBox(L.seatW * 0.78, 0.042 * S, 0.08 * S, 0.012 * S, 2, 2.5), matFrame);
    footCross.position.set(0, 0.042 * S, 0.46 * S);
    animGroup.add(footBar, footCross);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.seatW * 0.24);
        const pedal = markNamedPart(makeMesh(`seat_rudder_pedal_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.16 * S, 0.024 * S, 0.008 * S, 2, 2.5)), matHardware));
        pedal.position.set(px, 0.115 * S, 0.49 * S);
        pedal.rotation.x = -0.48;
        const pedalPad = makeMesh(`seat_pedal_pad_${tag}`,
            makeRoundedBox(0.088 * S, 0.125 * S, 0.014 * S, 0.005 * S, 1, 2.5), matRubber);
        pedalPad.position.set(px, 0.120 * S, 0.480 * S);
        pedalPad.rotation.x = -0.48;
        animGroup.add(pedal, pedalPad);
    }

    // 2. Seat Carriage Chassis & Under-Seat Prismatic Diagnostic Drawer
    const carriage = markNamedPart(makeMesh('seat_carriage_chassis',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, L.carriageH, L.seatD, 0.026 * S, 2, L.smooth, 1.05)), matShell));
    carriage.position.set(0, L.carriageY, 0.01 * S);
    animGroup.add(carriage);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_diag_pivot', animGroup,
        [0, L.carriageY - 0.012 * S, L.seatD * 0.5 + 0.004 * S], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
        }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_diag_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('seat_diag_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.74, 0.005 * S, { upAxis: '+y' }), matFrame));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('seat_diag_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.008 * S, 2, 2.5)), matFrame);
    drawerFront.position.set(0, 0, 0.010 * S);
    const drawerPull = makeMesh('seat_diag_drawer_handle',
        makeRoundedBox(0.14 * S, 0.020 * S, 0.026 * S, 0.006 * S, 1, 2.5), matHardware);
    drawerPull.position.set(0, 0, 0.028 * S);
    const drawerLed = makeMesh('seat_diag_drawer_led',
        makeRoundedBox(0.055 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.4), matGlow, false);
    drawerLed.position.set(L.drawerW * 0.34, 0.018 * S, 0.022 * S);
    const diagCore = makeMesh('seat_diag_cartridge',
        makeRoundedBox(L.drawerW * 0.48, 0.036 * S, L.drawerD * 0.44, 0.008 * S, 1, 2.5), matStrap);
    diagCore.position.set(0, -0.008 * S, -L.drawerD * 0.46);
    drawerOff.add(drawerBox, drawerFront, drawerPull, drawerLed, diagCore);

    // 3. Sculpted Ergonomic Seat Pan & Side Thigh Bolsters
    const seatCushion = markNamedPart(makeMesh('seat_pan_cushion',
        makeRoundedBox(L.seatW * 0.80, 0.095 * S, L.seatD * 0.86, 0.036 * S, 3, 2.2), matCushion));
    seatCushion.position.set(0, L.seatTopY - 0.044 * S, 0.02 * S);
    const thighFront = makeMesh('seat_thigh_bolster',
        makeRoundedBox(L.seatW * 0.78, 0.075 * S, 0.13 * S, 0.032 * S, 3, 2.2), matCushion);
    thighFront.position.set(0, L.seatTopY - 0.040 * S, L.seatD * 0.42);
    thighFront.rotation.x = 0.22;
    animGroup.add(seatCushion, thighFront);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bolster = makeMesh(`seat_thigh_wall_${tag}`,
            makeRoundedBox(0.095 * S, 0.125 * S, L.seatD * 0.88, 0.032 * S, 2, 2.25), matCushion);
        bolster.position.set(sgn * (L.seatW * 0.43), L.seatTopY - 0.005 * S, 0.01 * S);
        bolster.rotation.z = sgn * 0.22;
        const armorSide = makeMesh(`seat_side_guard_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.145 * S, L.seatD * 0.80, 0.012 * S, 2, L.smooth)), matShell);
        armorSide.position.set(sgn * (L.seatW * 0.50), L.seatTopY - 0.035 * S, -0.01 * S);
        animGroup.add(bolster, armorSide);
    }

    // 4. Articulated Recline Backrest & Rear Reactor Detail (back_34 polish)
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup,
        [0, L.seatTopY - 0.04 * S, -L.seatD * 0.40], {
            role: 'recline_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-28, 6] }, defaultOpenRatio: openAmount
        }));
    const backrestOffset = makeOffsetGroup(backrestPivot, 'backrest_recline_offset', {
        rot: [-0.08 - openAmount * 0.34, 0, 0]
    });

    // Coupled Hydraulic Recline Actuator
    buildTelescopingPiston('recline_piston',
        animGroup, [0, L.plinthH + 0.12 * S, -0.18 * S],
        backrestOffset, [0, 0.24 * S, -0.09 * S],
        [0.022 * S, 0.013 * S], { cylinder: matFrame, rod: matHardware }, { maxStrokeRatio: 1.45 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeKnuckle = makeMesh(`backrest_hinge_${tag}`,
            makeLatheProfile([[0, -0.035 * S], [0.042 * S, -0.035 * S], [0.042 * S, 0.035 * S], [0, 0.035 * S]], 10), matHardware);
        hingeKnuckle.rotation.z = Math.PI * 0.5;
        hingeKnuckle.position.set(sgn * (L.backW * 0.48), 0, 0);
        backrestOffset.add(hingeKnuckle);
    }

    const backShell = markNamedPart(makeMesh('seat_backrest_shell',
        bakeConvexEdgeHighlight(makeRoundedBox(L.backW, L.backH, L.backThick, 0.032 * S, 2, L.smooth, 0.90)), matShell));
    backShell.position.set(0, L.backH * 0.48, -0.035 * S);
    backrestOffset.add(backShell);

    // Front Ergonomic Cushions & Shoulder Bolsters
    const lumbarPad = markNamedPart(makeMesh('seat_lumbar_cushion',
        makeRoundedBox(L.backW * 0.72, L.backH * 0.36, 0.085 * S, 0.034 * S, 3, 2.2), matCushion));
    lumbarPad.position.set(0, L.backH * 0.24, 0.025 * S);
    const upperPad = makeMesh('seat_thoracic_cushion',
        makeRoundedBox(L.backW * 0.68, L.backH * 0.42, 0.082 * S, 0.034 * S, 3, 2.2), matCushion);
    upperPad.position.set(0, L.backH * 0.65, 0.022 * S);
    backrestOffset.add(lumbarPad, upperPad);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wingBolster = makeMesh(`seat_shoulder_bolster_${tag}`,
            makeRoundedBox(0.105 * S, L.backH * 0.66, 0.125 * S, 0.032 * S, 2, 2.25), matCushion);
        wingBolster.position.set(sgn * (L.backW * 0.43), L.backH * 0.52, 0.042 * S);
        wingBolster.rotation.y = -sgn * 0.28;
        const wingPlate = makeMesh(`seat_shoulder_armor_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.backH * 0.54, 0.12 * S, 0.014 * S, 2, L.smooth)), matShell);
        wingPlate.position.set(sgn * (L.backW * 0.50), L.backH * 0.55, 0.018 * S);
        wingPlate.rotation.y = -sgn * 0.22;
        backrestOffset.add(wingBolster, wingPlate);

        // 5-Point Pilot Harness Straps & Brass Buckles
        const strapGeo = makeTaperedTube([
            [sgn * 0.12 * S, L.backH * 0.86, 0.01 * S],
            [sgn * 0.13 * S, L.backH * 0.72, 0.078 * S],
            [sgn * 0.11 * S, L.backH * 0.42, 0.075 * S],
            [sgn * 0.08 * S, L.backH * 0.16, 0.072 * S]
        ], 0.024 * S, 12, 8, { profile: 'strap', aspect: 0.28, normalHint: [0, 0, 1] });
        const strapMesh = makeMesh(`seat_harness_strap_${tag}`, strapGeo, matStrap);
        const buckle = makeMesh(`seat_harness_buckle_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.046 * S, 0.020 * S, 0.006 * S, 1, 2.5)), matHardware);
        buckle.position.set(sgn * 0.115 * S, L.backH * 0.48, 0.084 * S);
        backrestOffset.add(strapMesh, buckle);
    }

    // Rear Spine Panel, Louver Bay, Cryo Canisters & Stencil Decal (back_34 detail)
    const rearBay = markNamedPart(makeMesh('seat_rear_service_bay',
        makeRecessedPanel(L.backW * 0.62, L.backH * 0.56, 0.065 * S, 0.026 * S, 0.036 * S, 0.008 * S, { upAxis: '-z' }), matFrame));
    rearBay.position.set(0, L.backH * 0.46, -L.backThick * 0.5 - 0.048 * S);
    backrestOffset.add(rearBay);

    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`seat_rear_louver_${i + 1}`,
            makeRoundedBox(L.backW * 0.46, 0.020 * S, 0.032 * S, 0.005 * S, 1, 2.5), matHardware);
        louver.position.set(0, L.backH * (0.28 + i * 0.075), -L.backThick * 0.5 - 0.056 * S);
        louver.rotation.x = 0.35;
        backrestOffset.add(louver);
    }

    const canGeo = makeLatheProfile([
        [0, 0], [L.rCan, 0], [L.rCan, 0.22 * S], [L.rCan * 0.72, 0.25 * S], [0, 0.25 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const canister = makeMesh(`seat_rear_canister_${tag}`, canGeo, matHardware);
        canister.position.set(sgn * (L.backW * 0.36), L.backH * 0.26, -L.backThick * 0.5 - 0.062 * S);
        const canCap = makeMesh(`seat_rear_can_band_${tag}`,
            makeLatheProfile([[0, 0], [L.rCan * 1.12, 0], [L.rCan * 1.12, 0.032 * S], [0, 0.032 * S]], 10), matStrap);
        canCap.position.set(sgn * (L.backW * 0.36), L.backH * 0.36, -L.backThick * 0.5 - 0.062 * S);
        backrestOffset.add(canister, canCap);
    }
    canGeo.dispose();

    const rearPlate = makeMesh('seat_rear_stencil_plate',
        makeRoundedBox(L.backW * 0.48, 0.14 * S, 0.018 * S, 0.006 * S, 1, 2.5), matFrame);
    rearPlate.position.set(0, L.backH * 0.78, -L.backThick * 0.5 - 0.036 * S);
    backrestOffset.add(rearPlate);
    mountSurfaceDecal('seat_rear_stencil', rearPlate, matDecalStencil, [L.backW * 0.42, 0.115 * S], {
        face: '-z', surfaceOffset: 0.0045, parent: backrestOffset
    });

    // Sculpted Winged Headrest
    const headBase = markNamedPart(makeMesh('seat_headrest_shell',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, 0.11 * S, 0.028 * S, 2, L.smooth, 0.86)), matShell));
    headBase.position.set(0, L.backH + L.headH * 0.38, -0.02 * S);
    const headCushion = makeMesh('seat_headrest_cushion',
        makeRoundedBox(L.headW * 0.80, L.headH * 0.76, 0.072 * S, 0.028 * S, 3, 2.2), matCushion);
    headCushion.position.set(0, L.backH + L.headH * 0.38, 0.038 * S);
    backrestOffset.add(headBase, headCushion);

    // Conditional Structure Knob: Neural-Link Halo Arch & Asymmetric Comm-Boom
    if (hasNeuralHalo) {
        const haloArchGeo = makeTaperedTube([
            [L.headW * 0.62, L.backH + L.headH * 0.25, -0.01 * S],
            [L.headW * 0.78, L.backH + L.headH * 0.78, 0.05 * S],
            [L.headW * 0.42, L.backH + L.headH * 1.15, 0.11 * S],
            [0, L.backH + L.headH * 1.24, 0.13 * S],
            [-L.headW * 0.42, L.backH + L.headH * 1.15, 0.11 * S],
            [-L.headW * 0.78, L.backH + L.headH * 0.78, 0.05 * S],
            [-L.headW * 0.62, L.backH + L.headH * 0.25, -0.01 * S]
        ], 0.024 * S, 20, 10, { profile: 'rect', aspect: 0.72, normalHint: [0, 0, 1] });
        const haloArch = markNamedPart(makeMesh('seat_neural_halo_arch', haloArchGeo, matFrame));
        const haloGlow = makeMesh('seat_neural_halo_visor',
            makeRoundedBox(L.headW * 0.56, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.4), matGlow, false);
        haloGlow.position.set(0, L.backH + L.headH * 1.20, 0.145 * S);
        backrestOffset.add(haloArch, haloGlow);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const earPod = makeMesh(`seat_halo_sensor_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.11 * S, 0.11 * S, 0.014 * S, 2, L.smooth)), matShell);
            earPod.position.set(sgn * (L.headW * 0.76), L.backH + L.headH * 0.62, 0.045 * S);
            const earPip = makeMesh(`seat_halo_pip_${tag}`,
                makeRoundedBox(0.012 * S, 0.048 * S, 0.016 * S, 0.004 * S, 1, 2.4), matGlow, false);
            earPip.position.set(sgn * (L.headW * 0.805), L.backH + L.headH * 0.62, 0.072 * S);
            backrestOffset.add(earPod, earPip);
        }

        // Macro Asymmetric Accent: Right-Side Tactical Comm Antenna
        makeStrutBetween('seat_comm_antenna_mast',
            [-L.headW * 0.78, L.backH + L.headH * 0.68, 0.03 * S],
            [-L.headW * 0.88, L.backH + L.headH * 1.48, -0.04 * S],
            [0.010 * S, 0.005 * S], matHardware, { parent: backrestOffset, embed: 0.012 * S });
        const antTip = makeMesh('seat_comm_antenna_beacon', new THREE.SphereGeometry(0.014 * S, 8, 6), matGlow, false);
        antTip.position.set(-L.headW * 0.88, L.backH + L.headH * 1.49, -0.04 * S);
        backrestOffset.add(antTip);
    }

    // 5. Dual Articulated HOTAS Armrest Consoles (Left Entry Swing-Out + Right Flight Stick & MFD)
    const armMountX = L.seatW * 0.56;
    const armMountZ = -L.seatD * 0.24;

    // Left Console (Throttle Quadrant + Boarding Swing-Out)
    const consoleLPivot = markNamedPart(mountPivotAtLocal('console_l_pivot', animGroup,
        [armMountX, L.consoleY, armMountZ], {
            role: 'armrest_swing', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [0, 68] }, defaultOpenRatio: openAmount
        }));
    const consoleLOffset = makeOffsetGroup(consoleLPivot, 'console_l_offset', {
        rot: [0, openAmount * 0.82, 0]
    });
    makeStrutBetween('seat_arm_bracket_l', [L.seatW * 0.44, L.carriageY + 0.01 * S, armMountZ],
        [armMountX, L.consoleY - 0.01 * S, armMountZ], 0.024 * S, matFrame, { parent: animGroup, embed: 0.018 * S });

    const armBodyL = markNamedPart(makeMesh('seat_console_arm_l',
        bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW, 0.072 * S, L.consoleLen, 0.018 * S, 2, L.smooth)), matShell));
    armBodyL.position.set(0, 0, L.consoleLen * 0.40);
    const armPadL = makeMesh('seat_armrest_pad_l',
        makeRoundedBox(L.consoleW * 0.84, 0.034 * S, L.consoleLen * 0.46, 0.014 * S, 2, 2.2), matCushion);
    armPadL.position.set(0, 0.044 * S, L.consoleLen * 0.16);
    const throttleTrack = makeMesh('seat_throttle_track',
        makeRecessedPanel(L.consoleW * 0.78, 0.026 * S, 0.15 * S, 0.014 * S, 0.018 * S, 0.004 * S, { upAxis: '+y' }), matFrame);
    throttleTrack.position.set(0, 0.036 * S, L.consoleLen * 0.64);
    const throttleStem = makeMesh('seat_throttle_stem',
        makeRoundedBox(0.054 * S, 0.072 * S, 0.026 * S, 0.006 * S, 1, 2.5), matHardware);
    throttleStem.position.set(0, 0.072 * S, L.consoleLen * 0.66);
    throttleStem.rotation.x = 0.24;
    const throttleGrip = makeMesh('seat_throttle_grip',
        bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.042 * S, 0.056 * S, 0.014 * S, 2, 2.4)), matRubber);
    throttleGrip.position.set(0, 0.108 * S, L.consoleLen * 0.68);
    const throttlePip = makeMesh('seat_throttle_led',
        makeRoundedBox(0.046 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.4), matGlow, false);
    throttlePip.position.set(0, 0.128 * S, L.consoleLen * 0.69);
    consoleLOffset.add(armBodyL, armPadL, throttleTrack, throttleStem, throttleGrip, throttlePip);

    // Right Console (HOTAS Flight Joystick + 512px MFD Telemetry Screen)
    const consoleRPivot = markNamedPart(mountPivotAtLocal('console_r_pivot', animGroup,
        [-armMountX, L.consoleY, armMountZ], {
            role: 'armrest_swing', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-45, 0] }, defaultOpenRatio: 0
        }));
    const consoleROffset = makeOffsetGroup(consoleRPivot, 'console_r_offset', { rot: [0, 0, 0] });
    makeStrutBetween('seat_arm_bracket_r', [-L.seatW * 0.44, L.carriageY + 0.01 * S, armMountZ],
        [-armMountX, L.consoleY - 0.01 * S, armMountZ], 0.024 * S, matFrame, { parent: animGroup, embed: 0.018 * S });

    const armBodyR = markNamedPart(makeMesh('seat_console_arm_r',
        bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW, 0.072 * S, L.consoleLen, 0.018 * S, 2, L.smooth)), matShell));
    armBodyR.position.set(0, 0, L.consoleLen * 0.40);
    const armPadR = makeMesh('seat_armrest_pad_r',
        makeRoundedBox(L.consoleW * 0.84, 0.034 * S, L.consoleLen * 0.46, 0.014 * S, 2, 2.2), matCushion);
    armPadR.position.set(0, 0.044 * S, L.consoleLen * 0.16);

    // Sculpted HOTAS Flight Stick
    const stickBootGeo = makeLatheProfile([
        [0, 0], [0.046 * S, 0], [0.040 * S, 0.018 * S], [0.032 * S, 0.036 * S], [0.024 * S, 0.052 * S], [0, 0.052 * S]
    ], 12);
    const stickBoot = makeMesh('seat_hotas_boot', stickBootGeo, matRubber);
    stickBoot.position.set(0, 0.032 * S, L.consoleLen * 0.68);
    stickBootGeo.dispose();

    const stickGripGeo = makeTaperedTube([
        [0, 0.074 * S, L.consoleLen * 0.68],
        [0, 0.135 * S, L.consoleLen * 0.695],
        [0, 0.195 * S, L.consoleLen * 0.72]
    ], [L.rGrip * 0.9, L.rGrip * 1.15, L.rGrip * 1.3], 8, 10, { profile: 'round', normalHint: [0, 0, 1] });
    const stickGrip = markNamedPart(makeMesh('seat_hotas_stick', stickGripGeo, matRubber));
    const stickHead = makeMesh('seat_hotas_head',
        bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.046 * S, 0.062 * S, 0.014 * S, 2, 2.4)), matFrame);
    stickHead.position.set(0, 0.205 * S, L.consoleLen * 0.725);
    const stickTrigger = makeMesh('seat_hotas_trigger',
        makeRoundedBox(0.016 * S, 0.034 * S, 0.022 * S, 0.005 * S, 1, 2.4), matStrap);
    stickTrigger.position.set(0, 0.168 * S, L.consoleLen * 0.752);

    // Angled Telemetry MFD Pod on Right Console
    const mfdHousing = markNamedPart(makeMesh('seat_mfd_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.115 * S, 0.026 * S, 0.008 * S, 2, 2.5)), matFrame));
    mfdHousing.position.set(0.04 * S, 0.11 * S, L.consoleLen * 0.92);
    mfdHousing.rotation.set(-0.32, 0.36, 0);
    const mfdGlass = makeMesh('seat_mfd_glass',
        makeRoundedBox(0.122 * S, 0.096 * S, 0.006 * S, 0.003 * S, 1, 2.5), matGlass, false);
    mfdGlass.position.set(0, 0, -0.014 * S);
    mfdHousing.add(mfdGlass);
    mountSurfaceDecal('seat_mfd_screen', mfdHousing, matDecalMfd, [0.118 * S, 0.092 * S], {
        face: '-z', surfaceOffset: 0.0025, parent: mfdHousing
    });

    consoleROffset.add(armBodyR, armPadR, stickBoot, stickGrip, stickHead, stickTrigger, mfdHousing);

    // 6. Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.02 * S], [0, 0, 0], {
        accepts: ['character_driver', 'character_rider', 'prop_small']
    });
    addSocket('interior_socket', drawerOff, [0, 0.01 * S, -L.drawerD * 0.46], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'tool']
    });
    addSocket('monitor_slot', consoleROffset, [0.04 * S, 0.17 * S, L.consoleLen * 0.92], [0, 0.36, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider([plinthCore, pedestalCol, carriage, seatCushion], {
        name: 'col_seat_base', type: 'box', parentNode: animGroup, layer: 'prop'
    });
    addAutoCollider([backShell, headBase], {
        name: 'col_seat_backrest', type: 'box', parentNode: backrestOffset, layer: 'prop'
    });
    addAutoCollider([armBodyL, throttleGrip], {
        name: 'col_seat_console_l', type: 'box', parentNode: consoleLOffset, layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}