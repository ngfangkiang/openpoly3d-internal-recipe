// Asset: terminal_seating_row | Pack: interior | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'terminal_seating_row',
    name: 'Terminal Seating Row',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'openable_power_hub', 'surface_placement'],
    sceneTags: ['terminal', 'airport', 'seating', 'bench', 'lounge', 'waiting_room', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aero_cobalt', options: ['aero_cobalt', 'nordic_charcoal', 'lounge_terracotta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasSideTable: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aero Cobalt 3-Seat Row', values: { colorway: 'aero_cobalt', accentColor: '', seatCount: 3, hasSideTable: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 2-Seat Bench', values: { colorway: 'nordic_charcoal', accentColor: '', seatCount: 2, hasSideTable: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand 4-Seat Lounge', values: { colorway: 'lounge_terracotta', accentColor: '', seatCount: 4, hasSideTable: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Red-Eye Gate Charging', values: { colorway: 'aero_cobalt', accentColor: '#00E5FF', seatCount: 3, hasSideTable: true, openAmount: 0.6, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Continuous 4-Seat Row', values: { colorway: 'nordic_charcoal', accentColor: '#FF9E2C', seatCount: 4, hasSideTable: false, openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['flight_departure_board', 'airport_luggage_trolley', 'terminal_waste_sorting_bin', 'boarding_gate_counter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCurvedPatch, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aero_cobalt', 'nordic_charcoal', 'lounge_terracotta'], 'aero_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatCount = clampInt(options.seatCount, 2, 4, 3);
    const hasSideTable = options.hasSideTable !== undefined ? Boolean(options.hasSideTable) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatCount, hasSideTable, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        aero_cobalt: { upholstery: '#2B5EA7', shell: '#D8DFE8', wood: '#C8A377', beam: '#323842', metal: '#B8C4D0', rubber: '#262B33', glow: '#00E5FF' },
        nordic_charcoal: { upholstery: '#3E4652', shell: '#E2E6EC', wood: '#D4B68C', beam: '#272C34', metal: '#C4CFD9', rubber: '#1F2329', glow: '#FF9E2C' },
        lounge_terracotta: { upholstery: '#B5533C', shell: '#EFE6DA', wood: '#9C6B3F', beam: '#363230', metal: '#C8B9A6', rubber: '#2C2826', glow: '#FFB74D' }
    };
    const pal = PALETTES[colorway] || PALETTES.aero_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const seatPitch = 0.58 * S;
    const tableSpan = hasSideTable ? 0.46 * S : 0;
    const hubSpan = 0.20 * S;
    const seatsSpan = seatCount * seatPitch;
    const totalW = hubSpan + seatsSpan + tableSpan;

    const L = strictLayout({
        S,
        seatCount,
        hasSideTable,
        seatPitch,
        seatsSpan,
        tableSpan,
        hubSpan,
        totalW,
        seatW: 0.49 * S,
        seatD: 0.47 * S,
        seatH: 0.45 * S,
        backH: 0.44 * S,
        backTopY: 0.86 * S,
        beamW: totalW - 0.04 * S,
        beamH: 0.085 * S,
        beamD: 0.095 * S,
        beamY: 0.31 * S,
        beamZ: -0.02 * S,
        legFootD: 0.56 * S,
        legFootW: 0.056 * S,
        legFootH: 0.036 * S,
        glideH: 0.022 * S,
        armH: 0.63 * S,
        hubX: -totalW * 0.5 + hubSpan * 0.5,
        hubW: 0.16 * S,
        hubH: 0.11 * S,
        hubD: 0.24 * S,
        hubY: 0.43 * S,
        hubZ: 0.02 * S,
        tableX: totalW * 0.5 - tableSpan * 0.5,
        tableW: 0.40 * S,
        tableD: 0.44 * S,
        tableY: 0.47 * S,
        tableThick: 0.036 * S,
        smooth: roleProfile.smoothness || 2.4
    });

    const matUpholstery = makeMat('mat_seat_upholstery', 'primary_surface', {
        color: pal.upholstery, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matShell = makeMat('mat_seat_shell', 'secondary_trim', {
        color: pal.shell, roughness: 0.46, metalness: 0.06, microKind: 'panel_lines'
    });
    const matAluminum = makeMat('mat_frame_aluminum', 'metal_hardware', {
        color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBeam = makeMat('mat_beam_steel', 'metal_hardware', {
        color: pal.beam, roughness: 0.35, metalness: 0.50, hdrMetalness: 0.82
    });
    const matRubber = makeMat('mat_trim_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matWood = makeMat('mat_table_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.02
    });
    const matLed = makeMat('mat_status_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPowerDecal = makeCanvasDecal('mat_decal_power_ports', (ctx, w, h) => {
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5C6776';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        // AC Outlet
        ctx.fillStyle = '#2E3540';
        ctx.fillRect(36, 46, 104, 164);
        ctx.fillStyle = '#0D1014';
        ctx.fillRect(62, 74, 16, 44);
        ctx.fillRect(98, 74, 16, 44);
        ctx.beginPath();
        ctx.arc(88, 164, 14, 0, Math.PI * 2);
        ctx.fill();
        // USB-C Ports
        ctx.fillStyle = '#0D1014';
        ctx.fillRect(166, 66, 56, 22);
        ctx.fillRect(166, 114, 56, 22);
        ctx.fillStyle = '#00E5FF';
        ctx.fillRect(172, 73, 44, 8);
        ctx.fillRect(172, 121, 44, 8);
        ctx.fillStyle = '#D8E2EE';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('USB-C', 194, 174, 84);
        ctx.fillText('AC', 88, 232, 84);
    }, { width: 256, height: 256, transparent: false, roughness: 0.35 });

    const matWirelessDecal = makeCanvasDecal('mat_decal_wireless_pad', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5;
        ctx.fillStyle = '#222831';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F2F6FA';
        ctx.beginPath();
        ctx.moveTo(cx + 8, cy - 42);
        ctx.lineTo(cx - 24, cy + 6);
        ctx.lineTo(cx - 2, cy + 6);
        ctx.lineTo(cx - 10, cy + 44);
        ctx.lineTo(cx + 26, cy - 8);
        ctx.lineTo(cx + 4, cy - 8);
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.32 });

    const matGatePlaqueDecal = makeCanvasDecal('mat_decal_gate_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#1C232D';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#00E5FF';
        ctx.fillRect(0, 0, 18, h);
        ctx.fillStyle = '#F4F7FA';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('GATE B12', 36, 62, w - 52);
        ctx.fillStyle = '#9FB0C4';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('FAST CHARGE · 65W', 36, 102, w - 52);
    }, { width: 512, height: 128, transparent: false, roughness: 0.28 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aero_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_seat_upholstery) matByName.mat_seat_upholstery.color.set(p.upholstery);
        if (matByName.mat_seat_shell) matByName.mat_seat_shell.color.set(p.shell);
        if (matByName.mat_frame_aluminum) matByName.mat_frame_aluminum.color.set(p.metal);
        if (matByName.mat_beam_steel) matByName.mat_beam_steel.color.set(p.beam);
        if (matByName.mat_trim_rubber) matByName.mat_trim_rubber.color.set(p.rubber);
        if (matByName.mat_table_wood) matByName.mat_table_wood.color.set(p.wood);
        if (matByName.mat_status_led) {
            matByName.mat_status_led.color.set(g);
            setDayEmissive(matByName.mat_status_led, g, 0.28);
            setNightEmissive(matByName.mat_status_led, g, 1.55);
        }
    });

    // 1. Continuous Structural Steel Beam & Under-Beam Ambient Light Strip
    const beamMain = markNamedPart(makeMesh(
        'beam_main',
        bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.016 * S, 2, 2.5)),
        matBeam
    ));
    beamMain.position.set(0, L.beamY, L.beamZ);
    animGroup.add(beamMain);

    for (const sgn of [-1, 1]) {
        const cap = makeMesh(
            `beam_endcap_${sgn < 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.022 * S, L.beamH - 0.014 * S, L.beamD - 0.014 * S, 0.006 * S, 1, 2.5),
            matAluminum
        );
        cap.position.set(sgn * (L.beamW * 0.5 + 0.004 * S), L.beamY, L.beamZ);
        animGroup.add(cap);
    }

    const ledChannel = makeMesh(
        'beam_led_housing',
        makeRoundedBox(L.beamW * 0.86, 0.018 * S, 0.026 * S, 0.005 * S, 1, 2.5),
        matRubber
    );
    ledChannel.position.set(0, L.beamY - L.beamH * 0.5 - 0.004 * S, L.beamZ + 0.014 * S);
    const ledStrip = makeMesh(
        'beam_led_strip',
        makeRoundedBox(L.beamW * 0.82, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.5),
        matLed,
        false
    );
    ledStrip.position.set(0, L.beamY - L.beamH * 0.5 - 0.011 * S, L.beamZ + 0.014 * S);
    animGroup.add(ledChannel, ledStrip);

    // 2. Die-Cast Aluminum Y-Legs & Floor Runners (Zero Orphaned Legs)
    const legPositionsX = seatCount >= 4
        ? [-L.beamW * 0.40, 0, L.beamW * 0.40]
        : [-L.beamW * 0.36, L.beamW * 0.36];

    const glideGeo = makeLatheProfile([
        [0, 0],
        [0.028 * S, 0],
        [0.028 * S, 0.010 * S],
        [0.018 * S, 0.014 * S],
        [0.014 * S, L.glideH + 0.010 * S],
        [0, L.glideH + 0.010 * S]
    ], 10);

    for (let i = 0; i < legPositionsX.length; i++) {
        const lx = legPositionsX[i];
        const tag = `leg_${i + 1}`;
        const saddle = markNamedPart(makeMesh(
            `${tag}_saddle`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.beamH + 0.024 * S, L.beamD + 0.024 * S, 0.012 * S, 2, 2.4)),
            matAluminum
        ));
        saddle.position.set(lx, L.beamY, L.beamZ);
        animGroup.add(saddle);

        const runnerY = L.glideH + L.legFootH * 0.5;
        const runner = markNamedPart(makeMesh(
            `${tag}_runner`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.legFootW, L.legFootH, L.legFootD, 0.012 * S, 2, 2.4)),
            matAluminum
        ));
        runner.position.set(lx, runnerY, L.beamZ);
        animGroup.add(runner);

        makeStrutBetween(
            `${tag}_strut_front`,
            [lx, L.beamY - 0.018 * S, L.beamZ + 0.020 * S],
            [lx, runnerY + 0.004 * S, L.beamZ + L.legFootD * 0.36],
            [0.022 * S, 0.018 * S],
            matAluminum,
            { parent: animGroup, embed: 0.018 * S }
        );
        makeStrutBetween(
            `${tag}_strut_rear`,
            [lx, L.beamY - 0.018 * S, L.beamZ - 0.020 * S],
            [lx, runnerY + 0.004 * S, L.beamZ - L.legFootD * 0.36],
            [0.022 * S, 0.018 * S],
            matAluminum,
            { parent: animGroup, embed: 0.018 * S }
        );

        const gusset = makeMesh(
            `${tag}_gusset`,
            makeRoundedBox(0.026 * S, 0.032 * S, 0.21 * S, 0.006 * S, 1, 2.5),
            matBeam
        );
        gusset.position.set(lx, 0.16 * S, L.beamZ);
        animGroup.add(gusset);

        for (const sz of [-1, 1]) {
            const glide = makeMesh(`${tag}_glide_${sz > 0 ? 'f' : 'b'}`, glideGeo, matRubber);
            glide.position.set(lx, 0, L.beamZ + sz * (L.legFootD * 0.42));
            animGroup.add(glide);
        }
    }
    glideGeo.dispose();

    // 3. Contoured Ergonomic Seats, Cushions, Curved Backrests & Rear Structural Details
    const firstSeatX = -L.totalW * 0.5 + L.hubSpan + L.seatPitch * 0.5;
    const seatShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, 0.036 * S, L.seatD, 0.016 * S, 2, 2.4));
    const seatCushionGeo = makeRoundedBox(L.seatW - 0.034 * S, 0.052 * S, L.seatD - 0.028 * S, 0.024 * S, 3, 2.2);
    const backShellGeo = makeCurvedPatch(L.seatW * 0.96, L.backH, 0.030 * S, 0.42, 0.08, { segX: 8, segY: 5 });
    const backCushionGeo = makeRoundedBox(L.seatW * 0.84, L.backH * 0.84, 0.044 * S, 0.020 * S, 3, 2.2);
    const rearSpineGeo = makeRecessedPanel(L.seatW * 0.62, L.backH * 0.68, 0.022 * S, 0.028 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' });

    for (let i = 0; i < seatCount; i++) {
        const sx = firstSeatX + i * L.seatPitch;
        const idx = i + 1;

        for (const bx of [-1, 1]) {
            const brX = sx + bx * (L.seatW * 0.28);
            makeStrutBetween(
                `seat_${idx}_bracket_${bx < 0 ? 'l' : 'r'}`,
                [brX, L.beamY + 0.010 * S, L.beamZ],
                [brX, L.seatH - 0.052 * S, 0.02 * S],
                [0.016 * S, 0.014 * S],
                matAluminum,
                { parent: animGroup, embed: 0.018 * S }
            );
            makeStrutBetween(
                `seat_${idx}_back_spine_${bx < 0 ? 'l' : 'r'}`,
                [brX, L.beamY + 0.012 * S, L.beamZ - 0.02 * S],
                [brX, 0.62 * S, -0.25 * S],
                [0.017 * S, 0.014 * S],
                matAluminum,
                { parent: animGroup, embed: 0.018 * S }
            );
        }

        const seatShell = markNamedPart(makeMesh(`seat_${idx}_shell`, seatShellGeo, matShell));
        seatShell.position.set(sx, L.seatH - 0.048 * S, 0.03 * S);
        seatShell.rotation.x = -0.045;
        animGroup.add(seatShell);

        const seatCushion = markNamedPart(makeMesh(`seat_${idx}_cushion`, seatCushionGeo, matUpholstery));
        seatCushion.position.set(sx, L.seatH - 0.022 * S, 0.036 * S);
        seatCushion.rotation.x = -0.045;
        animGroup.add(seatCushion);

        const backShell = markNamedPart(makeMesh(`seat_${idx}_back_shell`, backShellGeo, matShell));
        backShell.position.set(sx, 0.66 * S, -0.225 * S);
        backShell.rotation.x = -0.16;
        animGroup.add(backShell);

        const backCushion = markNamedPart(makeMesh(`seat_${idx}_back_cushion`, backCushionGeo, matUpholstery));
        backCushion.position.set(sx, 0.665 * S, -0.194 * S);
        backCushion.rotation.x = -0.16;
        animGroup.add(backCushion);

        // Rear architectural detail for BACK 3/4 view
        const rearSpine = makeMesh(`seat_${idx}_rear_panel`, rearSpineGeo, matBeam);
        rearSpine.position.set(sx, 0.655 * S, -0.245 * S);
        rearSpine.rotation.x = -0.16;
        const rearBumper = makeMesh(
            `seat_${idx}_rear_bumper`,
            makeRoundedBox(L.seatW * 0.72, 0.024 * S, 0.024 * S, 0.008 * S, 1, 2.5),
            matRubber
        );
        rearBumper.position.set(sx, 0.48 * S, -0.23 * S);
        animGroup.add(rearSpine, rearBumper);

        const sockName = idx === 1 ? 'seat_point' : `seat_point_${idx}`;
        addSocket(sockName, animGroup, [sx, L.seatH, 0.04 * S], [0, 0, 0], {
            accepts: ['character_rider', 'prop_small', 'pickup']
        });
    }
    seatShellGeo.dispose();
    seatCushionGeo.dispose();
    backShellGeo.dispose();
    backCushionGeo.dispose();
    rearSpineGeo.dispose();

    // 4. Sculpted Die-Cast Aluminum Armrests with Soft Rubber Caps
    const armProfile = [
        [-0.14 * S, 0.0],
        [0.14 * S, 0.0],
        [0.20 * S, 0.24 * S],
        [0.17 * S, 0.28 * S],
        [-0.15 * S, 0.28 * S],
        [-0.20 * S, 0.24 * S]
    ];
    const armHole = [
        [-0.08 * S, 0.06 * S],
        [0.08 * S, 0.06 * S],
        [0.12 * S, 0.21 * S],
        [-0.12 * S, 0.21 * S]
    ];
    const armArchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armProfile, 0.032 * S, 0.006 * S, {
        axis: 'x', cornerRadius: 0.022 * S, cornerSegments: 3, holes: [armHole]
    }));
    const armPadGeo = makeRoundedBox(0.052 * S, 0.024 * S, 0.34 * S, 0.010 * S, 2, 2.3);

    for (let i = 0; i <= seatCount; i++) {
        const ax = firstSeatX - L.seatPitch * 0.5 + i * L.seatPitch;
        const armArch = markNamedPart(makeMesh(`armrest_${i + 1}_arch`, armArchGeo, matAluminum));
        armArch.position.set(ax, L.beamY + 0.025 * S, 0.02 * S);
        const armPad = makeMesh(`armrest_${i + 1}_pad`, armPadGeo, matRubber);
        armPad.position.set(ax, L.beamY + 0.312 * S, 0.01 * S);
        animGroup.add(armArch, armPad);
    }
    armArchGeo.dispose();
    armPadGeo.dispose();

    // 5. Always-Present Hinged Power & USB-C Charging Hub (hinge_mechanism: lid_pivot)
    makeStrutBetween(
        'power_hub_riser',
        [L.hubX, L.beamY, L.beamZ],
        [L.hubX, L.hubY - L.hubH * 0.42, L.hubZ],
        0.026 * S,
        matAluminum,
        { parent: animGroup, embed: 0.018 * S }
    );
    const hubBody = markNamedPart(makeMesh(
        'power_hub_body',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.hubW, L.hubH, L.hubD, 0.018 * S, 0.055 * S, 0.006 * S, { upAxis: '+y' })),
        matBeam
    ));
    hubBody.position.set(L.hubX, L.hubY, L.hubZ);
    animGroup.add(hubBody);

    const hubPortPlate = makeMesh(
        'power_hub_port_plate',
        makeRoundedBox(L.hubW - 0.044 * S, 0.012 * S, L.hubD - 0.048 * S, 0.003 * S, 1, 2.5),
        matRubber
    );
    hubPortPlate.position.set(L.hubX, L.hubY + L.hubH * 0.5 - 0.046 * S, L.hubZ);
    animGroup.add(hubPortPlate);

    mountSurfaceDecal('power_hub_ports_decal', hubPortPlate, matPowerDecal, [L.hubW - 0.056 * S, L.hubD - 0.060 * S], {
        face: '+y', surfaceOffset: 0.004 * S, conformToSurface: false
    });

    const hubStatusLed = makeMesh(
        'power_hub_led',
        makeRoundedBox(L.hubW * 0.52, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.5),
        matLed,
        false
    );
    hubStatusLed.position.set(L.hubX, L.hubY + 0.012 * S, L.hubZ + L.hubD * 0.5 + 0.004 * S);
    animGroup.add(hubStatusLed);

    const lidHingeZ = L.hubZ - L.hubD * 0.5 + 0.012 * S;
    const lidHingeY = L.hubY + L.hubH * 0.5 + 0.008 * S;
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.hubX, lidHingeY, lidHingeZ], {
        role: 'power_hub_lid',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-95, 0] },
        defaultOpenRatio: openAmount
    }));
    const lidOpenOff = makeOffsetGroup(lidPivot, 'lid_open_offset', {
        rot: [-openAmount * (88 * Math.PI / 180), 0, 0]
    });
    const lidPanel = markNamedPart(makeMesh(
        'power_hub_lid',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hubW + 0.006 * S, 0.016 * S, L.hubD + 0.004 * S, 0.006 * S, 2, 2.5)),
        matAluminum
    ));
    lidPanel.position.set(0, 0.008 * S, L.hubD * 0.5 - 0.012 * S);
    const lidTab = makeMesh(
        'power_hub_lid_tab',
        makeRoundedBox(0.052 * S, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.5),
        matRubber
    );
    lidTab.position.set(0, 0.012 * S, L.hubD - 0.006 * S);
    lidOpenOff.add(lidPanel, lidTab);

    addSocket('interior_socket', animGroup, [L.hubX, L.hubY + 0.015 * S, L.hubZ], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('top_stack', lidOpenOff, [0, 0.018 * S, L.hubD * 0.5 - 0.012 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    // 6. Optional Cantilevered Charging Side Table & Gate Signage Plaque
    if (hasSideTable) {
        for (const tz of [-0.11 * S, 0.11 * S]) {
            makeStrutBetween(
                `side_table_post_${tz > 0 ? 'f' : 'b'}`,
                [L.tableX, L.beamY + 0.010 * S, L.beamZ],
                [L.tableX, L.tableY - L.tableThick * 0.4, tz],
                0.018 * S,
                matAluminum,
                { parent: animGroup, embed: 0.018 * S }
            );
        }

        const tableTop = markNamedPart(makeMesh(
            'side_table_top',
            bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.tableThick, L.tableD, 0.014 * S, 2, L.smooth)),
            matWood
        ));
        tableTop.position.set(L.tableX, L.tableY, 0.01 * S);
        animGroup.add(tableTop);

        const tableTrim = makeMesh(
            'side_table_under_fascia',
            makeRoundedBox(L.tableW - 0.024 * S, 0.044 * S, L.tableD - 0.028 * S, 0.008 * S, 1, 2.5),
            matBeam
        );
        tableTrim.position.set(L.tableX, L.tableY - L.tableThick * 0.5 - 0.018 * S, 0.01 * S);
        animGroup.add(tableTrim);

        // Wireless charging puck + circular decal on top
        const wirelessPad = makeMesh(
            'side_table_wireless_pad',
            makeLatheProfile([[0, 0], [0.056 * S, 0], [0.056 * S, 0.006 * S], [0.050 * S, 0.009 * S], [0, 0.009 * S]], 16),
            matRubber
        );
        wirelessPad.position.set(L.tableX - 0.06 * S, L.tableY + L.tableThick * 0.5 - 0.001 * S, 0.06 * S);
        animGroup.add(wirelessPad);
        mountSurfaceDecal('side_table_wireless_decal', wirelessPad, matWirelessDecal, [0.092 * S, 0.092 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, conformToSurface: false
        });

        // Recessed stainless cup holder ring
        const cupRing = makeMesh(
            'side_table_cup_ring',
            makeLatheProfile([
                [0.038 * S, 0],
                [0.048 * S, 0],
                [0.048 * S, 0.010 * S],
                [0.038 * S, 0.010 * S],
                [0.038 * S, 0]
            ], 16),
            matAluminum
        );
        cupRing.position.set(L.tableX + 0.09 * S, L.tableY + L.tableThick * 0.5 - 0.002 * S, -0.08 * S);
        animGroup.add(cupRing);

        // Front gate-number signage plaque via mountOnBounds + mountSurfaceDecal
        const plaqueFrame = makeMesh(
            'side_table_gate_plaque',
            bakeConvexEdgeHighlight(makeRoundedBox(L.tableW * 0.78, 0.058 * S, 0.014 * S, 0.004 * S, 1, 2.5)),
            matAluminum
        );
        mountOnBounds(plaqueFrame, tableTrim, '+z', 0.002 * S, [0, -0.006 * S, 0], animGroup);
        mountSurfaceDecal('side_table_gate_decal', plaqueFrame, matGatePlaqueDecal, [L.tableW * 0.72, 0.046 * S], {
            face: '+z', surfaceOffset: 0.004 * S, conformToSurface: false
        });

        // Under-table carry-on bag bumper rail
        makeStrutBetween(
            'side_table_bag_rail',
            [L.tableX - L.tableW * 0.36, 0.14 * S, 0.16 * S],
            [L.tableX + L.tableW * 0.36, 0.14 * S, 0.16 * S],
            0.012 * S,
            matAluminum,
            { parent: animGroup, embed: 0.012 * S }
        );
        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `side_table_rail_stay_${sx < 0 ? 'l' : 'r'}`,
                [L.tableX + sx * L.tableW * 0.34, 0.14 * S, 0.16 * S],
                [L.tableX + sx * L.tableW * 0.34, L.beamY - 0.01 * S, L.beamZ],
                0.011 * S,
                matAluminum,
                { parent: animGroup, embed: 0.015 * S }
            );
        }

        addSocket('tabletop_center', animGroup, [L.tableX, L.tableY + L.tableThick * 0.5, 0.01 * S], [0, 0, 0], {
            accepts: ['prop_small', 'pickup']
        });
    }

    addAutoCollider(animGroup, { name: 'col_terminal_seating_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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