// Asset: hospital_bed_frame | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Articulated clinical hospital bed frame with hinged backrest, foldable rails, sliding tray & casters.
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'hospital_bed_frame',
    name: 'Hospital Bed Frame',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['medical_bed', 'articulating_backrest', 'foldable_rails', 'openable_drawer', 'rolling_casters'],
    sceneTags: ['hospital', 'bed', 'frame', 'medical', 'clinic', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_white', options: ['clinical_white', 'pediatric_mint', 'icu_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedLength: { type: 'number', group: 'proportion', default: 2.05, min: 1.85, max: 2.25, step: 0.10 },
        hasIvPole: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Ward Bed', values: { colorway: 'clinical_white', accentColor: '', bedLength: 2.05, hasIvPole: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Clinic Frame', values: { colorway: 'pediatric_mint', accentColor: '', bedLength: 1.85, hasIvPole: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Extended ICU Elevated', values: { colorway: 'icu_titanium', accentColor: '', bedLength: 2.25, hasIvPole: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Ward Telemetry', values: { colorway: 'clinical_white', accentColor: '#00E5FF', bedLength: 2.05, hasIvPole: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Recovery Recline Frame', values: { colorway: 'pediatric_mint', accentColor: '#FF9E2C', bedLength: 2.15, hasIvPole: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['iv_drip_stand', 'medical_vital_monitor', 'hospital_overbed_table', 'clinical_crash_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_white', 'pediatric_mint', 'icu_titanium'], 'clinical_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedLength = clamp(options.bedLength, 1.85, 2.25, 2.05);
    const hasIvPole = options.hasIvPole !== undefined ? Boolean(options.hasIvPole) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bedLength, hasIvPole, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_white: { shell: '#EEF3F7', frame: '#DCE4EC', steel: '#B8C4D0', rubber: '#333A42', accent: '#2F6FD6', brake: '#C93B4B', glow: '#00E5FF' },
        pediatric_mint: { shell: '#E2F3EC', frame: '#C7E2D8', steel: '#BCC8D2', rubber: '#39414A', accent: '#3B8C5A', brake: '#E06D3B', glow: '#56E39F' },
        icu_titanium: { shell: '#CBD4DF', frame: '#525C68', steel: '#A8B5C2', rubber: '#262B32', accent: '#D4A24C', brake: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bedW = 0.96 * S;
    const bedL = bedLength * S;
    const deckY = 0.48 * S;
    const rWheel = 0.068 * S;
    const chassisY = rWheel * 2.0 + 0.045 * S;
    const frameW = bedW - 0.06 * S;
    const frameL = bedL - 0.14 * S;
    const backrestHingeZ = -0.06 * S;
    const backrestLen = frameL * 0.46 - 0.04 * S;
    const lowerDeckLen = frameL * 0.50 - 0.04 * S;

    const L = strictLayout({
        S, bedW, bedL, bedHalfW: bedW * 0.5, bedHalfL: bedL * 0.5,
        deckY, rWheel, wheelW: 0.042 * S, chassisY,
        frameW, frameHalfW: frameW * 0.5, frameL, frameHalfL: frameL * 0.5,
        chassisW: frameW - 0.12 * S, chassisHalfW: (frameW - 0.12 * S) * 0.5,
        chassisL: frameL - 0.18 * S, chassisHalfL: (frameL - 0.18 * S) * 0.5,
        railThick: 0.044 * S, deckThick: 0.036 * S,
        backrestHingeZ, backrestLen, lowerDeckLen,
        boardThick: 0.056 * S, headBoardH: 0.62 * S, footBoardH: 0.50 * S,
        sideRailH: 0.34 * S, sideRailLen: frameL * 0.42,
        rBumper: 0.048 * S, rCol: 0.046 * S, rPole: 0.014 * S,
        drawerW: frameW * 0.56, drawerH: 0.088 * S, drawerD: 0.42 * S, drawerStroke: 0.28 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matShell = makeMat('mat_bed_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.40, metalness: 0.04, weathering: 'none'
    });
    const matFrame = makeMat('mat_bed_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.54, metalness: 0.18, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_bed_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, weathering: 'none'
    });
    const matRubber = makeMat('mat_bed_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber', weathering: 'subtle'
    });
    const matAccent = makeMat('mat_bed_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.42, metalness: 0.06, weathering: 'none'
    });
    const matBrake = makeMat('mat_bed_brake', 'secondary_trim', {
        color: pal.brake, roughness: 0.46, metalness: 0.08, weathering: 'none'
    });
    const matGlow = makeMat('mat_bed_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const angleDeg = Math.round(openAmount * 45);
    const matNursePanel = makeCanvasDecal('mat_bed_nurse_panel', (ctx, w, h) => {
        ctx.fillStyle = '#18222E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3B526B';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#0F1822';
        ctx.fillRect(28, 28, w * 0.48, h - 56);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 46px sans-serif';
        ctx.fillText(`${angleDeg} DEG`, 44, 96, w * 0.42);
        ctx.fillStyle = '#9FB7CE';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('BACKREST LIFT', 44, 134, w * 0.42);
        ctx.fillStyle = '#48D18D';
        ctx.fillRect(44, 158, w * 0.36, 18);
        ctx.fillStyle = '#D9E6F2';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('LOCKED · BRAKE ON', 44, 210, w * 0.42);
        const bx = w * 0.58;
        const labels = ['HEAD +', 'HEAD -', 'CPR'];
        const cols = ['#2F6FD6', '#2F6FD6', '#C93B4B'];
        for (let i = 0; i < 3; i++) {
            const by = 34 + i * 64;
            ctx.fillStyle = cols[i];
            ctx.fillRect(bx, by, w * 0.34, 48);
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 22px sans-serif';
            ctx.fillText(labels[i], bx + 20, by + 32, w * 0.28);
        }
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const matIdPlate = makeCanvasDecal('mat_bed_id_plate', (ctx, w, h) => {
        ctx.fillStyle = '#E8EFF5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#526070';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#1E2A38';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('WARD MED-402', 28, 62, w - 56);
        ctx.fillStyle = '#4B5B6B';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('MAX LOAD 250 KG · 240V', 28, 104, w - 56);
    }, { width: 384, height: 128, transparent: false, roughness: 0.35, metalness: 0.20 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bed_shell) matByName.mat_bed_shell.color.set(p.shell);
        if (matByName.mat_bed_frame) matByName.mat_bed_frame.color.set(p.frame);
        if (matByName.mat_bed_steel) matByName.mat_bed_steel.color.set(p.steel);
        if (matByName.mat_bed_accent) matByName.mat_bed_accent.color.set(p.accent);
        if (matByName.mat_bed_brake) matByName.mat_bed_brake.color.set(p.brake);
        if (matByName.mat_bed_glow) {
            matByName.mat_bed_glow.color.set(g);
            setDayEmissive(matByName.mat_bed_glow, g, 0.22);
            setNightEmissive(matByName.mat_bed_glow, g, 1.45);
        }
        if (matByName.mat_bed_nurse_panel) {
            setDayEmissive(matByName.mat_bed_nurse_panel, g, 0.18);
            setNightEmissive(matByName.mat_bed_nurse_panel, g, 0.85);
        }
    });

    // 1. Lower Rolling H-Chassis & 4 Medical Swivel Casters
    const baseSideGeo = makeRoundedBox(0.058 * S, 0.058 * S, L.chassisL + 0.08 * S, 0.012 * S, 2, L.smooth);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const rail = markNamedPart(makeMesh(`chassis_side_rail_${tag}`, baseSideGeo, matFrame));
        rail.position.set(sx * L.chassisHalfW, L.chassisY, 0);
        animGroup.add(rail);
    }
    baseSideGeo.dispose();

    const crossBarGeo = makeRoundedBox(L.chassisW - 0.04 * S, 0.052 * S, 0.068 * S, 0.010 * S, 2, L.smooth);
    for (const [i, cz] of [-L.chassisHalfL * 0.72, 0, L.chassisHalfL * 0.72].entries()) {
        const cb = makeMesh(`chassis_crossbar_${i + 1}`, crossBarGeo, matFrame);
        cb.position.set(0, L.chassisY, cz);
        animGroup.add(cb);
    }
    crossBarGeo.dispose();

    const nightStrip = makeMesh('underbed_night_strip', makeRoundedBox(L.chassisW * 0.72, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.5), matGlow, false);
    nightStrip.position.set(0, L.chassisY - 0.030 * S, 0);
    animGroup.add(nightStrip);

    const wheelGeo = makeLatheProfile([
        [0, -L.wheelW * 0.5], [L.rWheel * 0.86, -L.wheelW * 0.5], [L.rWheel, -L.wheelW * 0.34],
        [L.rWheel, L.wheelW * 0.34], [L.rWheel * 0.86, L.wheelW * 0.5], [0, L.wheelW * 0.5]
    ], 14);
    const hubGeo = makeLatheProfile([
        [0, -L.wheelW * 0.56], [L.rWheel * 0.46, -L.wheelW * 0.56], [L.rWheel * 0.52, -L.wheelW * 0.46],
        [L.rWheel * 0.52, L.wheelW * 0.46], [L.rWheel * 0.46, L.wheelW * 0.56], [0, L.wheelW * 0.56]
    ], 10);
    const casterCollarGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.038 * S, 0.042 * S], [0.028 * S, 0.065 * S], [0, 0.065 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cx = sx * L.chassisHalfW;
            const cz = sz * L.chassisHalfL;
            const wheel = markNamedPart(makeMesh(`caster_wheel_${tag}`, wheelGeo, matRubber));
            wheel.rotation.z = Math.PI * 0.5;
            wheel.position.set(cx, L.rWheel, cz);
            const hub = makeMesh(`caster_hub_${tag}`, hubGeo, matSteel);
            hub.rotation.z = Math.PI * 0.5;
            hub.position.set(cx, L.rWheel, cz);
            const collar = makeMesh(`caster_collar_${tag}`, casterCollarGeo, matSteel);
            collar.position.set(cx, L.chassisY - 0.068 * S, cz);
            animGroup.add(wheel, hub, collar);
            makeStrutBetween(`caster_fork_a_${tag}`, [cx + 0.026 * S, L.rWheel, cz], [cx + 0.024 * S, L.chassisY - 0.02 * S, cz], 0.010 * S, matSteel, { parent: animGroup, embed: 0.010 * S });
            makeStrutBetween(`caster_fork_b_${tag}`, [cx - 0.026 * S, L.rWheel, cz], [cx - 0.024 * S, L.chassisY - 0.02 * S, cz], 0.010 * S, matSteel, { parent: animGroup, embed: 0.010 * S });
        }
    }
    wheelGeo.dispose(); hubGeo.dispose(); casterCollarGeo.dispose();

    // Central Brake Bar & Pedal at Foot End (+Z)
    makeStrutBetween('brake_axle_bar', [-L.chassisHalfW, L.chassisY - 0.022 * S, L.chassisHalfL], [L.chassisHalfW, L.chassisY - 0.022 * S, L.chassisHalfL], 0.012 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
    const brakePedal = markNamedPart(makeMesh('central_brake_pedal', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.056 * S, 0.006 * S, 1, 2.5)), matBrake));
    brakePedal.position.set(L.chassisHalfW * 0.52, L.chassisY - 0.026 * S, L.chassisHalfL + 0.048 * S);
    brakePedal.rotation.x = 0.22;
    animGroup.add(brakePedal);

    // 2. Twin Telescoping Lift Columns & Motor Actuator Box
    const colH = L.deckY - L.chassisY - 0.02 * S;
    const colBaseGeo = makeLatheProfile([[0, 0], [L.rCol * 1.15, 0], [L.rCol * 1.05, colH * 0.58], [0, colH * 0.58]], 12);
    const colTopGeo = makeLatheProfile([[0, 0], [L.rCol * 0.78, 0], [L.rCol * 0.78, colH * 0.56], [0, colH * 0.56]], 12);
    for (const [i, cz] of [-L.chassisHalfL * 0.72, L.chassisHalfL * 0.72].entries()) {
        const cBot = markNamedPart(makeMesh(`lift_column_base_${i + 1}`, colBaseGeo, matFrame));
        cBot.position.set(0, L.chassisY + 0.01 * S, cz);
        const cTop = makeMesh(`lift_column_piston_${i + 1}`, colTopGeo, matSteel);
        cTop.position.set(0, L.chassisY + colH * 0.46, cz);
        animGroup.add(cBot, cTop);
    }
    colBaseGeo.dispose(); colTopGeo.dispose();

    const motorBox = makeMesh('actuator_power_box', makeRoundedBox(0.24 * S, 0.11 * S, 0.28 * S, 0.014 * S, 2, L.smooth), matRubber);
    motorBox.position.set(0, L.chassisY + 0.075 * S, 0);
    animGroup.add(motorBox);

    // 3. Upper Perimeter Bed Sub-Frame & 4 Rubber Corner Wall Bumpers
    const subSideGeo = makeRoundedBox(L.railThick, 0.056 * S, L.frameL + 0.04 * S, 0.010 * S, 2, L.smooth);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sRail = markNamedPart(makeMesh(`bed_frame_side_${tag}`, subSideGeo, matFrame));
        sRail.position.set(sx * L.frameHalfW, L.deckY - 0.032 * S, 0);
        animGroup.add(sRail);
    }
    subSideGeo.dispose();

    const subEndGeo = makeRoundedBox(L.frameW + 0.04 * S, 0.056 * S, L.railThick, 0.010 * S, 2, L.smooth);
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'foot' : 'head';
        const eRail = makeMesh(`bed_frame_end_${tag}`, subEndGeo, matFrame);
        eRail.position.set(0, L.deckY - 0.032 * S, sz * L.frameHalfL);
        animGroup.add(eRail);
    }
    subEndGeo.dispose();

    const bumperGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rBumper * 0.85, -0.016 * S], [L.rBumper, -0.008 * S],
        [L.rBumper, 0.008 * S], [L.rBumper * 0.85, 0.016 * S], [0, 0.016 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bmp = makeMesh(`corner_bumper_${tag}`, bumperGeo, matRubber);
            bmp.position.set(sx * (L.frameHalfW + 0.032 * S), L.deckY - 0.032 * S, sz * (L.frameHalfL + 0.032 * S));
            animGroup.add(bmp);
        }
    }
    bumperGeo.dispose();

    // 4. Lower Fixed/Contoured Mattress Platform Deck (+Z Side) & Retainer Hoops
    const lowerDeckW = L.frameW - 0.07 * S;
    const lowerDeckZ = L.backrestHingeZ + L.lowerDeckLen * 0.5 + 0.025 * S;
    const lowerDeck = markNamedPart(makeMesh(
        'bed_deck_lower',
        makeRecessedPanel(lowerDeckW, L.deckThick, L.lowerDeckLen, 0.048 * S, L.deckThick * 0.55, 0.006 * S, { upAxis: '+y' }),
        matFrame
    ));
    lowerDeck.position.set(0, L.deckY, lowerDeckZ);
    animGroup.add(lowerDeck);

    const slatGeo = makeRoundedBox(lowerDeckW - 0.10 * S, 0.014 * S, 0.068 * S, 0.004 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const sz = lowerDeckZ - L.lowerDeckLen * 0.34 + i * (L.lowerDeckLen * 0.225);
        const slat = makeMesh(`deck_slat_lower_${i + 1}`, slatGeo, matSteel);
        slat.position.set(0, L.deckY + 0.006 * S, sz);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    // Foot-End Mattress Retainer Wire Hoop
    const retPts = [
        [-0.22 * S, L.deckY + 0.01 * S, L.frameHalfL - 0.04 * S],
        [-0.22 * S, L.deckY + 0.095 * S, L.frameHalfL - 0.04 * S],
        [0.22 * S, L.deckY + 0.095 * S, L.frameHalfL - 0.04 * S],
        [0.22 * S, L.deckY + 0.01 * S, L.frameHalfL - 0.04 * S]
    ];
    const footRetainer = makeMesh('mattress_retainer_foot', makeTaperedTube(retPts, 0.009 * S, 16, 8), matSteel);
    animGroup.add(footRetainer);

    // 5. Articulated Hinged Backrest Deck (`backrest_pivot` -> `backrest_open_offset`)
    const maxBackDeg = 45;
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [0, L.deckY, L.backrestHingeZ], {
        role: 'backrest_hinge', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [0, 50] }, defaultOpenRatio: openAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_open_offset', {
        rot: [openAmount * (maxBackDeg * Math.PI / 180), 0, 0]
    });
    const backrestDeck = markNamedPart(makeMesh(
        'bed_deck_backrest',
        makeRecessedPanel(lowerDeckW, L.deckThick, L.backrestLen, 0.048 * S, L.deckThick * 0.55, 0.006 * S, { upAxis: '+y' }),
        matFrame
    ));
    backrestDeck.position.set(0, 0, -L.backrestLen * 0.5 - 0.015 * S);
    backrestOff.add(backrestDeck);

    const backSlatGeo = makeRoundedBox(lowerDeckW - 0.10 * S, 0.014 * S, 0.068 * S, 0.004 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const bz = -0.14 * S - i * (L.backrestLen * 0.28);
        const bSlat = makeMesh(`deck_slat_back_${i + 1}`, backSlatGeo, matSteel);
        bSlat.position.set(0, 0.006 * S, bz);
        backrestOff.add(bSlat);
    }
    backSlatGeo.dispose();

    // Backrest Under-Deck Support Strut
    makeStrutBetween('backrest_lift_arm', [0, L.chassisY + 0.10 * S, -0.18 * S], [0, L.deckY - 0.02 * S, -0.34 * S], 0.016 * S, matSteel, { parent: animGroup, embed: 0.015 * S });

    // 6. Sculpted Headboard (-Z, Back 3/4 Polish) & Footboard (+Z, Front Telemetry Panel)
    const headBoardZ = -L.bedHalfL + L.boardThick * 0.5;
    const headBoardY = L.deckY - 0.06 * S + L.headBoardH * 0.5;
    const headBoard = markNamedPart(makeMesh(
        'bed_headboard',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.bedW, L.headBoardH, L.boardThick, 0.085 * S, 0.018 * S, 0.014 * S, { upAxis: '-z' })),
        matShell
    ));
    headBoard.position.set(0, headBoardY, headBoardZ);
    animGroup.add(headBoard);

    const headCap = makeMesh('headboard_top_trim', makeRoundedBox(L.bedW - 0.08 * S, 0.036 * S, L.boardThick + 0.012 * S, 0.014 * S, 2, L.smooth), matAccent);
    headCap.position.set(0, headBoardY + L.headBoardH * 0.5 - 0.012 * S, headBoardZ);
    animGroup.add(headCap);

    // Rear Headboard Cable Hook & ID Plate (ensures rich Back 3/4 detail)
    const rearLouver = makeMesh('headboard_rear_service_bay', makeRecessedPanel(L.bedW * 0.44, 0.12 * S, 0.022 * S, 0.014 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' }), matFrame);
    rearLouver.position.set(0, L.deckY + 0.06 * S, headBoardZ - L.boardThick * 0.5 - 0.004 * S);
    animGroup.add(rearLouver);

    const idPlaque = makeMesh('headboard_id_plaque', makeRoundedBox(0.24 * S, 0.082 * S, 0.014 * S, 0.004 * S, 1, 2.5), matSteel);
    mountOnBounds(idPlaque, headBoard, '-z', 0.002 * S, [0, 0.14 * S, 0], animGroup);
    mountSurfaceDecal('headboard_id_decal', idPlaque, matIdPlate, [0.22 * S, 0.072 * S], { face: '-z', surfaceOffset: 0.0035 });

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(`headboard_post_${tag}`, [sx * (L.frameHalfW - 0.04 * S), L.deckY - 0.04 * S, -L.frameHalfL], [sx * (L.frameHalfW - 0.04 * S), L.deckY + 0.12 * S, headBoardZ], 0.018 * S, matSteel, { parent: animGroup, embed: 0.018 * S });
    }

    const footBoardZ = L.bedHalfL - L.boardThick * 0.5;
    const footBoardY = L.deckY - 0.06 * S + L.footBoardH * 0.5;
    const footBoard = markNamedPart(makeMesh(
        'bed_footboard',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.bedW, L.footBoardH, L.boardThick, 0.082 * S, 0.018 * S, 0.014 * S, { upAxis: '+z' })),
        matShell
    ));
    footBoard.position.set(0, footBoardY, footBoardZ);
    animGroup.add(footBoard);

    const footCap = makeMesh('footboard_top_trim', makeRoundedBox(L.bedW - 0.08 * S, 0.036 * S, L.boardThick + 0.012 * S, 0.014 * S, 2, L.smooth), matAccent);
    footCap.position.set(0, footBoardY + L.footBoardH * 0.5 - 0.012 * S, footBoardZ);
    animGroup.add(footCap);

    // Front Footboard Nurse Control & Telemetry Plaque (mounted cleanly IN FRONT of panel via mountOnBounds)
    const panelFrame = markNamedPart(makeMesh('footboard_control_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.18 * S, 0.024 * S, 0.008 * S, 2, 2.5)), matRubber));
    mountOnBounds(panelFrame, footBoard, '+z', 0.002 * S, [0, 0.03 * S, 0], animGroup);
    mountSurfaceDecal('footboard_control_screen', panelFrame, matNursePanel, [0.33 * S, 0.155 * S], { face: '+z', surfaceOffset: 0.004 });

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(`footboard_post_${tag}`, [sx * (L.frameHalfW - 0.04 * S), L.deckY - 0.04 * S, L.frameHalfL], [sx * (L.frameHalfW - 0.04 * S), L.deckY + 0.10 * S, footBoardZ], 0.018 * S, matSteel, { parent: animGroup, embed: 0.018 * S });
    }

    // 7. Articulated Hinged Side Safety Guardrails (`rail_l_pivot` & `rail_r_pivot`)
    const railZ = -0.14 * S;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const faceAxis = sx > 0 ? '+x' : '-x';
        const railPivot = markNamedPart(mountPivotAtLocal(`rail_${tag}_pivot`, animGroup, [sx * (L.frameHalfW + 0.024 * S), L.deckY - 0.01 * S, railZ], {
            role: 'safety_rail_hinge', kind: 'rigid_pivot', axes: ['z'],
            limitsDeg: sx > 0 ? { z: [-90, 0] } : { z: [0, 90] }, defaultOpenRatio: 0
        }));
        const railOff = makeOffsetGroup(railPivot, `rail_${tag}_offset`, { rot: [0, 0, 0] });
        const railShield = markNamedPart(makeMesh(
            `side_rail_panel_${tag}`,
            bakeConvexEdgeHighlight(makeRecessedPanel(0.036 * S, L.sideRailH * 0.66, L.sideRailLen, 0.034 * S, 0.012 * S, 0.008 * S, { upAxis: faceAxis })),
            matShell
        ));
        railShield.position.set(0, L.sideRailH * 0.62, 0);
        const railTopBar = makeMesh(`side_rail_grab_${tag}`, makeRoundedBox(0.040 * S, 0.034 * S, L.sideRailLen - 0.04 * S, 0.012 * S, 2, L.smooth), matAccent);
        railTopBar.position.set(0, L.sideRailH * 0.96, 0);
        const railLatch = makeMesh(`side_rail_latch_${tag}`, makeRoundedBox(0.046 * S, 0.038 * S, 0.085 * S, 0.008 * S, 1, 2.5), matGlow, false);
        railLatch.position.set(sx * 0.008 * S, L.sideRailH * 0.24, L.sideRailLen * 0.34);
        railOff.add(railShield, railTopBar, railLatch);
        for (const sz of [-1, 1]) {
            makeStrutBetween(`side_rail_post_${tag}_${sz > 0 ? 'f' : 'b'}`, [0, 0, sz * L.sideRailLen * 0.34], [0, L.sideRailH * 0.34, sz * L.sideRailLen * 0.34], 0.012 * S, matSteel, { parent: railOff, embed: 0.012 * S });
        }
    }

    // 8. Under-Bed Sliding Chart & Utility Tray (`drawer_tray_pivot` -> `prismatic_slide`)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.deckY - 0.11 * S, L.frameHalfL - 0.04 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_tray_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'underbed_utility_tray',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.72, 0.006 * S, { upAxis: '+y' }),
        matFrame
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('underbed_tray_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.008 * S, 2, 2.5)), matShell);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('underbed_tray_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5)), matSteel);
    drawerPull.position.set(0, 0, 0.026 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // 9. Optional Telescoping Stainless Steel IV Pole (`hasIvPole`)
    if (hasIvPole) {
        const px = L.frameHalfW + 0.016 * S;
        const pz = -L.frameHalfL - 0.012 * S;
        const poleBaseY = L.deckY - 0.05 * S;
        const poleTopY = L.deckY + 1.34 * S;
        const sleeveGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.12 * S], [0.020 * S, 0.14 * S], [0, 0.14 * S]], 10);
        const sleeve = markNamedPart(makeMesh('iv_pole_socket_sleeve', sleeveGeo, matRubber));
        sleeve.position.set(px, poleBaseY, pz);
        animGroup.add(sleeve);
        sleeveGeo.dispose();

        makeStrutBetween('iv_pole_lower', [px, poleBaseY + 0.02 * S, pz], [px, poleBaseY + 0.74 * S, pz], L.rPole, matSteel, { parent: animGroup, embed: 0.015 * S });
        const lockCollar = makeMesh('iv_pole_lock_collar', makeRoundedBox(0.036 * S, 0.048 * S, 0.036 * S, 0.010 * S, 2, 2.5), matAccent);
        lockCollar.position.set(px, poleBaseY + 0.74 * S, pz);
        animGroup.add(lockCollar);
        makeStrutBetween('iv_pole_upper', [px, poleBaseY + 0.74 * S, pz], [px, poleTopY, pz], L.rPole * 0.74, matSteel, { parent: animGroup, embed: 0.015 * S });

        const topCap = makeMesh('iv_pole_top_hub', new THREE.SphereGeometry(0.022 * S, 10, 8), matAccent);
        topCap.position.set(px, poleTopY, pz);
        animGroup.add(topCap);

        for (const hs of [-1, 1]) {
            const hookPts = [
                [px, poleTopY, pz],
                [px + hs * 0.065 * S, poleTopY + 0.015 * S, pz],
                [px + hs * 0.11 * S, poleTopY - 0.045 * S, pz],
                [px + hs * 0.085 * S, poleTopY - 0.072 * S, pz]
            ];
            const hook = makeMesh(`iv_pole_hook_${hs > 0 ? 'l' : 'r'}`, makeTaperedTube(hookPts, 0.006 * S, 14, 8), matSteel);
            animGroup.add(hook);
        }
    }

    // 10. Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.deckY + 0.022 * S, 0.10 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('tabletop_center', animGroup, [0, L.deckY + 0.022 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', backrestOff, [0, 0.024 * S, -L.backrestLen * 0.45], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_hospital_bed_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}