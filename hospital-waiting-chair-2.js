// Asset: hospital_waiting_chair | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Modular clinical waiting room beam seating with contoured antibacterial shells,
// upholstered vinyl cushions, swept stainless armrests, optional side table, and night LED.

export const meta = {
    id: 'hospital_waiting_chair',
    name: 'Hospital Waiting Chair',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['multi_seat_bench', 'waiting_area_seating', 'surface_placement'],
    sceneTags: ['chair', 'bench', 'hospital', 'clinic', 'waiting_room', 'medical', 'furniture', 'seating', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_teal', options: ['clinical_teal', 'sterile_blue', 'warm_sage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasArmrests: { type: 'boolean', group: 'structure', default: true },
        hasSideTable: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: '3-Seat Clinic Bench', values: { colorway: 'clinical_teal', accentColor: '', seatCount: 3, hasArmrests: true, hasSideTable: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 2-Seat Bay', values: { colorway: 'sterile_blue', accentColor: '', seatCount: 2, hasArmrests: true, hasSideTable: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: '4-Seat Lobby Row', values: { colorway: 'warm_sage', accentColor: '', seatCount: 4, hasArmrests: true, hasSideTable: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Ward Glow', values: { colorway: 'clinical_teal', accentColor: '#00E5FF', seatCount: 3, hasArmrests: true, hasSideTable: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Armless Bench', values: { colorway: 'sterile_blue', accentColor: '#FF9E2C', seatCount: 3, hasArmrests: false, hasSideTable: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['hospital_reception_desk', 'medical_iv_stand', 'hospital_privacy_screen', 'clinic_hand_sanitizer_station'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_teal', 'sterile_blue', 'warm_sage'], 'clinical_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatCount = clampInt(options.seatCount, 2, 4, 3);
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : true;
    const hasSideTable = options.hasSideTable !== undefined ? Boolean(options.hasSideTable) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatCount, hasArmrests, hasSideTable, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_teal: { cushion: '#2B8A9C', shell: '#EDF3F7', steel: '#C6D1DC', beam: '#3B4450', rubber: '#2A3038', table: '#DFC7A7', glass: '#8FD3F4', glow: '#00E5FF' },
        sterile_blue: { cushion: '#2F6FD6', shell: '#F2F6FA', steel: '#B8C4D0', beam: '#343D49', rubber: '#262B33', table: '#D5DCE4', glass: '#9CE0FF', glow: '#38D9FF' },
        warm_sage: { cushion: '#4B8B74', shell: '#F5F2EA', steel: '#C2C9CF', beam: '#42484E', rubber: '#2E3236', table: '#CFA97E', glass: '#A7E8D8', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const seatPitch = 0.55 * S;
    const tableW = 0.42 * S;
    const seatsSpanW = seatCount * seatPitch;
    const totalW = seatsSpanW + (hasSideTable ? tableW + 0.04 * S : 0);

    const L = strictLayout({
        S, seatPitch, tableW, seatsSpanW, totalW,
        beamLen: totalW - 0.08 * S,
        beamY: 0.32 * S,
        beamH: 0.068 * S,
        beamD: 0.064 * S,
        beamZ: -0.02 * S,
        seatTopY: 0.45 * S,
        seatW: 0.47 * S,
        seatD: 0.46 * S,
        shellH: 0.040 * S,
        cushH: 0.048 * S,
        backW: 0.45 * S,
        backH: 0.39 * S,
        backThick: 0.036 * S,
        armY: 0.615 * S,
        tableY: 0.435 * S,
        footSpreadF: 0.24 * S,
        footSpreadB: -0.27 * S,
        footH: 0.030 * S,
        legSpanX: (totalW - 0.08 * S) * 0.5 - 0.17 * S
    });

    const smooth = roleProfile.smoothness || 2.35;
    const matCushion = makeMat('mat_chair_cushion', 'primary_surface', {
        color: pal.cushion, roughness: 0.72, metalness: 0.02, microKind: 'leather'
    });
    const matShell = makeMat('mat_chair_shell', 'secondary_trim', {
        color: pal.shell, roughness: 0.38, metalness: 0.04
    });
    const matSteel = makeMat('mat_chair_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBeam = makeMat('mat_chair_beam', 'metal_hardware', {
        color: pal.beam, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.80
    });
    const matRubber = makeMat('mat_chair_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matTable = makeMat('mat_chair_table', 'wood_natural', {
        color: pal.table, roughness: 0.62, metalness: 0.02
    });
    const matGlass = makeMat('mat_chair_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.62, depthWrite: false
    });
    const matLed = makeMat('mat_chair_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const decalPriority = makeCanvasDecal('decal_clinic_priority', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F2F6FA';
        ctx.beginPath();
        ctx.roundRect(6, 6, w - 12, h - 12, 18);
        ctx.fill();
        ctx.strokeStyle = '#2B8A9C';
        ctx.lineWidth = 6;
        ctx.stroke();
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(36, h * 0.5 - 10, 48, 20);
        ctx.fillRect(50, h * 0.5 - 24, 20, 48);
        ctx.fillStyle = '#22303C';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('PRIORITY SEATING', 106, h * 0.40, w - 128);
        ctx.fillStyle = '#526575';
        ctx.font = '600 22px sans-serif';
        ctx.fillText('CLINIC WAITING · ZONE A', 106, h * 0.72, w - 128);
    }, { width: 512, height: 128, roughness: 0.34, metalness: 0.04 });

    const decalBrochure = makeCanvasDecal('decal_clinic_brochure', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.roundRect(8, 8, w - 16, h - 16, 12);
        ctx.fill();
        ctx.fillStyle = '#2B8A9C';
        ctx.fillRect(8, 8, w - 16, 64);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(28, 32, 28, 10);
        ctx.fillRect(37, 23, 10, 28);
        ctx.font = 'bold 22px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('PATIENT GUIDE', 70, 40, w - 90);
        ctx.fillStyle = '#3B4A58';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('OUTPATIENT CARE', 24, 102, w - 48);
        ctx.fillStyle = '#9FB0BE';
        for (let i = 0; i < 4; i++) {
            ctx.fillRect(24, 128 + i * 24, w - 48 - (i === 3 ? 52 : 0), 10);
        }
    }, { width: 256, height: 256, roughness: 0.65, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_cushion) matByName.mat_chair_cushion.color.set(p.cushion);
        if (matByName.mat_chair_shell) matByName.mat_chair_shell.color.set(p.shell);
        if (matByName.mat_chair_steel) matByName.mat_chair_steel.color.set(p.steel);
        if (matByName.mat_chair_beam) matByName.mat_chair_beam.color.set(p.beam);
        if (matByName.mat_chair_table) matByName.mat_chair_table.color.set(p.table);
        if (matByName.mat_chair_glass) matByName.mat_chair_glass.color.set(p.glass);
        if (matByName.mat_chair_led) {
            matByName.mat_chair_led.color.set(g);
            setDayEmissive(matByName.mat_chair_led, g, 0.18);
            setNightEmissive(matByName.mat_chair_led, g, 1.45);
        }
    });

    // Main horizontal structural beam & end caps
    const beamMesh = markNamedPart(makeMesh('chair_beam_main', bakeConvexEdgeHighlight(makeRoundedBox(L.beamLen, L.beamH, L.beamD, 0.012 * S, 2, 2.5)), matBeam));
    beamMesh.position.set(0, L.beamY, L.beamZ);
    animGroup.add(beamMesh);

    const capGeo = makeRoundedBox(0.026 * S, L.beamH + 0.008 * S, L.beamD + 0.008 * S, 0.009 * S, 2, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cap = markNamedPart(makeMesh(`chair_beam_cap_${tag}`, capGeo, matRubber));
        cap.position.set(sgn * (L.beamLen * 0.5 + 0.006 * S), L.beamY, L.beamZ);
        animGroup.add(cap);
    }
    capGeo.dispose();

    // Under-beam night LED strip
    const ledStrip = markNamedPart(makeMesh('chair_beam_led_strip', makeRoundedBox(L.beamLen * 0.72, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.6), matLed, false));
    ledStrip.position.set(0, L.beamY - L.beamH * 0.5 - 0.004 * S, L.beamZ);
    animGroup.add(ledStrip);

    // Front clinic priority plaque & decal
    const plaqueFrame = markNamedPart(makeMesh('chair_priority_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.056 * S, 0.016 * S, 0.005 * S, 2, 2.5)), matSteel));
    plaqueFrame.position.set(0, L.beamY, L.beamZ + L.beamD * 0.5 + 0.006 * S);
    animGroup.add(plaqueFrame);
    mountSurfaceDecal('chair_priority_decal', plaqueFrame, decalPriority, [0.215 * S, 0.044 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Inverted-Y steel beam legs with rubber leveling feet
    const footPadGeo = makeLatheProfile([
        [0, 0], [0.030 * S, 0], [0.032 * S, 0.014 * S], [0.022 * S, L.footH], [0, L.footH]
    ], 10);
    const gussetGeo = makeRoundedBox(0.088 * S, 0.084 * S, 0.086 * S, 0.012 * S, 2, 2.5);
    const stanchionGeo = makeRoundedBox(0.052 * S, 0.145 * S, 0.064 * S, 0.014 * S, 2, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lx = sgn * L.legSpanX;

        const gusset = markNamedPart(makeMesh(`chair_leg_gusset_${tag}`, gussetGeo, matBeam));
        gusset.position.set(lx, L.beamY, L.beamZ);
        const stanchion = markNamedPart(makeMesh(`chair_leg_stanchion_${tag}`, stanchionGeo, matSteel));
        stanchion.position.set(lx, L.beamY - 0.085 * S, L.beamZ);
        animGroup.add(gusset, stanchion);

        const frontLegGeo = makeTaperedTube([
            [lx, L.beamY - 0.13 * S, L.beamZ + 0.01 * S],
            [lx, 0.12 * S, L.footSpreadF * 0.58],
            [lx, L.footH - 0.008 * S, L.footSpreadF]
        ], [0.022 * S, 0.019 * S, 0.016 * S], 10, 8);
        const rearLegGeo = makeTaperedTube([
            [lx, L.beamY - 0.13 * S, L.beamZ - 0.01 * S],
            [lx, 0.12 * S, L.footSpreadB * 0.58],
            [lx, L.footH - 0.008 * S, L.footSpreadB]
        ], [0.022 * S, 0.019 * S, 0.016 * S], 10, 8);

        const frontLeg = markNamedPart(makeMesh(`chair_leg_front_${tag}`, frontLegGeo, matSteel));
        const rearLeg = markNamedPart(makeMesh(`chair_leg_rear_${tag}`, rearLegGeo, matSteel));
        animGroup.add(frontLeg, rearLeg);

        makeStrutBetween(
            `chair_leg_tie_${tag}`,
            [lx, 0.105 * S, L.footSpreadF * 0.62],
            [lx, 0.105 * S, L.footSpreadB * 0.62],
            0.012 * S, matBeam, { parent: animGroup, embed: 0.014 * S }
        );

        const footF = makeMesh(`chair_foot_pad_${tag}_f`, footPadGeo, matRubber);
        footF.position.set(lx, 0, L.footSpreadF);
        const footB = makeMesh(`chair_foot_pad_${tag}_b`, footPadGeo, matRubber);
        footB.position.set(lx, 0, L.footSpreadB);
        animGroup.add(footF, footB);
    }
    footPadGeo.dispose();
    gussetGeo.dispose();
    stanchionGeo.dispose();

    // Contoured seat & backrest assemblies
    const seatsStartX = -L.totalW * 0.5 + L.seatPitch * 0.5;
    const cradleGeo = makeRoundedBox(0.24 * S, 0.056 * S, 0.24 * S, 0.010 * S, 2, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.014 * S], [0, 0.014 * S]], 6);
    const seatShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, L.shellH, L.seatD, 0.018 * S, 2, smooth));
    const seatCushGeo = makeRoundedBox(L.seatW - 0.032 * S, L.cushH, L.seatD - 0.030 * S, 0.022 * S, 2, 2.2);
    const backShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.backW, L.backH, L.backThick, 0.016 * S, 2, smooth));
    const backRecessGeo = makeRecessedPanel(L.backW * 0.72, L.backH * 0.56, 0.020 * S, 0.016 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' });
    const backPadGeo = makeRoundedBox(L.backW - 0.044 * S, L.backH - 0.052 * S, 0.042 * S, 0.018 * S, 2, 2.2);
    const grabBarGeo = makeTaperedTube([
        [-L.backW * 0.30, L.backH + 0.020 * S, -0.016 * S],
        [-L.backW * 0.26, L.backH + 0.072 * S, -0.016 * S],
        [L.backW * 0.26, L.backH + 0.072 * S, -0.016 * S],
        [L.backW * 0.30, L.backH + 0.020 * S, -0.016 * S]
    ], 0.011 * S, 12, 8);

    const primarySeatIdx = Math.floor(seatCount * 0.5);
    let extraSeatCounter = 1;

    for (let i = 0; i < seatCount; i++) {
        const sx = seatsStartX + i * L.seatPitch;

        const cradle = makeMesh(`chair_cradle_${i + 1}`, cradleGeo, matBeam);
        cradle.position.set(sx, L.beamY + 0.036 * S, L.beamZ + 0.01 * S);
        animGroup.add(cradle);

        for (const bs of [-1, 1]) {
            const bolt = makeMesh(`chair_cradle_bolt_${i + 1}_${bs > 0 ? 'l' : 'r'}`, boltGeo, matSteel);
            bolt.position.set(sx + bs * 0.095 * S, L.beamY - L.beamH * 0.5 - 0.008 * S, L.beamZ);
            animGroup.add(bolt);
        }

        const shellY = L.seatTopY - L.cushH - L.shellH * 0.5 + 0.010 * S;
        const seatShell = markNamedPart(makeMesh(`chair_seat_shell_${i + 1}`, seatShellGeo, matShell));
        seatShell.position.set(sx, shellY, 0.02 * S);

        const seatCush = markNamedPart(makeMesh(`chair_seat_cushion_${i + 1}`, seatCushGeo, matCushion));
        seatCush.position.set(sx, L.seatTopY - L.cushH * 0.5, 0.026 * S);
        animGroup.add(seatShell, seatCush);

        // Twin rear steel backrest support spines curving from cradle up the rear shell
        for (const ss of [-1, 1]) {
            const spineX = sx + ss * 0.115 * S;
            const spineGeo = makeTaperedTube([
                [spineX, L.beamY + 0.032 * S, L.beamZ - 0.06 * S],
                [spineX, L.seatTopY - 0.03 * S, -0.22 * S],
                [spineX, L.seatTopY + 0.14 * S, -0.255 * S],
                [spineX, L.seatTopY + 0.30 * S, -0.280 * S]
            ], [0.016 * S, 0.015 * S, 0.014 * S, 0.012 * S], 12, 8);
            const spine = makeMesh(`chair_back_spine_${i + 1}_${ss > 0 ? 'l' : 'r'}`, spineGeo, matSteel);
            animGroup.add(spine);
        }

        // Reclined backrest assembly
        const backGroup = new THREE.Group();
        backGroup.name = `chair_back_group_${i + 1}`;
        backGroup.position.set(sx, L.seatTopY - 0.01 * S, -0.205 * S);
        backGroup.rotation.x = -0.16;
        animGroup.add(backGroup);

        const backShell = markNamedPart(makeMesh(`chair_back_shell_${i + 1}`, backShellGeo, matShell));
        backShell.position.set(0, L.backH * 0.5 + 0.045 * S, -0.018 * S);

        const backRecess = makeMesh(`chair_back_recess_${i + 1}`, backRecessGeo, matShell);
        backRecess.position.set(0, L.backH * 0.5 + 0.045 * S, -0.034 * S);

        const backPad = markNamedPart(makeMesh(`chair_back_pad_${i + 1}`, backPadGeo, matCushion));
        backPad.position.set(0, L.backH * 0.5 + 0.045 * S, 0.010 * S);

        const grabBar = makeMesh(`chair_back_grab_${i + 1}`, grabBarGeo, matSteel);
        backGroup.add(backShell, backRecess, backPad, grabBar);

        const socketName = i === primarySeatIdx ? 'seat_point' : `seat_point_${extraSeatCounter++}`;
        addSocket(socketName, animGroup, [sx, L.seatTopY, 0.02 * S], [0, 0, 0], {
            accepts: ['character_rider', 'character_driver']
        });
    }

    cradleGeo.dispose();
    boltGeo.dispose();
    seatShellGeo.dispose();
    seatCushGeo.dispose();
    backShellGeo.dispose();
    backRecessGeo.dispose();
    backPadGeo.dispose();
    grabBarGeo.dispose();

    // Swept stainless-steel loop armrests with matte PU pads
    if (hasArmrests) {
        const armPadGeo = makeRoundedBox(0.042 * S, 0.022 * S, 0.27 * S, 0.009 * S, 2, 2.4);
        for (let a = 0; a <= seatCount; a++) {
            const ax = seatsStartX - L.seatPitch * 0.5 + a * L.seatPitch;
            const armLoopGeo = makeTaperedTube([
                [ax, L.beamY, L.beamZ + 0.02 * S],
                [ax, L.beamY + 0.06 * S, 0.16 * S],
                [ax, L.armY - 0.03 * S, 0.18 * S],
                [ax, L.armY, 0.10 * S],
                [ax, L.armY, -0.14 * S],
                [ax, L.beamY + 0.06 * S, -0.19 * S],
                [ax, L.beamY, L.beamZ - 0.02 * S]
            ], 0.013 * S, 16, 8);
            const armLoop = markNamedPart(makeMesh(`chair_arm_loop_${a + 1}`, armLoopGeo, matSteel));
            const armPad = makeMesh(`chair_arm_pad_${a + 1}`, armPadGeo, matRubber);
            armPad.position.set(ax, L.armY + 0.008 * S, -0.015 * S);
            animGroup.add(armLoop, armPad);
        }
        armPadGeo.dispose();
    }

    // Integrated clinical side table with patient brochure and hand sanitizer bottle
    if (hasSideTable) {
        const tableX = L.totalW * 0.5 - L.tableW * 0.5 - 0.02 * S;
        const tablePedestal = makeMesh('chair_table_pedestal', makeRoundedBox(0.14 * S, 0.105 * S, 0.14 * S, 0.012 * S, 2, 2.5), matBeam);
        tablePedestal.position.set(tableX, L.beamY + 0.055 * S, L.beamZ);

        const tableTop = markNamedPart(makeMesh('chair_side_table_top', bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, 0.032 * S, 0.44 * S, 0.016 * S, 2, 2.5)), matTable));
        tableTop.position.set(tableX, L.tableY, 0.01 * S);

        const tableTrim = makeMesh('chair_side_table_trim', makeRoundedBox(L.tableW - 0.024 * S, 0.016 * S, 0.416 * S, 0.010 * S, 1, 2.5), matSteel);
        tableTrim.position.set(tableX, L.tableY - 0.016 * S, 0.01 * S);
        animGroup.add(tablePedestal, tableTop, tableTrim);

        const surfaceY = L.tableY + 0.016 * S;

        // Slightly tilted medical patient guide brochure
        const brochure = markNamedPart(makeMesh('chair_table_brochure', makeRoundedBox(0.155 * S, 0.009 * S, 0.21 * S, 0.003 * S, 1, 2.5), matShell));
        brochure.position.set(tableX - 0.055 * S, surfaceY + 0.004 * S, 0.045 * S);
        brochure.rotation.y = (rand() - 0.5) * 0.14 + 0.08;
        animGroup.add(brochure);
        mountSurfaceDecal('chair_brochure_decal', brochure, decalBrochure, [0.14 * S, 0.195 * S], {
            face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        // Chunky vinyl-chibi hand sanitizer pump dispenser
        const sanX = tableX + 0.095 * S;
        const sanZ = -0.095 * S;
        const bottleGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.040 * S, 0.02 * S], [0.040 * S, 0.095 * S],
            [0.020 * S, 0.118 * S], [0.016 * S, 0.132 * S], [0, 0.132 * S]
        ], 12);
        const pumpGeo = makeLatheProfile([
            [0, 0], [0.018 * S, 0], [0.018 * S, 0.018 * S], [0.008 * S, 0.018 * S],
            [0.008 * S, 0.038 * S], [0.015 * S, 0.038 * S], [0.015 * S, 0.052 * S], [0, 0.052 * S]
        ], 10);

        const bottle = markNamedPart(makeMesh('chair_sanitizer_bottle', bottleGeo, matGlass));
        bottle.position.set(sanX, surfaceY - 0.002 * S, sanZ);
        const pumpCollar = makeMesh('chair_sanitizer_pump', pumpGeo, matShell);
        pumpCollar.position.set(sanX, surfaceY + 0.128 * S, sanZ);
        const pumpSpout = makeMesh('chair_sanitizer_spout', makeRoundedBox(0.012 * S, 0.010 * S, 0.042 * S, 0.004 * S, 1, 2.5), matShell);
        pumpSpout.position.set(sanX, surfaceY + 0.172 * S, sanZ + 0.022 * S);
        animGroup.add(bottle, pumpCollar, pumpSpout);
        bottleGeo.dispose();
        pumpGeo.dispose();

        addSocket('cup_slot', animGroup, [tableX, surfaceY, 0.01 * S], [0, 0, 0], {
            accepts: ['prop_small', 'pickup']
        });
    }

    addAutoCollider(animGroup, { name: 'col_waiting_chair_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}