// Asset: zero_gravity_sleeping_bag | Pack: interior | OpenPoly3D V1.0 Recipe
// Vertical orbital crew sleep berth with quilted restraint cocoon, split-zipper flaps & stowage drawer
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot, drawer_stow_pivot) | Alignment: bottom-only

export const meta = {
    id: 'zero_gravity_sleeping_bag',
    name: 'Zero Gravity Sleeping Bag',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['sleep_berth', 'openable_flaps', 'sliding_drawer', 'telemetry_console'],
    sceneTags: ['space', 'orbital', 'sleeping_bag', 'bed', 'crew_quarters', 'sci_fi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'mission_navy', 'lunar_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        berthWidth: { type: 'number', group: 'proportion', default: 0.90, min: 0.78, max: 1.06, step: 0.04 },
        hasTelemetryPod: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital White Berth', values: { colorway: 'orbital_white', accentColor: '', berthWidth: 0.90, hasTelemetryPod: true, openAmount: 0.25, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Crew Pod', values: { colorway: 'mission_navy', accentColor: '', berthWidth: 0.78, hasTelemetryPod: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Open Mission Berth', values: { colorway: 'lunar_amber', accentColor: '', berthWidth: 1.06, hasTelemetryPod: true, openAmount: 0.85, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Orbit Sleep Cycle', values: { colorway: 'mission_navy', accentColor: '#00E5FF', berthWidth: 0.94, hasTelemetryPod: true, openAmount: 0.50, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Sleeper Frame', values: { colorway: 'orbital_white', accentColor: '#FF9E2C', berthWidth: 0.98, hasTelemetryPod: false, openAmount: 0.35, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['orbital_hydration_station', 'zero_g_crew_locker', 'space_station_workstation', 'astronaut_sleep_mask_kit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'mission_navy', 'lunar_amber'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const berthWidth = clamp(options.berthWidth, 0.78, 1.06, 0.90);
    const hasTelemetryPod = options.hasTelemetryPod !== undefined ? Boolean(options.hasTelemetryPod) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, berthWidth, hasTelemetryPod, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { bag: '#E6ECF2', liner: '#3A5878', strap: '#2E343E', frame: '#B8C4D0', hardware: '#D4A24C', dark: '#3A414A', glow: '#00E5FF' },
        mission_navy: { bag: '#2F527A', liner: '#D9E4F0', strap: '#262B33', frame: '#8E9BAA', hardware: '#E2B45A', dark: '#2E333B', glow: '#00E5FF' },
        lunar_amber: { bag: '#D98C3A', liner: '#FFF4E0', strap: '#3A322C', frame: '#AEB8C4', hardware: '#C94A38', dark: '#383D46', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: berthWidth * S,
        plinthH: 0.22 * S,
        plinthD: 0.50 * S,
        postW: 0.068 * S,
        postH: 1.72 * S,
        postX: (berthWidth * 0.5 - 0.055) * S,
        postZ: -0.10 * S,
        headerY: (0.22 + 1.72) * S,
        totalH: (0.22 + 1.72 + 0.07) * S,
        bagW: (berthWidth - 0.22) * S,
        bagH: 1.42 * S,
        bagD: 0.23 * S,
        bagCenterY: (0.22 + 0.14 + 0.71) * S,
        bagCenterZ: 0.02 * S,
        flapW: ((berthWidth - 0.22) * 0.44 - 0.008) * S,
        flapH: 1.02 * S,
        flapThick: 0.044 * S,
        flapCenterY: (0.22 + 0.14 + 0.53) * S,
        flapHingeZ: (0.02 + 0.115 + 0.010) * S,
        drawerW: (berthWidth - 0.16) * S,
        drawerH: 0.135 * S,
        drawerD: 0.36 * S,
        drawerStroke: 0.26 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matBag = makeMat('mat_bag_primary', 'primary_surface', {
        color: pal.bag, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matLiner = makeMat('mat_bag_liner', 'cloth_accent', {
        color: pal.liner, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matStrap = makeMat('mat_restraint_strap', 'secondary_trim', {
        color: pal.strap, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matFrame = makeMat('mat_gantry_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matHardware = makeMat('mat_carabiner_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matDark = makeMat('mat_console_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.56, metalness: 0.10, microKind: 'panel_lines'
    });
    const matGlass = makeMat('mat_console_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.32, depthWrite: false
    });
    const matGlow = makeMat('mat_sleep_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matTelemetryDecal = makeCanvasDecal('mat_telemetry_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0D1824';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 6;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('ZERO-G SLEEP POD', 32, 68, w - 64);
        ctx.fillStyle = '#7CE8FF';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('O2: 99.4%   CO2: 0.04%', 32, 130, w - 64);
        ctx.fillText('HR: 58 BPM  TEMP: 20.5C', 32, 178, w - 64);
        ctx.fillStyle = '#18344A';
        ctx.fillRect(32, 212, w - 64, 96);
        ctx.strokeStyle = '#38F2C6';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(44, 268);
        ctx.lineTo(118, 268);
        ctx.lineTo(146, 228);
        ctx.lineTo(176, 294);
        ctx.lineTo(208, 256);
        ctx.lineTo(310, 256);
        ctx.lineTo(338, 232);
        ctx.lineTo(368, 288);
        ctx.lineTo(400, 262);
        ctx.lineTo(w - 44, 262);
        ctx.stroke();
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('TETHER LOCK: ENGAGED', 32, 376, w - 64);
        ctx.fillStyle = '#A8C6DC';
        ctx.font = '24px monospace';
        ctx.fillText('ORBIT CYCLE 04 // QUIET', 32, 434, w - 64);
    }, {
        width: 512, height: 512, transparent: false, roughness: 0.22, metalness: 0.05,
        dayEmissive: '#10384A', dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bag_primary) matByName.mat_bag_primary.color.set(p.bag);
        if (matByName.mat_bag_liner) matByName.mat_bag_liner.color.set(p.liner);
        if (matByName.mat_restraint_strap) matByName.mat_restraint_strap.color.set(p.strap);
        if (matByName.mat_gantry_frame) matByName.mat_gantry_frame.color.set(p.frame);
        if (matByName.mat_carabiner_hardware) matByName.mat_carabiner_hardware.color.set(p.hardware);
        if (matByName.mat_console_dark) matByName.mat_console_dark.color.set(p.dark);
        if (matByName.mat_sleep_glow) {
            matByName.mat_sleep_glow.color.set(g);
            setDayEmissive(matByName.mat_sleep_glow, g, 0.28);
            setNightEmissive(matByName.mat_sleep_glow, g, 1.45);
        }
        if (matByName.mat_telemetry_screen) {
            setDayEmissive(matByName.mat_telemetry_screen, '#10384A', 0.35);
            setNightEmissive(matByName.mat_telemetry_screen, g, 0.95);
        }
    });

    // 1. Deck Plinth & Sliding Stowage Bay
    const plinth = markNamedPart(makeMesh('berth_deck_plinth', makeRecessedPanel(
        L.plinthW, L.plinthH, L.plinthD, 0.042 * S, L.plinthD * 0.78, 0.014 * S, { upAxis: '+z' }
    ), matFrame));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const deckPad = makeMesh('berth_deck_pad', makeRoundedBox(L.plinthW - 0.08 * S, 0.014 * S, L.plinthD - 0.08 * S, 0.006 * S, 2, 2.5), matStrap);
    deckPad.position.set(0, L.plinthH + 0.005 * S, 0);
    animGroup.add(deckPad);

    const footGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.032 * S, 0.018 * S], [0, 0.018 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`berth_deck_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
            foot.position.set(sx * (L.plinthW * 0.5 - 0.07 * S), 0, sz * (L.plinthD * 0.5 - 0.07 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_stow_pivot', animGroup, [0, L.plinthH * 0.50, L.plinthD * 0.5 - 0.03 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_stow_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('berth_stow_drawer_box', makeRecessedPanel(
        L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.74, 0.006 * S, { upAxis: '+y' }
    ), matDark));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('berth_stow_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(
        L.drawerW + 0.014 * S, L.drawerH + 0.010 * S, 0.026 * S, 0.008 * S, 2, 2.5
    )), matFrame);
    drawerFront.position.set(0, 0, 0.010 * S);
    const drawerHandle = makeMesh('berth_stow_drawer_handle', bakeConvexEdgeHighlight(makeRoundedBox(
        0.16 * S, 0.022 * S, 0.026 * S, 0.007 * S, 2, 2.5
    )), matHardware);
    drawerHandle.position.set(0, 0, 0.030 * S);
    drawerOff.add(drawerBox, drawerFront, drawerHandle);

    // 2. Vertical Orbital Restraint Gantry Frame & Rear Service Bulkhead
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const post = markNamedPart(makeMesh(`gantry_post_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(
            L.postW, L.postH, 0.072 * S, 0.018 * S, 2, 2.5
        )), matFrame));
        post.position.set(sgn * L.postX, L.plinthH + L.postH * 0.5 - 0.015 * S, L.postZ);
        animGroup.add(post);

        const baseCollar = makeMesh(`gantry_collar_${tag}`, makeRoundedBox(0.096 * S, 0.055 * S, 0.102 * S, 0.014 * S, 2, 2.5), matDark);
        baseCollar.position.set(sgn * L.postX, L.plinthH + 0.024 * S, L.postZ);
        animGroup.add(baseCollar);
    }

    const headerBar = markNamedPart(makeMesh('gantry_header_arch', bakeConvexEdgeHighlight(makeRoundedBox(
        L.plinthW + 0.02 * S, 0.088 * S, 0.115 * S, 0.022 * S, 2, 2.45
    )), matFrame));
    headerBar.position.set(0, L.headerY, L.postZ + 0.01 * S);
    animGroup.add(headerBar);

    // Top astronaut grab handles (top-down & front silhouette polish)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hx = sgn * (L.plinthW * 0.26);
        const grabGeo = makeTaperedTube([
            [hx - 0.07 * S, L.headerY + 0.03 * S, L.postZ + 0.01 * S],
            [hx - 0.06 * S, L.headerY + 0.085 * S, L.postZ + 0.01 * S],
            [hx + 0.06 * S, L.headerY + 0.085 * S, L.postZ + 0.01 * S],
            [hx + 0.07 * S, L.headerY + 0.03 * S, L.postZ + 0.01 * S]
        ], 0.012 * S, 12, 8);
        const grab = makeMesh(`gantry_grab_handle_${tag}`, grabGeo, matHardware);
        animGroup.add(grab);
        grabGeo.dispose();
    }

    // Rear bulkhead panel with recessed vent bay, cooling louvers & umbilical hoses (Back 3/4 detail)
    const bulkheadW = L.plinthW - 0.14 * S;
    const bulkheadH = L.postH - 0.14 * S;
    const bulkhead = markNamedPart(makeMesh('berth_rear_bulkhead', makeRecessedPanel(
        bulkheadW, bulkheadH, 0.064 * S, 0.048 * S, 0.028 * S, 0.010 * S, { upAxis: '-z' }
    ), matDark));
    bulkhead.position.set(0, L.plinthH + bulkheadH * 0.5 + 0.04 * S, L.postZ - 0.016 * S);
    animGroup.add(bulkhead);

    const louverGeo = makeRoundedBox(bulkheadW - 0.14 * S, 0.022 * S, 0.020 * S, 0.005 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`rear_vent_louver_${i + 1}`, louverGeo, matFrame);
        slat.position.set(0, L.headerY - 0.22 * S - i * 0.052 * S, L.postZ - 0.036 * S);
        slat.rotation.x = 0.28;
        animGroup.add(slat);
    }
    louverGeo.dispose();

    const manifoldBox = makeMesh('rear_thermal_manifold', bakeConvexEdgeHighlight(makeRoundedBox(
        0.26 * S, 0.18 * S, 0.075 * S, 0.014 * S, 2, 2.5
    )), matFrame);
    manifoldBox.position.set(0, L.plinthH + 0.18 * S, L.postZ - 0.056 * S);
    animGroup.add(manifoldBox);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hoseGeo = makeTaperedTube([
            [sgn * 0.075 * S, L.plinthH + 0.24 * S, L.postZ - 0.068 * S],
            [sgn * (bulkheadW * 0.30), L.plinthH + 0.56 * S, L.postZ - 0.088 * S],
            [sgn * (bulkheadW * 0.28), L.headerY - 0.42 * S, L.postZ - 0.078 * S],
            [sgn * 0.12 * S, L.headerY - 0.12 * S, L.postZ - 0.052 * S]
        ], 0.018 * S, 14, 8);
        const hose = makeMesh(`rear_umbilical_hose_${tag}`, hoseGeo, matStrap);
        animGroup.add(hose);
        hoseGeo.dispose();
    }

    // 3. Quilted Zero-G Sleeping Bag Cocoon (Recessed Interior Cavity + Baffles + Headrest)
    const bagShell = markNamedPart(makeMesh('sleeping_bag_cavity', makeRecessedPanel(
        L.bagW, L.bagH, L.bagD, 0.064 * S, L.bagD * 0.64, 0.028 * S, { upAxis: '+z' }
    ), matBag));
    bagShell.position.set(0, L.bagCenterY, L.bagCenterZ);
    animGroup.add(bagShell);

    const bagLinerBack = makeMesh('sleeping_bag_liner_back', makeRoundedBox(
        L.bagW - 0.135 * S, L.bagH - 0.135 * S, 0.032 * S, 0.012 * S, 2, L.smooth
    ), matLiner);
    bagLinerBack.position.set(0, L.bagCenterY, L.bagCenterZ - L.bagD * 0.5 + 0.086 * S);
    animGroup.add(bagLinerBack);

    // Internal waist restraint strap inside the sleeping cavity
    const innerBelt = makeMesh('sleeping_bag_inner_belt', makeRoundedBox(
        L.bagW - 0.145 * S, 0.058 * S, 0.018 * S, 0.006 * S, 1, 2.5
    ), matStrap);
    innerBelt.position.set(0, L.bagCenterY - 0.08 * S, L.bagCenterZ - L.bagD * 0.5 + 0.106 * S);
    const innerBuckle = makeMesh('sleeping_bag_inner_buckle', bakeConvexEdgeHighlight(makeRoundedBox(
        0.068 * S, 0.068 * S, 0.024 * S, 0.008 * S, 2, 2.5
    )), matHardware);
    innerBuckle.position.set(0, L.bagCenterY - 0.08 * S, L.bagCenterZ - L.bagD * 0.5 + 0.114 * S);
    animGroup.add(innerBelt, innerBuckle);

    // Sculpted headrest pillow & top padded hood bolster
    const pillow = markNamedPart(makeMesh('sleeping_bag_pillow', makeRoundedBox(
        L.bagW * 0.62, 0.20 * S, 0.095 * S, 0.042 * S, 3, 2.25
    ), matLiner));
    pillow.position.set(0, L.bagCenterY + L.bagH * 0.5 - 0.17 * S, L.bagCenterZ - 0.012 * S);
    animGroup.add(pillow);

    const headStrap = makeMesh('sleeping_bag_head_strap', makeRoundedBox(
        L.bagW * 0.66, 0.034 * S, 0.016 * S, 0.005 * S, 1, 2.5
    ), matStrap);
    headStrap.position.set(0, L.bagCenterY + L.bagH * 0.5 - 0.17 * S, L.bagCenterZ + 0.038 * S);
    animGroup.add(headStrap);

    const hoodArchGeo = makeTaperedTube([
        [-L.bagW * 0.44, L.bagCenterY + L.bagH * 0.5 - 0.18 * S, L.bagCenterZ + 0.04 * S],
        [-L.bagW * 0.36, L.bagCenterY + L.bagH * 0.5 + 0.02 * S, L.bagCenterZ + 0.05 * S],
        [0, L.bagCenterY + L.bagH * 0.5 + 0.06 * S, L.bagCenterZ + 0.05 * S],
        [L.bagW * 0.36, L.bagCenterY + L.bagH * 0.5 + 0.02 * S, L.bagCenterZ + 0.05 * S],
        [L.bagW * 0.44, L.bagCenterY + L.bagH * 0.5 - 0.18 * S, L.bagCenterZ + 0.04 * S]
    ], [0.038 * S, 0.048 * S, 0.052 * S, 0.048 * S, 0.038 * S], 16, 10);
    const hoodArch = markNamedPart(makeMesh('sleeping_bag_hood_bolster', hoodArchGeo, matBag));
    animGroup.add(hoodArch);
    hoodArchGeo.dispose();

    // Side arm-port cuffs (signature ISS zero-G sleeping bag feature)
    const cuffGeo = makeRoundedBox(0.036 * S, 0.17 * S, 0.11 * S, 0.014 * S, 2, 2.4);
    for (const sgn of [-1, 1]) {
        const cuff = makeMesh(`sleeping_bag_armport_${sgn > 0 ? 'l' : 'r'}`, cuffGeo, matStrap);
        cuff.position.set(sgn * (L.bagW * 0.5 + 0.006 * S), L.bagCenterY + 0.24 * S, L.bagCenterZ + 0.015 * S);
        animGroup.add(cuff);
    }
    cuffGeo.dispose();

    // 4. Articulated Twin Split-Zipper Entry Flaps (door_l_pivot & door_r_pivot)
    const flapMaxOpenRad = Math.PI * 0.46;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeX = sgn * (L.bagW * 0.44);
        const flapPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, L.flapCenterY, L.flapHingeZ], {
            role: 'entry_flap', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: sgn > 0 ? { y: [0, 95] } : { y: [-95, 0] },
            defaultOpenRatio: openAmount
        }));
        const flapOff = makeOffsetGroup(flapPivot, `door_${tag}_open_offset`, {
            rot: [0, sgn * openAmount * flapMaxOpenRad, 0]
        });

        const flapCenterX = -sgn * (L.flapW * 0.5);
        const flapPanel = markNamedPart(makeMesh(`sleeping_flap_${tag}`, makeRoundedBox(
            L.flapW, L.flapH, L.flapThick, 0.018 * S, 2, 2.3
        ), matBag));
        flapPanel.position.set(flapCenterX, 0, 0);
        flapOff.add(flapPanel);

        // Quilted horizontal baffle bolsters on the outer face of each flap
        const baffleGeo = makeRoundedBox(L.flapW - 0.032 * S, 0.082 * S, 0.020 * S, 0.010 * S, 2, 2.2);
        for (let b = 0; b < 5; b++) {
            const by = -L.flapH * 0.38 + b * (L.flapH * 0.19);
            const baffle = makeMesh(`flap_baffle_${tag}_${b + 1}`, baffleGeo, matBag);
            baffle.position.set(flapCenterX, by, L.flapThick * 0.5 + 0.004 * S);
            flapOff.add(baffle);
        }
        baffleGeo.dispose();

        // Center zipper track & pull tab along the inner seam
        const seamX = -sgn * (L.flapW - 0.008 * S);
        const zipTrack = makeMesh(`flap_zipper_track_${tag}`, makeRoundedBox(0.016 * S, L.flapH - 0.04 * S, 0.014 * S, 0.004 * S, 1, 2.5), matStrap);
        zipTrack.position.set(seamX, 0, L.flapThick * 0.5 + 0.008 * S);
        const zipPull = makeMesh(`flap_zipper_pull_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.052 * S, 0.018 * S, 0.006 * S, 1, 2.5)), matHardware);
        zipPull.position.set(seamX, L.flapH * 0.34, L.flapThick * 0.5 + 0.020 * S);
        flapOff.add(zipTrack, zipPull);
    }

    // 5. Four Corner Zero-G Tether Straps & Carabiners (Connecting Cocoon to Gantry Posts)
    const tetherHeights = [L.bagCenterY + L.bagH * 0.36, L.bagCenterY - L.bagH * 0.36];
    const carabinerGeo = makeRoundedBox(0.030 * S, 0.054 * S, 0.026 * S, 0.010 * S, 2, 2.4);
    for (const [ti, ty] of tetherHeights.entries()) {
        const tierTag = ti === 0 ? 'top' : 'bot';
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const pBag = [sgn * (L.bagW * 0.46), ty, L.bagCenterZ - 0.02 * S];
            const pPost = [sgn * L.postX, ty + (ti === 0 ? 0.06 * S : -0.05 * S), L.postZ + 0.01 * S];
            makeStrutBetween(`tether_strap_${tierTag}_${sideTag}`, pBag, pPost, 0.014 * S, matStrap, {
                parent: animGroup, embed: 0.015 * S
            });
            const clip = makeMesh(`tether_carabiner_${tierTag}_${sideTag}`, carabinerGeo, matHardware);
            clip.position.set((pBag[0] + pPost[0]) * 0.5, (pBag[1] + pPost[1]) * 0.5, (pBag[2] + pPost[2]) * 0.5);
            animGroup.add(clip);
        }
    }
    carabinerGeo.dispose();

    // 6. Optional Orbital Telemetry Console, Crew Reading Lamp & Side Utility Pouch (Hero Asymmetry)
    if (hasTelemetryPod) {
        const podX = L.postX + 0.035 * S;
        const podY = L.bagCenterY + 0.34 * S;
        const podZ = L.postZ + 0.09 * S;

        makeStrutBetween('telemetry_mount_arm', [L.postX, podY, L.postZ], [podX, podY, podZ - 0.01 * S], 0.016 * S, matFrame, {
            parent: animGroup, embed: 0.015 * S
        });

        const consoleBody = markNamedPart(makeMesh('telemetry_console_body', bakeConvexEdgeHighlight(makeRoundedBox(
            0.19 * S, 0.15 * S, 0.042 * S, 0.012 * S, 2, 2.5
        )), matDark));
        consoleBody.position.set(podX, podY, podZ);
        consoleBody.rotation.y = -0.26;
        animGroup.add(consoleBody);

        mountSurfaceDecal('telemetry_screen_decal', consoleBody, matTelemetryDecal, [0.155 * S, 0.118 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
        });

        const screenGlass = makeMesh('telemetry_screen_glass', makeRoundedBox(0.160 * S, 0.122 * S, 0.005 * S, 0.002 * S, 1, 2.5), matGlass, false);
        screenGlass.position.set(0, 0, 0.024 * S);
        consoleBody.add(screenGlass);

        // Overhead reading lamp boom mounted off-center on the header arch
        const lampBaseX = -L.plinthW * 0.14;
        const lampBase = makeMesh('reading_lamp_base', makeRoundedBox(0.075 * S, 0.036 * S, 0.068 * S, 0.010 * S, 2, 2.5), matDark);
        lampBase.position.set(lampBaseX, L.headerY - 0.038 * S, L.postZ + 0.055 * S);
        animGroup.add(lampBase);

        const lampHeadPos = [lampBaseX + 0.08 * S, L.headerY - 0.095 * S, L.bagCenterZ + 0.095 * S];
        makeStrutBetween('reading_lamp_boom', [lampBaseX, L.headerY - 0.042 * S, L.postZ + 0.065 * S], lampHeadPos, 0.011 * S, matHardware, {
            parent: animGroup, embed: 0.012 * S
        });
        const lampHousing = markNamedPart(makeMesh('reading_lamp_housing', bakeConvexEdgeHighlight(makeRoundedBox(
            0.13 * S, 0.038 * S, 0.058 * S, 0.012 * S, 2, 2.4
        )), matDark));
        lampHousing.position.set(lampHeadPos[0], lampHeadPos[1], lampHeadPos[2]);
        lampHousing.rotation.x = 0.35;
        const lampLens = makeMesh('reading_lamp_diffuser', makeRoundedBox(0.105 * S, 0.012 * S, 0.036 * S, 0.004 * S, 1, 2.5), matGlow, false);
        lampLens.position.set(0, -0.018 * S, 0);
        lampHousing.add(lampLens);
        animGroup.add(lampHousing);

        // Opposite-side Velcro personal gear pouch on right gantry post
        const pouch = markNamedPart(makeMesh('crew_utility_pouch', makeRoundedBox(
            0.095 * S, 0.19 * S, 0.068 * S, 0.020 * S, 2, 2.3
        ), matStrap));
        pouch.position.set(-L.postX - 0.045 * S, L.bagCenterY + 0.14 * S, L.postZ + 0.025 * S);
        const pouchFlap = makeMesh('crew_utility_pouch_flap', makeRoundedBox(0.098 * S, 0.052 * S, 0.072 * S, 0.014 * S, 2, 2.3), matBag);
        pouchFlap.position.set(0, 0.068 * S, 0.004 * S);
        pouch.add(pouchFlap);
        animGroup.add(pouch);
    }

    // Subtle status beacon strip on header center (always present, localized night accent)
    const statusStrip = makeMesh('berth_status_strip', makeRoundedBox(0.14 * S, 0.018 * S, 0.014 * S, 0.005 * S, 1, 2.5), matGlow, false);
    statusStrip.position.set(0, L.headerY, L.postZ + 0.066 * S);
    animGroup.add(statusStrip);

    // 7. Standard Sockets & Colliders
    addSocket('seat_point', animGroup, [0, 0.46 * S, L.bagCenterZ + 0.05 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.headerY + 0.044 * S, L.postZ + 0.01 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_berth_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_stow_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}