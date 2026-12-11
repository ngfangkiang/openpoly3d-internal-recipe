// Asset: rebar_bending_machine | Pack: construction | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy-duty GW-42 industrial rebar bending machine with Y-axis rotary turntable, dual stop gauges, rear finned motor, hinged polycarbonate guard, and armored foot pedal.
export const meta = {
    id: 'rebar_bending_machine',
    name: 'Rebar Bending Machine',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'interactive_controls'],
    sceneTags: ['rebar', 'bender', 'construction', 'machinery', 'industrial', 'steel', 'factory'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'site_yellow', options: ['site_yellow', 'workshop_blue', 'crimson_heavy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        discSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.14, step: 0.02 },
        hasSafetyGuard: { type: 'boolean', group: 'structure', default: true },
        hasFootPedal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Site Yellow GW-42', values: { colorway: 'site_yellow', accentColor: '', discSize: 1.0, hasSafetyGuard: true, hasFootPedal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Shop Unit', values: { colorway: 'workshop_blue', accentColor: '', discSize: 0.88, hasSafetyGuard: false, hasFootPedal: false, nightMode: false, scale: 0.86 } },
        grand_max: { label: 'Heavy Crimson GW-55', values: { colorway: 'crimson_heavy', accentColor: '', discSize: 1.14, hasSafetyGuard: true, hasFootPedal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Shift Active', values: { colorway: 'site_yellow', accentColor: '#00E5FF', discSize: 1.02, hasSafetyGuard: true, hasFootPedal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Deck Cobalt', values: { colorway: 'workshop_blue', accentColor: '#FF9E2C', discSize: 1.08, hasSafetyGuard: false, hasFootPedal: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rebar_cutting_machine', 'concrete_mixer_drum', 'hydraulic_plate_compactor', 'steel_rebar_bundle_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['site_yellow', 'workshop_blue', 'crimson_heavy'], 'site_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const discSize = clamp(options.discSize, 0.88, 1.14, 1.0);
    const hasSafetyGuard = options.hasSafetyGuard !== undefined ? Boolean(options.hasSafetyGuard) : true;
    const hasFootPedal = options.hasFootPedal !== undefined ? Boolean(options.hasFootPedal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, discSize, hasSafetyGuard, hasFootPedal, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        site_yellow: { body: '#E6A817', hazard: '#F2C12E', iron: '#2E343D', steel: '#BCC7D2', glow: '#FF9E2C' },
        workshop_blue: { body: '#2B6CB0', hazard: '#F2B705', iron: '#28303B', steel: '#C2CDD8', glow: '#00E5FF' },
        crimson_heavy: { body: '#B8323A', hazard: '#F2B705', iron: '#2A2D34', steel: '#B8C4D0', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.site_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        discSize,
        rWheel: 0.085 * S,
        wheelW: 0.056 * S,
        chassisBotY: 0.135 * S,
        skidH: 0.075 * S,
        cabW: 0.94 * S,
        cabH: 0.58 * S,
        cabD: 0.86 * S,
        cabBotY: 0.200 * S,
        cabTopY: 0.780 * S,
        tableW: 1.00 * S,
        tableH: 0.075 * S,
        tableD: 0.92 * S,
        tableBotY: 0.770 * S,
        tableTopY: 0.845 * S,
        rDisc: 0.242 * S * discSize,
        discH: 0.048 * S,
        discY: 0.840 * S,
        discZ: 0.04 * S,
        backstopZ: -0.32 * S,
        guideZ: 0.39 * S,
        rMotor: 0.145 * S,
        motorLen: 0.30 * S,
        rPin: 0.028 * S,
        rRoller: 0.036 * S
    });

    const matBody = makeMat('mat_rebar_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.28,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_rebar_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.56, metalness: 0.38, hdrMetalness: 0.68, microKind: 'metal'
    });
    const matSteel = makeMat('mat_rebar_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90
    });
    const matDisc = makeMat('mat_rebar_disc', 'metal_hardware', {
        color: '#CBD5DF', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_rebar_rubber', 'secondary_trim', {
        color: '#22262C', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matHazard = makeMat('mat_rebar_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.46, metalness: 0.08
    });
    const matEstop = makeMat('mat_rebar_estop', 'primary_surface', {
        color: '#D92B2B', roughness: 0.30, metalness: 0.06
    });
    const matStartGreen = makeMat('mat_rebar_start', 'primary_surface', {
        color: '#2EA043', roughness: 0.32, metalness: 0.06
    });
    const matBrass = makeMat('mat_rebar_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_rebar_guard_glass', 'glass_clear', {
        color: '#A8DCF0', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false
    });
    const matGlow = makeMat('mat_rebar_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matControlDecal = makeCanvasDecal('mat_rebar_ctrl_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1B2028';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F2B705';
        for (let i = -h; i < w; i += 28) {
            ctx.beginPath();
            ctx.moveTo(i, 0); ctx.lineTo(i + 14, 0);
            ctx.lineTo(i - 6, 24); ctx.lineTo(i - 20, 24);
            ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = '#0D1117';
        ctx.fillRect(18, 38, 118, 56);
        ctx.strokeStyle = '#4B5563';
        ctx.lineWidth = 3;
        ctx.strokeRect(18, 38, 118, 56);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 30px monospace';
        ctx.fillText('090°', 32, 76, 94);
        ctx.fillStyle = '#DCE4EC';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('GW-42 BENDER', 18, 126, 220);
        ctx.fillStyle = '#9AA5B1';
        ctx.font = 'bold 13px sans-serif';
        ctx.fillText('AUTO / MANUAL ANGLE', 18, 150, 220);
        ctx.strokeStyle = '#6B7280';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(192, 66, 24, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#F2B705';
        ctx.beginPath(); ctx.moveTo(192, 66); ctx.lineTo(208, 50); ctx.stroke();
        ctx.fillStyle = '#2EA043';
        ctx.fillRect(18, 174, 52, 16);
        ctx.fillStyle = '#D92B2B';
        ctx.fillRect(82, 174, 52, 16);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 11px sans-serif';
        ctx.fillText('START', 26, 186, 42);
        ctx.fillText('STOP', 92, 186, 42);
    }, {
        width: 256, height: 224, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });

    const matDiscDecal = makeCanvasDecal('mat_rebar_disc_scale', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#9AA6B2';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#262C36';
        ctx.lineWidth = 6;
        ctx.beginPath(); ctx.arc(cx, cy, w * 0.44, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(cx, cy, w * 0.34, 0, Math.PI * 2); ctx.stroke();
        for (let d = 0; d < 360; d += 15) {
            const rad = (d * Math.PI) / 180;
            const r0 = d % 45 === 0 ? w * 0.35 : w * 0.39;
            const r1 = w * 0.44;
            ctx.lineWidth = d % 90 === 0 ? 5 : 2.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(rad) * r0, cy + Math.sin(rad) * r0);
            ctx.lineTo(cx + Math.cos(rad) * r1, cy + Math.sin(rad) * r1);
            ctx.stroke();
        }
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.45 });

    const matHazardDecal = makeCanvasDecal('mat_rebar_hazard_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E222A';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F2B705';
        ctx.fillRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#1A1E24';
        ctx.fillRect(14, 14, w - 28, 36);
        ctx.fillStyle = '#F2B705';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('CAUTION', 72, 40, 140);
        ctx.fillStyle = '#1A1E24';
        ctx.font = 'bold 17px sans-serif';
        ctx.fillText('ROTATING DISC', 46, 80, 180);
        ctx.font = 'bold 14px sans-serif';
        ctx.fillText('KEEP HANDS CLEAR', 44, 104, 180);
    }, { width: 256, height: 128, transparent: false, roughness: 0.48, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.site_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rebar_body) matByName.mat_rebar_body.color.set(p.body);
        if (matByName.mat_rebar_hazard) matByName.mat_rebar_hazard.color.set(p.hazard);
        if (matByName.mat_rebar_iron) matByName.mat_rebar_iron.color.set(p.iron);
        if (matByName.mat_rebar_steel) matByName.mat_rebar_steel.color.set(p.steel);
        if (matByName.mat_rebar_beacon) {
            matByName.mat_rebar_beacon.color.set(g);
            setDayEmissive(matByName.mat_rebar_beacon, g, 0.35);
            setNightEmissive(matByName.mat_rebar_beacon, g, 1.65);
        }
        if (matByName.mat_rebar_ctrl_decal) {
            setDayEmissive(matByName.mat_rebar_ctrl_decal, g, 0.18);
            setNightEmissive(matByName.mat_rebar_ctrl_decal, g, 1.05);
        }
    });

    const chassisGroup = makeGroup('rebar_chassis_group');
    animGroup.add(chassisGroup);

    const tireGeo = makeLatheProfile([
        [0, -L.wheelW * 0.5], [L.rWheel * 0.72, -L.wheelW * 0.5],
        [L.rWheel, -L.wheelW * 0.36], [L.rWheel, L.wheelW * 0.36],
        [L.rWheel * 0.72, L.wheelW * 0.5], [0, L.wheelW * 0.5]
    ], 14);
    tireGeo.rotateZ(Math.PI * 0.5);
    const hubGeo = makeLatheProfile([
        [0, -L.wheelW * 0.56], [L.rWheel * 0.44, -L.wheelW * 0.56],
        [L.rWheel * 0.44, L.wheelW * 0.56], [0, L.wheelW * 0.56]
    ], 12);
    hubGeo.rotateZ(Math.PI * 0.5);
    const forkGeo = makeRoundedBox(0.088 * S, 0.085 * S, 0.095 * S, 0.012 * S, 1, 2.5);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const wx = sx * 0.36 * S;
            const wz = sz * 0.32 * S;
            const tire = makeMesh(`rebar_wheel_${tag}`, tireGeo, matRubber);
            tire.position.set(wx, L.rWheel, wz);
            const hub = makeMesh(`rebar_wheel_hub_${tag}`, hubGeo, matSteel);
            hub.position.set(wx, L.rWheel, wz);
            const fork = makeMesh(`rebar_caster_fork_${tag}`, forkGeo, matIron);
            fork.position.set(wx, L.chassisBotY - 0.015 * S, wz);
            chassisGroup.add(tire, hub, fork);
        }
    }
    tireGeo.dispose();
    hubGeo.dispose();
    forkGeo.dispose();

    const skid = markNamedPart(makeMesh(
        'rebar_skid_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.04 * S, L.skidH, L.cabD + 0.04 * S, 0.022 * S, 2, 2.5)),
        matIron
    ));
    skid.position.set(0, L.chassisBotY + L.skidH * 0.5, 0);
    chassisGroup.add(skid);

    const bumperGeo = makeRoundedBox(0.11 * S, 0.088 * S, 0.11 * S, 0.016 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bumper = makeMesh(`rebar_corner_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matHazard);
            bumper.position.set(sx * (L.cabW * 0.5 - 0.01 * S), L.chassisBotY + L.skidH * 0.52, sz * (L.cabD * 0.5 - 0.01 * S));
            chassisGroup.add(bumper);
        }
    }
    bumperGeo.dispose();

    const cabinet = markNamedPart(makeMesh(
        'rebar_main_cabinet',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.036 * S, 2, 2.45)),
        matBody
    ));
    cabinet.position.set(0, L.cabBotY + L.cabH * 0.5, 0);
    chassisGroup.add(cabinet);

    const worktable = markNamedPart(makeMesh(
        'rebar_worktable_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.tableH, L.tableD, 0.020 * S, 2, 2.55)),
        matSteel
    ));
    worktable.position.set(0, L.tableBotY + L.tableH * 0.5, 0);
    chassisGroup.add(worktable);

    const tableBoltGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.014 * S], [0.014 * S, 0.018 * S], [0, 0.018 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`rebar_table_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, tableBoltGeo, matIron);
            bolt.position.set(sx * (L.tableW * 0.44), L.tableTopY - 0.002 * S, sz * (L.tableD * 0.44));
            chassisGroup.add(bolt);
        }
    }
    tableBoltGeo.dispose();

    const ctrlBox = markNamedPart(makeMesh(
        'rebar_control_panel',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.46 * S, 0.34 * S, 0.075 * S, 0.028 * S, 0.022 * S, 0.010 * S, { upAxis: '+z' })),
        matIron
    ));
    ctrlBox.position.set(-0.14 * S, L.cabBotY + 0.34 * S, L.cabD * 0.5 + 0.020 * S);
    chassisGroup.add(ctrlBox);

    mountSurfaceDecal('rebar_ctrl_faceplate', ctrlBox, matControlDecal, [0.36 * S, 0.25 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.022 * S, surfaceOffset: 0.004 * S, parent: chassisGroup
    });

    const estopCollar = makeMesh('rebar_estop_collar', makeRoundedBox(0.11 * S, 0.11 * S, 0.042 * S, 0.014 * S, 1, 2.5), matHazard);
    estopCollar.position.set(0.24 * S, L.cabBotY + 0.40 * S, L.cabD * 0.5 + 0.012 * S);
    const estopCapGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.020 * S, 0.024 * S], [0.036 * S, 0.026 * S],
        [0.038 * S, 0.046 * S], [0.026 * S, 0.056 * S], [0, 0.056 * S]
    ], 12);
    estopCapGeo.rotateX(Math.PI * 0.5);
    const estopCap = markNamedPart(makeMesh('rebar_estop_button', estopCapGeo, matEstop));
    estopCap.position.set(0.24 * S, L.cabBotY + 0.40 * S, L.cabD * 0.5 + 0.028 * S);
    estopCapGeo.dispose();

    const btnGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.022 * S], [0.016 * S, 0.028 * S], [0, 0.028 * S]], 10);
    btnGeo.rotateX(Math.PI * 0.5);
    const startBtn = makeMesh('rebar_start_btn', btnGeo, matStartGreen);
    startBtn.position.set(0.19 * S, L.cabBotY + 0.26 * S, L.cabD * 0.5 + 0.012 * S);
    const stopBtn = makeMesh('rebar_stop_btn', btnGeo, matEstop);
    stopBtn.position.set(0.29 * S, L.cabBotY + 0.26 * S, L.cabD * 0.5 + 0.012 * S);
    btnGeo.dispose();
    chassisGroup.add(estopCollar, estopCap, startBtn, stopBtn);

    const handleBar = makeMesh('rebar_front_handle', makeTaperedTube([
        [-0.30 * S, L.cabBotY + 0.11 * S, L.cabD * 0.5 - 0.01 * S],
        [-0.30 * S, L.cabBotY + 0.11 * S, L.cabD * 0.5 + 0.075 * S],
        [0.30 * S, L.cabBotY + 0.11 * S, L.cabD * 0.5 + 0.075 * S],
        [0.30 * S, L.cabBotY + 0.11 * S, L.cabD * 0.5 - 0.01 * S]
    ], 0.016 * S, 16, 8), matSteel);
    chassisGroup.add(handleBar);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const vent = makeMesh(
            `rebar_side_vent_${tag}`,
            makeRecessedPanel(0.045 * S, 0.30 * S, 0.44 * S, 0.026 * S, 0.018 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matIron
        );
        vent.position.set(sgn * (L.cabW * 0.5 + 0.008 * S), L.cabBotY + 0.28 * S, -0.06 * S);
        chassisGroup.add(vent);

        const louverGeo = makeRoundedBox(0.020 * S, 0.016 * S, 0.36 * S, 0.004 * S, 1, 2.4);
        for (let i = 0; i < 4; i++) {
            const louver = makeMesh(`rebar_vent_louver_${tag}_${i + 1}`, louverGeo, matBody);
            louver.position.set(sgn * (L.cabW * 0.5 + 0.018 * S), L.cabBotY + 0.19 * S + i * 0.056 * S, -0.06 * S);
            chassisGroup.add(louver);
        }
        louverGeo.dispose();

        const latch = makeMesh(`rebar_side_latch_${tag}`, makeRoundedBox(0.028 * S, 0.08 * S, 0.036 * S, 0.006 * S, 1, 2.5), matSteel);
        latch.position.set(sgn * (L.cabW * 0.5 + 0.010 * S), L.cabBotY + 0.44 * S, 0.24 * S);
        chassisGroup.add(latch);
    }

    mountSurfaceDecal('rebar_side_hazard_l', cabinet, matHazardDecal, [0.34 * S, 0.17 * S], {
        face: '+x', offsetUV: [0.18 * S, 0.16 * S], surfaceOffset: 0.005 * S, parent: chassisGroup
    });

    const motorGeo = makeLatheProfile([
        [0, 0], [L.rMotor * 0.85, 0], [L.rMotor, 0.03 * S], [L.rMotor, L.motorLen - 0.04 * S],
        [L.rMotor * 0.82, L.motorLen], [0, L.motorLen]
    ], 16);
    motorGeo.rotateX(-Math.PI * 0.5);
    const motorHousing = markNamedPart(makeMesh('rebar_rear_motor', motorGeo, matIron));
    motorHousing.position.set(0.10 * S, L.cabBotY + 0.27 * S, -L.cabD * 0.5 + 0.02 * S);
    motorGeo.dispose();
    chassisGroup.add(motorHousing);

    const finGeo = makeLatheProfile([
        [L.rMotor * 0.94, 0], [L.rMotor + 0.024 * S, 0.004 * S],
        [L.rMotor + 0.024 * S, 0.016 * S], [L.rMotor * 0.94, 0.020 * S]
    ], 14);
    finGeo.rotateX(-Math.PI * 0.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`rebar_motor_fin_${f + 1}`, finGeo, matIron);
        fin.position.set(0.10 * S, L.cabBotY + 0.27 * S, -L.cabD * 0.5 - 0.04 * S - f * 0.052 * S);
        chassisGroup.add(fin);
    }
    finGeo.dispose();

    const jBox = makeMesh('rebar_motor_jbox', makeRoundedBox(0.13 * S, 0.11 * S, 0.13 * S, 0.016 * S, 1, 2.5), matBody);
    jBox.position.set(0.10 * S, L.cabBotY + 0.27 * S + L.rMotor + 0.032 * S, -L.cabD * 0.5 - 0.12 * S);
    chassisGroup.add(jBox);

    const flangeGeo = makeLatheProfile([
        [0.032 * S, 0], [0.064 * S, 0], [0.064 * S, 0.024 * S],
        [0.046 * S, 0.024 * S], [0.046 * S, 0.10 * S], [0.032 * S, 0.10 * S]
    ], 12);
    const rearPort = makeMesh('rebar_power_port', flangeGeo, matBrass);
    rearPort.rotation.x = -Math.PI * 0.5;
    rearPort.position.set(-0.26 * S, L.cabBotY + 0.22 * S, -L.cabD * 0.5 + 0.01 * S);
    const sidePort = makeMesh('rebar_aux_port', flangeGeo, matBrass);
    sidePort.rotation.z = Math.PI * 0.5;
    sidePort.position.set(-L.cabW * 0.5 + 0.01 * S, L.cabBotY + 0.22 * S, 0.24 * S);
    flangeGeo.dispose();
    chassisGroup.add(rearPort, sidePort);

    const rail = makeMesh('rebar_backstop_rail', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.055 * S, 0.082 * S, 0.012 * S, 1, 2.5)), matIron);
    rail.position.set(0, L.tableTopY + 0.024 * S, L.backstopZ);
    chassisGroup.add(rail);

    const stopBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.095 * S, 0.095 * S, 0.014 * S, 1, 2.5));
    const screwGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.09 * S], [0.045 * S, 0.092 * S], [0.045 * S, 0.116 * S], [0, 0.116 * S]], 12);
    screwGeo.rotateX(-Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const block = makeMesh(`rebar_stop_block_${tag}`, stopBlockGeo, matSteel);
        block.position.set(sx * 0.24 * S, L.tableTopY + 0.048 * S, L.backstopZ + 0.01 * S);
        const knob = makeMesh(`rebar_stop_handwheel_${tag}`, screwGeo, matHazard);
        knob.position.set(sx * 0.24 * S, L.tableTopY + 0.052 * S, L.backstopZ - 0.03 * S);
        chassisGroup.add(block, knob);
    }
    stopBlockGeo.dispose();
    screwGeo.dispose();

    const guideBrkGeo = makeRoundedBox(0.085 * S, 0.072 * S, 0.072 * S, 0.010 * S, 1, 2.5);
    const guideRolGeo = makeLatheProfile([[0, 0], [0.030 * S, 0], [0.030 * S, 0.018 * S], [0.022 * S, 0.024 * S], [0.022 * S, 0.058 * S], [0.030 * S, 0.064 * S], [0.030 * S, 0.082 * S], [0, 0.082 * S]], 12);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const brk = makeMesh(`rebar_feed_bracket_${tag}`, guideBrkGeo, matIron);
        brk.position.set(sx * 0.30 * S, L.tableTopY + 0.032 * S, L.guideZ);
        const rol = makeMesh(`rebar_feed_roller_${tag}`, guideRolGeo, matSteel);
        rol.position.set(sx * 0.24 * S, L.tableTopY - 0.004 * S, L.guideZ);
        chassisGroup.add(brk, rol);
    }
    guideBrkGeo.dispose();
    guideRolGeo.dispose();

    const beaconStalk = makeMesh('rebar_beacon_stalk', makeLatheProfile([[0, 0], [0.032 * S, 0], [0.024 * S, 0.03 * S], [0.018 * S, 0.16 * S], [0.038 * S, 0.18 * S], [0.038 * S, 0.21 * S], [0, 0.21 * S]], 12), matIron);
    beaconStalk.position.set(0.42 * S, L.tableTopY - 0.004 * S, -0.36 * S);
    const beaconDome = markNamedPart(makeMesh('rebar_status_beacon', makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, 0.052 * S], [0.028 * S, 0.074 * S], [0.014 * S, 0.086 * S], [0, 0.090 * S]
    ], 12), matGlow, false));
    beaconDome.position.set(0.42 * S, L.tableTopY + 0.20 * S, -0.36 * S);
    chassisGroup.add(beaconStalk, beaconDome);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.discY, L.discZ], {
        role: 'turntable_bender', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const discMesh = markNamedPart(makeMesh('rebar_turntable_disc', bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rDisc, 0], [L.rDisc, L.discH * 0.80],
        [L.rDisc - 0.012 * S, L.discH], [0, L.discH]
    ], 24)), matDisc));
    rotorPivot.add(discMesh);

    mountSurfaceDecal('rebar_disc_degree_ring', discMesh, matDiscDecal, [L.rDisc * 1.72, L.rDisc * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: rotorPivot
    });

    const centerCollar = makeMesh('rebar_center_collar', makeLatheProfile([
        [0, 0], [0.058 * S, 0], [0.058 * S, 0.022 * S], [0.044 * S, 0.032 * S], [0, 0.032 * S]
    ], 14), matBrass);
    centerCollar.position.set(0, L.discH - 0.004 * S, 0);
    const centerPin = markNamedPart(makeMesh('rebar_center_mandrel', makeLatheProfile([
        [0, 0], [L.rPin, 0], [L.rPin, 0.095 * S], [L.rPin * 0.78, 0.112 * S], [0, 0.112 * S]
    ], 12), matDisc));
    centerPin.position.set(0, L.discH + 0.018 * S, 0);
    rotorPivot.add(centerCollar, centerPin);

    const socketGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.016 * S], [0.016 * S, 0.016 * S], [0, 0.012 * S]], 10);
    const rHoleRing = L.rDisc * 0.62;
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3;
        const sock = makeMesh(`rebar_pin_socket_${i + 1}`, socketGeo, matIron);
        sock.position.set(Math.cos(ang) * rHoleRing, L.discH - 0.004 * S, Math.sin(ang) * rHoleRing);
        rotorPivot.add(sock);
    }
    socketGeo.dispose();

    const bendRollerGeo = makeLatheProfile([
        [0, 0], [L.rRoller, 0], [L.rRoller, 0.088 * S], [L.rRoller * 0.82, 0.104 * S], [0, 0.104 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const roller = makeMesh(`rebar_bend_roller_${sgn > 0 ? 'a' : 'b'}`, bendRollerGeo, matDisc);
        roller.position.set(sgn * rHoleRing, L.discH + 0.008 * S, 0);
        rotorPivot.add(roller);
    }
    bendRollerGeo.dispose();

    if (hasSafetyGuard) {
        const guardPivot = markNamedPart(mountPivotAtLocal('guard_pivot', animGroup, [0, L.tableTopY + 0.028 * S, -0.25 * S], {
            role: 'safety_guard', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-85, 0] }
        }));
        const guardOffset = makeOffsetGroup(guardPivot, 'guard_offset', [-0.22, 0, 0]);

        const hingeGeo = makeRoundedBox(0.056 * S, 0.044 * S, 0.052 * S, 0.008 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const hinge = makeMesh(`rebar_guard_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matIron);
            hinge.position.set(sx * 0.34 * S, 0, 0);
            guardOffset.add(hinge);
        }
        hingeGeo.dispose();

        const guardDepth = 0.60 * S;
        const guardHalfW = 0.36 * S;
        const guardLiftY = 0.19 * S;

        for (const sx of [-1, 1]) {
            const arm = makeStrutBetween(`rebar_guard_arm_${sx > 0 ? 'l' : 'r'}`,
                [sx * guardHalfW, 0, 0], [sx * guardHalfW, guardLiftY, guardDepth * 0.18],
                0.016 * S, matHazard, { embed: 0.012 * S, parent: guardOffset });
            const railSide = makeStrutBetween(`rebar_guard_rail_${sx > 0 ? 'l' : 'r'}`,
                [sx * guardHalfW, guardLiftY, guardDepth * 0.18], [sx * guardHalfW, guardLiftY, guardDepth],
                0.016 * S, matHazard, { embed: 0.012 * S, parent: guardOffset });
            arm.castShadow = true;
            railSide.castShadow = true;
        }
        makeStrutBetween('rebar_guard_front_bar',
            [-guardHalfW, guardLiftY, guardDepth], [guardHalfW, guardLiftY, guardDepth],
            0.016 * S, matHazard, { embed: 0.012 * S, parent: guardOffset });
        makeStrutBetween('rebar_guard_rear_bar',
            [-guardHalfW, guardLiftY, guardDepth * 0.18], [guardHalfW, guardLiftY, guardDepth * 0.18],
            0.016 * S, matHazard, { embed: 0.012 * S, parent: guardOffset });

        const shieldGlass = makeMesh('rebar_guard_shield', makeRoundedBox(guardHalfW * 1.92, 0.014 * S, guardDepth * 0.80, 0.005 * S, 1, 2.4), matGlass, false);
        shieldGlass.position.set(0, guardLiftY, guardDepth * 0.59);
        const grabHandle = makeMesh('rebar_guard_handle', makeRoundedBox(0.16 * S, 0.022 * S, 0.036 * S, 0.008 * S, 1, 2.5), matIron);
        grabHandle.position.set(0, guardLiftY + 0.012 * S, guardDepth + 0.022 * S);
        guardOffset.add(shieldGlass, grabHandle);
    }

    if (hasFootPedal) {
        const pedalGroup = makeGroup('rebar_foot_pedal_group');
        animGroup.add(pedalGroup);

        const px = 0.34 * S;
        const pz = 0.68 * S;
        const pedalBase = markNamedPart(makeMesh('rebar_pedal_base', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.032 * S, 0.24 * S, 0.010 * S, 1, 2.5)), matIron));
        pedalBase.position.set(px, 0.016 * S, pz);
        pedalGroup.add(pedalBase);

        const pedalHood = makeMesh('rebar_pedal_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.17 * S, 0.11 * S, 0.13 * S, 0.018 * S, 2, 2.4)), matHazard);
        pedalHood.position.set(px, 0.072 * S, pz - 0.045 * S);
        pedalGroup.add(pedalHood);

        const pedalPivot = markNamedPart(mountPivotAtLocal('pedal_pivot', pedalGroup, [px, 0.032 * S, pz + 0.095 * S], {
            role: 'foot_pedal', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 18] }
        }));
        const pedalOffset = makeOffsetGroup(pedalPivot, 'pedal_offset', [0.16, 0, 0]);
        const treadle = makeMesh('rebar_pedal_treadle', makeRoundedBox(0.11 * S, 0.022 * S, 0.16 * S, 0.006 * S, 1, 2.5), matRubber);
        treadle.position.set(0, 0.012 * S, -0.078 * S);
        pedalOffset.add(treadle);

        const cable = makeMesh('rebar_pedal_cable', makeTaperedTube([
            [px, 0.045 * S, pz - 0.10 * S],
            [px + 0.04 * S, 0.020 * S, pz - 0.18 * S],
            [px - 0.06 * S, 0.024 * S, L.cabD * 0.5 + 0.04 * S],
            [px - 0.08 * S, L.cabBotY + 0.06 * S, L.cabD * 0.5 - 0.02 * S]
        ], 0.013 * S, 16, 8), matRubber);
        pedalGroup.add(cable);

        addAutoCollider(pedalGroup, { name: 'col_rebar_foot_pedal', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

    addSocket('port_a', animGroup, [-0.26 * S, L.cabBotY + 0.22 * S, -L.cabD * 0.5 - 0.09 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-L.cabW * 0.5 - 0.09 * S, L.cabBotY + 0.22 * S, 0.24 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_status', animGroup, [0.42 * S, L.tableTopY + 0.295 * S, -0.36 * S], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(chassisGroup, { name: 'col_rebar_bender_body', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}