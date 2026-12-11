// Asset: chrome_cyberpunk_stool | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted pneumatic chrome cyberpunk stool with swivel seat, height lever, optional footrest & lumbar backrest
export const meta = {
    id: 'chrome_cyberpunk_stool',
    name: 'Chrome Cyberpunk Stool',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_stool', 'swivel_seat', 'pneumatic_lift', 'cyberpunk_bar'],
    sceneTags: ['stool', 'seating', 'cyberpunk', 'chrome', 'bar', 'scifi', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'chrome_cyan', options: ['chrome_cyan', 'obsidian_magenta', 'titanium_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        hasFootrest: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.04 }
    },
    presets: {
        default_hero: { label: 'Neo-Chrome Hero Stool', values: { colorway: 'chrome_cyan', accentColor: '', hasBackrest: true, hasFootrest: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Low Pod Stool', values: { colorway: 'titanium_amber', accentColor: '', hasBackrest: false, hasFootrest: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Elevated Executive Stool', values: { colorway: 'obsidian_magenta', accentColor: '', hasBackrest: true, hasFootrest: true, openAmount: 0.5, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Neon After-Hours Mode', values: { colorway: 'chrome_cyan', accentColor: '#00E5FF', hasBackrest: true, hasFootrest: true, openAmount: 0.4, nightMode: true, scale: 0.96 } },
        alt_silhouette: { label: 'Backless Drafting Stool', values: { colorway: 'obsidian_magenta', accentColor: '#FF3B6B', hasBackrest: false, hasFootrest: true, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cyber_neon_bar_counter', 'holo_arcade_terminal', 'chrome_synth_workstation', 'neon_ramen_kiosk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['chrome_cyan', 'obsidian_magenta', 'titanium_amber'], 'chrome_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const hasFootrest = options.hasFootrest !== undefined ? Boolean(options.hasFootrest) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.12, 1.0);

    setAppliedOptions({ colorway, accentColor, hasBackrest, hasFootrest, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        chrome_cyan: { chrome: '#D4DFE8', darkMetal: '#262C36', cushion: '#1E232C', rubber: '#181B22', trim: '#8B9AA8', glow: '#00E5FF' },
        obsidian_magenta: { chrome: '#AEB8C4', darkMetal: '#1B1D24', cushion: '#2A1D2E', rubber: '#14151B', trim: '#6E7886', glow: '#FF3B6B' },
        titanium_amber: { chrome: '#C8C2B8', darkMetal: '#2B2926', cushion: '#2D2520', rubber: '#1A1816', trim: '#9E8F76', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.chrome_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rBase: 0.235 * S,
        baseH: 0.068 * S,
        rColOuter: 0.044 * S,
        rPiston: 0.025 * S,
        columnBotY: 0.054 * S,
        columnTopY: 0.285 * S,
        liftStroke: 0.080 * S,
        pistonTopLocalY: 0.095 * S,
        rFootRing: 0.205 * S,
        footRingY: 0.165 * S,
        seatW: 0.42 * S,
        seatD: 0.39 * S,
        shellH: 0.052 * S,
        cushionH: 0.058 * S,
        underPanW: 0.23 * S,
        underPanH: 0.046 * S,
        underPanD: 0.22 * S,
        seatTopLocalY: 0.080 * S,
        backW: 0.37 * S,
        backH: 0.165 * S,
        backCenterY: 0.225 * S,
        backCenterZ: -0.205 * S,
        hasBackrest,
        hasFootrest
    });

    const matChrome = makeMat('mat_stool_chrome', 'primary_surface', {
        color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94,
        clearcoat: 0.35, clearcoatRoughness: 0.14, weathering: roleProfile.weatheringPreset
    });
    const matDarkMetal = makeMat('mat_stool_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82,
        microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_stool_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCushion = makeMat('mat_stool_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.78, metalness: 0.04, microKind: 'leather'
    });
    const matRubber = makeMat('mat_stool_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_stool_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matRearDecal = makeCanvasDecal('mat_stool_rear_decal', (ctx, w, h) => {
        ctx.fillStyle = '#141820';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = glowHex;
        ctx.fillRect(24, 28, w * 0.42, 12);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('CYB-ST09 // PNEU', 24, 82, w - 48);
        ctx.font = '20px monospace';
        ctx.fillStyle = '#7A8899';
        ctx.fillText('PSI 140  REV 4.2', 24, 114, w - 48);
    }, {
        width: 256, height: 128, roughness: 0.24, metalness: 0.10, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matFrontBadge = makeCanvasDecal('mat_stool_front_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#181D26';
        ctx.fillRect(6, 6, w - 12, h - 12);
        ctx.strokeStyle = '#D4DFE8';
        ctx.lineWidth = 5;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = glowHex;
        ctx.fillRect(20, h * 0.5 - 5, 28, 10);
        ctx.fillStyle = '#E8F0F8';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('NEO-CHROME', 60, h * 0.64, w - 76);
    }, {
        width: 256, height: 80, roughness: 0.22, metalness: 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.chrome_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stool_chrome) matByName.mat_stool_chrome.color.set(p.chrome);
        if (matByName.mat_stool_dark_metal) matByName.mat_stool_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_stool_trim) matByName.mat_stool_trim.color.set(p.trim);
        if (matByName.mat_stool_cushion) matByName.mat_stool_cushion.color.set(p.cushion);
        if (matByName.mat_stool_rubber) matByName.mat_stool_rubber.color.set(p.rubber);
        if (matByName.mat_stool_glow) {
            matByName.mat_stool_glow.color.set(g);
            setDayEmissive(matByName.mat_stool_glow, g, 0.32);
            setNightEmissive(matByName.mat_stool_glow, g, 1.55);
        }
        if (matByName.mat_stool_rear_decal) {
            setDayEmissive(matByName.mat_stool_rear_decal, g, 0.18);
            setNightEmissive(matByName.mat_stool_rear_decal, g, 0.95);
        }
        if (matByName.mat_stool_front_badge) {
            setDayEmissive(matByName.mat_stool_front_badge, g, 0.12);
            setNightEmissive(matByName.mat_stool_front_badge, g, 0.75);
        }
    });

    // ---- 1. Weighted Chrome Pedestal Base & Outer Hydraulic Column ----
    const rubberRingGeo = makeLatheProfile([
        [0, 0], [L.rBase * 1.015, 0], [L.rBase * 1.015, 0.011 * S],
        [L.rBase * 0.96, 0.014 * S], [0, 0.014 * S]
    ], 24);
    const rubberRing = markNamedPart(makeMesh('stool_base_rubber_ring', rubberRingGeo, matRubber));
    animGroup.add(rubberRing);
    rubberRingGeo.dispose();

    const baseDiscGeo = makeLatheProfile([
        [0, 0.008 * S], [L.rBase * 0.985, 0.008 * S], [L.rBase * 0.97, 0.024 * S],
        [L.rBase * 0.82, 0.036 * S], [L.rBase * 0.50, 0.048 * S],
        [L.rColOuter * 1.65, 0.062 * S], [L.rColOuter * 1.48, L.baseH], [0, L.baseH]
    ], 24);
    const baseDisc = markNamedPart(makeMesh('stool_base_chrome_disc', baseDiscGeo, matChrome));
    animGroup.add(baseDisc);
    baseDiscGeo.dispose();

    const baseNeonGeo = makeLatheProfile([
        [L.rBase * 0.79, 0.033 * S], [L.rBase * 0.835, 0.033 * S],
        [L.rBase * 0.835, 0.040 * S], [L.rBase * 0.79, 0.040 * S]
    ], 24);
    const baseNeon = makeMesh('stool_base_neon_ring', baseNeonGeo, matGlow, false);
    animGroup.add(baseNeon);
    baseNeonGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, L.rBase * 0.58, 0.007 * S, 2, 2.5));
    const boltGeo = makeLatheProfile([
        [0, 0], [0.011 * S, 0], [0.011 * S, 0.009 * S], [0.008 * S, 0.012 * S], [0, 0.012 * S]
    ], 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const rib = makeMesh(`stool_base_rib_${i}`, ribGeo, matDarkMetal);
        const rMid = L.rBase * 0.56;
        rib.position.set(Math.sin(ang) * rMid, 0.039 * S, Math.cos(ang) * rMid);
        rib.rotation.set(0, ang, 0);
        const bolt = makeMesh(`stool_base_bolt_${i}`, boltGeo, matChrome);
        const rBolt = L.rBase * 0.87;
        bolt.position.set(Math.sin(ang) * rBolt, 0.022 * S, Math.cos(ang) * rBolt);
        animGroup.add(rib, bolt);
    }
    ribGeo.dispose();

    const colOuterGeo = makeLatheProfile([
        [0, L.columnBotY], [L.rColOuter * 1.15, L.columnBotY], [L.rColOuter * 1.15, L.columnBotY + 0.028 * S],
        [L.rColOuter, L.columnBotY + 0.034 * S], [L.rColOuter, L.columnTopY - 0.026 * S],
        [L.rColOuter * 1.08, L.columnTopY - 0.020 * S], [L.rColOuter * 1.08, L.columnTopY], [0, L.columnTopY]
    ], 18);
    const colOuter = markNamedPart(makeMesh('stool_column_outer', colOuterGeo, matDarkMetal));
    animGroup.add(colOuter);
    colOuterGeo.dispose();

    const colCollarGeo = makeLatheProfile([
        [0, L.columnTopY - 0.018 * S], [L.rColOuter * 1.24, L.columnTopY - 0.018 * S],
        [L.rColOuter * 1.24, L.columnTopY + 0.008 * S], [L.rPiston * 1.40, L.columnTopY + 0.018 * S],
        [0, L.columnTopY + 0.018 * S]
    ], 18);
    const colCollar = makeMesh('stool_column_collar', colCollarGeo, matChrome);
    animGroup.add(colCollar);
    colCollarGeo.dispose();

    // ---- 2. Optional Tubular Chrome Footrest Ring & Radial Spokes ----
    if (L.hasFootrest) {
        const footHubGeo = makeLatheProfile([
            [0, L.footRingY - 0.020 * S], [L.rColOuter * 1.38, L.footRingY - 0.020 * S],
            [L.rColOuter * 1.38, L.footRingY + 0.020 * S], [0, L.footRingY + 0.020 * S]
        ], 16);
        const footHub = markNamedPart(makeMesh('stool_footrest_hub', footHubGeo, matChrome));
        animGroup.add(footHub);
        footHubGeo.dispose();

        const ringPts = [];
        const ringSegs = 20;
        for (let i = 0; i < ringSegs; i++) {
            const a = (i / ringSegs) * Math.PI * 2;
            ringPts.push([Math.sin(a) * L.rFootRing, L.footRingY, Math.cos(a) * L.rFootRing]);
        }
        const footRingGeo = makeTaperedTube(ringPts, 0.013 * S, 24, 10, { closed: true });
        const footRing = markNamedPart(makeMesh('stool_footrest_ring', footRingGeo, matChrome));
        animGroup.add(footRing);
        footRingGeo.dispose();

        for (let i = 0; i < 3; i++) {
            const a = (i * Math.PI * 2) / 3 + Math.PI;
            makeStrutBetween(
                `stool_footrest_spoke_${i}`,
                [0, L.footRingY, 0],
                [Math.sin(a) * L.rFootRing, L.footRingY, Math.cos(a) * L.rFootRing],
                0.011 * S, matTrim, { parent: animGroup, embed: 0.016 * S, radialSeg: 10 }
            );
        }

        const gripPts = [];
        for (let i = 0; i <= 6; i++) {
            const a = -0.45 + (i / 6) * 0.90;
            gripPts.push([Math.sin(a) * L.rFootRing, L.footRingY, Math.cos(a) * L.rFootRing]);
        }
        const footGripGeo = makeTaperedTube(gripPts, 0.0175 * S, 10, 10, { capEnds: true });
        const footGrip = makeMesh('stool_footrest_grip_front', footGripGeo, matRubber);
        animGroup.add(footGrip);
        footGripGeo.dispose();
    }

    // ---- 3. Pneumatic Lift Pivot (Prismatic Slide) & Swivel Seat Pivot ----
    const seatLiftPivot = markNamedPart(mountPivotAtLocal('seat_lift_pivot', animGroup, [0, L.columnTopY, 0], {
        role: 'seat_lift', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.liftStroke] }, defaultOpenRatio: openAmount
    }));
    const seatLiftOff = makeOffsetGroup(seatLiftPivot, 'seat_lift_offset', { pos: [0, openAmount * L.liftStroke, 0] });

    const pistonRodGeo = makeLatheProfile([
        [0, -0.145 * S], [L.rPiston, -0.145 * S],
        [L.rPiston, L.pistonTopLocalY + 0.012 * S], [0, L.pistonTopLocalY + 0.012 * S]
    ], 16);
    const pistonRod = markNamedPart(makeMesh('stool_piston_rod', pistonRodGeo, matChrome));
    seatLiftOff.add(pistonRod);
    pistonRodGeo.dispose();

    const seatSwivelPivot = markNamedPart(mountPivotAtLocal('seat_swivel_pivot', seatLiftOff, [0, L.pistonTopLocalY, 0], {
        role: 'seat_swivel', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-180, 180] }
    }));

    const underPan = markNamedPart(makeMesh('stool_under_pan', bakeConvexEdgeHighlight(makeRoundedBox(L.underPanW, L.underPanH, L.underPanD, 0.012 * S, 2, 2.5)), matDarkMetal));
    underPan.position.set(0, -0.012 * S, 0);
    seatSwivelPivot.add(underPan);

    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, L.seatD * 0.62, 0.007 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gusset = makeMesh(`stool_under_gusset_${tag}`, gussetGeo, matChrome);
        gusset.position.set(sgn * (L.underPanW * 0.5 + 0.006 * S), -0.004 * S, 0);
        seatSwivelPivot.add(gusset);
    }
    gussetGeo.dispose();

    const rearPanel = makeMesh('stool_rear_telemetry_panel', makeRecessedPanel(L.underPanW * 0.72, L.underPanH * 0.78, 0.018 * S, 0.008 * S, 0.007 * S, 0.003 * S, { upAxis: '-z' }), matTrim);
    rearPanel.position.set(0, -0.012 * S, -L.underPanD * 0.5 - 0.006 * S);
    seatSwivelPivot.add(rearPanel);
    mountSurfaceDecal('stool_rear_telemetry_decal', rearPanel, matRearDecal, [L.underPanW * 0.58, L.underPanH * 0.54], {
        face: '-z', surfaceOffset: 0.0045, insideRecess: true, recessDepth: 0.006 * S, parent: seatSwivelPivot
    });

    // ---- 4. Pneumatic Height-Adjust Paddle Lever ----
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', seatSwivelPivot, [-L.underPanW * 0.46, -0.016 * S, 0.02 * S], {
        role: 'height_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-28, 0] }
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [0, 0, -openAmount * 0.22] });
    makeStrutBetween('stool_lever_stem', [0.012 * S, 0, 0], [-0.095 * S, -0.014 * S, 0], 0.007 * S, matChrome, { parent: leverOff, embed: 0.010 * S, radialSeg: 8 });
    const leverPaddle = markNamedPart(makeMesh('stool_lever_paddle', makeRoundedBox(0.056 * S, 0.014 * S, 0.036 * S, 0.005 * S, 2, 2.4), matRubber));
    leverPaddle.position.set(-0.112 * S, -0.016 * S, 0);
    leverOff.add(leverPaddle);

    // ---- 5. Sculpted Chrome-Edged Seat Cradle & Quilted Cyber-Leather Cushion ----
    const seatShell = markNamedPart(makeMesh('stool_seat_shell', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, L.shellH, L.seatD, 0.028 * S, 3, 2.35, 1.06)), matChrome));
    seatShell.position.set(0, 0.032 * S, 0);
    seatSwivelPivot.add(seatShell);

    mountSurfaceDecal('stool_front_badge_decal', seatShell, matFrontBadge, [0.11 * S, 0.030 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: seatSwivelPivot
    });

    const seatCushion = markNamedPart(makeMesh('stool_seat_cushion', makeRoundedBox(L.seatW - 0.036 * S, L.cushionH, L.seatD - 0.036 * S, 0.026 * S, 3, 2.25), matCushion));
    seatCushion.position.set(0, 0.051 * S, 0);
    seatSwivelPivot.add(seatCushion);

    const bolsterGeo = makeRoundedBox(0.052 * S, 0.034 * S, L.seatD - 0.070 * S, 0.014 * S, 2, 2.25);
    const sideLedGeo = makeRoundedBox(0.012 * S, 0.012 * S, L.seatD * 0.56, 0.004 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bolster = makeMesh(`stool_seat_bolster_${tag}`, bolsterGeo, matCushion);
        bolster.position.set(sgn * (L.seatW * 0.5 - 0.044 * S), 0.068 * S, -0.008 * S);
        bolster.rotation.z = -sgn * 0.16;
        const sideLed = makeMesh(`stool_seat_side_led_${tag}`, sideLedGeo, matGlow, false);
        sideLed.position.set(sgn * (L.seatW * 0.5 + 0.003 * S), 0.032 * S, 0);
        seatSwivelPivot.add(bolster, sideLed);
    }
    bolsterGeo.dispose();
    sideLedGeo.dispose();

    // ---- 6. Optional Cantilevered Chrome Lumbar Backrest ----
    if (L.hasBackrest) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const xArm = sgn * 0.095 * S;
            const armPts = [
                [xArm, -0.010 * S, -L.underPanD * 0.36],
                [xArm, -0.008 * S, -L.seatD * 0.56],
                [xArm * 1.06, 0.075 * S, L.backCenterZ - 0.026 * S],
                [xArm * 1.08, L.backCenterY, L.backCenterZ - 0.020 * S]
            ];
            const armGeo = makeTaperedTube(armPts, [0.016 * S, 0.015 * S, 0.014 * S, 0.013 * S], 14, 10, { capEnds: true });
            const armMesh = markNamedPart(makeMesh(`stool_back_arm_${tag}`, armGeo, matChrome));
            seatSwivelPivot.add(armMesh);
            armGeo.dispose();
        }

        const backShell = markNamedPart(makeMesh('stool_back_shell', bakeConvexEdgeHighlight(makeCurvedPatch(L.backW, L.backH, 0.024 * S, -0.58, 0.08, { segX: 12, segY: 6, oval: 0.18 })), matChrome));
        backShell.position.set(0, L.backCenterY, L.backCenterZ);
        seatSwivelPivot.add(backShell);

        const backPad = markNamedPart(makeMesh('stool_back_pad', makeCurvedPatch(L.backW - 0.036 * S, L.backH - 0.032 * S, 0.024 * S, -0.58, 0.08, { segX: 12, segY: 6, oval: 0.18 }), matCushion));
        backPad.position.set(0, L.backCenterY, L.backCenterZ + 0.016 * S);
        seatSwivelPivot.add(backPad);

        const spineBrace = makeMesh('stool_back_spine_brace', makeRecessedPanel(L.backW * 0.68, L.backH * 0.56, 0.024 * S, 0.012 * S, 0.009 * S, 0.004 * S, { upAxis: '-z' }), matDarkMetal);
        spineBrace.position.set(0, L.backCenterY, L.backCenterZ - 0.022 * S);
        seatSwivelPivot.add(spineBrace);

        const backNeon = makeMesh('stool_back_neon_bar', makeRoundedBox(L.backW * 0.50, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.5), matGlow, false);
        backNeon.position.set(0, L.backCenterY, L.backCenterZ - 0.030 * S);
        seatSwivelPivot.add(backNeon);

        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                const b = makeMesh(`stool_back_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matChrome);
                b.rotation.x = -Math.PI * 0.5;
                b.position.set(sx * 0.098 * S, L.backCenterY + sy * 0.030 * S, L.backCenterZ - 0.030 * S);
                seatSwivelPivot.add(b);
            }
        }
    }
    boltGeo.dispose();

    // ---- 7. Standard Sockets & Colliders ----
    addSocket('seat_point', seatSwivelPivot, [0, L.seatTopLocalY, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('top_stack', seatSwivelPivot, [0, L.seatTopLocalY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([rubberRing, baseDisc, colOuter], { name: 'col_stool_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(seatSwivelPivot, { name: 'col_stool_seat', type: 'box', parentNode: seatSwivelPivot, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}