// Asset: pro_folding_treadmill | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'pro_folding_treadmill',
    name: 'Pro Folding Treadmill',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cardio_machine', 'foldable_deck', 'digital_console', 'cup_holder'],
    sceneTags: ['treadmill', 'gym', 'fitness', 'cardio', 'workout', 'equipment', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'graphite_volt', options: ['graphite_volt', 'alpine_white', 'crimson_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckWidth: { type: 'number', group: 'proportion', default: 0.78, min: 0.68, max: 0.90, step: 0.04 },
        hasTabletRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Graphite Volt Runner', values: { colorway: 'graphite_volt', accentColor: '', deckWidth: 0.78, hasTabletRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Studio Belt', values: { colorway: 'alpine_white', accentColor: '', deckWidth: 0.68, hasTabletRack: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Commercial Pro Deck', values: { colorway: 'crimson_pro', accentColor: '', deckWidth: 0.90, hasTabletRack: true, openAmount: 0.0, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Cardio HUD', values: { colorway: 'graphite_volt', accentColor: '#00E5FF', deckWidth: 0.78, hasTabletRack: true, openAmount: 0.2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Folded Storage Mode', values: { colorway: 'alpine_white', accentColor: '#FF9E2C', deckWidth: 0.74, hasTabletRack: false, openAmount: 0.85, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['adjustable_weight_bench', 'olympic_dumbbell_rack', 'stationary_spin_bike', 'smart_rowing_machine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, buildTelescopingPiston,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['graphite_volt', 'alpine_white', 'crimson_pro'], 'graphite_volt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckWidth = clamp(options.deckWidth, 0.68, 0.90, 0.78);
    const hasTabletRack = options.hasTabletRack !== undefined ? Boolean(options.hasTabletRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, deckWidth, hasTabletRack, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        graphite_volt: { frame: '#2E343D', shroud: '#3D4450', metal: '#B8C4D0', belt: '#23272E', accent: '#A6E22E', glow: '#00E5FF', bottle: '#2F6FD6' },
        alpine_white: { frame: '#DDE3EA', shroud: '#EEF2F7', metal: '#9AA7B5', belt: '#2B3038', accent: '#FF9E2C', glow: '#00E5FF', bottle: '#3B8C5A' },
        crimson_pro: { frame: '#292D36', shroud: '#363C47', metal: '#C4CFD9', belt: '#20242A', accent: '#C93B4B', glow: '#FF9E2C', bottle: '#C93B4B' }
    };
    const pal = PALETTES[colorway] || PALETTES.graphite_volt;
    const accentHex = resolveHex(accentColor, pal.accent);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.50,
        deckW: deckWidth * S,
        deckLen: 1.32 * S,
        deckThick: 0.088 * S,
        beltW: (deckWidth - 0.16) * S,
        railW: 0.056 * S,
        railH: 0.068 * S,
        baseRailX: (deckWidth * 0.5 + 0.052) * S,
        baseLen: 1.38 * S,
        baseFrontZ: -0.78 * S,
        footH: 0.032 * S,
        hingeZ: -0.44 * S,
        hingeY: 0.125 * S,
        hoodW: (deckWidth + 0.04) * S,
        hoodH: 0.195 * S,
        hoodD: 0.34 * S,
        hoodZ: -0.61 * S,
        uprightX: (deckWidth * 0.5 + 0.052) * S,
        uprightTopY: 1.18 * S,
        uprightTopZ: -0.48 * S,
        consoleW: (deckWidth + 0.10) * S,
        consoleH: 0.34 * S,
        consoleD: 0.11 * S,
        consoleTilt: -0.46,
        maxFoldRad: 65 * Math.PI / 180,
        rRoller: 0.032 * S,
        rWheel: 0.038 * S,
        rFoot: 0.034 * S,
        rTube: 0.024 * S,
        rBottle: 0.036 * S
    });

    const matFrame = makeMat('mat_tm_frame', 'primary_surface', { color: pal.frame, roughness: 0.44, metalness: 0.32, hdrMetalness: 0.58, microKind: 'metal', weathering: 'subtle' });
    const matShroud = makeMat('mat_tm_shroud', 'secondary_trim', { color: pal.shroud, roughness: 0.36, metalness: 0.10, microKind: 'panel_lines' });
    const matBelt = makeMat('mat_tm_belt', 'secondary_trim', { color: pal.belt, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matGrip = makeMat('mat_tm_grip', 'secondary_trim', { color: '#262A32', roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip' });
    const matMetal = makeMat('mat_tm_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matAccent = makeMat('mat_tm_accent', 'cloth_accent', { color: accentHex, roughness: 0.40, metalness: 0.06 });
    const matStart = makeMat('mat_tm_start', 'cloth_accent', { color: '#3B8C5A', roughness: 0.36, metalness: 0.04 });
    const matStop = makeMat('mat_tm_stop', 'cloth_accent', { color: '#C93B4B', roughness: 0.36, metalness: 0.04 });
    const matBottle = makeMat('mat_tm_bottle', 'cloth_accent', { color: pal.bottle, roughness: 0.34, metalness: 0.06 });
    const matGlass = makeMat('mat_tm_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide });
    const matGlow = makeMat('mat_tm_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matConsoleDecal = makeCanvasDecal('mat_tm_console_ui', (ctx, w, h) => {
        ctx.fillStyle = '#0E1520';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E344B';
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);

        ctx.fillStyle = '#142233';
        ctx.fillRect(20, 20, 140, 86);
        ctx.fillRect(172, 20, 168, 86);
        ctx.fillRect(352, 20, 140, 86);

        ctx.fillStyle = '#7FA8C9';
        ctx.font = 'bold 16px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('INCLINE', 90, 44, 124);
        ctx.fillText('SPEED KM/H', 256, 44, 152);
        ctx.fillText('HEART BPM', 422, 44, 124);

        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 40px sans-serif';
        ctx.fillText('4.5%', 90, 92, 124);

        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 46px sans-serif';
        ctx.fillText('12.4', 256, 94, 152);

        ctx.fillStyle = '#FF3B6B';
        ctx.font = 'bold 40px sans-serif';
        ctx.fillText('148', 422, 92, 124);

        const bars = [0.35, 0.50, 0.65, 0.85, 0.92, 0.72, 0.88, 0.95, 0.60, 0.45, 0.78, 0.82];
        for (let i = 0; i < bars.length; i++) {
            const bx = 28 + i * 38;
            const bh = Math.round(bars[i] * 78);
            ctx.fillStyle = i < 7 ? '#00E5FF' : '#26435E';
            ctx.fillRect(bx, 204 - bh, 26, bh);
        }

        ctx.fillStyle = '#9BB8D0';
        ctx.font = 'bold 15px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('DIST 4.82 KM   |   CAL 342   |   TIME 24:15', 24, 234, w - 48);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.22, metalness: 0.05,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.20, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
    });

    const matBeltDecal = makeCanvasDecal('mat_tm_belt_chevron', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(220, 232, 245, 0.42)';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(w * 0.14, 16); ctx.lineTo(w * 0.14, h - 16);
        ctx.moveTo(w * 0.86, 16); ctx.lineTo(w * 0.86, h - 16);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
        ctx.lineWidth = 8;
        for (let i = 0; i < 4; i++) {
            const cy = 96 + i * 105;
            ctx.beginPath();
            ctx.moveTo(w * 0.32, cy + 28);
            ctx.lineTo(w * 0.50, cy);
            ctx.lineTo(w * 0.68, cy + 28);
            ctx.stroke();
        }
    }, { width: 256, height: 512, transparent: true, roughness: 0.86, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.graphite_volt;
        const aHex = rHex(applied.accentColor, p.accent);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tm_frame) matByName.mat_tm_frame.color.set(p.frame);
        if (matByName.mat_tm_shroud) matByName.mat_tm_shroud.color.set(p.shroud);
        if (matByName.mat_tm_metal) matByName.mat_tm_metal.color.set(p.metal);
        if (matByName.mat_tm_belt) matByName.mat_tm_belt.color.set(p.belt);
        if (matByName.mat_tm_accent) matByName.mat_tm_accent.color.set(aHex);
        if (matByName.mat_tm_bottle) matByName.mat_tm_bottle.color.set(p.bottle);
        if (matByName.mat_tm_glow) {
            matByName.mat_tm_glow.color.set(gHex);
            setDayEmissive(matByName.mat_tm_glow, gHex, 0.26);
            setNightEmissive(matByName.mat_tm_glow, gHex, 1.45);
        }
    });

    // ---- 1. Static Base Frame, Feet, Transport Wheels & Motor Hood ----
    const baseGroup = makeGroup('treadmill_base_group');
    animGroup.add(baseGroup);

    const footGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot * 0.88, L.footH * 0.65], [L.rFoot * 0.65, L.footH], [0, L.footH]], 12);
    const wheelGeo = makeLatheProfile([[0, -0.014 * S], [L.rWheel * 0.85, -0.014 * S], [L.rWheel, -0.008 * S], [L.rWheel, 0.008 * S], [L.rWheel * 0.85, 0.014 * S], [0, 0.014 * S]], 14);
    const boltGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.010 * S, 0.008 * S], [0.007 * S, 0.012 * S], [0, 0.012 * S]], 8);

    const railMidZ = L.baseFrontZ + L.baseLen * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.baseRailX;

        const baseRail = markNamedPart(makeMesh(`tm_base_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, L.baseLen, 0.014 * S, 2, L.smooth)), matFrame));
        baseRail.position.set(rx, L.footH + L.railH * 0.5 - 0.004 * S, railMidZ);
        baseGroup.add(baseRail);

        for (const [fIdx, fz] of [L.baseFrontZ + 0.14 * S, L.baseFrontZ + L.baseLen - 0.12 * S].entries()) {
            const foot = makeMesh(`tm_foot_${tag}_${fIdx}`, footGeo, matBelt);
            foot.position.set(rx, 0, fz);
            baseGroup.add(foot);
        }

        const wheel = makeMesh(`tm_transport_wheel_${tag}`, wheelGeo, matBelt);
        wheel.rotation.z = Math.PI * 0.5;
        wheel.position.set(sgn * (L.baseRailX - 0.048 * S), L.rWheel + 0.004 * S, L.baseFrontZ + 0.06 * S);
        baseGroup.add(wheel);

        const gusset = makeMesh(`tm_upright_gusset_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.15 * S, 0.18 * S, 0.006 * S, 2, L.smooth)), matMetal);
        gusset.position.set(sgn * (L.uprightX - 0.024 * S), L.footH + L.railH + 0.055 * S, L.hoodZ + 0.04 * S);
        baseGroup.add(gusset);
    }

    const frontCrossBar = makeMesh('tm_base_cross_front', makeRoundedBox(L.baseRailX * 2 - 0.02 * S, 0.056 * S, 0.08 * S, 0.012 * S, 2, L.smooth), matFrame);
    frontCrossBar.position.set(0, L.footH + 0.036 * S, L.baseFrontZ + 0.09 * S);
    const midCrossBar = makeMesh('tm_base_cross_mid', makeRoundedBox(L.baseRailX * 2 - 0.02 * S, 0.048 * S, 0.07 * S, 0.010 * S, 2, L.smooth), matFrame);
    midCrossBar.position.set(0, L.footH + 0.034 * S, L.hingeZ + 0.34 * S);
    baseGroup.add(frontCrossBar, midCrossBar);

    const motorHood = markNamedPart(makeMesh('tm_motor_hood', bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW, L.hoodH, L.hoodD, 0.028 * S, 2, 2.35, 0.90)), matShroud));
    motorHood.position.set(0, L.footH + L.hoodH * 0.5 + 0.028 * S, L.hoodZ);
    baseGroup.add(motorHood);

    const hoodVent = makeMesh('tm_hood_top_vent', makeRecessedPanel(L.hoodW * 0.62, 0.024 * S, L.hoodD * 0.52, 0.018 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' }), matFrame);
    hoodVent.position.set(0, L.footH + L.hoodH + 0.026 * S, L.hoodZ);
    const hoodAccentBar = makeMesh('tm_hood_accent_bar', makeRoundedBox(L.hoodW * 0.72, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.5), matAccent);
    hoodAccentBar.position.set(0, L.footH + L.hoodH + 0.024 * S, L.hoodZ + L.hoodD * 0.42);
    baseGroup.add(hoodVent, hoodAccentBar);

    // Rear (-Z) Service Panel, Power Switch & Louvers for BACK 3/4 Polish
    const rearPowerBay = markNamedPart(makeMesh('tm_rear_power_bay', makeRecessedPanel(0.24 * S, 0.095 * S, 0.034 * S, 0.014 * S, 0.020 * S, 0.005 * S, { upAxis: '-z' }), matFrame));
    rearPowerBay.position.set(0, L.footH + 0.095 * S, L.hoodZ - L.hoodD * 0.5 - 0.004 * S);
    const powerSwitch = makeMesh('tm_power_switch', makeRoundedBox(0.034 * S, 0.024 * S, 0.016 * S, 0.004 * S, 1, 2.5), matStop);
    powerSwitch.position.set(-0.045 * S, L.footH + 0.095 * S, L.hoodZ - L.hoodD * 0.5 - 0.014 * S);
    const powerSocket = makeMesh('tm_iec_socket', makeRoundedBox(0.044 * S, 0.030 * S, 0.014 * S, 0.004 * S, 1, 2.5), matBelt);
    powerSocket.position.set(0.045 * S, L.footH + 0.095 * S, L.hoodZ - L.hoodD * 0.5 - 0.012 * S);
    baseGroup.add(rearPowerBay, powerSwitch, powerSocket);

    // ---- 2. Twin Uprights, Side Handrails & Console Assembly ----
    const upperGroup = makeGroup('treadmill_upper_group');
    animGroup.add(upperGroup);

    const uprightBotY = L.footH + L.railH * 0.6;
    const uprightBotZ = L.hoodZ + 0.02 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ux = sgn * L.uprightX;

        const uprightPath = [
            [ux, uprightBotY, uprightBotZ],
            [ux, uprightBotY + 0.45 * S, uprightBotZ + 0.05 * S],
            [ux, L.uprightTopY, L.uprightTopZ]
        ];
        const uprightGeo = makeTaperedTube(uprightPath, [0.034 * S, 0.032 * S, 0.028 * S], 10, 8, { profile: 'rect', aspect: 1.55, normalHint: [0, 0, 1] });
        const upright = markNamedPart(makeMesh(`tm_upright_${tag}`, bakeConvexEdgeHighlight(uprightGeo), matFrame));
        upperGroup.add(upright);

        const spinePath = [
            [ux + sgn * 0.024 * S, uprightBotY + 0.08 * S, uprightBotZ + 0.01 * S],
            [ux + sgn * 0.024 * S, uprightBotY + 0.48 * S, uprightBotZ + 0.05 * S],
            [ux + sgn * 0.022 * S, L.uprightTopY - 0.06 * S, L.uprightTopZ]
        ];
        const spineStrip = makeMesh(`tm_upright_trim_${tag}`, makeTaperedTube(spinePath, 0.009 * S, 8, 6, { profile: 'strap', aspect: 1.8, normalHint: [0, 0, 1] }), matMetal);
        upperGroup.add(spineStrip);

        // Ergonomic Swept Side Handrail (+Z toward runner)
        const hrY = 0.96 * S;
        const railPath = [
            [ux, hrY + 0.14 * S, L.uprightTopZ + 0.01 * S],
            [ux, hrY + 0.04 * S, L.uprightTopZ + 0.14 * S],
            [ux, hrY, L.uprightTopZ + 0.34 * S],
            [ux, hrY - 0.03 * S, L.uprightTopZ + 0.54 * S]
        ];
        const handrail = markNamedPart(makeMesh(`tm_handrail_${tag}`, makeTaperedTube(railPath, L.rTube, 12, 10), matGrip));
        upperGroup.add(handrail);

        const pulsePlate = makeMesh(`tm_pulse_sensor_${tag}`, makeRoundedBox(0.032 * S, 0.014 * S, 0.12 * S, 0.005 * S, 1, 2.5), matMetal);
        pulsePlate.position.set(ux, hrY + 0.019 * S, L.uprightTopZ + 0.35 * S);
        const quickBtn = makeMesh(`tm_quick_toggle_${tag}`, makeRoundedBox(0.020 * S, 0.014 * S, 0.042 * S, 0.004 * S, 1, 2.5), matAccent);
        quickBtn.position.set(ux - sgn * 0.008 * S, hrY - 0.006 * S, L.uprightTopZ + 0.50 * S);
        upperGroup.add(pulsePlate, quickBtn);
    }

    makeStrutBetween('tm_upper_crossbar', [-L.uprightX, L.uprightTopY - 0.12 * S, L.uprightTopZ + 0.02 * S], [L.uprightX, L.uprightTopY - 0.12 * S, L.uprightTopZ + 0.02 * S], 0.022 * S, matFrame, { parent: upperGroup, embed: 0.02 * S });

    // Console Assembly
    const consolePivotY = L.uprightTopY + 0.04 * S;
    const consolePivotZ = L.uprightTopZ + 0.06 * S;
    const consoleGroup = makeGroup('tm_console_assembly');
    consoleGroup.position.set(0, consolePivotY, consolePivotZ);
    consoleGroup.rotation.x = L.consoleTilt;
    upperGroup.add(consoleGroup);

    const consoleBody = markNamedPart(makeMesh('tm_console_body', bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW, L.consoleH, L.consoleD, 0.024 * S, 2, 2.4)), matShroud));
    consoleGroup.add(consoleBody);

    const screenBezelW = L.consoleW * 0.56;
    const screenBezelH = L.consoleH * 0.62;
    const screenBezel = markNamedPart(makeMesh('tm_console_screen_bezel', makeRecessedPanel(screenBezelW, screenBezelH, 0.024 * S, 0.018 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }), matFrame));
    screenBezel.position.set(0, 0.032 * S, L.consoleD * 0.5 + 0.004 * S);
    consoleGroup.add(screenBezel);

    mountSurfaceDecal('tm_console_hud_decal', screenBezel, matConsoleDecal, [screenBezelW - 0.042 * S, screenBezelH - 0.042 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.011 * S, surfaceOffset: 0.003 * S, parent: consoleGroup
    });

    const screenGlass = makeMesh('tm_console_glass', makeRoundedBox(screenBezelW - 0.036 * S, screenBezelH - 0.036 * S, 0.005 * S, 0.002 * S, 1, 2.6), matGlass, false);
    screenGlass.position.set(0, 0.032 * S, L.consoleD * 0.5 + 0.013 * S);
    consoleGroup.add(screenGlass);

    // Tactile Start / Stop / Safety Key Dock
    const startBtn = makeMesh('tm_btn_start', makeRoundedBox(0.068 * S, 0.034 * S, 0.018 * S, 0.006 * S, 1, 2.5), matStart);
    startBtn.position.set(-0.095 * S, -L.consoleH * 0.34, L.consoleD * 0.5 + 0.006 * S);
    const stopBtn = makeMesh('tm_btn_stop', makeRoundedBox(0.068 * S, 0.034 * S, 0.018 * S, 0.006 * S, 1, 2.5), matStop);
    stopBtn.position.set(0.095 * S, -L.consoleH * 0.34, L.consoleD * 0.5 + 0.006 * S);
    const safetyDock = makeMesh('tm_safety_key', makeRoundedBox(0.038 * S, 0.036 * S, 0.022 * S, 0.005 * S, 1, 2.5), matStop);
    safetyDock.position.set(0, -L.consoleH * 0.34, L.consoleD * 0.5 + 0.010 * S);
    const consoleLedBar = makeMesh('tm_console_led_bar', makeRoundedBox(screenBezelW * 0.86, 0.009 * S, 0.010 * S, 0.003 * S, 1, 2.6), matGlow, false);
    consoleLedBar.position.set(0, L.consoleH * 0.41, L.consoleD * 0.5 + 0.006 * S);
    consoleGroup.add(startBtn, stopBtn, safetyDock, consoleLedBar);

    // Integrated Left & Right Cup Holders + Rear Console Vent Cap
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cupPod = makeMesh(`tm_cup_holder_${tag}`, makeRecessedPanel(0.11 * S, 0.085 * S, 0.11 * S, 0.014 * S, 0.065 * S, 0.008 * S, { upAxis: '+y' }), matFrame);
        cupPod.position.set(sgn * (L.consoleW * 0.39), -0.02 * S, L.consoleD * 0.36);
        cupPod.rotation.x = -L.consoleTilt;
        consoleGroup.add(cupPod);
    }
    const consoleBackCap = makeMesh('tm_console_rear_cap', makeRecessedPanel(L.consoleW * 0.72, L.consoleH * 0.68, 0.024 * S, 0.020 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' }), matFrame);
    consoleBackCap.position.set(0, 0, -L.consoleD * 0.5 - 0.004 * S);
    consoleGroup.add(consoleBackCap);

    // Conditional Structure: Upper Tablet Media Rack + Sport Water Bottle
    if (hasTabletRack) {
        const rackBase = markNamedPart(makeMesh('tm_tablet_rack', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.026 * S, 0.052 * S, 0.007 * S, 2, 2.5)), matFrame));
        rackBase.position.set(0, L.consoleH * 0.5 + 0.006 * S, 0.012 * S);
        const tabletBody = makeMesh('tm_media_tablet', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.165 * S, 0.014 * S, 0.006 * S, 2, 2.5)), matFrame);
        tabletBody.position.set(0, L.consoleH * 0.5 + 0.095 * S, -0.008 * S);
        tabletBody.rotation.x = 0.12;
        const tabletScreen = makeMesh('tm_media_tablet_screen', makeRoundedBox(0.218 * S, 0.144 * S, 0.005 * S, 0.002 * S, 1, 2.6), matGlass, false);
        tabletScreen.position.set(0, L.consoleH * 0.5 + 0.095 * S, 0.001 * S);
        tabletScreen.rotation.x = 0.12;
        consoleGroup.add(rackBase, tabletBody, tabletScreen);

        const bottleGeo = makeLatheProfile([
            [0, 0], [L.rBottle * 0.92, 0], [L.rBottle, 0.02 * S], [L.rBottle, 0.14 * S],
            [L.rBottle * 0.74, 0.175 * S], [L.rBottle * 0.62, 0.19 * S], [L.rBottle * 0.66, 0.215 * S], [0, 0.215 * S]
        ], 14);
        const bottle = markNamedPart(makeMesh('tm_water_bottle', bottleGeo, matBottle));
        bottle.position.set(-L.consoleW * 0.39, -0.042 * S, L.consoleD * 0.36);
        bottle.rotation.x = -L.consoleTilt;
        consoleGroup.add(bottle);
        bottleGeo.dispose();
    }

    // ---- 3. Articulated Folding Running Deck (lid_pivot -> deck_fold_offset) ----
    const deckPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
        role: 'deck_fold', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-68, 0] }, defaultOpenRatio: openAmount
    }));
    const deckOff = makeOffsetGroup(deckPivot, 'deck_fold_offset', { rot: [-openAmount * L.maxFoldRad, 0, 0] });

    const deckChassis = markNamedPart(makeMesh('tm_running_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckThick, L.deckLen, 0.018 * S, 2, L.smooth)), matFrame));
    deckChassis.position.set(0, 0, L.deckLen * 0.5);
    deckOff.add(deckChassis);

    const beltMesh = markNamedPart(makeMesh('tm_running_belt', makeRoundedBox(L.beltW, 0.018 * S, L.deckLen - 0.07 * S, 0.006 * S, 2, 2.6), matBelt));
    beltMesh.position.set(0, L.deckThick * 0.5 + 0.004 * S, L.deckLen * 0.5);
    deckOff.add(beltMesh);

    mountSurfaceDecal('tm_belt_chevron_decal', beltMesh, matBeltDecal, [L.beltW * 0.88, (L.deckLen - 0.14 * S) * 0.88], {
        face: '+y', surfaceOffset: 0.003 * S, parent: deckOff
    });

    const sideRailW = (L.deckW - L.beltW) * 0.5 - 0.010 * S;
    const rollerGeo = makeLatheProfile([[0, -L.beltW * 0.5], [L.rRoller, -L.beltW * 0.5], [L.rRoller, L.beltW * 0.5], [0, L.beltW * 0.5]], 12);
    const frontRoller = makeMesh('tm_roller_front', rollerGeo, matMetal);
    frontRoller.rotation.z = Math.PI * 0.5;
    frontRoller.position.set(0, 0.008 * S, 0.025 * S);
    const rearRoller = makeMesh('tm_roller_rear', rollerGeo, matMetal);
    rearRoller.rotation.z = Math.PI * 0.5;
    rearRoller.position.set(0, 0.008 * S, L.deckLen - 0.025 * S);
    deckOff.add(frontRoller, rearRoller);
    rollerGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const srx = sgn * (L.beltW * 0.5 + sideRailW * 0.5 + 0.006 * S);

        const footRail = makeMesh(`tm_footrail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(sideRailW, 0.022 * S, L.deckLen - 0.04 * S, 0.006 * S, 2, 2.5)), matMetal);
        footRail.position.set(srx, L.deckThick * 0.5 + 0.007 * S, L.deckLen * 0.5);
        const gripStrip = makeMesh(`tm_footrail_grip_${tag}`, makeRoundedBox(sideRailW * 0.62, 0.008 * S, L.deckLen - 0.10 * S, 0.003 * S, 1, 2.6), matBelt);
        gripStrip.position.set(srx, L.deckThick * 0.5 + 0.019 * S, L.deckLen * 0.5);

        const rearCap = makeMesh(`tm_deck_endcap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(sideRailW + 0.012 * S, L.deckThick + 0.014 * S, 0.072 * S, 0.012 * S, 2, 2.4)), matShroud);
        rearCap.position.set(srx, 0.004 * S, L.deckLen + 0.010 * S);

        const paceLed = makeMesh(`tm_deck_led_${tag}`, makeRoundedBox(0.010 * S, 0.012 * S, L.deckLen * 0.52, 0.003 * S, 1, 2.6), matGlow, false);
        paceLed.position.set(sgn * (L.deckW * 0.5 + 0.003 * S), 0.008 * S, L.deckLen * 0.52);

        deckOff.add(footRail, gripStrip, rearCap, paceLed);

        for (const [cIdx, cz] of [0.34 * S, 0.94 * S].entries()) {
            const cushion = makeMesh(`tm_shock_cushion_${tag}_${cIdx}`, makeRoundedBox(0.048 * S, 0.044 * S, 0.068 * S, 0.010 * S, 1, 2.4), matAccent);
            cushion.position.set(sgn * (L.deckW * 0.5 - 0.045 * S), -L.deckThick * 0.5 - 0.016 * S, cz);
            deckOff.add(cushion);
        }

        const hingeBolt = makeMesh(`tm_hinge_bolt_${tag}`, boltGeo, matMetal);
        hingeBolt.rotation.z = sgn * Math.PI * 0.5;
        hingeBolt.position.set(sgn * (L.baseRailX + L.railW * 0.5 + 0.002 * S), L.hingeY, L.hingeZ);
        baseGroup.add(hingeBolt);
    }

    // Telescoping Soft-Drop Hydraulic Cylinder linking static midCrossBar to folding deck underside
    buildTelescopingPiston(
        'tm_softdrop_piston',
        animGroup, [0, L.footH + 0.042 * S, L.hingeZ + 0.34 * S],
        deckOff, [0, -L.deckThick * 0.5 + 0.006 * S, 0.72 * S],
        [0.018 * S, 0.011 * S],
        { cylinder: matFrame, rod: matMetal },
        { embed: 0.015 * S, maxStrokeRatio: 1.85 }
    );

    footGeo.dispose(); wheelGeo.dispose(); boltGeo.dispose();

    // ---- 4. Standard Sockets & Analytical Colliders ----
    addSocket('tabletop_center', consoleGroup, [0, -0.02 * S, L.consoleD * 0.5 + 0.02 * S], [-L.consoleTilt, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot', consoleGroup, [L.consoleW * 0.39, -0.01 * S, L.consoleD * 0.36], [-L.consoleTilt, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', deckOff, [0, L.deckThick * 0.5 + 0.014 * S, L.deckLen * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([baseGroup, deckOff], { name: 'col_treadmill_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(upperGroup, { name: 'col_treadmill_console', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}