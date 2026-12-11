// Asset: tactical_defuse_kit | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Tactical EOD Bomb Defusal Kit (Hinged Pelican Case, Digital Multimeter, Wire Cutters, Jumper Leads & RF Jammer)

export const meta = {
    id: 'tactical_defuse_kit',
    name: 'Tactical Defuse Kit',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tactical_tool', 'openable_container'],
    sceneTags: ['defuse_kit', 'eod', 'tactical', 'bomb_defusal', 'loot', 'pickup', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'hazard_amber', 'specops_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        openAmount: { type: 'number', group: 'state', default: 0.82, min: 0.0, max: 1.0, step: 0.1 },
        hasDiagnosticRig: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Field EOD Kit (Open)', values: { colorway: 'tactical_olive', accentColor: '', openAmount: 0.82, hasDiagnosticRig: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sealed Compact Case', values: { colorway: 'specops_slate', accentColor: '', openAmount: 0.0, hasDiagnosticRig: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Heavy Hazard EOD Rig', values: { colorway: 'hazard_amber', accentColor: '', openAmount: 0.92, hasDiagnosticRig: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Night Ops Telemetry', values: { colorway: 'specops_slate', accentColor: '#00E5FF', openAmount: 0.85, hasDiagnosticRig: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Stripped Amber Kit', values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', openAmount: 0.65, hasDiagnosticRig: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_c4_charge', 'combat_medkit_case', 'field_ammo_crate', 'tactical_comms_radio'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        mountPivotAtLocal, makeOffsetGroup, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'hazard_amber', 'specops_slate'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.82);
    const hasDiagnosticRig = options.hasDiagnosticRig !== undefined ? Boolean(options.hasDiagnosticRig) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, openAmount, hasDiagnosticRig, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        tactical_olive: { body: '#4A5D46', trim: '#2A3038', gripRed: '#D94338', gripBlue: '#2F6FD6', accent: '#00E5FF', brass: '#D4A24C' },
        hazard_amber: { body: '#D98E2B', trim: '#282C34', gripRed: '#C93B4B', gripBlue: '#2A63C4', accent: '#38FF9C', brass: '#D4A24C' },
        specops_slate: { body: '#3C4654', trim: '#21262E', gripRed: '#E04F3E', gripBlue: '#3A7AE0', accent: '#00E5FF', brass: '#B8C4D0' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;
    const glowHex = resolveHex(accentColor, pal.accent);

    const footH = 0.012 * S;
    const caseW = 0.44 * S;
    const caseD = 0.30 * S;
    const baseH = 0.115 * S;
    const lidH = 0.054 * S;
    const wallT = 0.022 * S;
    const recessD = 0.074 * S;
    const lidRecessD = 0.028 * S;
    const cavityFloorY = footH + baseH - recessD;
    const foamH = 0.018 * S;
    const foamY = cavityFloorY + foamH;

    const L = strictLayout({
        S, footH, caseW, caseD, baseH, lidH, wallT, recessD, lidRecessD,
        innerW: caseW - wallT * 2,
        innerD: caseD - wallT * 2,
        cavityFloorY, foamH, foamY,
        openRad: openAmount * (102 * Math.PI / 180),
        bevel: 0.012 * S,
        rDial: 0.022 * S,
        rValve: 0.014 * S,
        rAnt: 0.008 * S
    });

    const matCase = makeMat('mat_case_body', 'primary_surface', {
        color: pal.body, roughness: 0.48, metalness: 0.04, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_rubber_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matFoam = makeMat('mat_cavity_foam', 'secondary_trim', {
        color: '#23272F', roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matSteel = makeMat('mat_steel_tool', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matDarkIron = makeMat('mat_dark_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.92
    });
    const matGripRed = makeMat('mat_grip_red', 'cloth_accent', {
        color: pal.gripRed, roughness: 0.56, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matGripBlue = makeMat('mat_grip_blue', 'cloth_accent', {
        color: pal.gripBlue, roughness: 0.56, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matWireYellow = makeMat('mat_wire_yellow', 'cloth_accent', {
        color: '#E6B83A', roughness: 0.52, metalness: 0.02
    });
    const matGlass = makeMat('mat_lcd_glass', 'glass_clear', {
        color: '#B8E8FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.32, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_diag_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matLcdDecal = makeCanvasDecal('mat_multimeter_lcd', (ctx, w, h) => {
        ctx.fillStyle = '#0D1F28';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1C4B5E';
        ctx.lineWidth = 4;
        for (let gx = 48; gx < w; gx += 48) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke(); }
        for (let gy = 48; gy < h; gy += 48) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke(); }
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 8;
        ctx.beginPath();
        for (let x = 24; x <= w - 24; x += 12) {
            const t = (x - 24) / (w - 48);
            const y = h * 0.56 + Math.sin(t * Math.PI * 6) * (h * 0.18) * Math.sin(t * Math.PI);
            if (x === 24) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 46px monospace';
        ctx.fillText('OHM 0.04', 28, 72, w - 56);
        ctx.fillStyle = '#38FF9C';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('CIRCUIT: SAFE', 28, h - 32, w - 56);
    }, {
        width: 512, height: 320, transparent: false, roughness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matLidStencil = makeCanvasDecal('mat_lid_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#E6B83A';
        for (let i = -2; i < 12; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 52, 0); ctx.lineTo(i * 52 + 26, 0);
            ctx.lineTo(i * 52 - 14, 42); ctx.lineTo(i * 52 - 40, 42);
            ctx.closePath(); ctx.fill();
            ctx.beginPath();
            ctx.moveTo(i * 52, h - 42); ctx.lineTo(i * 52 + 26, h - 42);
            ctx.lineTo(i * 52 - 14, h); ctx.lineTo(i * 52 - 40, h);
            ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('EOD-07', w * 0.5, h * 0.50, w - 60);
        ctx.fillStyle = '#E6B83A';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('DEFUSE KIT // MK-IV', w * 0.5, h * 0.72, w - 60);
    }, { width: 512, height: 256, roughness: 0.58 });

    const matSchematicDecal = makeCanvasDecal('mat_lid_schematic', (ctx, w, h) => {
        ctx.fillStyle = '#1B2430';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3A536B';
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#2F81F7';
        ctx.lineWidth = 8;
        ctx.beginPath(); ctx.moveTo(46, 95); ctx.lineTo(200, 95); ctx.lineTo(240, 145); ctx.lineTo(460, 145); ctx.stroke();
        ctx.strokeStyle = '#E04F3E';
        ctx.beginPath(); ctx.moveTo(46, 155); ctx.lineTo(180, 155); ctx.lineTo(220, 95); ctx.lineTo(460, 95); ctx.stroke();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 32px monospace';
        ctx.fillText('BYPASS: BLUE -> YEL', 42, 60, w - 84);
        ctx.fillStyle = '#E6B83A';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('VERIFY 0.0V BEFORE CUT', 42, h - 36, w - 84);
    }, { width: 512, height: 256, transparent: false, roughness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        const g = rHex(applied.accentColor, p.accent);
        if (matByName.mat_case_body) matByName.mat_case_body.color.set(p.body);
        if (matByName.mat_rubber_trim) matByName.mat_rubber_trim.color.set(p.trim);
        if (matByName.mat_grip_red) matByName.mat_grip_red.color.set(p.gripRed);
        if (matByName.mat_grip_blue) matByName.mat_grip_blue.color.set(p.gripBlue);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_diag_glow) {
            matByName.mat_diag_glow.color.set(g);
            setDayEmissive(matByName.mat_diag_glow, g, 0.35);
            setNightEmissive(matByName.mat_diag_glow, g, 1.45);
        }
        if (matByName.mat_multimeter_lcd) {
            setDayEmissive(matByName.mat_multimeter_lcd, g, 0.28);
            setNightEmissive(matByName.mat_multimeter_lcd, g, 0.95);
        }
    });

    // ---- Primary Base Shell, Feet, Bumpers & Hardware ----
    const baseGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.caseW, L.baseH, L.caseD, L.wallT, L.recessD, L.bevel, { upAxis: '+y' }));
    const baseShell = markNamedPart(makeMesh('case_base_shell', baseGeo, matCase));
    baseShell.position.set(0, L.footH + L.baseH * 0.5, 0);
    animGroup.add(baseShell);
    baseGeo.dispose();

    const footGeo = makeRoundedBox(0.056 * S, L.footH + 0.008 * S, 0.052 * S, 0.008 * S, 2, 2.4);
    for (const [fi, sx, sz] of [[1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]]) {
        const foot = makeMesh(`case_rubber_foot_${fi}`, footGeo, matTrim);
        foot.position.set(sx * (L.caseW * 0.5 - 0.044 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.caseD * 0.5 - 0.040 * S));
        animGroup.add(foot);
    }
    footGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.baseH * 0.72, 0.044 * S, 0.010 * S, 2, 2.4));
    for (const [bi, sx, sz] of [[1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]]) {
        const bmp = makeMesh(`case_corner_bumper_${bi}`, bumperGeo, matTrim);
        bmp.position.set(sx * (L.caseW * 0.5 - 0.012 * S), L.footH + L.baseH * 0.46, sz * (L.caseD * 0.5 - 0.012 * S));
        animGroup.add(bmp);
    }
    bumperGeo.dispose();

    const foamGeo = makeRoundedBox(L.innerW - 0.006 * S, L.foamH, L.innerD - 0.006 * S, 0.004 * S, 1, 2.2);
    const foamBed = markNamedPart(makeMesh('case_cavity_foam', foamGeo, matFoam));
    foamBed.position.set(0, L.cavityFloorY + L.foamH * 0.5 - 0.002 * S, 0);
    animGroup.add(foamBed);
    foamGeo.dispose();

    // Front carry handle
    const handleBrkGeo = makeRoundedBox(0.022 * S, 0.030 * S, 0.036 * S, 0.005 * S, 2, 2.4);
    for (const [side, sx] of [['l', -1], ['r', 1]]) {
        const brk = makeMesh(`case_handle_bracket_${side}`, handleBrkGeo, matDarkIron);
        brk.position.set(sx * 0.078 * S, L.footH + L.baseH * 0.52, L.caseD * 0.5 + 0.010 * S);
        animGroup.add(brk);
    }
    handleBrkGeo.dispose();

    const handlePts = [
        [-0.078 * S, L.footH + L.baseH * 0.52, L.caseD * 0.5 + 0.016 * S],
        [-0.072 * S, L.footH + L.baseH * 0.52, L.caseD * 0.5 + 0.048 * S],
        [0.0, L.footH + L.baseH * 0.52, L.caseD * 0.5 + 0.054 * S],
        [0.072 * S, L.footH + L.baseH * 0.52, L.caseD * 0.5 + 0.048 * S],
        [0.078 * S, L.footH + L.baseH * 0.52, L.caseD * 0.5 + 0.016 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.011 * S, 14, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('case_carry_handle', handleGeo, matTrim)));
    handleGeo.dispose();

    // Twin front draw latches
    const latchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.044 * S, 0.020 * S, 0.005 * S, 2, 2.4));
    const latchClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.024 * S, 0.012 * S, 0.004 * S, 1, 2.4));
    for (const [side, sx] of [['l', -1], ['r', 1]]) {
        const lb = makeMesh(`case_front_latch_${side}`, latchBaseGeo, matDarkIron);
        lb.position.set(sx * 0.145 * S, L.footH + L.baseH * 0.64, L.caseD * 0.5 + 0.007 * S);
        animGroup.add(lb);
        const lc = makeMesh(`case_latch_clasp_${side}`, latchClaspGeo, matBrass);
        lc.position.set(sx * 0.145 * S, L.footH + L.baseH * 0.80, L.caseD * 0.5 + 0.014 * S);
        animGroup.add(lc);
    }
    latchBaseGeo.dispose();
    latchClaspGeo.dispose();

    // Pressure purge valve (front-left)
    const valveGeo = makeLatheProfile([
        [0, 0], [L.rValve, 0], [L.rValve, 0.014 * S], [L.rValve * 0.72, 0.018 * S], [0, 0.018 * S]
    ], 12);
    const valveMesh = makeMesh('case_purge_valve', valveGeo, matDarkIron);
    valveMesh.rotation.x = Math.PI * 0.5;
    valveMesh.position.set(-0.145 * S, L.footH + L.baseH * 0.28, L.caseD * 0.5 - 0.004 * S);
    animGroup.add(valveMesh);
    valveGeo.dispose();

    // Rear hinge knuckles & brass pin (back_34 detail)
    const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.026 * S, 0.024 * S, 0.006 * S, 2, 2.4));
    for (const [side, sx] of [['l', -1], ['r', 1]]) {
        const kn = makeMesh(`case_rear_hinge_${side}`, knuckleGeo, matDarkIron);
        kn.position.set(sx * 0.125 * S, L.footH + L.baseH - 0.008 * S, -L.caseD * 0.5 - 0.006 * S);
        animGroup.add(kn);
    }
    knuckleGeo.dispose();

    const pinGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.30 * S, 8);
    const hingePin = makeMesh('case_hinge_pin', pinGeo, matBrass);
    hingePin.rotation.z = Math.PI * 0.5;
    hingePin.position.set(0, L.footH + L.baseH - 0.002 * S, -L.caseD * 0.5 - 0.009 * S);
    animGroup.add(hingePin);
    pinGeo.dispose();

    // ---- Interior Zone 1: Digital Circuit-Tester Multimeter (x = -0.110*S, z = 0) ----
    const mmX = -0.110 * S;
    const mmW = 0.126 * S;
    const mmH = 0.036 * S;
    const mmD = 0.186 * S;
    const mmTopY = L.foamY + mmH - 0.004 * S;

    const mmGeo = bakeConvexEdgeHighlight(makeRoundedBox(mmW, mmH, mmD, 0.009 * S, 2, 2.4));
    const mmBody = markNamedPart(makeMesh('eod_multimeter_body', mmGeo, matTrim));
    mmBody.position.set(mmX, L.foamY + mmH * 0.5 - 0.004 * S, 0);
    animGroup.add(mmBody);
    mmGeo.dispose();

    const lcdHostGeo = makeRoundedBox(mmW * 0.78, 0.008 * S, 0.068 * S, 0.003 * S, 1, 2.4);
    const lcdHost = makeMesh('eod_multimeter_lcd_bay', lcdHostGeo, matDarkIron);
    lcdHost.position.set(mmX, mmTopY + 0.001 * S, -0.044 * S);
    animGroup.add(lcdHost);
    lcdHostGeo.dispose();

    mountSurfaceDecal('eod_multimeter_lcd_screen', lcdHost, matLcdDecal, [mmW * 0.72, 0.060 * S], {
        face: '+y', surfaceOffset: 0.0045, parent: animGroup
    });

    const lcdGlassGeo = makeRoundedBox(mmW * 0.74, 0.004 * S, 0.062 * S, 0.002 * S, 1, 2.4);
    const lcdGlass = makeMesh('eod_multimeter_lcd_glass', lcdGlassGeo, matGlass, false);
    lcdGlass.position.set(mmX, mmTopY + 0.008 * S, -0.044 * S);
    animGroup.add(lcdGlass);
    lcdGlassGeo.dispose();

    const dialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rDial, 0], [L.rDial, 0.010 * S], [L.rDial * 0.78, 0.014 * S], [0, 0.014 * S]
    ], 14));
    const dialMesh = markNamedPart(makeMesh('eod_multimeter_dial', dialGeo, matDarkIron));
    dialMesh.position.set(mmX, mmTopY - 0.002 * S, 0.022 * S);
    animGroup.add(dialMesh);
    dialGeo.dispose();

    const dialPtrGeo = makeRoundedBox(0.007 * S, 0.008 * S, L.rDial * 1.55, 0.002 * S, 1, 2.2);
    const dialPtr = makeMesh('eod_multimeter_dial_pointer', dialPtrGeo, matWireYellow);
    dialPtr.position.set(mmX, mmTopY + 0.012 * S, 0.022 * S);
    dialPtr.rotation.y = 0.55;
    animGroup.add(dialPtr);
    dialPtrGeo.dispose();

    const btnGeo = makeRoundedBox(0.016 * S, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.2);
    for (const [bi, bx, matB] of [[1, -0.032, matGripRed], [2, 0.0, matWireYellow], [3, 0.032, matGripBlue]]) {
        const btn = makeMesh(`eod_multimeter_btn_${bi}`, btnGeo, matB);
        btn.position.set(mmX + bx * S, mmTopY + 0.002 * S, 0.062 * S);
        animGroup.add(btn);
    }
    btnGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    const statusLed = markNamedPart(makeMesh('eod_status_led', ledGeo, matGlow, false));
    statusLed.position.set(mmX + 0.038 * S, mmTopY + 0.004 * S, -0.002 * S);
    animGroup.add(statusLed);
    ledGeo.dispose();

    const jackGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.014 * S, 8);
    for (const [ji, jx, jm] of [[1, -0.028, matBrass], [2, 0.028, matBrass]]) {
        const jk = makeMesh(`eod_probe_jack_${ji}`, jackGeo, jm);
        jk.position.set(mmX + jx * S, mmTopY + 0.001 * S, 0.080 * S);
        animGroup.add(jk);
    }
    jackGeo.dispose();

    // ---- Interior Zone 2: Heavy-Duty EOD Wire Cutters (x = +0.032*S, z = -0.005*S) ----
    const cutterX = 0.032 * S;
    const cutterY = L.foamY + 0.012 * S;
    const cutterPivot = new THREE.Group();
    cutterPivot.name = 'eod_wire_cutters_grp';
    cutterPivot.position.set(cutterX, cutterY, -0.005 * S);
    cutterPivot.rotation.y = 0.06;
    animGroup.add(cutterPivot);

    const jawPts = [
        [0, -0.014 * S], [0.014 * S, -0.010 * S], [0.012 * S, 0.036 * S],
        [0.002 * S, 0.066 * S], [-0.004 * S, 0.062 * S], [-0.006 * S, 0.012 * S]
    ];
    for (const [side, sx] of [['l', -1], ['r', 1]]) {
        const jPts = jawPts.map(([u, v]) => [u * sx, v]);
        const jawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(jPts, 0.012 * S, 0.0025 * S, { axis: 'y' }));
        const jaw = makeMesh(`eod_cutter_jaw_${side}`, jawGeo, matSteel);
        jaw.position.set(sx * 0.002 * S, 0, -0.022 * S);
        cutterPivot.add(jaw);
        jawGeo.dispose();

        const gripPts = [
            [sx * 0.006 * S, 0, -0.014 * S],
            [sx * 0.024 * S, 0, 0.022 * S],
            [sx * 0.032 * S, 0, 0.056 * S],
            [sx * 0.026 * S, 0, 0.088 * S]
        ];
        const gripGeo = makeTaperedTube(gripPts, [0.008 * S, 0.010 * S, 0.0105 * S, 0.0085 * S], 12, 8, { profile: 'round' });
        const grip = markNamedPart(makeMesh(`eod_cutter_handle_${side}`, gripGeo, matGripRed));
        cutterPivot.add(grip);
        gripGeo.dispose();
    }

    const rivetGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.018 * S, 10);
    const cutterRivet = makeMesh('eod_cutter_pivot_pin', rivetGeo, matBrass);
    cutterRivet.position.set(0, 0.001 * S, -0.018 * S);
    cutterPivot.add(cutterRivet);
    rivetGeo.dispose();

    // ---- Interior Zone 3: Coiled Bypass Jumper Leads & Alligator Clips (x = +0.136*S, z = -0.042*S) ----
    const blueLeadPts = [
        [0.104 * S, L.foamY + 0.008 * S, -0.012 * S],
        [0.122 * S, L.foamY + 0.012 * S, -0.078 * S],
        [0.158 * S, L.foamY + 0.010 * S, -0.082 * S],
        [0.168 * S, L.foamY + 0.009 * S, -0.042 * S],
        [0.146 * S, L.foamY + 0.012 * S, -0.018 * S]
    ];
    const blueLeadGeo = makeTaperedTube(blueLeadPts, 0.0055 * S, 18, 6, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('eod_jumper_lead_blue', blueLeadGeo, matGripBlue)));
    blueLeadGeo.dispose();

    const yelLeadPts = [
        [0.112 * S, L.foamY + 0.008 * S, -0.004 * S],
        [0.136 * S, L.foamY + 0.018 * S, -0.064 * S],
        [0.166 * S, L.foamY + 0.014 * S, -0.056 * S],
        [0.156 * S, L.foamY + 0.009 * S, -0.010 * S]
    ];
    const yelLeadGeo = makeTaperedTube(yelLeadPts, 0.0052 * S, 16, 6, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('eod_jumper_lead_yellow', yelLeadGeo, matWireYellow)));
    yelLeadGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.012 * S, 0.036 * S, 0.003 * S, 1, 2.2));
    const clipBootGeo = makeRoundedBox(0.016 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.2);
    for (const [ci, cx, cz, matBoot] of [[1, 0.118, -0.002, matGripBlue], [2, 0.154, -0.002, matWireYellow]]) {
        const clip = makeMesh(`eod_alligator_clip_${ci}`, clipGeo, matSteel);
        clip.position.set(cx * S, L.foamY + 0.009 * S, cz * S);
        animGroup.add(clip);
        const boot = makeMesh(`eod_clip_boot_${ci}`, clipBootGeo, matBoot);
        boot.position.set(cx * S, L.foamY + 0.009 * S, (cz - 0.014) * S);
        animGroup.add(boot);
    }
    clipGeo.dispose();
    clipBootGeo.dispose();

    // ---- Interior Zone 4: Spare Shunt Fuses & Precision Probe (x = +0.138*S, z = +0.064*S) ----
    const fuseBodyGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, 0.044 * S, 10);
    const fuseCapGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.011 * S, 10);
    for (const [fi, fz] of [[1, 0.048], [2, 0.078]]) {
        const fb = makeMesh(`eod_shunt_fuse_${fi}`, fuseBodyGeo, matSteel);
        fb.rotation.z = Math.PI * 0.5;
        fb.position.set(0.136 * S, L.foamY + 0.008 * S, fz * S);
        animGroup.add(fb);
        for (const [si, sx] of [['l', -1], ['r', 1]]) {
            const fc = makeMesh(`eod_shunt_cap_${fi}_${si}`, fuseCapGeo, matBrass);
            fc.rotation.z = Math.PI * 0.5;
            fc.position.set((0.136 + sx * 0.020) * S, L.foamY + 0.008 * S, fz * S);
            animGroup.add(fc);
        }
    }
    fuseBodyGeo.dispose();
    fuseCapGeo.dispose();

    // ---- Hinged Clamshell Lid (Zeroed Rest Pose via lid_pivot -> lid_offset) ----
    const lidPivot = mountPivotAtLocal('lid_pivot', animGroup, [0, L.footH + L.baseH, -L.caseD * 0.5], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-110, 0] }, defaultOpenRatio: openAmount
    });
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_offset', { rot: [-L.openRad, 0, 0] });

    const lidShellGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.caseW, L.lidH, L.caseD, L.wallT, L.lidRecessD, L.bevel, { upAxis: '-y' }));
    const lidShell = markNamedPart(makeMesh('case_lid_shell', lidShellGeo, matCase));
    lidShell.position.set(0, L.lidH * 0.5, L.caseD * 0.5);
    lidOffset.add(lidShell);
    lidShellGeo.dispose();

    const lidRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.010 * S, L.caseD * 0.80, 0.004 * S, 1, 2.4));
    for (const [ri, rx] of [[1, -0.155], [2, 0.155]]) {
        const rib = makeMesh(`case_lid_rib_${ri}`, lidRibGeo, matTrim);
        rib.position.set(rx * S, L.lidH + 0.003 * S, L.caseD * 0.5);
        lidOffset.add(rib);
    }
    lidRibGeo.dispose();

    const lidPlaqueGeo = makeRoundedBox(0.24 * S, 0.008 * S, 0.13 * S, 0.003 * S, 1, 2.4);
    const lidPlaque = makeMesh('case_lid_top_plaque', lidPlaqueGeo, matTrim);
    lidPlaque.position.set(0, L.lidH + 0.002 * S, L.caseD * 0.5);
    lidOffset.add(lidPlaque);
    lidPlaqueGeo.dispose();

    mountSurfaceDecal('case_lid_eod_stencil', lidPlaque, matLidStencil, [0.22 * S, 0.115 * S], {
        face: '+y', surfaceOffset: 0.0045, parent: lidOffset
    });

    // Interior lid schematic plate & elastic tool straps
    const innerPlateGeo = makeRoundedBox(L.innerW * 0.82, 0.008 * S, L.innerD * 0.68, 0.003 * S, 1, 2.2);
    const innerPlate = markNamedPart(makeMesh('case_lid_inner_plate', innerPlateGeo, matDarkIron));
    innerPlate.position.set(0, L.lidRecessD - 0.002 * S, L.caseD * 0.5);
    lidOffset.add(innerPlate);
    innerPlateGeo.dispose();

    mountSurfaceDecal('case_lid_schematic_decal', innerPlate, matSchematicDecal, [L.innerW * 0.76, L.innerD * 0.62], {
        face: '-y', surfaceOffset: 0.0045, parent: lidOffset
    });

    const strapGeo = makeRoundedBox(L.innerW * 0.86, 0.006 * S, 0.018 * S, 0.002 * S, 1, 2.2);
    for (const [si, sz] of [[1, 0.055], [2, 0.245]]) {
        const strap = makeMesh(`case_lid_retainer_strap_${si}`, strapGeo, matTrim);
        strap.position.set(0, L.lidRecessD - 0.008 * S, sz * S);
        lidOffset.add(strap);
    }
    strapGeo.dispose();

    // ---- Conditional Structural Rig (hasDiagnosticRig: RF Jammer Pod + Side Fuse Rail + Lid Beacon) ----
    if (hasDiagnosticRig) {
        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.068 * S, 0.112 * S, 0.008 * S, 2, 2.4));
        const podMesh = markNamedPart(makeMesh('eod_rf_jammer_pod', podGeo, matTrim));
        podMesh.position.set(L.caseW * 0.5 + 0.016 * S, L.footH + L.baseH * 0.52, -0.025 * S);
        animGroup.add(podMesh);
        podGeo.dispose();

        const antGeo = makeLatheProfile([
            [0, 0], [L.rAnt * 1.45, 0], [L.rAnt * 1.35, 0.022 * S],
            [L.rAnt * 0.90, 0.028 * S], [L.rAnt * 0.62, 0.105 * S], [0, 0.112 * S]
        ], 10);
        const antMesh = markNamedPart(makeMesh('eod_rf_antenna', antGeo, matDarkIron));
        antMesh.position.set(L.caseW * 0.5 + 0.022 * S, L.footH + L.baseH * 0.82, -0.056 * S);
        animGroup.add(antMesh);
        antGeo.dispose();

        const antRingGeo = new THREE.CylinderGeometry(L.rAnt * 1.15, L.rAnt * 1.15, 0.009 * S, 10);
        const antRing = makeMesh('eod_rf_status_ring', antRingGeo, matGlow, false);
        antRing.position.set(L.caseW * 0.5 + 0.022 * S, L.footH + L.baseH * 0.82 + 0.022 * S, -0.056 * S);
        animGroup.add(antRing);
        antRingGeo.dispose();

        // Left-side utility shunt rail (asymmetric counterbalance)
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, 0.120 * S, 0.005 * S, 1, 2.4));
        const railMesh = makeMesh('eod_side_shunt_rail', railGeo, matDarkIron);
        railMesh.position.set(-L.caseW * 0.5 - 0.006 * S, L.footH + L.baseH * 0.54, 0.015 * S);
        animGroup.add(railMesh);
        railGeo.dispose();

        const sideCanGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.054 * S, 10);
        for (const [ci, cz] of [[1, -0.018], [2, 0.048]]) {
            const can = makeMesh(`eod_side_cartridge_${ci}`, sideCanGeo, matBrass);
            can.rotation.x = Math.PI * 0.5;
            can.position.set(-L.caseW * 0.5 - 0.014 * S, L.footH + L.baseH * 0.54, cz * S);
            animGroup.add(can);
        }
        sideCanGeo.dispose();

        // Lid-mounted telemetry beacon (moves with lidOffset)
        const beaconBaseGeo = makeLatheProfile([
            [0, 0], [0.020 * S, 0], [0.018 * S, 0.012 * S], [0.014 * S, 0.016 * S], [0, 0.016 * S]
        ], 12);
        const beaconBase = makeMesh('eod_lid_beacon_base', beaconBaseGeo, matDarkIron);
        beaconBase.position.set(0.155 * S, L.lidH + 0.006 * S, L.caseD * 0.5 - 0.082 * S);
        lidOffset.add(beaconBase);
        beaconBaseGeo.dispose();

        const beaconLensGeo = new THREE.SphereGeometry(0.013 * S, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55);
        const beaconLens = makeMesh('eod_lid_beacon_lens', beaconLensGeo, matGlow, false);
        beaconLens.position.set(0.155 * S, L.lidH + 0.020 * S, L.caseD * 0.5 - 0.082 * S);
        lidOffset.add(beaconLens);
        beaconLensGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, (L.footH + L.baseH) * 0.65, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_defuse_kit_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}