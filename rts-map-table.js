// Asset: rts_map_table | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi RTS tactical command table with recessed 3D relief map basin, 512px grid decal,
// sliding intel drawer (prismatic_slide), articulated telemetry monitor arm, and toggleable miniature unit tokens.

export const meta = {
    id: 'rts_map_table',
    name: 'RTS Tactical Map Table',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'tactical_map', 'openable_drawer', 'surface_placement'],
    sceneTags: ['rts', 'map', 'table', 'tactical', 'command', 'strategy', 'furniture', 'warroom', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'command_slate', options: ['command_slate', 'warroom_oak', 'cyber_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tableWidth: { type: 'number', group: 'proportion', default: 1.56, min: 1.24, max: 1.88, step: 0.16 },
        hasHoloTokens: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.10, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Command Slate War Table', values: { colorway: 'command_slate', accentColor: '', tableWidth: 1.56, hasHoloTokens: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Table', values: { colorway: 'warroom_oak', accentColor: '', tableWidth: 1.24, hasHoloTokens: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Command Operations', values: { colorway: 'cyber_navy', accentColor: '', tableWidth: 1.88, hasHoloTokens: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Ops Briefing', values: { colorway: 'command_slate', accentColor: '#00E5FF', tableWidth: 1.72, hasHoloTokens: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Oak Strategic Drafting', values: { colorway: 'warroom_oak', accentColor: '#FF9E2C', tableWidth: 1.40, hasHoloTokens: false, openAmount: 0.2, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_command_chair', 'rts_radar_console', 'warroom_map_rack', 'holographic_globe_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['command_slate', 'warroom_oak', 'cyber_navy'], 'command_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tableWidth = clamp(options.tableWidth, 1.24, 1.88, 1.56);
    const hasHoloTokens = options.hasHoloTokens !== undefined ? Boolean(options.hasHoloTokens) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.90, 1.10, 1.0);

    setAppliedOptions({ colorway, accentColor, tableWidth, hasHoloTokens, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        command_slate: {
            body: '#3C4452', trim: '#525C6E', metal: '#D4A24C', dark: '#262B34',
            terrain: '#5B6B58', mapBg: '#1C2A36', mapGrid: '#3D7A8C', river: '#26789E',
            blue: '#2F6FD6', red: '#C93B4B', parchment: '#E8D8B5', glow: '#00E5FF'
        },
        warroom_oak: {
            body: '#7B502C', trim: '#5B391E', metal: '#D4A24C', dark: '#2E333B',
            terrain: '#78845B', mapBg: '#D8C294', mapGrid: '#8C7048', river: '#4A8AA8',
            blue: '#2C5AA0', red: '#B8363B', parchment: '#F2E5C6', glow: '#FF9E2C'
        },
        cyber_navy: {
            body: '#253147', trim: '#384A69', metal: '#B8C4D0', dark: '#1B212C',
            terrain: '#495D70', mapBg: '#141D2E', mapGrid: '#2B6CB0', river: '#00A8CC',
            blue: '#00B4D8', red: '#FF3B6B', parchment: '#DCE6F2', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.command_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tableW: tableWidth * S,
        tableH: 0.76 * S,
        tableD: 1.02 * S,
        rimH: 0.095 * S,
        rimBorder: 0.092 * S,
        recessDepth: 0.046 * S,
        innerW: (tableWidth - 0.184) * S,
        innerD: (1.02 - 0.184) * S,
        mapFloorY: (0.76 - 0.046) * S,
        apronH: 0.142 * S,
        apronTopY: (0.76 - 0.095 + 0.010) * S,
        legTopY: (0.76 - 0.095 - 0.010) * S,
        legInsetX: (tableWidth * 0.5 - 0.135) * S,
        legInsetZ: (1.02 * 0.5 - 0.125) * S,
        stretcherY: 0.185 * S,
        drawerW: Math.min(0.62, tableWidth * 0.42) * S,
        drawerH: 0.105 * S,
        drawerD: 0.52 * S,
        drawerStroke: 0.30 * S,
        hasHoloTokens
    });

    const smoothVal = roleProfile.smoothness || 2.45;
    const bodyMicro = colorway === 'warroom_oak' ? 'wood' : 'panel_lines';
    const matBody = makeMat('mat_table_body', colorway === 'warroom_oak' ? 'wood_natural' : 'primary_surface', {
        color: pal.body, roughness: colorway === 'warroom_oak' ? 0.72 : 0.64, metalness: 0.04, microKind: bodyMicro
    });
    const matTrim = makeMat('mat_table_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.50, metalness: 0.10, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_table_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDark = makeMat('mat_table_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.80
    });
    const matTerrain = makeMat('mat_map_terrain', 'stone_mineral', {
        color: pal.terrain, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matBlue = makeMat('mat_token_blue', 'cloth_accent', {
        color: pal.blue, roughness: 0.38, metalness: 0.08
    });
    const matRed = makeMat('mat_token_red', 'cloth_accent', {
        color: pal.red, roughness: 0.38, metalness: 0.08
    });
    const matParchment = makeMat('mat_intel_scroll', 'secondary_trim', {
        color: pal.parchment, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_holo_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlass = makeMat('mat_glass_screen', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false
    });

    const matMapDecal = makeCanvasDecal('decal_tactical_map', (ctx, w, h) => {
        ctx.fillStyle = pal.mapBg;
        ctx.fillRect(0, 0, w, h);

        // Topographic elevation contours
        ctx.strokeStyle = pal.mapGrid;
        ctx.globalAlpha = 0.32;
        ctx.lineWidth = 3;
        for (let i = 0; i < 4; i++) {
            ctx.beginPath();
            ctx.ellipse(w * 0.28, h * 0.34, 48 + i * 24, 34 + i * 18, -0.3, 0, Math.PI * 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.ellipse(w * 0.74, h * 0.68, 52 + i * 22, 32 + i * 16, 0.25, 0, Math.PI * 2);
            ctx.stroke();
        }

        // Winding tactical river
        ctx.globalAlpha = 0.78;
        ctx.strokeStyle = pal.river;
        ctx.lineWidth = 24;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.56, 0);
        ctx.bezierCurveTo(w * 0.44, h * 0.32, w * 0.62, h * 0.66, w * 0.46, h);
        ctx.stroke();

        // Tactical grid lines
        ctx.globalAlpha = 0.42;
        ctx.strokeStyle = pal.mapGrid;
        ctx.lineWidth = 2;
        const step = w / 8;
        for (let i = 1; i < 8; i++) {
            ctx.beginPath(); ctx.moveTo(i * step, 0); ctx.lineTo(i * step, h); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(0, i * step); ctx.lineTo(w, i * step); ctx.stroke();
        }

        // Dashed supply/attack route
        ctx.globalAlpha = 0.90;
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 4;
        ctx.setLineDash([12, 8]);
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.52);
        ctx.quadraticCurveTo(w * 0.48, h * 0.42, w * 0.82, h * 0.48);
        ctx.stroke();
        ctx.setLineDash([]);

        // Center objective reticle
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(w * 0.50, h * 0.49, 44, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(w * 0.50, h * 0.49, 24, 0, Math.PI * 2); ctx.stroke();

        // Sector labels & compass
        ctx.fillStyle = pal.parchment;
        ctx.font = 'bold 18px monospace';
        ctx.fillText('SEC-01 WEST', 20, 32, 160);
        ctx.fillText('SEC-04 EAST', w - 150, h - 22, 136);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(w - 54, 54, 24, 0, Math.PI * 2); ctx.stroke();
        ctx.fillText('N', w - 60, 46, 20);
    }, {
        width: 512, height: 512, roughness: 0.58, metalness: 0.04, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.28, nightUseAccent: true
    });

    const matHudDecal = makeCanvasDecal('decal_tactical_hud', (ctx, w, h) => {
        ctx.fillStyle = '#111A26';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 26px monospace';
        ctx.fillText('CMD TELEMETRY', 24, 46, 240);
        ctx.fillStyle = '#2F6FD6';
        ctx.fillRect(24, 72, 180, 22);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(24, 106, 140, 22);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(24, 140, 210, 22);
        ctx.fillStyle = '#E6F4FA';
        ctx.font = '18px monospace';
        ctx.fillText('UNITS: 24 / 30', 24, 202, 210);
        ctx.fillText('SUPPLY: 84%', 24, 230, 210);
        // Mini radar sweep
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(w - 98, h * 0.55, 62, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(w - 98, h * 0.55, 32, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(w - 98, h * 0.55); ctx.lineTo(w - 52, h * 0.34); ctx.stroke();
    }, {
        width: 512, height: 256, roughness: 0.20, metalness: 0.05, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matDialDecal = makeCanvasDecal('decal_radar_dial', (ctx, w, h) => {
        ctx.fillStyle = '#12202B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx.stroke();
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, w * 0.24, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(w * 0.5, h * 0.08); ctx.lineTo(w * 0.5, h * 0.92); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(w * 0.08, h * 0.5); ctx.lineTo(w * 0.92, h * 0.5); ctx.stroke();
        ctx.fillStyle = '#FF9E2C';
        ctx.beginPath(); ctx.arc(w * 0.64, h * 0.36, 9, 0, Math.PI * 2); ctx.fill();
    }, {
        width: 256, height: 256, roughness: 0.18, metalness: 0.05, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('decal_cmd_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#242933';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = pal.metal;
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('TAC-OPS SECTOR IV', w * 0.5, h * 0.62, w - 36);
    }, { width: 512, height: 128, roughness: 0.32, metalness: 0.40, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.command_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_table_body) matByName.mat_table_body.color.set(p.body);
        if (matByName.mat_table_trim) matByName.mat_table_trim.color.set(p.trim);
        if (matByName.mat_table_metal) matByName.mat_table_metal.color.set(p.metal);
        if (matByName.mat_table_dark) matByName.mat_table_dark.color.set(p.dark);
        if (matByName.mat_map_terrain) matByName.mat_map_terrain.color.set(p.terrain);
        if (matByName.mat_token_blue) matByName.mat_token_blue.color.set(p.blue);
        if (matByName.mat_token_red) matByName.mat_token_red.color.set(p.red);
        if (matByName.mat_holo_glow) {
            matByName.mat_holo_glow.color.set(g);
            setDayEmissive(matByName.mat_holo_glow, g, 0.35);
            setNightEmissive(matByName.mat_holo_glow, g, 1.55);
        }
        if (matByName.decal_tactical_map) {
            setDayEmissive(matByName.decal_tactical_map, g, 0.06);
            setNightEmissive(matByName.decal_tactical_map, g, 0.28);
        }
        if (matByName.decal_tactical_hud) {
            setDayEmissive(matByName.decal_tactical_hud, g, 0.22);
            setNightEmissive(matByName.decal_tactical_hud, g, 0.95);
        }
    });

    // ---- 1. PRIMARY: RECESSED TACTICAL MAP BASIN & MAP BOARD ----
    const basinMesh = markNamedPart(makeMesh(
        'table_map_basin',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.tableW, L.rimH, L.tableD, L.rimBorder, L.recessDepth, 0.015 * S, { upAxis: '+y' })),
        matBody
    ));
    basinMesh.position.set(0, L.tableH - L.rimH * 0.5, 0);
    animGroup.add(basinMesh);

    const mapBoard = markNamedPart(makeMesh(
        'table_map_board',
        makeRoundedBox(L.innerW - 0.012 * S, 0.014 * S, L.innerD - 0.012 * S, 0.004 * S, 1, 2.6),
        matDark
    ));
    mapBoard.position.set(0, L.mapFloorY + 0.006 * S, 0);
    animGroup.add(mapBoard);

    mountSurfaceDecal('map_tactical_grid', mapBoard, matMapDecal, [L.innerW - 0.024 * S, L.innerD - 0.024 * S], {
        face: '+y', surfaceOffset: 0.0045
    });

    // 4 chunky corner armor brackets + rivets
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.rimH + 0.012 * S, 0.115 * S, 0.014 * S, 2, smoothVal));
    const rivetGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.011 * S, 0.007 * S], [0.005 * S, 0.011 * S], [0, 0.012 * S]], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bx = sx * (L.tableW * 0.5 - 0.048 * S);
            const bz = sz * (L.tableD * 0.5 - 0.048 * S);
            const brk = makeMesh(`table_corner_bracket_${tag}`, bracketGeo, matMetal);
            brk.position.set(bx, L.tableH - L.rimH * 0.5, bz);
            const riv = makeMesh(`table_corner_rivet_${tag}`, rivetGeo, matDark);
            riv.position.set(bx, L.tableH + 0.004 * S, bz);
            animGroup.add(brk, riv);
        }
    }
    bracketGeo.dispose();
    rivetGeo.dispose();

    // ---- 2. SECONDARY: UNDER-FRAME APRONS, REAR SERVICE BAY & LEGS ----
    const apronY = L.apronTopY - L.apronH * 0.5;
    const apronBack = markNamedPart(makeMesh(
        'table_apron_rear',
        makeRecessedPanel(L.tableW - 0.18 * S, L.apronH, 0.055 * S, 0.026 * S, 0.024 * S, 0.006 * S),
        matTrim
    ));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, apronY, -L.tableD * 0.5 + 0.085 * S);
    animGroup.add(apronBack);

    // Rear service louver fins, power junction box & braided conduit (BACK 3/4 polish)
    const ventGeo = makeRoundedBox(0.24 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const louverL = makeMesh(`rear_louver_l_${i}`, ventGeo, matDark);
        louverL.position.set(L.tableW * 0.24, apronY + (i - 1) * 0.026 * S, -L.tableD * 0.5 + 0.068 * S);
        const louverR = makeMesh(`rear_louver_r_${i}`, ventGeo, matDark);
        louverR.position.set(-L.tableW * 0.24, apronY + (i - 1) * 0.026 * S, -L.tableD * 0.5 + 0.068 * S);
        animGroup.add(louverL, louverR);
    }
    ventGeo.dispose();

    const rearJunction = markNamedPart(makeMesh('rear_power_box', makeRoundedBox(0.22 * S, 0.095 * S, 0.055 * S, 0.010 * S, 2, 2.5), matDark));
    rearJunction.position.set(0, apronY - 0.01 * S, -L.tableD * 0.5 + 0.055 * S);
    const rearLed = makeMesh('rear_status_led', makeRoundedBox(0.11 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5), matGlow, false);
    rearLed.position.set(0, apronY + 0.02 * S, -L.tableD * 0.5 + 0.026 * S);
    const conduitGeo = makeTaperedTube([
        [0.06 * S, apronY - 0.04 * S, -L.tableD * 0.5 + 0.055 * S],
        [0.14 * S, apronY - 0.13 * S, -L.tableD * 0.5 + 0.08 * S],
        [0.24 * S, apronY - 0.05 * S, -L.tableD * 0.5 + 0.09 * S]
    ], 0.012 * S, 10, 8);
    const rearConduit = makeMesh('rear_power_conduit', conduitGeo, matMetal);
    animGroup.add(rearJunction, rearLed, rearConduit);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = makeMesh(`table_apron_side_${tag}`, makeRoundedBox(0.046 * S, L.apronH, L.tableD - 0.20 * S, 0.009 * S, 1, 2.5), matTrim);
        sideApron.position.set(sgn * (L.tableW * 0.5 - 0.105 * S), apronY, 0);
        animGroup.add(sideApron);
    }

    // Front apron beams flanking the sliding drawer
    const sideFrontW = Math.max(0.14 * S, (L.tableW - 0.22 * S - L.drawerW - 0.03 * S) * 0.5);
    for (const sgn of [-1, 1]) {
        const frontFlank = makeMesh(`table_apron_front_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(sideFrontW, L.apronH, 0.042 * S, 0.008 * S, 1, 2.5), matTrim);
        frontFlank.position.set(sgn * (L.drawerW * 0.5 + sideFrontW * 0.5 + 0.015 * S), apronY, L.tableD * 0.5 - 0.085 * S);
        animGroup.add(frontFlank);
    }

    // Sculpted pedestal legs with brass ferrules + H-stretcher continuity
    const legGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.038 * S, 0.032 * S], [0.028 * S, 0.065 * S],
        [0.034 * S, 0.22 * S], [0.044 * S, L.legTopY - 0.04 * S], [0.048 * S, L.legTopY], [0, L.legTopY]
    ], 10);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.040 * S, 0.045 * S], [0.031 * S, 0.075 * S], [0, 0.075 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legInsetX;
            const lz = sz * L.legInsetZ;
            const leg = markNamedPart(makeMesh(`table_leg_${tag}`, legGeo, matDark));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`table_ferrule_${tag}`, ferruleGeo, matMetal);
            fer.position.set(lx, 0, lz);
            animGroup.add(leg, fer);
        }
        makeStrutBetween(
            `table_side_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * L.legInsetX, L.stretcherY, -L.legInsetZ],
            [sx * L.legInsetX, L.stretcherY, L.legInsetZ],
            0.020 * S, matDark, { parent: animGroup, embed: 0.018 * S }
        );
    }
    makeStrutBetween(
        'table_center_stretcher',
        [-L.legInsetX, L.stretcherY, -0.04 * S],
        [L.legInsetX, L.stretcherY, -0.04 * S],
        0.022 * S, matMetal, { parent: animGroup, embed: 0.02 * S }
    );
    legGeo.dispose();
    ferruleGeo.dispose();

    // ---- 3. FRONT COMMAND CONSOLE BEZEL, RADAR DIAL & PLAQUE ----
    const frontConsole = markNamedPart(makeMesh(
        'table_front_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.042 * S, 0.075 * S, 0.010 * S, 2, 2.5)),
        matTrim
    ));
    frontConsole.position.set(-L.tableW * 0.24, L.tableH + 0.014 * S, L.tableD * 0.5 - 0.048 * S);
    animGroup.add(frontConsole);

    const dialBezelGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.012 * S], [0.028 * S, 0.015 * S], [0, 0.015 * S]], 14);
    const dialBezel = makeMesh('console_radar_bezel', dialBezelGeo, matMetal);
    dialBezel.position.set(-L.tableW * 0.24 - 0.14 * S, L.tableH + 0.032 * S, L.tableD * 0.5 - 0.048 * S);
    animGroup.add(dialBezel);
    mountSurfaceDecal('console_radar_face', dialBezel, matDialDecal, [0.050 * S, 0.050 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });
    dialBezelGeo.dispose();

    const btnGeo = makeRoundedBox(0.026 * S, 0.012 * S, 0.020 * S, 0.004 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const btnMat = i === 0 ? matGlow : (i === 1 ? matRed : matMetal);
        const btn = makeMesh(`console_button_${i}`, btnGeo, btnMat, i !== 0);
        btn.position.set(-L.tableW * 0.24 + (-0.04 + i * 0.055) * S, L.tableH + 0.036 * S, L.tableD * 0.5 - 0.048 * S);
        animGroup.add(btn);
    }
    btnGeo.dispose();

    // Front brass nameplate plaque mounted cleanly proud of basin front
    const plaqueFrame = makeMesh('table_front_plaque', makeRoundedBox(0.24 * S, 0.054 * S, 0.012 * S, 0.004 * S, 1, 2.5), matMetal);
    mountOnBounds(plaqueFrame, basinMesh, '+z', 0.002 * S, [L.tableW * 0.24, 0, 0], animGroup);
    mountSurfaceDecal('table_plaque_text', plaqueFrame, matPlaqueDecal, [0.22 * S, 0.046 * S], {
        face: '+z', surfaceOffset: 0.0045
    });

    // ---- 4. ARTICULATED SLIDING TACTICAL DRAWER (PRISMATIC_SLIDE) ----
    const drawerPivot = markNamedPart(mountPivotAtLocal(
        'drawer_main_pivot', animGroup, [0, apronY, L.tableD * 0.5 - 0.072 * S],
        {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
        }
    ));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'tactical_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matBody
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'tactical_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.008 * S, 2, 2.5)),
        matBody
    );
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh(
        'tactical_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.022 * S, 0.028 * S, 0.006 * S, 1, 2.6)),
        matMetal
    );
    drawerPull.position.set(0, 0, 0.028 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // Rolled tactical map scrolls inside the drawer cavity
    const scrollGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.020 * S, L.drawerW * 0.72], [0, L.drawerW * 0.72]], 10);
    for (let i = 0; i < 2; i++) {
        const scroll = makeMesh(`drawer_intel_scroll_${i}`, scrollGeo, matParchment);
        scroll.rotation.z = Math.PI * 0.5;
        scroll.position.set(L.drawerW * 0.36, -0.014 * S, (-0.12 - i * 0.068) * S);
        drawerOff.add(scroll);
    }
    scrollGeo.dispose();

    // ---- 5. ASYMMETRIC HERO FOCAL ACCENT: TELEMETRY MONITOR BOOM (BACK-LEFT) ----
    const armBaseX = -L.tableW * 0.5 + 0.08 * S;
    const armBaseZ = -L.tableD * 0.5 + 0.08 * S;
    const armClamp = makeMesh('monitor_arm_clamp', makeRoundedBox(0.085 * S, 0.042 * S, 0.085 * S, 0.010 * S, 2, 2.5), matDark);
    armClamp.position.set(armBaseX, L.tableH + 0.014 * S, armBaseZ);
    animGroup.add(armClamp);

    const monitorArmPivot = markNamedPart(mountPivotAtLocal(
        'monitor_arm_pivot', animGroup, [armBaseX, L.tableH + 0.03 * S, armBaseZ],
        { role: 'console_swivel', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-35, 35] } }
    ));
    const monitorArmOff = makeOffsetGroup(monitorArmPivot, 'monitor_arm_offset', { rot: [0, 0.42, 0] });
    makeStrutBetween('monitor_arm_mast', [0, -0.01 * S, 0], [0, 0.24 * S, -0.03 * S], 0.016 * S, matMetal, { parent: monitorArmOff });
    makeStrutBetween('monitor_arm_boom', [0, 0.23 * S, -0.03 * S], [0.05 * S, 0.27 * S, 0.04 * S], 0.014 * S, matDark, { parent: monitorArmOff });

    const screenHousing = markNamedPart(makeMesh(
        'telemetry_monitor_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.20 * S, 0.034 * S, 0.012 * S, 2, 2.5)),
        matDark
    ));
    screenHousing.position.set(0.06 * S, 0.28 * S, 0.055 * S);
    screenHousing.rotation.x = 0.16;
    monitorArmOff.add(screenHousing);
    mountSurfaceDecal('telemetry_hud_screen', screenHousing, matHudDecal, [0.32 * S, 0.165 * S], {
        face: '+z', surfaceOffset: 0.0045
    });
    const screenGlass = makeMesh('telemetry_monitor_glass', makeRoundedBox(0.325 * S, 0.17 * S, 0.004 * S, 0.002 * S, 1, 2.6), matGlass, false);
    screenGlass.position.set(0, 0, 0.022 * S);
    screenHousing.add(screenGlass);

    // ---- 6. 3D RELIEF TERRAIN MESAS INSIDE MAP BAY ----
    const hillW = makeMesh('map_relief_ridge_west', makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 7, amp: 0.12, scaleX: 1.25, scaleY: 0.30, scaleZ: 0.95, seed: 17 }), matTerrain);
    hillW.position.set(-L.innerW * 0.24, L.mapFloorY + 0.016 * S, -L.innerD * 0.16);
    const hillE = makeMesh('map_relief_ridge_east', makeSmoothBlob(0.15 * S, { wSeg: 10, hSeg: 7, amp: 0.14, scaleX: 1.15, scaleY: 0.28, scaleZ: 1.10, seed: 41 }), matTerrain);
    hillE.position.set(L.innerW * 0.26, L.mapFloorY + 0.015 * S, L.innerD * 0.18);
    const centerMesa = makeMesh('map_relief_center_mesa', makeSmoothBlob(0.12 * S, { wSeg: 10, hSeg: 7, amp: 0.10, scaleX: 1.05, scaleY: 0.24, scaleZ: 0.90, seed: 73 }), matTerrain);
    centerMesa.position.set(0, L.mapFloorY + 0.012 * S, 0);
    animGroup.add(hillW, hillE, centerMesa);

    // ---- 7. STRUCTURE TOGGLE: RTS MINIATURE TOKENS & HOLOGRAM VS DRAFTING TOOLS ----
    if (hasHoloTokens) {
        // Blue Citadel (West)
        const baseBlue = markNamedPart(makeMesh('token_citadel_blue', makeRoundedBox(0.11 * S, 0.072 * S, 0.11 * S, 0.012 * S, 2, 2.4), matBlue));
        baseBlue.position.set(-L.innerW * 0.34, L.mapFloorY + 0.036 * S, 0.04 * S);
        const spireBlueGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.022 * S, 0.055 * S], [0.004 * S, 0.095 * S], [0, 0.098 * S]], 8);
        const spireBlue = makeMesh('token_spire_blue', spireBlueGeo, matMetal);
        spireBlue.position.set(-L.innerW * 0.34, L.mapFloorY + 0.068 * S, 0.04 * S);
        animGroup.add(baseBlue, spireBlue);
        spireBlueGeo.dispose();

        // Red Stronghold (East)
        const baseRed = markNamedPart(makeMesh('token_stronghold_red', makeRoundedBox(0.115 * S, 0.068 * S, 0.115 * S, 0.012 * S, 2, 2.4), matRed));
        baseRed.position.set(L.innerW * 0.34, L.mapFloorY + 0.034 * S, -0.05 * S);
        const turretRed = makeMesh('token_turret_red', makeRoundedBox(0.058 * S, 0.042 * S, 0.058 * S, 0.010 * S, 1, 2.5), matMetal);
        turretRed.position.set(L.innerW * 0.34, L.mapFloorY + 0.082 * S, -0.05 * S);
        animGroup.add(baseRed, turretRed);

        // 6 miniature unit strategy pawns (3 Blue, 3 Red)
        const pawnGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.022 * S, 0.012 * S], [0.012 * S, 0.038 * S],
            [0.018 * S, 0.052 * S], [0.014 * S, 0.066 * S], [0, 0.070 * S]
        ], 10);
        const unitCoords = [
            { tag: 'blue_1', x: -L.innerW * 0.16, z: 0.14 * S, mat: matBlue },
            { tag: 'blue_2', x: -L.innerW * 0.12, z: -0.08 * S, mat: matBlue },
            { tag: 'blue_3', x: -L.innerW * 0.24, z: 0.22 * S, mat: matBlue },
            { tag: 'red_1', x: L.innerW * 0.15, z: -0.14 * S, mat: matRed },
            { tag: 'red_2', x: L.innerW * 0.11, z: 0.08 * S, mat: matRed },
            { tag: 'red_3', x: L.innerW * 0.22, z: -0.22 * S, mat: matRed }
        ];
        for (const u of unitCoords) {
            const pawn = makeMesh(`token_unit_${u.tag}`, pawnGeo, u.mat);
            pawn.position.set(u.x, L.mapFloorY + 0.008 * S, u.z);
            pawn.rotation.y = (rand() - 0.5) * 0.5;
            animGroup.add(pawn);
        }
        pawnGeo.dispose();

        // Central Holographic Objective Ring & Spinning Core Crystal
        const ringGeo = new THREE.TorusGeometry(0.135 * S, 0.008 * S, 8, 24);
        const objRing = makeMesh('holo_objective_ring', ringGeo, matGlow, false);
        objRing.rotation.x = Math.PI * 0.5;
        objRing.position.set(0, L.mapFloorY + 0.052 * S, 0);
        objRing.userData.allowFloat = true;
        animGroup.add(objRing);

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.mapFloorY + 0.125 * S, 0], {
            role: 'energy_core', kind: 'rigid_pivot', axes: ['y'],
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012, bobHz: 0.8 }
        }));
        const crystalGeo = makeLatheProfile([[0, -0.042 * S], [0.024 * S, 0], [0, 0.048 * S]], 6);
        const crystalMesh = makeMesh('holo_objective_crystal', crystalGeo, matGlow, false);
        crystalMesh.userData.allowFloat = true;
        corePivot.add(crystalMesh);
        crystalGeo.dispose();
    } else {
        // Clean strategic drafting kit (parallel brass ruler + map weights)
        const ruler = markNamedPart(makeMesh('drafting_brass_ruler', makeRoundedBox(0.38 * S, 0.010 * S, 0.042 * S, 0.003 * S, 1, 2.5), matMetal));
        ruler.position.set(-L.innerW * 0.14, L.mapFloorY + 0.016 * S, 0.22 * S);
        ruler.rotation.y = 0.24;
        const weightGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.026 * S, 0.022 * S], [0.012 * S, 0.036 * S], [0, 0.038 * S]], 10);
        const weightA = makeMesh('map_corner_weight_a', weightGeo, matMetal);
        weightA.position.set(L.innerW * 0.36, L.mapFloorY + 0.009 * S, -L.innerD * 0.34);
        const weightB = makeMesh('map_corner_weight_b', weightGeo, matMetal);
        weightB.position.set(-L.innerW * 0.36, L.mapFloorY + 0.009 * S, L.innerD * 0.34);
        animGroup.add(ruler, weightA, weightB);
        weightGeo.dispose();
    }

    // ---- 8. SOCKETS & ANALYTICAL COLLIDERS ----
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('monitor_slot', monitorArmOff, [0.06 * S, 0.28 * S, 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('cup_slot', animGroup, [L.tableW * 0.5 - L.rimBorder * 0.52, L.tableH, L.tableD * 0.5 - L.rimBorder * 0.54], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_rts_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}