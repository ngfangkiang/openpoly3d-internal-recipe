// Asset: laboratory_lab_stool | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Ergonomic clinical lab stool with 5-star caster/glide base, chrome footring, swivel seat, pneumatic lever & optional lumbar backrest.

export const meta = {
    id: 'laboratory_lab_stool',
    name: 'Laboratory Lab Stool',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_stool', 'swivel_seat', 'pneumatic_lever'],
    sceneTags: ['laboratory', 'lab', 'stool', 'chair', 'clinical', 'science', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_teal', options: ['clinical_teal', 'sterile_white', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatHeight: { type: 'number', group: 'proportion', default: 0.48, min: 0.42, max: 0.52, step: 0.02 },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        baseStyle: { type: 'select', group: 'structure', default: 'casters', options: ['casters', 'glides'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.08, step: 0.02 }
    },
    presets: {
        default_hero: { label: 'Clinical Teal Lab Stool', values: { colorway: 'clinical_teal', accentColor: '', seatHeight: 0.48, hasBackrest: true, baseStyle: 'casters', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bench Stool', values: { colorway: 'sterile_white', accentColor: '', seatHeight: 0.42, hasBackrest: false, baseStyle: 'glides', nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Tall Safety Lab Stool', values: { colorway: 'hazard_amber', accentColor: '', seatHeight: 0.50, hasBackrest: true, baseStyle: 'casters', nightMode: false, scale: 1.04 } },
        night_or_state: { label: 'Night Shift Cleanroom', values: { colorway: 'clinical_teal', accentColor: '#00E5FF', seatHeight: 0.46, hasBackrest: true, baseStyle: 'casters', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Backless Swivel Stool', values: { colorway: 'sterile_white', accentColor: '#FF9E2C', seatHeight: 0.48, hasBackrest: false, baseStyle: 'casters', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['clinical_lab_workbench', 'laboratory_fume_hood', 'mobile_medical_cart', 'microscope_analysis_station'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeLatheProfile,
        makeTaperedTube, makeCurvedPatch, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_teal', 'sterile_white', 'hazard_amber'], 'clinical_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatHeight = clamp(options.seatHeight, 0.42, 0.52, 0.48);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const baseStyle = pick(options.baseStyle, ['casters', 'glides'], 'casters');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.90, 1.08, 1.0);

    setAppliedOptions({ colorway, accentColor, seatHeight, hasBackrest, baseStyle, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_teal: { cushion: '#2B7A88', shell: '#E7EEF4', chrome: '#C5D0DA', darkMetal: '#343B44', rubber: '#282D34', glow: '#00E5FF', tagBg: '#1E2D38', tagInk: '#00E5FF' },
        sterile_white: { cushion: '#4C5E70', shell: '#F2F6FA', chrome: '#CDD7E0', darkMetal: '#3E4650', rubber: '#2B3038', glow: '#38D9A9', tagBg: '#24303B', tagInk: '#38D9A9' },
        hazard_amber: { cushion: '#3B424D', shell: '#D99B26', chrome: '#BCC6D0', darkMetal: '#2A3038', rubber: '#22262C', glow: '#FF9E2C', tagBg: '#2A2318', tagInk: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const seatH = seatHeight * S;
    const footH = 0.052 * S;
    const hubBotY = footH + 0.022 * S;
    const hubTopY = hubBotY + 0.064 * S;
    const cushionH = 0.068 * S;
    const panH = 0.026 * S;
    const mechH = 0.044 * S;
    const mechY = seatH - cushionH - panH - mechH * 0.5 + 0.012 * S;
    const colOuterTopY = Math.min(mechY - 0.055 * S, hubTopY + (seatH - hubTopY) * 0.52);

    const L = strictLayout({
        S,
        seatH,
        footH,
        hubBotY,
        hubTopY,
        cushionH,
        panH,
        mechH,
        mechY,
        colOuterTopY,
        rSeat: 0.188 * S,
        rBase: 0.255 * S,
        rHub: 0.046 * S,
        rColOuter: 0.029 * S,
        rColInner: 0.017 * S,
        rFootring: 0.178 * S,
        footringY: Math.max(hubTopY + 0.036 * S, seatH * 0.36),
        rWheel: 0.026 * S,
        rGlide: 0.025 * S,
        backW: 0.31 * S,
        backH: 0.175 * S,
        backCenterY: seatH + 0.195 * S,
        backCenterZ: -0.182 * S,
        hasBackrest: hasBackrest ? 1 : 0
    });

    const smoothVal = roleProfile.smoothness || 2.35;
    const matCushion = makeMat('mat_stool_cushion', 'primary_surface', {
        color: pal.cushion, roughness: 0.46, metalness: 0.03, microKind: 'leather', weathering: 'subtle'
    });
    const matShell = makeMat('mat_stool_shell', 'secondary_trim', {
        color: pal.shell, roughness: 0.36, metalness: 0.05, surfaceFinish: 'satin'
    });
    const matChrome = makeMat('mat_stool_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matDarkMetal = makeMat('mat_stool_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84
    });
    const matRubber = makeMat('mat_stool_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_stool_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matTagDecal = makeCanvasDecal('mat_stool_id_tag', (ctx, w, h) => {
        ctx.fillStyle = pal.tagBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.tagInk;
        ctx.lineWidth = Math.max(4, Math.round(h * 0.05));
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.tagInk;
        ctx.fillRect(24, 24, w - 48, Math.round(h * 0.24));
        ctx.fillStyle = '#0E151B';
        ctx.font = `bold ${Math.round(h * 0.17)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BIO-LAB // ESD SAFE', w * 0.5, 24 + Math.round(h * 0.12), w - 64);
        ctx.fillStyle = '#E8F2F8';
        ctx.font = `bold ${Math.round(h * 0.18)}px monospace`;
        ctx.fillText('UNIT ST-04', w * 0.36, h * 0.60, w * 0.52);
        ctx.fillStyle = '#9BB4C4';
        ctx.font = `bold ${Math.round(h * 0.11)}px monospace`;
        ctx.fillText('ISO-CLASS 5', w * 0.36, h * 0.78, w * 0.52);
        const bx = Math.round(w * 0.68);
        ctx.fillStyle = '#E8F2F8';
        for (let i = 0; i < 11; i++) {
            const bw = (i % 3 === 0) ? 7 : 4;
            ctx.fillRect(bx + i * 11, Math.round(h * 0.46), bw, Math.round(h * 0.36));
        }
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stool_cushion) matByName.mat_stool_cushion.color.set(p.cushion);
        if (matByName.mat_stool_shell) matByName.mat_stool_shell.color.set(p.shell);
        if (matByName.mat_stool_chrome) matByName.mat_stool_chrome.color.set(p.chrome);
        if (matByName.mat_stool_dark_metal) matByName.mat_stool_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_stool_rubber) matByName.mat_stool_rubber.color.set(p.rubber);
        if (matByName.mat_stool_led) {
            matByName.mat_stool_led.color.set(g);
            setDayEmissive(matByName.mat_stool_led, g, 0.28);
            setNightEmissive(matByName.mat_stool_led, g, 1.55);
        }
    });

    // 1. Five-Star Clinical Base Hub & Legs
    const hubGeo = makeLatheProfile([
        [0, L.hubBotY],
        [L.rHub * 0.86, L.hubBotY],
        [L.rHub, L.hubBotY + 0.016 * S],
        [L.rHub * 0.96, L.hubTopY - 0.010 * S],
        [L.rHub * 0.72, L.hubTopY],
        [0, L.hubTopY]
    ], 16);
    const baseHub = markNamedPart(makeMesh('stool_base_hub', hubGeo, matDarkMetal));
    animGroup.add(baseHub);
    hubGeo.dispose();

    const capGeo = makeLatheProfile([
        [0, L.hubTopY - 0.004 * S],
        [L.rHub * 0.78, L.hubTopY - 0.004 * S],
        [L.rColOuter * 1.18, L.hubTopY + 0.018 * S],
        [0, L.hubTopY + 0.018 * S]
    ], 14);
    const baseCap = makeMesh('stool_hub_collar', capGeo, matChrome);
    animGroup.add(baseCap);
    capGeo.dispose();

    const socketGeo = makeLatheProfile([
        [0, L.footH - 0.004 * S],
        [0.019 * S, L.footH - 0.004 * S],
        [0.022 * S, L.footH + 0.032 * S],
        [0.016 * S, L.footH + 0.038 * S],
        [0, L.footH + 0.038 * S]
    ], 12);
    const wheelGeo = makeLatheProfile([
        [0, -0.015 * S],
        [L.rWheel * 0.88, -0.015 * S],
        [L.rWheel, -0.011 * S],
        [L.rWheel, 0.011 * S],
        [L.rWheel * 0.88, 0.015 * S],
        [0, 0.015 * S]
    ], 14);
    const wheelHubGeo = makeLatheProfile([
        [0, -0.017 * S],
        [L.rWheel * 0.44, -0.017 * S],
        [L.rWheel * 0.44, 0.017 * S],
        [0, 0.017 * S]
    ], 10);
    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.036 * S, 0.056 * S, 0.009 * S, 2, smoothVal));
    const glideGeo = makeLatheProfile([
        [0, 0],
        [L.rGlide, 0],
        [L.rGlide * 0.96, 0.012 * S],
        [L.rGlide * 0.72, L.footH * 0.72],
        [0.014 * S, L.footH + 0.008 * S],
        [0, L.footH + 0.008 * S]
    ], 14);
    const glideRingGeo = makeLatheProfile([
        [0, L.footH * 0.62],
        [L.rGlide * 0.80, L.footH * 0.62],
        [L.rGlide * 0.76, L.footH * 0.84],
        [0, L.footH * 0.84]
    ], 12);

    for (let i = 0; i < 5; i++) {
        const ang = (i * Math.PI * 2) / 5 + Math.PI / 10;
        const dx = Math.sin(ang), dz = Math.cos(ang);
        const armPts = [
            [dx * (L.rHub * 0.68), L.hubTopY - 0.018 * S, dz * (L.rHub * 0.68)],
            [dx * (L.rBase * 0.46), L.hubBotY + 0.032 * S, dz * (L.rBase * 0.46)],
            [dx * (L.rBase * 0.82), L.footH + 0.028 * S, dz * (L.rBase * 0.82)],
            [dx * L.rBase, L.footH + 0.018 * S, dz * L.rBase]
        ];
        const armGeo = makeTaperedTube(armPts, [0.021 * S, 0.018 * S, 0.016 * S, 0.015 * S], 10, 10, {
            profile: 'd_trim', aspect: 1.15, normalHint: [0, 1, 0]
        });
        const armMesh = markNamedPart(makeMesh(`stool_base_arm_${i + 1}`, armGeo, matChrome));
        animGroup.add(armMesh);
        armGeo.dispose();

        const ex = dx * L.rBase, ez = dz * L.rBase;
        const sockMesh = makeMesh(`stool_leg_socket_${i + 1}`, socketGeo, matDarkMetal);
        sockMesh.position.set(ex, 0, ez);
        animGroup.add(sockMesh);

        if (baseStyle === 'casters') {
            makeStrutBetween(`stool_caster_stem_${i + 1}`, [ex, L.footH + 0.008 * S, ez], [ex, L.rWheel * 1.45, ez], 0.006 * S, matChrome, { parent: animGroup, embed: 0.006 * S });
            const wheelTrailX = ex - dx * 0.006 * S;
            const wheelTrailZ = ez - dz * 0.006 * S;
            const hood = makeMesh(`stool_caster_hood_${i + 1}`, hoodGeo, matShell);
            hood.position.set(wheelTrailX, L.rWheel * 1.38, wheelTrailZ);
            hood.rotation.y = ang;
            const wheel = makeMesh(`stool_caster_wheel_${i + 1}`, wheelGeo, matRubber);
            wheel.position.set(wheelTrailX, L.rWheel, wheelTrailZ);
            wheel.rotation.set(0, ang, Math.PI * 0.5);
            const wHub = makeMesh(`stool_caster_hub_${i + 1}`, wheelHubGeo, matChrome);
            wHub.position.set(wheelTrailX, L.rWheel, wheelTrailZ);
            wHub.rotation.set(0, ang, Math.PI * 0.5);
            animGroup.add(hood, wheel, wHub);
        } else {
            const glide = makeMesh(`stool_glide_foot_${i + 1}`, glideGeo, matRubber);
            glide.position.set(ex, 0, ez);
            const gRing = makeMesh(`stool_glide_collar_${i + 1}`, glideRingGeo, matChrome);
            gRing.position.set(ex, 0, ez);
            animGroup.add(glide, gRing);
        }
    }
    socketGeo.dispose(); wheelGeo.dispose(); wheelHubGeo.dispose(); hoodGeo.dispose(); glideGeo.dispose(); glideRingGeo.dispose();

    // 2. Pneumatic Gas-Lift Column & Stainless Footring
    const colOuterGeo = makeLatheProfile([
        [0, L.hubBotY + 0.010 * S],
        [L.rColOuter, L.hubBotY + 0.010 * S],
        [L.rColOuter, L.colOuterTopY],
        [L.rColOuter * 0.85, L.colOuterTopY + 0.006 * S],
        [0, L.colOuterTopY + 0.006 * S]
    ], 16);
    const colOuter = markNamedPart(makeMesh('stool_column_outer', colOuterGeo, matDarkMetal));
    animGroup.add(colOuter);
    colOuterGeo.dispose();

    const bellowsGeo = makeLatheProfile([
        [0, L.colOuterTopY - 0.008 * S],
        [L.rColOuter * 1.15, L.colOuterTopY - 0.006 * S],
        [L.rColOuter * 1.04, L.colOuterTopY + 0.008 * S],
        [L.rColOuter * 1.12, L.colOuterTopY + 0.018 * S],
        [L.rColInner * 1.25, L.colOuterTopY + 0.028 * S],
        [0, L.colOuterTopY + 0.028 * S]
    ], 14);
    const colBellows = makeMesh('stool_column_bellows', bellowsGeo, matRubber);
    animGroup.add(colBellows);
    bellowsGeo.dispose();

    const colInnerGeo = makeLatheProfile([
        [0, L.colOuterTopY + 0.006 * S],
        [L.rColInner, L.colOuterTopY + 0.006 * S],
        [L.rColInner, L.mechY + 0.010 * S],
        [0, L.mechY + 0.010 * S]
    ], 14);
    const colInner = markNamedPart(makeMesh('stool_column_piston', colInnerGeo, matChrome));
    animGroup.add(colInner);
    colInnerGeo.dispose();

    const frCollarGeo = makeLatheProfile([
        [0, L.footringY - 0.018 * S],
        [L.rColOuter * 1.38, L.footringY - 0.016 * S],
        [L.rColOuter * 1.44, L.footringY],
        [L.rColOuter * 1.38, L.footringY + 0.016 * S],
        [0, L.footringY + 0.018 * S]
    ], 14);
    const frCollar = makeMesh('stool_footring_collar', frCollarGeo, matDarkMetal);
    animGroup.add(frCollar);
    frCollarGeo.dispose();

    const ringPts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i * Math.PI * 2) / 20;
        ringPts.push([Math.sin(a) * L.rFootring, L.footringY, Math.cos(a) * L.rFootring]);
    }
    const footringGeo = makeTaperedTube(ringPts, 0.011 * S, 24, 10, { closed: true });
    const footringMesh = markNamedPart(makeMesh('stool_footring_ring', footringGeo, matChrome));
    animGroup.add(footringMesh);
    footringGeo.dispose();

    for (let i = 0; i < 5; i++) {
        const ang = (i * Math.PI * 2) / 5 + Math.PI / 10;
        const dx = Math.sin(ang), dz = Math.cos(ang);
        makeStrutBetween(
            `stool_footring_spoke_${i + 1}`,
            [dx * L.rColOuter * 1.15, L.footringY, dz * L.rColOuter * 1.15],
            [dx * L.rFootring, L.footringY, dz * L.rFootring],
            0.0075 * S,
            matChrome,
            { parent: animGroup, embed: 0.010 * S }
        );
    }

    // 3. Articulated Swivel Seat Assembly & Pneumatic Height Lever
    const seatSwivelPivot = markNamedPart(mountPivotAtLocal('seat_swivel_pivot', animGroup, [0, L.mechY, 0], {
        role: 'swivel_seat', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const seatOff = makeOffsetGroup(seatSwivelPivot, 'seat_swivel_offset', { rot: [0, 0, 0] });

    const mechBox = markNamedPart(makeMesh(
        'stool_mech_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, L.mechH, 0.165 * S, 0.010 * S, 2, smoothVal)),
        matDarkMetal
    ));
    seatOff.add(mechBox);

    const boltGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.009 * S], [0, 0.009 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`stool_mech_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            b.position.set(sx * 0.052 * S, -L.mechH * 0.5 - 0.004 * S, sz * 0.058 * S);
            seatOff.add(b);
        }
    }
    boltGeo.dispose();

    // Pneumatic Height Lever (Hinge Mechanism Contract)
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', seatOff, [-0.068 * S, 0.002 * S, 0.018 * S], {
        role: 'lever_handle', kind: 'rigid_pivot', axes: ['z'], limitsDeg: { z: [-28, 0] }
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_handle_offset', { rot: [0, 0, 0] });
    makeStrutBetween('stool_lever_rod', [0.012 * S, 0, 0], [-0.115 * S, -0.008 * S, 0.012 * S], 0.006 * S, matChrome, { parent: leverOff, embed: 0.006 * S });
    const leverPaddle = markNamedPart(makeMesh(
        'stool_lever_paddle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.018 * S, 0.034 * S, 0.007 * S, 2, smoothVal)),
        matRubber
    ));
    leverPaddle.position.set(-0.138 * S, -0.010 * S, 0.014 * S);
    leverOff.add(leverPaddle);

    // Seat Pan, Anti-Static Bumper & Ergonomic Cushion
    const panBaseY = L.mechH * 0.5 - 0.008 * S;
    const panGeo = makeLatheProfile([
        [0, panBaseY],
        [L.rSeat * 0.62, panBaseY],
        [L.rSeat * 0.94, panBaseY + L.panH * 0.58],
        [L.rSeat * 0.99, panBaseY + L.panH],
        [0, panBaseY + L.panH]
    ], 22);
    const seatPan = markNamedPart(makeMesh('stool_seat_pan', panGeo, matShell));
    seatOff.add(seatPan);
    panGeo.dispose();

    const bumperPts = [];
    const bumperY = panBaseY + L.panH + 0.006 * S;
    for (let i = 0; i < 24; i++) {
        const a = (i * Math.PI * 2) / 24;
        bumperPts.push([Math.sin(a) * (L.rSeat * 0.985), bumperY, Math.cos(a) * (L.rSeat * 0.985)]);
    }
    const bumperGeo = makeTaperedTube(bumperPts, 0.010 * S, 26, 8, { closed: true });
    const seatBumper = makeMesh('stool_seat_bumper', bumperGeo, matRubber);
    seatOff.add(seatBumper);
    bumperGeo.dispose();

    const cushBaseY = panBaseY + L.panH - 0.004 * S;
    const seatTopLocalY = L.seatH - L.mechY;
    const cushMidY = cushBaseY + (seatTopLocalY - cushBaseY) * 0.55;
    const cushionGeo = makeLatheProfile([
        [0, cushBaseY],
        [L.rSeat * 0.96, cushBaseY],
        [L.rSeat * 1.00, cushMidY],
        [L.rSeat * 0.95, seatTopLocalY - 0.012 * S],
        [L.rSeat * 0.78, seatTopLocalY],
        [L.rSeat * 0.42, seatTopLocalY - 0.005 * S],
        [0, seatTopLocalY - 0.007 * S]
    ], 24);
    const seatCushion = markNamedPart(makeMesh('stool_seat_cushion', cushionGeo, matCushion));
    seatOff.add(seatCushion);
    cushionGeo.dispose();

    // Front Clinical Status LED Accent
    const ledBezel = makeMesh(
        'stool_front_led_bezel',
        bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.5)),
        matDarkMetal
    );
    ledBezel.position.set(0, panBaseY + L.panH * 0.48, L.rSeat * 0.89);
    const ledStrip = makeMesh(
        'stool_front_led_strip',
        makeRoundedBox(0.048 * S, 0.007 * S, 0.008 * S, 0.003 * S, 1, 2.4),
        matGlow,
        false
    );
    ledStrip.position.set(0, panBaseY + L.panH * 0.48, L.rSeat * 0.89 + 0.007 * S);
    seatOff.add(ledBezel, ledStrip);

    // 4. Optional Contoured Lumbar Backrest & Rear Clinical Tag
    if (hasBackrest) {
        const backLocalY = L.backCenterY - L.mechY;
        const spinePts = [
            [0, 0, -0.062 * S],
            [0, -0.006 * S, -L.rSeat * 0.92],
            [0, 0.055 * S, L.backCenterZ - 0.022 * S],
            [0, backLocalY - 0.012 * S, L.backCenterZ - 0.016 * S]
        ];
        const spineGeo = makeTaperedTube(spinePts, [0.022 * S, 0.020 * S, 0.018 * S, 0.017 * S], 14, 10, {
            profile: 'strap', aspect: 0.36, normalHint: [0, 0, -1]
        });
        const spineBar = markNamedPart(makeMesh('stool_backrest_spine', spineGeo, matChrome));
        seatOff.add(spineBar);
        spineGeo.dispose();

        const knobGeo = makeLatheProfile([
            [0, 0],
            [0.014 * S, 0],
            [0.014 * S, 0.018 * S],
            [0.026 * S, 0.020 * S],
            [0.026 * S, 0.036 * S],
            [0.018 * S, 0.040 * S],
            [0, 0.040 * S]
        ], 10);
        const tensionKnob = makeMesh('stool_tension_knob', knobGeo, matRubber);
        tensionKnob.rotation.x = -Math.PI * 0.5;
        tensionKnob.position.set(0, 0.075 * S, L.backCenterZ - 0.024 * S);
        seatOff.add(tensionKnob);
        knobGeo.dispose();

        const mountPlate = makeMesh(
            'stool_backrest_mount',
            bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.076 * S, 0.026 * S, 0.008 * S, 2, smoothVal)),
            matDarkMetal
        );
        mountPlate.position.set(0, backLocalY, L.backCenterZ - 0.014 * S);
        seatOff.add(mountPlate);

        const backShellGeo = makeCurvedPatch(L.backW, L.backH, 0.020 * S, -0.45, 0.12, { segX: 12, segY: 6, oval: 0.35 });
        const backShell = markNamedPart(makeMesh('stool_backrest_shell', backShellGeo, matShell));
        backShell.position.set(0, backLocalY, L.backCenterZ - 0.002 * S);
        seatOff.add(backShell);
        backShellGeo.dispose();

        const backPadGeo = makeCurvedPatch(L.backW * 0.92, L.backH * 0.88, 0.030 * S, -0.45, 0.12, { segX: 12, segY: 6, oval: 0.42 });
        const backPad = markNamedPart(makeMesh('stool_backrest_cushion', backPadGeo, matCushion));
        backPad.position.set(0, backLocalY, L.backCenterZ + 0.018 * S);
        seatOff.add(backPad);
        backPadGeo.dispose();

        const backLed = makeMesh(
            'stool_back_led_strip',
            makeRoundedBox(0.062 * S, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.4),
            matGlow,
            false
        );
        backLed.position.set(0, backLocalY + L.backH * 0.34, L.backCenterZ - 0.013 * S);
        seatOff.add(backLed);

        const idPlaque = makeMesh(
            'stool_rear_id_plaque',
            bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.048 * S, 0.008 * S, 0.003 * S, 1, 2.5)),
            matDarkMetal
        );
        mountOnBounds(idPlaque, mountPlate, '-z', 0.001 * S, [0, 0, 0], seatOff);
        mountSurfaceDecal('stool_id_tag_decal', idPlaque, matTagDecal, [0.088 * S, 0.042 * S], {
            face: '-z', surfaceOffset: 0.0045, parent: seatOff
        });
    } else {
        const rearPlaque = makeMesh(
            'stool_mech_id_plaque',
            bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.034 * S, 0.008 * S, 0.003 * S, 1, 2.5)),
            matDarkMetal
        );
        mountOnBounds(rearPlaque, mechBox, '-z', 0.001 * S, [0, 0, 0], seatOff);
        mountSurfaceDecal('stool_mech_tag_decal', rearPlaque, matTagDecal, [0.080 * S, 0.028 * S], {
            face: '-z', surfaceOffset: 0.0045, parent: seatOff
        });
    }

    // 5. Sockets & Analytical Physics Collider
    addSocket('seat_point', seatOff, [0, seatTopLocalY, 0], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('footrest_slot', animGroup, [0, L.footringY + 0.011 * S, L.rFootring], [0, 0, 0], {
        accepts: ['character_foot_ik']
    });
    addAutoCollider(animGroup, { name: 'col_lab_stool_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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