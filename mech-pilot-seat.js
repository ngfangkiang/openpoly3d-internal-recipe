// Asset: mech_pilot_seat | Pack: office_tech | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'mech_pilot_seat',
    name: 'Mech Pilot Seat',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['pilot_seat', 'openable_drawer', 'articulated_harness', 'flight_controls'],
    sceneTags: ['mech', 'pilot', 'seat', 'cockpit', 'chair', 'scifi', 'workstation', 'office_tech', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_slate', options: ['vanguard_slate', 'titan_hazard', 'orbital_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.62, min: 0.54, max: 0.72, step: 0.06 },
        hasOverheadRig: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Pilot Rig', values: { colorway: 'vanguard_slate', accentColor: '', seatWidth: 0.62, hasOverheadRig: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Light Pod', values: { colorway: 'orbital_white', accentColor: '', seatWidth: 0.54, hasOverheadRig: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Heavy Titan Deployed', values: { colorway: 'titan_hazard', accentColor: '', seatWidth: 0.72, hasOverheadRig: true, openAmount: 0.75, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Night Sortie Active', values: { colorway: 'vanguard_slate', accentColor: '#00E5FF', seatWidth: 0.62, hasOverheadRig: true, openAmount: 0.5, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open-Top Ace Seat', values: { colorway: 'orbital_white', accentColor: '#FF9E2C', seatWidth: 0.66, hasOverheadRig: false, openAmount: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mech_control_console', 'pilot_helmet_stand', 'hangar_tool_cabinet', 'cockpit_hud_terminal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_slate', 'titan_hazard', 'orbital_white'], 'vanguard_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.54, 0.72, 0.62);
    const hasOverheadRig = options.hasOverheadRig !== undefined ? Boolean(options.hasOverheadRig) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasOverheadRig, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vanguard_slate: { armor: '#4B5564', frame: '#2A303A', chrome: '#B8C4D0', cushion: '#323842', rubber: '#22262D', trim: '#D97724', glow: '#00E5FF', glass: '#8FD3F4' },
        titan_hazard: { armor: '#D69B2B', frame: '#2E3238', chrome: '#BAC4CE', cushion: '#383430', rubber: '#1F2227', trim: '#C93B4B', glow: '#FF9E2C', glass: '#FFE08A' },
        orbital_white: { armor: '#DFE5EC', frame: '#363E4A', chrome: '#C6D2DE', cushion: '#2E3D52', rubber: '#262B33', trim: '#2F6FD6', glow: '#38F2FF', glass: '#9CE5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        seatW: seatWidth * S,
        seatY: 0.46 * S,
        baseW: seatWidth * 1.16 * S,
        baseD: 0.78 * S,
        baseH: 0.072 * S,
        panW: seatWidth * 1.04 * S,
        panH: 0.145 * S,
        panD: 0.56 * S,
        panCenterY: 0.345 * S,
        drawerW: seatWidth * 0.64 * S,
        drawerH: 0.095 * S,
        drawerD: 0.42 * S,
        drawerStroke: 0.26 * S,
        backW: seatWidth * 0.88 * S,
        backH: 0.68 * S,
        backD: 0.125 * S,
        backTilt: -0.16,
        headrestTopY: 1.32 * S,
        yokeHingeY: 1.09 * S,
        yokeHingeZ: -0.20 * S,
        yokeHalfW: seatWidth * 0.28 * S,
        armY: 0.65 * S,
        armHalfX: seatWidth * 0.58 * S,
        cageHalfX: seatWidth * 0.55 * S,
        cageTopY: 1.48 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matArmor = makeMat('mat_seat_armor', 'primary_surface', { color: pal.armor, roughness: 0.44, metalness: 0.14, hdrClearcoat: 0.25, microKind: 'panel_lines' });
    const matFrame = makeMat('mat_seat_frame', 'metal_hardware', { color: pal.frame, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal' });
    const matChrome = makeMat('mat_seat_chrome', 'metal_hardware', { color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92 });
    const matCushion = makeMat('mat_seat_cushion', 'cloth_accent', { color: pal.cushion, roughness: 0.80, metalness: 0.02, microKind: 'leather' });
    const matRubber = makeMat('mat_seat_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matTrim = makeMat('mat_seat_trim', 'secondary_trim', { color: pal.trim, roughness: 0.46, metalness: 0.08 });
    const matGlass = makeMat('mat_seat_glass', 'glass_clear', { color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false });
    const matGlow = makeMat('mat_seat_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matMfdDecal = makeCanvasDecal('mat_seat_mfd_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0A1520';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.beginPath();
        ctx.arc(w * 0.36, h * 0.54, h * 0.26, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.36, h * 0.24);
        ctx.lineTo(w * 0.36, h * 0.84);
        ctx.moveTo(w * 0.14, h * 0.54);
        ctx.lineTo(w * 0.58, h * 0.54);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        for (let i = 0; i < 4; i++) {
            ctx.fillRect(w * 0.64, h * (0.28 + i * 0.14), w * (0.24 - i * 0.03), h * 0.08);
        }
        ctx.font = 'bold 22px monospace';
        ctx.fillText('SYS OK 98%', 18, 34, w - 36);
    }, {
        width: 256, height: 192, transparent: false, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.20 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45, nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });

    const matRearStencil = makeCanvasDecal('mat_seat_rear_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#E6ECF2';
        ctx.fillRect(16, 16, w - 32, 10);
        ctx.fillRect(16, h - 26, w - 32, 10);
        ctx.font = 'bold 46px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('UNIT-04', w * 0.5, h * 0.50, w - 40);
        ctx.font = 'bold 20px monospace';
        ctx.fillStyle = pal.trim;
        ctx.fillText('PILOT EJECT SAFE', w * 0.5, h * 0.74, w - 40);
    }, { width: 256, height: 128, transparent: true, roughness: 0.55, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_seat_armor) matByName.mat_seat_armor.color.set(p.armor);
        if (matByName.mat_seat_frame) matByName.mat_seat_frame.color.set(p.frame);
        if (matByName.mat_seat_chrome) matByName.mat_seat_chrome.color.set(p.chrome);
        if (matByName.mat_seat_cushion) matByName.mat_seat_cushion.color.set(p.cushion);
        if (matByName.mat_seat_trim) matByName.mat_seat_trim.color.set(p.trim);
        if (matByName.mat_seat_glass) matByName.mat_seat_glass.color.set(p.glass);
        if (matByName.mat_seat_glow) {
            matByName.mat_seat_glow.color.set(g);
            setDayEmissive(matByName.mat_seat_glow, g, 0.32);
            setNightEmissive(matByName.mat_seat_glow, g, 1.55);
        }
        if (matByName.mat_seat_mfd_decal) {
            setDayEmissive(matByName.mat_seat_mfd_decal, g, 0.45);
            setNightEmissive(matByName.mat_seat_mfd_decal, g, 1.20);
        }
    });

    // 1. Heavy Anchored Pedestal Base & Suspension Column
    const basePlinth = markNamedPart(makeMesh('seat_base_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.022 * S, 2, L.smooth)), matFrame));
    basePlinth.position.set(0, L.baseH * 0.5, 0.02 * S);
    animGroup.add(basePlinth);

    const baseTopPlate = makeMesh('seat_base_deck_plate', makeRoundedBox(L.baseW * 0.84, 0.026 * S, L.baseD * 0.78, 0.012 * S, 2, L.smooth), matArmor);
    baseTopPlate.position.set(0, L.baseH + 0.008 * S, 0.0 * S);
    animGroup.add(baseTopPlate);

    const padGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.13 * S, 0.010 * S, 1, 2.4);
    const clampGeo = makeRoundedBox(0.065 * S, 0.042 * S, 0.075 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.baseW * 0.46);
            const fz = 0.02 * S + sz * (L.baseD * 0.43);
            const pad = makeMesh(`seat_anchor_pad_${tag}`, padGeo, matRubber);
            pad.position.set(fx, 0.014 * S, fz);
            const clampMesh = makeMesh(`seat_anchor_clamp_${tag}`, clampGeo, matChrome);
            clampMesh.position.set(fx * 0.94, L.baseH * 0.65, fz * 0.94);
            animGroup.add(pad, clampMesh);
        }
    }
    padGeo.dispose(); clampGeo.dispose();

    const rCol = 0.088 * S;
    const colGeo = makeLatheProfile([
        [0, 0], [rCol * 1.38, 0], [rCol * 1.32, 0.055 * S], [rCol * 0.92, 0.075 * S],
        [rCol * 0.92, 0.165 * S], [rCol * 1.10, 0.185 * S], [rCol * 0.76, 0.205 * S],
        [rCol * 0.76, 0.255 * S], [0, 0.255 * S]
    ], 14);
    const colMesh = markNamedPart(makeMesh('seat_hydraulic_column', colGeo, matFrame));
    colMesh.position.set(0, L.baseH - 0.01 * S, -0.04 * S);
    animGroup.add(colMesh);
    colGeo.dispose();

    const pistonRingGeo = makeLatheProfile([[0, 0], [rCol * 0.80, 0], [rCol * 0.80, 0.055 * S], [0, 0.055 * S]], 14);
    const pistonRing = makeMesh('seat_column_chrome_sleeve', pistonRingGeo, matChrome);
    pistonRing.position.set(0, L.baseH + 0.18 * S, -0.04 * S);
    animGroup.add(pistonRing);
    pistonRingGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`seat_shock_strut_${tag}`, [sgn * L.baseW * 0.30, L.baseH, -0.18 * S], [sgn * L.panW * 0.34, L.panCenterY - 0.02 * S, -0.12 * S], [0.024 * S, 0.018 * S], matChrome, { parent: animGroup, embed: 0.018 * S });
        makeStrutBetween(`seat_front_brace_${tag}`, [sgn * L.baseW * 0.26, L.baseH, 0.22 * S], [sgn * L.panW * 0.30, L.panCenterY - 0.04 * S, 0.16 * S], 0.020 * S, matFrame, { parent: animGroup, embed: 0.018 * S });
    }

    // Forward Footrest Deck & Twin Rudder Pedals
    const footDeck = markNamedPart(makeMesh('seat_footrest_deck', makeRoundedBox(L.seatW * 0.86, 0.036 * S, 0.20 * S, 0.010 * S, 2, L.smooth), matFrame));
    footDeck.position.set(0, 0.095 * S, 0.44 * S);
    footDeck.rotation.x = -0.34;
    animGroup.add(footDeck);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`seat_footrest_leg_${tag}`, [sgn * L.seatW * 0.30, 0.03 * S, 0.35 * S], [sgn * L.seatW * 0.30, 0.09 * S, 0.44 * S], 0.020 * S, matFrame, { parent: animGroup, embed: 0.018 * S });
        const pedal = makeMesh(`seat_rudder_pedal_${tag}`, makeRoundedBox(0.11 * S, 0.020 * S, 0.15 * S, 0.008 * S, 1, 2.5), matRubber);
        pedal.position.set(sgn * L.seatW * 0.24, 0.115 * S, 0.45 * S);
        pedal.rotation.x = -0.34;
        animGroup.add(pedal);
    }

    // 2. Seat Pan Chassis & Under-Seat Prismatic Avionics Drawer
    const panChassis = markNamedPart(makeMesh('seat_pan_chassis', bakeConvexEdgeHighlight(makeRoundedBox(L.panW, L.panH, L.panD, 0.024 * S, 2, L.smooth)), matArmor));
    panChassis.position.set(0, L.panCenterY, 0.02 * S);
    animGroup.add(panChassis);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideVent = makeMesh(`seat_pan_vent_${tag}`, makeRecessedPanel(0.034 * S, 0.082 * S, 0.30 * S, 0.014 * S, 0.018 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matFrame);
        sideVent.position.set(sgn * (L.panW * 0.5 + 0.004 * S), L.panCenterY, 0.01 * S);
        animGroup.add(sideVent);
    }

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_underseat_pivot', animGroup, [0, L.panCenterY - 0.008 * S, L.panD * 0.5 + 0.015 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', [0, 0, 0], [0, 0, openAmount * L.drawerStroke]);
    const drawerBox = markNamedPart(makeMesh('seat_drawer_tray', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.72, 0.005 * S, { upAxis: '+y' }), matFrame));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('seat_drawer_fascia', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.014 * S, 0.026 * S, 0.008 * S, 2, L.smooth)), matArmor);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerHandle = makeMesh('seat_drawer_handle', makeRoundedBox(0.14 * S, 0.020 * S, 0.028 * S, 0.006 * S, 1, 2.5), matChrome);
    drawerHandle.position.set(0, 0.004 * S, 0.028 * S);
    const drawerLed = makeMesh('seat_drawer_led', makeRoundedBox(0.055 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.4), matGlow, false);
    drawerLed.position.set(L.drawerW * 0.34, 0.026 * S, 0.022 * S);
    drawerOff.add(drawerBox, drawerFront, drawerHandle, drawerLed);

    // Ergonomic Seat Cushion & Thigh Bolsters (seat_point.y = 0.46 * S)
    const seatCushion = markNamedPart(makeMesh('seat_cushion_main', makeRoundedBox(L.seatW * 0.76, 0.088 * S, 0.46 * S, 0.036 * S, 3, 2.25), matCushion));
    seatCushion.position.set(0, L.seatY - 0.044 * S, 0.04 * S);
    const thighRoll = makeMesh('seat_front_thigh_roll', makeRoundedBox(L.seatW * 0.72, 0.072 * S, 0.11 * S, 0.030 * S, 2, 2.2), matCushion);
    thighRoll.position.set(0, L.seatY - 0.046 * S, 0.25 * S);
    animGroup.add(seatCushion, thighRoll);

    const bolsterGeo = makeRoundedBox(0.095 * S, 0.105 * S, 0.44 * S, 0.032 * S, 2, 2.25);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bolster = makeMesh(`seat_thigh_bolster_${tag}`, bolsterGeo, matCushion);
        bolster.position.set(sgn * (L.seatW * 0.41), L.seatY - 0.018 * S, 0.03 * S);
        bolster.rotation.z = sgn * 0.24;
        animGroup.add(bolster);
    }
    bolsterGeo.dispose();

    // 3. Contoured Armored Backrest, Cushions, Winged Headrest & Rear Hero Avionics
    const backGroup = markNamedPart(makeOffsetGroup(animGroup, 'seat_backrest_assembly', [L.backTilt, 0, 0], [0, L.seatY - 0.04 * S, -0.19 * S]));

    const backShell = markNamedPart(makeMesh('seat_back_armor_shell', bakeConvexEdgeHighlight(makeRoundedBox(L.backW, L.backH, L.backD, 0.032 * S, 2, L.smooth, 0.92)), matArmor));
    backShell.position.set(0, L.backH * 0.5, -0.02 * S);
    backGroup.add(backShell);

    const lumbarPad = makeMesh('seat_lumbar_cushion', makeRoundedBox(L.backW * 0.66, 0.24 * S, 0.088 * S, 0.032 * S, 2, 2.2), matCushion);
    lumbarPad.position.set(0, 0.18 * S, 0.048 * S);
    const upperPad = makeMesh('seat_thoracic_cushion', makeRoundedBox(L.backW * 0.64, 0.28 * S, 0.082 * S, 0.030 * S, 2, 2.2), matCushion);
    upperPad.position.set(0, 0.47 * S, 0.044 * S);
    backGroup.add(lumbarPad, upperPad);

    const torsoWingGeo = makeRoundedBox(0.095 * S, 0.44 * S, 0.145 * S, 0.028 * S, 2, 2.3);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wing = makeMesh(`seat_torso_bolster_${tag}`, torsoWingGeo, matCushion);
        wing.position.set(sgn * (L.backW * 0.41), 0.34 * S, 0.052 * S);
        wing.rotation.y = -sgn * 0.34;
        const shoulderTrim = makeMesh(`seat_shoulder_stripe_${tag}`, makeRoundedBox(0.055 * S, 0.15 * S, 0.028 * S, 0.008 * S, 1, 2.4), matTrim);
        shoulderTrim.position.set(sgn * (L.backW * 0.44), 0.54 * S, 0.040 * S);
        backGroup.add(wing, shoulderTrim);
    }
    torsoWingGeo.dispose();

    // Winged Headrest with Side Comm Speakers
    const neckBridge = makeMesh('seat_headrest_neck', makeRoundedBox(0.18 * S, 0.11 * S, 0.085 * S, 0.016 * S, 2, 2.5), matFrame);
    neckBridge.position.set(0, L.backH + 0.02 * S, -0.01 * S);
    const headShell = markNamedPart(makeMesh('seat_headrest_shell', bakeConvexEdgeHighlight(makeRoundedBox(L.backW * 0.58, 0.22 * S, 0.12 * S, 0.032 * S, 2, L.smooth)), matArmor));
    headShell.position.set(0, L.backH + 0.15 * S, 0.005 * S);
    const headPad = makeMesh('seat_headrest_cushion', makeRoundedBox(L.backW * 0.48, 0.17 * S, 0.072 * S, 0.026 * S, 2, 2.2), matCushion);
    headPad.position.set(0, L.backH + 0.15 * S, 0.056 * S);
    backGroup.add(neckBridge, headShell, headPad);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const earWing = makeMesh(`seat_headrest_wing_${tag}`, makeRoundedBox(0.055 * S, 0.16 * S, 0.13 * S, 0.016 * S, 2, 2.4), matFrame);
        earWing.position.set(sgn * (L.backW * 0.31), L.backH + 0.14 * S, 0.045 * S);
        earWing.rotation.y = -sgn * 0.32;
        backGroup.add(earWing);
    }

    // Rear (-Z) Hero Detailing: Dorsal Spine, Recessed Avionics Bay, Louvers, Twin Dampers & Coolant Hoses
    const rearSpine = markNamedPart(makeMesh('seat_rear_dorsal_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, L.backH + 0.14 * S, 0.088 * S, 0.022 * S, 2, L.smooth)), matFrame));
    rearSpine.position.set(0, L.backH * 0.5 + 0.04 * S, -L.backD * 0.5 - 0.044 * S);
    backGroup.add(rearSpine);

    const rearBay = markNamedPart(makeMesh('seat_rear_avionics_bay', makeRecessedPanel(L.backW * 0.68, 0.28 * S, 0.052 * S, 0.026 * S, 0.026 * S, 0.008 * S, { face: '-z' }), matArmor));
    rearBay.position.set(0, 0.30 * S, -L.backD * 0.5 - 0.036 * S);
    backGroup.add(rearBay);

    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`seat_rear_louver_${i + 1}`, makeRoundedBox(L.backW * 0.52, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.5), matFrame);
        louver.position.set(0, (0.21 + i * 0.052) * S, -L.backD * 0.5 - 0.052 * S);
        louver.rotation.x = 0.36;
        backGroup.add(louver);
    }

    const rearPlate = makeMesh('seat_rear_id_plate', makeRoundedBox(L.backW * 0.56, 0.11 * S, 0.026 * S, 0.008 * S, 1, 2.5), matFrame);
    rearPlate.position.set(0, 0.56 * S, -L.backD * 0.5 - 0.042 * S);
    backGroup.add(rearPlate);
    mountSurfaceDecal('seat_rear_stencil_decal', rearPlate, matRearStencil, [L.backW * 0.50, 0.095 * S], { face: '-z', surfaceOffset: 0.0045 * S });

    const rPipe = 0.016 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hoseGeo = makeTaperedTube([
            [sgn * 0.10 * S, 0.50 * S, -L.backD * 0.5 - 0.045 * S],
            [sgn * 0.18 * S, 0.32 * S, -L.backD * 0.5 - 0.095 * S],
            [sgn * 0.14 * S, 0.08 * S, -L.backD * 0.5 - 0.065 * S],
            [sgn * 0.11 * S, -0.06 * S, -0.02 * S]
        ], rPipe, 14, 8);
        const hose = makeMesh(`seat_rear_coolant_hose_${tag}`, hoseGeo, matRubber);
        backGroup.add(hose);
        hoseGeo.dispose();
    }

    // 4. Hinged Shoulder Safety Restraint Yoke (lid_pivot at upper-rear rim Z <= baseCenter.z)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.yokeHingeY, L.yokeHingeZ], {
        role: 'harness_yoke', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-65, 0] }, defaultOpenRatio: openAmount
    }));
    const yokeOff = makeOffsetGroup(lidPivot, 'yoke_open_offset', [-openAmount * 1.05, 0, 0]);

    const yokeHub = makeMesh('seat_yoke_hinge_hub', makeRoundedBox(L.yokeHalfW * 2.15, 0.068 * S, 0.072 * S, 0.020 * S, 2, L.smooth), matFrame);
    yokeHub.position.set(0, 0, 0);
    yokeOff.add(yokeHub);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armGeo = makeTaperedTube([
            [sgn * L.yokeHalfW, 0, 0],
            [sgn * L.yokeHalfW, 0.045 * S, 0.15 * S],
            [sgn * (L.yokeHalfW * 0.88), -0.065 * S, 0.27 * S],
            [sgn * (L.yokeHalfW * 0.72), -0.22 * S, 0.30 * S]
        ], [0.026 * S, 0.028 * S, 0.026 * S, 0.022 * S], 14, 10);
        const armMesh = markNamedPart(makeMesh(`seat_harness_arm_${tag}`, armGeo, matTrim));
        const chestPad = makeMesh(`seat_harness_pad_${tag}`, makeRoundedBox(0.074 * S, 0.15 * S, 0.048 * S, 0.018 * S, 2, 2.2), matRubber);
        chestPad.position.set(sgn * (L.yokeHalfW * 0.75), -0.17 * S, 0.29 * S);
        chestPad.rotation.x = 0.22;
        yokeOff.add(armMesh, chestPad);
        armGeo.dispose();
    }
    const yokeLatch = makeMesh('seat_harness_crossbar', makeRoundedBox(L.yokeHalfW * 1.50, 0.036 * S, 0.038 * S, 0.012 * S, 2, 2.4), matChrome);
    yokeLatch.position.set(0, -0.21 * S, 0.305 * S);
    yokeOff.add(yokeLatch);

    // 5. Left & Right Armrest Control Pods (Throttle Lever + HOTAS Stick + Glowing MFD)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ax = sgn * L.armHalfX;
        makeStrutBetween(`seat_arm_bracket_r_${tag}`, [sgn * (L.panW * 0.45), L.panCenterY + 0.02 * S, -0.10 * S], [ax, L.armY - 0.03 * S, -0.08 * S], 0.024 * S, matFrame, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`seat_arm_bracket_f_${tag}`, [sgn * (L.panW * 0.45), L.panCenterY + 0.02 * S, 0.14 * S], [ax, L.armY - 0.03 * S, 0.12 * S], 0.022 * S, matFrame, { parent: animGroup, embed: 0.02 * S });

        const podBase = markNamedPart(makeMesh(`seat_armrest_pod_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.068 * S, 0.48 * S, 0.018 * S, 2, L.smooth)), matArmor));
        podBase.position.set(ax, L.armY, 0.06 * S);
        const elbowPad = makeMesh(`seat_elbow_pad_${tag}`, makeRoundedBox(0.115 * S, 0.036 * S, 0.24 * S, 0.014 * S, 2, 2.2), matCushion);
        elbowPad.position.set(ax, L.armY + 0.044 * S, -0.04 * S);
        animGroup.add(podBase, elbowPad);
    }

    // Left Armrest: Articulated Throttle Quadrant (lever_pivot)
    const lx = L.armHalfX;
    const throttleTrack = makeMesh('seat_throttle_track', makeRecessedPanel(0.11 * S, 0.038 * S, 0.16 * S, 0.016 * S, 0.024 * S, 0.005 * S, { upAxis: '+y' }), matFrame);
    throttleTrack.position.set(lx, L.armY + 0.038 * S, 0.19 * S);
    animGroup.add(throttleTrack);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [lx, L.armY + 0.038 * S, 0.19 * S], {
        role: 'throttle_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-30, 15] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', [-openAmount * 0.48, 0, 0]);
    const leverStem = makeMesh('seat_throttle_stem', makeRoundedBox(0.024 * S, 0.11 * S, 0.028 * S, 0.006 * S, 1, 2.5), matChrome);
    leverStem.position.set(0, 0.055 * S, 0);
    const leverGrip = markNamedPart(makeMesh('seat_throttle_grip', bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.042 * S, 0.054 * S, 0.014 * S, 2, 2.3)), matRubber));
    leverGrip.position.set(0, 0.115 * S, 0.01 * S);
    const leverTip = makeMesh('seat_throttle_led', makeRoundedBox(0.038 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.4), matGlow, false);
    leverTip.position.set(0, 0.136 * S, 0.022 * S);
    leverOff.add(leverStem, leverGrip, leverTip);

    // Right Armrest: HOTAS Flight Stick + Angled Telemetry MFD Screen
    const rx = -L.armHalfX;
    const rStick = 0.036 * S;
    const bootGeo = makeLatheProfile([[0, 0], [rStick * 1.25, 0], [rStick * 0.92, 0.042 * S], [rStick * 0.56, 0.068 * S], [0, 0.068 * S]], 10);
    const stickBoot = makeMesh('seat_hotas_boot', bootGeo, matRubber);
    stickBoot.position.set(rx, L.armY + 0.030 * S, 0.22 * S);
    animGroup.add(stickBoot);
    bootGeo.dispose();

    const stickGrip = markNamedPart(makeMesh('seat_hotas_grip', bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.155 * S, 0.052 * S, 0.016 * S, 2, 2.3)), matRubber));
    stickGrip.position.set(rx, L.armY + 0.145 * S, 0.215 * S);
    stickGrip.rotation.x = 0.14;
    const stickHead = makeMesh('seat_hotas_head', makeRoundedBox(0.056 * S, 0.046 * S, 0.062 * S, 0.014 * S, 2, 2.4), matFrame);
    stickHead.position.set(rx, L.armY + 0.215 * S, 0.228 * S);
    const stickTrigger = makeMesh('seat_hotas_trigger', makeRoundedBox(0.016 * S, 0.036 * S, 0.024 * S, 0.005 * S, 1, 2.4), matTrim);
    stickTrigger.position.set(rx, L.armY + 0.175 * S, 0.248 * S);
    animGroup.add(stickGrip, stickHead, stickTrigger);

    const mfdBezel = markNamedPart(makeMesh('seat_arm_mfd_bezel', makeRoundedBox(0.14 * S, 0.105 * S, 0.026 * S, 0.008 * S, 2, 2.5), matFrame));
    mfdBezel.position.set(rx + 0.02 * S, L.armY + 0.095 * S, 0.095 * S);
    mfdBezel.rotation.set(-0.55, 0.38, 0);
    animGroup.add(mfdBezel);
    mountSurfaceDecal('seat_arm_mfd_screen', mfdBezel, matMfdDecal, [0.118 * S, 0.084 * S], { face: '+z', surfaceOffset: 0.0045 * S });

    // 6. Optional Overhead Armored Roll-Cage, Tactical HUD Visor & Asymmetric Comms Antenna
    if (hasOverheadRig) {
        const rCage = 0.024 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const barGeo = makeTaperedTube([
                [sgn * (L.backW * 0.44), 0.72 * S, -0.25 * S],
                [sgn * L.cageHalfX, 1.08 * S, -0.26 * S],
                [sgn * (L.cageHalfX * 0.92), L.cageTopY, -0.14 * S],
                [sgn * (L.cageHalfX * 0.74), L.cageTopY - 0.02 * S, 0.16 * S]
            ], [rCage * 1.15, rCage, rCage, rCage * 0.92], 18, 10);
            const barMesh = markNamedPart(makeMesh(`seat_rollcage_bar_${tag}`, barGeo, matFrame));
            animGroup.add(barMesh);
            barGeo.dispose();
        }
        const topBridge = markNamedPart(makeMesh('seat_overhead_bridge', bakeConvexEdgeHighlight(makeRoundedBox(L.cageHalfX * 1.62, 0.068 * S, 0.16 * S, 0.018 * S, 2, L.smooth)), matArmor));
        topBridge.position.set(0, L.cageTopY - 0.01 * S, 0.12 * S);
        const hudVisor = markNamedPart(makeMesh('seat_hud_combiner_glass', makeRoundedBox(L.cageHalfX * 1.18, 0.13 * S, 0.012 * S, 0.005 * S, 1, 2.5), matGlass, false));
        hudVisor.position.set(0, L.cageTopY - 0.095 * S, 0.18 * S);
        hudVisor.rotation.x = 0.26;
        animGroup.add(topBridge, hudVisor);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const beacon = makeMesh(`seat_overhead_beacon_${tag}`, makeRoundedBox(0.065 * S, 0.020 * S, 0.028 * S, 0.006 * S, 1, 2.4), matGlow, false);
            beacon.position.set(sgn * (L.cageHalfX * 0.56), L.cageTopY - 0.01 * S, 0.20 * S);
            animGroup.add(beacon);
        }

        // Macro Asymmetric Hero Accent: Right-Side Tactical Comms Antenna & Pod
        const commPod = makeMesh('seat_comms_pod_r', makeRoundedBox(0.068 * S, 0.12 * S, 0.092 * S, 0.016 * S, 2, 2.4), matTrim);
        commPod.position.set(-L.cageHalfX - 0.015 * S, 1.24 * S, -0.22 * S);
        const whipGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.006 * S, 0.34 * S], [0, 0.34 * S]], 8);
        const commWhip = markNamedPart(makeMesh('seat_comms_antenna_r', whipGeo, matChrome));
        commWhip.position.set(-L.cageHalfX - 0.02 * S, 1.29 * S, -0.22 * S);
        commWhip.rotation.x = -0.18;
        animGroup.add(commPod, commWhip);
        whipGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatY, 0.03 * S], [0, 0, 0], { accepts: ['character_driver', 'character_rider'] });
    addSocket('interior_socket', drawerOff, [0, -0.012 * S, -L.drawerD * 0.42], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, hasOverheadRig ? L.cageTopY + 0.03 * S : L.headrestTopY, -0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([basePlinth, panChassis, footDeck], { name: 'col_seat_lower', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([backShell, headShell], { name: 'col_seat_backrest', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}