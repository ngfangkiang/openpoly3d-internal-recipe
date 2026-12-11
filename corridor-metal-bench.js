// Asset: corridor_metal_bench | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center
// Sculpted cast-metal corridor bench with slatted ergonomic deck, structural spine, backrest/armrests & night guide LED.

export const meta = {
    id: 'corridor_metal_bench',
    name: 'Corridor Metal Bench',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'surface_placement', 'corridor_fixture'],
    sceneTags: ['bench', 'metal', 'corridor', 'furniture', 'seating', 'campus', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'campus_steel', options: ['campus_steel', 'clinic_silver', 'metro_cobalt', 'industrial_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        benchLength: { type: 'number', group: 'proportion', default: 1.65, min: 1.20, max: 2.10, step: 0.15 },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        hasArmrests: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Campus Steel Bench', values: { colorway: 'campus_steel', accentColor: '', benchLength: 1.65, hasBackrest: true, hasArmrests: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Backless Bench', values: { colorway: 'clinic_silver', accentColor: '', benchLength: 1.20, hasBackrest: false, hasArmrests: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Metro 4-Seater', values: { colorway: 'metro_cobalt', accentColor: '', benchLength: 2.10, hasBackrest: true, hasArmrests: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Corridor Guide', values: { colorway: 'industrial_amber', accentColor: '#FF9E2C', benchLength: 1.65, hasBackrest: true, hasArmrests: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Double-Sided Arm Bench', values: { colorway: 'clinic_silver', accentColor: '#00E5FF', benchLength: 1.80, hasBackrest: false, hasArmrests: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['campus_metal_locker_bank', 'corridor_wall_notice_board', 'hallway_recycling_station', 'campus_drinking_fountain'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, mountOnBounds, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['campus_steel', 'clinic_silver', 'metro_cobalt', 'industrial_amber'], 'campus_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const benchLength = clamp(options.benchLength, 1.20, 2.10, 1.65);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, benchLength, hasBackrest, hasArmrests, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        campus_steel: { shell: '#6D7A89', frame: '#363D47', hardware: '#C4CFD9', pad: '#2E343D', inlay: '#465466', glow: '#00E5FF', decalBg: '#27303B', decalFg: '#EEF5FB' },
        clinic_silver: { shell: '#C8D2DC', frame: '#4C5663', hardware: '#D8E2EC', pad: '#323A44', inlay: '#5B7C99', glow: '#00E5FF', decalBg: '#2A3846', decalFg: '#F4F9FC' },
        metro_cobalt: { shell: '#2F6FD6', frame: '#2E3440', hardware: '#C4CFD9', pad: '#242932', inlay: '#1F4B94', glow: '#5EEBFF', decalBg: '#1D293B', decalFg: '#FFF6E5' },
        industrial_amber: { shell: '#C98A32', frame: '#2F333A', hardware: '#B8C4D0', pad: '#262A30', inlay: '#454C56', glow: '#FF9E2C', decalBg: '#2B2620', decalFg: '#FFF2D6' }
    };
    const pal = PALETTES[colorway] || PALETTES.campus_steel;
    const glowHex = resolveHex(accentColor, pal.glow);
    const sm = clamp(roleProfile.smoothness, 2.25, 2.55, 2.45);
    const seatCount = benchLength >= 1.95 ? 4 : (benchLength >= 1.50 ? 3 : 2);
    const hasMidLeg = benchLength >= 1.95;

    const L = strictLayout({
        S,
        benchW: benchLength * S,
        seatH: 0.45 * S,
        seatD: 0.46 * S,
        beamH: 0.074 * S,
        beamD: 0.088 * S,
        beamY: 0.345 * S,
        legSpanX: (benchLength * 0.5 - 0.19) * S,
        legFootD: 0.48 * S,
        legThick: 0.044 * S,
        footPadH: 0.016 * S,
        stretcherY: 0.145 * S,
        backTopY: 0.83 * S,
        backReclineZ: -0.275 * S,
        armTopY: 0.625 * S,
        seatCount,
        hasMidLeg: hasMidLeg ? 1 : 0,
        rBolt: 0.011 * S,
        rStretcher: 0.015 * S,
        rArmTube: 0.017 * S
    });

    const matShell = makeMat('mat_bench_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.40, metalness: 0.46, hdrMetalness: 0.80,
        microKind: 'metal', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_bench_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86,
        microKind: 'metal', weathering: 'subtle'
    });
    const matHardware = makeMat('mat_bench_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_bench_rubber', 'secondary_trim', {
        color: pal.pad, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matInlay = makeMat('mat_bench_inlay', 'cloth_accent', {
        color: pal.inlay, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_bench_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.decalBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.hardware;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = glowHex;
        ctx.fillRect(28, 30, 18, h - 60);
        ctx.fillStyle = pal.decalFg;
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('CORRIDOR B-04', 66, h * 0.36, w - 96);
        ctx.font = '600 28px monospace';
        ctx.fillStyle = '#B8C4D0';
        ctx.fillText('MAX LOAD 350 KG · SECTOR 2', 66, h * 0.68, w - 96);
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.15, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.campus_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_shell) matByName.mat_bench_shell.color.set(p.shell);
        if (matByName.mat_bench_frame) matByName.mat_bench_frame.color.set(p.frame);
        if (matByName.mat_bench_hardware) matByName.mat_bench_hardware.color.set(p.hardware);
        if (matByName.mat_bench_rubber) matByName.mat_bench_rubber.color.set(p.pad);
        if (matByName.mat_bench_inlay) matByName.mat_bench_inlay.color.set(p.inlay);
        if (matByName.mat_bench_glow) {
            matByName.mat_bench_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_glow, g, 0.22);
            setNightEmissive(matByName.mat_bench_glow, g, 1.50);
        }
    });

    const baseGroup = makeGroup('bench_base_group');
    const backGroup = makeGroup('bench_back_group');
    animGroup.add(baseGroup, backGroup);

    // 1. Central Structural Spine Beam & Rear Service Detail
    const beamLen = L.benchW - 0.14 * S;
    const spineBeam = markNamedPart(makeMesh('bench_spine_beam', bakeConvexEdgeHighlight(makeRoundedBox(beamLen, L.beamH, L.beamD, 0.012 * S, 2, sm)), matFrame));
    spineBeam.position.set(0, L.beamY, -0.01 * S);
    baseGroup.add(spineBeam);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cap = makeMesh(`bench_beam_cap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.beamH + 0.008 * S, L.beamD + 0.008 * S, 0.006 * S, 2, sm)), matHardware);
        cap.position.set(sgn * (beamLen * 0.5 + 0.005 * S), L.beamY, -0.01 * S);
        baseGroup.add(cap);
    }

    const rearPlate = markNamedPart(makeMesh('bench_rear_service_plate', makeRecessedPanel(beamLen * 0.56, L.beamH * 0.72, 0.018 * S, 0.012 * S, 0.009 * S, 0.004 * S, { upAxis: '-z' }), matHardware));
    rearPlate.position.set(0, L.beamY, -0.01 * S - L.beamD * 0.5 - 0.004 * S);
    baseGroup.add(rearPlate);

    // Under-seat localized corridor guide LED bar
    const ledHousing = makeMesh('bench_led_housing', makeRoundedBox(beamLen * 0.76, 0.016 * S, 0.032 * S, 0.004 * S, 1, 2.5), matFrame);
    ledHousing.position.set(0, L.beamY - L.beamH * 0.5 - 0.004 * S, -0.01 * S);
    const ledStrip = markNamedPart(makeMesh('bench_guide_led', makeRoundedBox(beamLen * 0.72, 0.008 * S, 0.018 * S, 0.003 * S, 1, 2.5), matGlow, false));
    ledStrip.position.set(0, L.beamY - L.beamH * 0.5 - 0.012 * S, -0.01 * S);
    baseGroup.add(ledHousing, ledStrip);

    // Asymmetric side USB / corridor status pod (+X end of spine)
    const usbPod = markNamedPart(makeMesh('bench_usb_pod', makeRecessedPanel(0.044 * S, 0.068 * S, 0.072 * S, 0.010 * S, 0.014 * S, 0.006 * S, { upAxis: '+x' }), matFrame));
    usbPod.position.set(beamLen * 0.5 + 0.022 * S, L.beamY, -0.01 * S);
    const usbLed = makeMesh('bench_usb_status_led', makeRoundedBox(0.008 * S, 0.014 * S, 0.022 * S, 0.003 * S, 1, 2.5), matGlow, false);
    usbLed.position.set(beamLen * 0.5 + 0.040 * S, L.beamY + 0.014 * S, -0.01 * S);
    baseGroup.add(usbPod, usbLed);

    // Asymmetric front corridor sector plaque mounted cleanly on front face of spine beam
    const plaqueFrame = markNamedPart(makeMesh('bench_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.062 * S, 0.014 * S, 0.004 * S, 1, 2.5)), matHardware));
    mountOnBounds(plaqueFrame, spineBeam, '+z', 0.002 * S, [-beamLen * 0.24, 0, 0], baseGroup);
    mountSurfaceDecal('bench_plaque_face', plaqueFrame, matPlaqueDecal, [0.195 * S, 0.050 * S], { face: '+z', surfaceOffset: 0.0045, parent: baseGroup });

    // 2. Cast-Metal Cantilevered Leg Frames, Floor Flanges, Bolts & Stretcher Rail
    const legProfile = [
        [-L.legFootD * 0.5, L.footPadH],
        [-L.legFootD * 0.36, L.footPadH + 0.058 * S],
        [-0.085 * S, L.beamY - 0.015 * S],
        [-0.085 * S, L.beamY + 0.045 * S],
        [0.085 * S, L.beamY + 0.045 * S],
        [0.085 * S, L.beamY - 0.015 * S],
        [L.legFootD * 0.36, L.footPadH + 0.058 * S],
        [L.legFootD * 0.5, L.footPadH],
        [L.legFootD * 0.32, L.footPadH],
        [0.055 * S, L.stretcherY + 0.025 * S],
        [-0.055 * S, L.stretcherY + 0.025 * S],
        [-L.legFootD * 0.32, L.footPadH]
    ];
    const legGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(legProfile, L.legThick, 0.008 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }));
    const boltGeo = makeLatheProfile([[0, 0], [L.rBolt * 1.25, 0], [L.rBolt * 1.25, 0.007 * S], [L.rBolt * 0.85, 0.014 * S], [0, 0.014 * S]], 6);
    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.016 * S, 0.115 * S, 0.005 * S, 1, 2.5));
    const padGeo = makeRoundedBox(0.082 * S, L.footPadH, 0.108 * S, 0.004 * S, 1, 2.5);
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, L.beamH + 0.020 * S, L.beamD + 0.022 * S, 0.008 * S, 2, sm));

    const legXList = hasMidLeg ? [-L.legSpanX, 0, L.legSpanX] : [-L.legSpanX, L.legSpanX];
    for (const [idx, lx] of legXList.entries()) {
        const tag = hasMidLeg ? (idx === 0 ? 'r' : idx === 1 ? 'mid' : 'l') : (idx === 0 ? 'r' : 'l');
        const legMesh = markNamedPart(makeMesh(`bench_leg_${tag}`, legGeo, matFrame));
        legMesh.position.set(lx, 0, -0.01 * S);
        baseGroup.add(legMesh);

        const collar = makeMesh(`bench_leg_collar_${tag}`, collarGeo, matHardware);
        collar.position.set(lx, L.beamY, -0.01 * S);
        baseGroup.add(collar);

        for (const sz of [-1, 1]) {
            const fz = -0.01 * S + sz * (L.legFootD * 0.42);
            const fTag = `${tag}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`bench_foot_pad_${fTag}`, padGeo, matRubber);
            pad.position.set(lx, L.footPadH * 0.5, fz);
            const flange = makeMesh(`bench_foot_flange_${fTag}`, flangeGeo, matHardware);
            flange.position.set(lx, L.footPadH + 0.007 * S, fz);
            const bolt = makeMesh(`bench_anchor_bolt_${fTag}`, boltGeo, matFrame);
            bolt.position.set(lx, L.footPadH + 0.014 * S, fz + sz * 0.024 * S);
            baseGroup.add(pad, flange, bolt);
        }
    }
    legGeo.dispose(); flangeGeo.dispose(); padGeo.dispose(); collarGeo.dispose();

    // Continuous lower tubular stretcher rail connecting all leg frames
    makeStrutBetween('bench_lower_stretcher', [-L.legSpanX, L.stretcherY + 0.045 * S, -0.01 * S], [L.legSpanX, L.stretcherY + 0.045 * S, -0.01 * S], L.rStretcher, matHardware, { parent: baseGroup, embed: 0.025 * S, radialSeg: 10 });

    // 3. Ergonomic Contoured Slatted Metal Seat Deck + Under-Seat Cradle Ribs
    const slatCount = 5;
    const slatW = L.benchW - 0.04 * S;
    const slatProfiles = [
        { z: -0.185 * S, y: L.seatH - 0.004 * S, rx: -0.06, d: 0.072 * S },
        { z: -0.095 * S, y: L.seatH - 0.010 * S, rx: -0.02, d: 0.074 * S },
        { z: 0.000 * S, y: L.seatH - 0.011 * S, rx: 0.02, d: 0.074 * S },
        { z: 0.095 * S, y: L.seatH - 0.006 * S, rx: 0.07, d: 0.074 * S },
        { z: 0.188 * S, y: L.seatH - 0.020 * S, rx: 0.30, d: 0.076 * S }
    ];
    for (const [i, sp] of slatProfiles.entries()) {
        const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(slatW, 0.022 * S, sp.d, 0.008 * S, 2, sm));
        const slat = markNamedPart(makeMesh(`bench_seat_slat_${i}`, slatGeo, matShell));
        slat.position.set(0, sp.y, sp.z);
        slat.rotation.x = sp.rx;
        baseGroup.add(slat);
    }

    // Side cheek trim rails capping the slatted seat profile
    const cheekPts = [
        [-0.222 * S, L.seatH - 0.012 * S],
        [-0.222 * S, L.seatH + 0.012 * S],
        [0.145 * S, L.seatH + 0.010 * S],
        [0.232 * S, L.seatH - 0.028 * S],
        [0.212 * S, L.seatH - 0.048 * S],
        [0.125 * S, L.seatH - 0.028 * S],
        [-0.205 * S, L.seatH - 0.032 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.026 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }));
    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`bench_seat_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matFrame));
        cheek.position.set(sgn * (L.benchW * 0.5 - 0.012 * S), 0, 0);
        baseGroup.add(cheek);
    }
    cheekGeo.dispose();

    // Under-seat cradle ribs anchoring every seat slat solidly to the spine beam
    const cradleCount = seatCount + 1;
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.042 * S, L.seatD - 0.06 * S, 0.008 * S, 1, 2.5));
    for (let i = 0; i < cradleCount; i++) {
        const u = cradleCount > 1 ? i / (cradleCount - 1) : 0.5;
        const cx = (-0.5 + u) * (L.benchW - 0.22 * S);
        const cradle = makeMesh(`bench_seat_cradle_${i}`, cradleGeo, matFrame);
        cradle.position.set(cx, L.seatH - 0.044 * S, -0.005 * S);
        baseGroup.add(cradle);
    }
    cradleGeo.dispose();

    // Segmented tactile seat grip inlays stepped proud of center slats for crisp visual rhythm
    const baySpan = (L.benchW - 0.14 * S) / seatCount;
    const inlayW = baySpan - 0.055 * S;
    const inlayGeo = makeRoundedBox(inlayW, 0.010 * S, 0.22 * S, 0.004 * S, 2, 2.5);
    for (let i = 0; i < seatCount; i++) {
        const bx = -L.benchW * 0.5 + 0.07 * S + baySpan * (i + 0.5);
        const inlay = makeMesh(`bench_seat_inlay_${i}`, inlayGeo, matInlay);
        inlay.position.set(bx, L.seatH + 0.004 * S, -0.005 * S);
        baseGroup.add(inlay);
    }
    inlayGeo.dispose();

    // 4. Optional Contoured Metal Backrest + Swept Rear Uprights & Carriage Bolts
    if (hasBackrest) {
        const uprightCount = seatCount >= 4 ? 4 : 3;
        for (let i = 0; i < uprightCount; i++) {
            const u = uprightCount > 1 ? i / (uprightCount - 1) : 0.5;
            const ux = (-0.5 + u) * (L.benchW - 0.28 * S);
            const strutPts = [
                [ux, L.beamY, -0.01 * S],
                [ux, L.beamY + 0.01 * S, -0.185 * S],
                [ux, L.seatH + 0.03 * S, -0.235 * S],
                [ux, L.backTopY - 0.03 * S, L.backReclineZ - 0.025 * S]
            ];
            const strutGeo = makeTaperedTube(strutPts, [0.020 * S, 0.018 * S, 0.017 * S, 0.015 * S], 14, 8, { profile: 'rect', aspect: 1.35, normalHint: [0, 0, 1] });
            const strut = markNamedPart(makeMesh(`bench_back_upright_${i}`, strutGeo, matFrame));
            backGroup.add(strut);

            const mountPlate = makeMesh(`bench_back_mount_${i}`, makeRoundedBox(0.052 * S, 0.054 * S, 0.026 * S, 0.006 * S, 1, 2.5), matHardware);
            mountPlate.position.set(ux, L.beamY, -0.01 * S - L.beamD * 0.5);
            backGroup.add(mountPlate);
        }

        const backSlatSpecs = [
            { y: L.seatH + 0.145 * S, z: L.backReclineZ + 0.036 * S, h: 0.088 * S },
            { y: L.seatH + 0.255 * S, z: L.backReclineZ + 0.015 * S, h: 0.090 * S },
            { y: L.seatH + 0.365 * S, z: L.backReclineZ - 0.006 * S, h: 0.092 * S }
        ];
        for (const [idx, bs] of backSlatSpecs.entries()) {
            const bGeo = bakeConvexEdgeHighlight(makeRoundedBox(slatW, bs.h, 0.024 * S, 0.008 * S, 2, sm));
            const bSlat = markNamedPart(makeMesh(`bench_back_slat_${idx}`, bGeo, matShell));
            bSlat.position.set(0, bs.y, bs.z);
            bSlat.rotation.x = -0.19;
            backGroup.add(bSlat);

            for (let j = 0; j < uprightCount; j++) {
                const u = uprightCount > 1 ? j / (uprightCount - 1) : 0.5;
                const bx = (-0.5 + u) * (L.benchW - 0.28 * S);
                const rearBolt = makeMesh(`bench_back_bolt_${idx}_${j}`, boltGeo, matHardware);
                rearBolt.position.set(bx, bs.y, bs.z - 0.028 * S);
                rearBolt.rotation.x = -Math.PI * 0.5 - 0.19;
                backGroup.add(rearBolt);
            }
        }
    }
    boltGeo.dispose();

    // 5. Optional Looped Cast-Metal Armrests + Rubber Grip Pads (End & Divider Arms)
    if (hasArmrests) {
        const armXList = [-L.benchW * 0.5 + 0.025 * S, L.benchW * 0.5 - 0.025 * S];
        if (seatCount === 3) {
            armXList.push(0);
        } else if (seatCount >= 4) {
            armXList.push(-baySpan * 0.5, baySpan * 0.5);
        }

        const armPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.024 * S, 0.29 * S, 0.010 * S, 2, sm));
        for (const [idx, ax] of armXList.entries()) {
            const tag = idx === 0 ? 'r' : idx === 1 ? 'l' : `div_${idx - 1}`;
            const isEnd = idx < 2;
            const armPts = [
                [ax, L.seatH - 0.030 * S, -0.175 * S],
                [ax, L.armTopY - 0.015 * S, -0.165 * S],
                [ax, L.armTopY, -0.110 * S],
                [ax, L.armTopY, 0.125 * S],
                [ax, L.armTopY - 0.030 * S, 0.175 * S],
                [ax, L.seatH - 0.030 * S, 0.155 * S]
            ];
            const armGeo = makeTaperedTube(armPts, L.rArmTube * (isEnd ? 1.0 : 0.86), 18, 8, { profile: 'd_trim', aspect: 1.25, normalHint: [0, 1, 0] });
            const armMesh = markNamedPart(makeMesh(`bench_arm_frame_${tag}`, armGeo, matHardware));
            const armPad = makeMesh(`bench_arm_pad_${tag}`, armPadGeo, matRubber);
            armPad.position.set(ax, L.armTopY + 0.014 * S, 0.005 * S);
            baseGroup.add(armMesh, armPad);
        }
        armPadGeo.dispose();
    }

    // 6. Standard Ergonomic Seating Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatH, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    for (let i = 0; i < seatCount; i++) {
        const sx = -L.benchW * 0.5 + 0.07 * S + baySpan * (i + 0.5);
        addSocket(`seat_point_${i + 1}`, animGroup, [sx, L.seatH, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    }

    addAutoCollider(baseGroup, { name: 'col_bench_seat', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (hasBackrest) {
        addAutoCollider(backGroup, { name: 'col_bench_backrest', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}