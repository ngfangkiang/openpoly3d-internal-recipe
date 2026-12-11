// Asset: table_foosball_game | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi tournament foosball table with hollow recessed pitch,
// articulated spinning player rods, pull-out ball drawer, and optional stadium light arch.

export const meta = {
    id: 'table_foosball_game',
    name: 'Table Foosball Game',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['game_table', 'openable_drawer', 'rotary_rods', 'surface_placement'],
    sceneTags: ['foosball', 'game_table', 'furniture', 'interior', 'recreation', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_walnut', options: ['classic_walnut', 'arcade_crimson', 'nordic_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tableLength: { type: 'number', group: 'proportion', default: 1.38, min: 1.18, max: 1.54, step: 0.08 },
        rodCount: { type: 'number', group: 'structure', default: 8, min: 4, max: 8, step: 2 },
        hasStadiumLights: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Tournament Walnut Table', values: { colorway: 'classic_walnut', accentColor: '', tableLength: 1.38, rodCount: 8, hasStadiumLights: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Compact 4-Rod Oak', values: { colorway: 'nordic_oak', accentColor: '', tableLength: 1.18, rodCount: 4, hasStadiumLights: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Pro Arcade Open', values: { colorway: 'arcade_crimson', accentColor: '', tableLength: 1.54, rodCount: 8, hasStadiumLights: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Night Stadium Match', values: { colorway: 'arcade_crimson', accentColor: '#00E5FF', tableLength: 1.46, rodCount: 8, hasStadiumLights: true, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Open-Top 6-Rod Lounge', values: { colorway: 'nordic_oak', accentColor: '#FF9E2C', tableLength: 1.30, rodCount: 6, hasStadiumLights: false, openAmount: 0.2, nightMode: false } }
    },
    relatedAssets: ['arcade_air_hockey_table', 'lounge_bar_stool', 'wall_dartboard_cabinet', 'neon_game_room_sign'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_walnut', 'arcade_crimson', 'nordic_oak'], 'classic_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tableLength = clamp(options.tableLength, 1.18, 1.54, 1.38);
    const rawRods = clampInt(options.rodCount, 4, 8, 8);
    const rodCount = rawRods <= 4 ? 4 : rawRods <= 6 ? 6 : 8;
    const hasStadiumLights = options.hasStadiumLights !== undefined ? Boolean(options.hasStadiumLights) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, tableLength, rodCount, hasStadiumLights, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_walnut: {
            wood: '#7A4F2B', woodDark: '#523219', trim: '#D4A24C', frame: '#2E343E',
            pitch: '#3B8C5A', teamA: '#C93B4B', teamB: '#2F6FD6', glow: '#FF9E2C'
        },
        arcade_crimson: {
            wood: '#323846', woodDark: '#20242E', trim: '#C4D0DC', frame: '#1D212A',
            pitch: '#2F8254', teamA: '#E0434B', teamB: '#F2B830', glow: '#00E5FF'
        },
        nordic_oak: {
            wood: '#CFA97E', woodDark: '#9C734B', trim: '#B8C4D0', frame: '#3F4754',
            pitch: '#4A9C62', teamA: '#D1495B', teamB: '#2E66B8', glow: '#FFE082'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tableW: tableLength,
        tableD: 0.74,
        tableH: 0.86,
        cabH: 0.28,
        cabBotY: 0.58,
        wallT: 0.044,
        innerW: tableLength - 0.088,
        innerD: 0.74 - 0.088,
        pitchY: 0.73,
        rodY: 0.805,
        goalW: 0.21,
        goalH: 0.088,
        legInsetX: 0.105,
        legInsetZ: 0.095,
        rFoot: 0.036,
        rRod: 0.0085,
        rHandle: 0.019,
        rBumper: 0.017,
        rBushing: 0.016,
        rBall: 0.018,
        rHead: 0.013,
        rBead: 0.012,
        drawerW: 0.30,
        drawerH: 0.095,
        drawerD: 0.24,
        drawerStroke: 0.17,
        rodCount,
        hasStadiumLights: hasStadiumLights ? 1 : 0
    });

    const smooth = roleProfile.smoothness || 2.4;

    const matWood = makeMat('mat_foos_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matWoodDark = makeMat('mat_foos_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.03 });
    const matTrim = makeMat('mat_foos_trim', 'metal_hardware', { color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matChrome = makeMat('mat_foos_chrome', 'metal_hardware', { color: '#C8D2DC', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92 });
    const matFrame = makeMat('mat_foos_frame', 'metal_hardware', { color: pal.frame, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82 });
    const matPitch = makeMat('mat_foos_pitch', 'primary_surface', { color: pal.pitch, roughness: 0.86, metalness: 0.01, microKind: 'cloth' });
    const matRubber = makeMat('mat_foos_rubber', 'secondary_trim', { color: '#262A32', roughness: 0.88, metalness: 0.02, microKind: 'knurled_grip' });
    const matTeamA = makeMat('mat_foos_team_a', 'cloth_accent', { color: pal.teamA, roughness: 0.42, metalness: 0.04 });
    const matTeamB = makeMat('mat_foos_team_b', 'cloth_accent', { color: pal.teamB, roughness: 0.42, metalness: 0.04 });
    const matSkin = makeMat('mat_foos_skin', 'organic_skin', { color: '#F4C6A8', roughness: 0.46, metalness: 0.02 });
    const matBall = makeMat('mat_foos_ball', 'secondary_trim', { color: '#FFF6E5', roughness: 0.16, metalness: 0.04 });
    const matGlow = makeMat('mat_foos_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPitchDecal = makeCanvasDecal('mat_foos_pitch_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const stripes = 10;
        for (let i = 0; i < stripes; i++) {
            ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
            ctx.fillRect((i * w) / stripes, 0, w / stripes, h);
        }
        ctx.strokeStyle = 'rgba(255,255,255,0.92)';
        ctx.lineWidth = 6;
        const pad = 16;
        ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, pad);
        ctx.lineTo(w * 0.5, h - pad);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, h * 0.22, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,0.95)';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, 7, 0, Math.PI * 2);
        ctx.fill();
        const boxW = w * 0.15;
        const boxH = h * 0.54;
        const goalW = w * 0.06;
        const goalH = h * 0.30;
        ctx.strokeRect(pad, (h - boxH) * 0.5, boxW, boxH);
        ctx.strokeRect(pad, (h - goalH) * 0.5, goalW, goalH);
        ctx.strokeRect(w - pad - boxW, (h - boxH) * 0.5, boxW, boxH);
        ctx.strokeRect(w - pad - goalW, (h - goalH) * 0.5, goalW, goalH);
    }, { width: 512, height: 256, roughness: 0.82, metalness: 0.0 });

    const matPlaqueDecal = makeCanvasDecal('mat_foos_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#20242C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CHAMPION FOOSBALL', w * 0.5, h * 0.52, w - 48);
    }, { width: 512, height: 128, roughness: 0.35, metalness: 0.2, transparent: false });

    const matScoreDecal = makeCanvasDecal('mat_foos_score_decal', (ctx, w, h) => {
        ctx.fillStyle = '#141820';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#FF5E6C';
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('03', w * 0.26, h * 0.56, w * 0.34);
        ctx.fillStyle = '#FFF6E5';
        ctx.fillText('-', w * 0.50, h * 0.54, w * 0.14);
        ctx.fillStyle = '#58A6FF';
        ctx.fillText('02', w * 0.74, h * 0.56, w * 0.34);
    }, {
        width: 512, height: 160, roughness: 0.18, metalness: 0.05, transparent: false,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_foos_wood) matByName.mat_foos_wood.color.set(p.wood);
        if (matByName.mat_foos_wood_dark) matByName.mat_foos_wood_dark.color.set(p.woodDark);
        if (matByName.mat_foos_trim) matByName.mat_foos_trim.color.set(p.trim);
        if (matByName.mat_foos_frame) matByName.mat_foos_frame.color.set(p.frame);
        if (matByName.mat_foos_pitch) matByName.mat_foos_pitch.color.set(p.pitch);
        if (matByName.mat_foos_team_a) matByName.mat_foos_team_a.color.set(p.teamA);
        if (matByName.mat_foos_team_b) matByName.mat_foos_team_b.color.set(p.teamB);
        if (matByName.mat_foos_glow) {
            matByName.mat_foos_glow.color.set(g);
            setDayEmissive(matByName.mat_foos_glow, g, 0.22);
            setNightEmissive(matByName.mat_foos_glow, g, 1.55);
        }
    });

    // ---- 1. Tapered Legs, Leveling Feet & Cross-Braces ----
    const legH = L.cabBotY + 0.018 - 0.026;
    const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082, legH, 0.082, 0.014, 2, smooth, 1.24));
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot, 0.012], [L.rFoot * 0.78, 0.026], [L.rFoot * 0.62, 0.036], [0, 0.036]
    ], 12);
    const footRingGeo = makeLatheProfile([
        [0, 0.022], [L.rFoot * 0.84, 0.022], [L.rFoot * 0.84, 0.034], [0, 0.034]
    ], 12);

    const legX = L.tableW * 0.5 - L.legInsetX;
    const legZ = L.tableD * 0.5 - L.legInsetZ;

    for (const sx of [-1, 1]) {
        const xTag = sx > 0 ? 'l' : 'r';
        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const lx = sx * legX;
            const lz = sz * legZ;
            const leg = markNamedPart(makeMesh(`foos_leg_${xTag}_${zTag}`, legGeo, matWoodDark));
            leg.position.set(lx, 0.026 + legH * 0.5, lz);
            const foot = makeMesh(`foos_foot_${xTag}_${zTag}`, footGeo, matRubber);
            foot.position.set(lx, 0, lz);
            const ring = makeMesh(`foos_foot_ring_${xTag}_${zTag}`, footRingGeo, matTrim);
            ring.position.set(lx, 0, lz);
            animGroup.add(leg, foot, ring);

            makeStrutBetween(
                `foos_gusset_${xTag}_${zTag}`,
                [lx, 0.42, lz],
                [lx - sx * 0.14, L.cabBotY + 0.012, lz - sz * 0.06],
                0.014, matFrame, { parent: animGroup, embed: 0.018 }
            );
        }
        makeStrutBetween(
            `foos_brace_side_${xTag}`,
            [sx * legX, 0.21, -legZ],
            [sx * legX, 0.21, legZ],
            0.018, matChrome, { parent: animGroup, embed: 0.02 }
        );
    }
    makeStrutBetween('foos_brace_center_x', [-legX, 0.236, 0], [legX, 0.236, 0], 0.015, matFrame, { parent: animGroup, embed: 0.02 });
    const braceCouplerGeo = makeRoundedBox(0.044, 0.056, 0.044, 0.008, 1, 2.5);
    for (const sx of [-1, 1]) {
        const coupler = makeMesh(`foos_brace_coupler_${sx > 0 ? 'l' : 'r'}`, braceCouplerGeo, matTrim);
        coupler.position.set(sx * legX, 0.223, 0);
        animGroup.add(coupler);
    }
    legGeo.dispose(); footGeo.dispose(); footRingGeo.dispose(); braceCouplerGeo.dispose();

    // ---- 2. Cabinet Shell, Hollow Arena, Pitch & Recessed Goal Mouths ----
    const floorSlab = makeMesh('foos_cabinet_floor', makeRoundedBox(L.tableW - 0.024, 0.036, L.tableD - 0.024, 0.008, 1, 2.5), matWoodDark);
    floorSlab.position.set(0, L.cabBotY + 0.018, 0);
    animGroup.add(floorSlab);

    const pitchSlab = markNamedPart(makeMesh('foos_pitch_deck', makeRoundedBox(L.innerW + 0.008, 0.020, L.innerD + 0.008, 0.004, 1, 2.6), matPitch));
    pitchSlab.position.set(0, L.pitchY - 0.010, 0);
    animGroup.add(pitchSlab);

    mountSurfaceDecal('foos_pitch_lines', pitchSlab, matPitchDecal, [L.innerW * 0.96, L.innerD * 0.94], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const sideWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.cabH, L.wallT, 0.010, 2, smooth));
    const sideTrimPanelGeo = makeRecessedPanel(L.tableW * 0.72, L.cabH * 0.56, 0.018, 0.022, 0.010, 0.004);
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'front' : 'back';
        const wall = markNamedPart(makeMesh(`foos_wall_${tag}`, sideWallGeo, matWood));
        wall.position.set(0, L.cabBotY + L.cabH * 0.5, sz * (L.tableD * 0.5 - L.wallT * 0.5));
        animGroup.add(wall);

        const panel = makeMesh(`foos_side_panel_${tag}`, sideTrimPanelGeo, matWoodDark);
        if (sz < 0) panel.rotation.y = Math.PI;
        panel.position.set(0, L.cabBotY + L.cabH * 0.56, sz * (L.tableD * 0.5 + 0.006));
        animGroup.add(panel);
    }
    sideWallGeo.dispose(); sideTrimPanelGeo.dispose();

    const frontPlaque = makeMesh('foos_front_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.072, 0.014, 0.004, 1, 2.5)), matTrim);
    frontPlaque.position.set(0, L.cabBotY + L.cabH * 0.74, L.tableD * 0.5 + 0.018);
    animGroup.add(frontPlaque);
    mountSurfaceDecal('foos_front_plaque_text', frontPlaque, matPlaqueDecal, [0.33, 0.056], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const rearBadge = makeMesh('foos_rear_service_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.084, 0.014, 0.005, 1, 2.5)), matFrame);
    rearBadge.position.set(0, L.cabBotY + L.cabH * 0.56, -(L.tableD * 0.5 + 0.018));
    animGroup.add(rearBadge);
    mountSurfaceDecal('foos_rear_plaque_text', rearBadge, matPlaqueDecal, [0.28, 0.052], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const endSillH = L.pitchY - L.cabBotY;
    const endHeadH = L.tableH - (L.pitchY + L.goalH);
    const cheekW = (L.innerD - L.goalW) * 0.5;
    const endSillGeo = makeRoundedBox(L.wallT, endSillH, L.innerD, 0.006, 1, 2.5);
    const endHeadGeo = makeRoundedBox(L.wallT, endHeadH, L.innerD, 0.006, 1, 2.5);
    const endCheekGeo = makeRoundedBox(L.wallT, L.goalH + 0.004, cheekW, 0.006, 1, 2.5);
    const goalHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, L.goalH + 0.044, L.goalW + 0.048, 0.010, 2, 2.4));
    const goalBackGeo = makeRoundedBox(0.016, L.goalH + 0.018, L.goalW + 0.016, 0.004, 1, 2.5);
    const goalLedGeo = makeRoundedBox(0.014, 0.010, L.goalW * 0.84, 0.003, 1, 2.5);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const ex = sx * (L.tableW * 0.5 - L.wallT * 0.5);
        const sill = makeMesh(`foos_end_sill_${tag}`, endSillGeo, matWood);
        sill.position.set(ex, L.cabBotY + endSillH * 0.5, 0);
        const head = makeMesh(`foos_end_head_${tag}`, endHeadGeo, matWood);
        head.position.set(ex, L.tableH - endHeadH * 0.5, 0);
        animGroup.add(sill, head);

        for (const sz of [-1, 1]) {
            const cheek = makeMesh(`foos_end_cheek_${tag}_${sz > 0 ? 'f' : 'b'}`, endCheekGeo, matWood);
            cheek.position.set(ex, L.pitchY + L.goalH * 0.5, sz * (L.goalW * 0.5 + cheekW * 0.5));
            animGroup.add(cheek);
        }

        const hood = markNamedPart(makeMesh(`foos_goal_hood_${tag}`, goalHoodGeo, matWoodDark));
        hood.position.set(sx * (L.tableW * 0.5 + 0.022), L.pitchY + L.goalH * 0.44, 0);
        const backNet = makeMesh(`foos_goal_net_${tag}`, goalBackGeo, matFrame);
        backNet.position.set(sx * (L.tableW * 0.5 + 0.006), L.pitchY + L.goalH * 0.5, 0);
        const led = makeMesh(`foos_goal_led_${tag}`, goalLedGeo, matGlow, false);
        led.position.set(sx * (L.innerW * 0.5 + 0.008), L.pitchY + L.goalH - 0.008, 0);
        animGroup.add(hood, backNet, led);
    }
    endSillGeo.dispose(); endHeadGeo.dispose(); endCheekGeo.dispose();
    goalHoodGeo.dispose(); goalBackGeo.dispose(); goalLedGeo.dispose();

    // Top Rim Rails & Corner Protective Caps
    const rimSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW + 0.016, 0.020, L.wallT + 0.014, 0.007, 2, 2.5));
    const rimEndGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT + 0.014, 0.020, L.innerD - 0.008, 0.007, 2, 2.5));
    const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, L.cabH + 0.012, 0.068, 0.012, 2, 2.4));
    const rivetGeo = new THREE.SphereGeometry(0.007, 7, 5);
    for (const sz of [-1, 1]) {
        const rim = makeMesh(`foos_rim_side_${sz > 0 ? 'f' : 'b'}`, rimSideGeo, matWoodDark);
        rim.position.set(0, L.tableH + 0.008, sz * (L.tableD * 0.5 - L.wallT * 0.5));
        animGroup.add(rim);
    }
    for (const sx of [-1, 1]) {
        const rim = makeMesh(`foos_rim_end_${sx > 0 ? 'l' : 'r'}`, rimEndGeo, matWoodDark);
        rim.position.set(sx * (L.tableW * 0.5 - L.wallT * 0.5), L.tableH + 0.008, 0);
        animGroup.add(rim);
        for (const sz of [-1, 1]) {
            const cap = makeMesh(`foos_corner_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerCapGeo, matTrim);
            cap.position.set(sx * (L.tableW * 0.5 - 0.024), L.cabBotY + L.cabH * 0.5, sz * (L.tableD * 0.5 - 0.024));
            animGroup.add(cap);
            for (const ry of [L.cabBotY + 0.06, L.tableH - 0.05]) {
                const riv = makeMesh(`foos_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${Math.round(ry * 100)}`, rivetGeo, matChrome);
                riv.position.set(sx * (L.tableW * 0.5 + 0.008), ry, sz * (L.tableD * 0.5 - 0.024));
                animGroup.add(riv);
            }
        }
    }
    rimSideGeo.dispose(); rimEndGeo.dispose(); cornerCapGeo.dispose(); rivetGeo.dispose();

    // ---- 3. Abacus Bead Score Counters (Both Ends) ----
    const postGeo = makeRoundedBox(0.018, 0.044, 0.018, 0.004, 1, 2.5);
    const beadGeo = makeLatheProfile([
        [0, -0.010], [L.rBead * 0.72, -0.010], [L.rBead, 0], [L.rBead * 0.72, 0.010], [0, 0.010]
    ], 10);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const ex = sx * (L.tableW * 0.5 - L.wallT * 0.5);
        const sy = L.tableH + 0.038;
        const halfSpan = 0.14;
        for (const sz of [-1, 1]) {
            const post = makeMesh(`foos_score_post_${tag}_${sz > 0 ? 'f' : 'b'}`, postGeo, matFrame);
            post.position.set(ex, L.tableH + 0.028, sz * halfSpan);
            animGroup.add(post);
        }
        makeStrutBetween(`foos_score_bar_${tag}`, [ex, sy, -halfSpan], [ex, sy, halfSpan], 0.0045, matChrome, { parent: animGroup, embed: 0.008 });
        const bMat = sx > 0 ? matTeamB : matTeamA;
        const beadOffsets = [-0.105, -0.080, -0.055, 0.068, 0.094];
        for (let bi = 0; bi < beadOffsets.length; bi++) {
            const bead = makeMesh(`foos_score_bead_${tag}_${bi}`, beadGeo, bMat);
            bead.rotation.x = Math.PI * 0.5;
            bead.position.set(ex, sy, beadOffsets[bi]);
            animGroup.add(bead);
        }
    }
    postGeo.dispose(); beadGeo.dispose();

    // ---- 4. Pull-Out Ball & Coin Drawer (Prismatic Slide) ----
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_ball_pivot', animGroup, [0, L.cabBotY + 0.062, L.tableD * 0.5 - 0.012], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_ball_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerTray = markNamedPart(makeMesh('foos_drawer_tray', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018, L.drawerH * 0.72, 0.004, { upAxis: '+y' }), matWoodDark));
    drawerTray.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFace = makeMesh('foos_drawer_face', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016, L.drawerH + 0.010, 0.020, 0.006, 2, 2.5)), matFrame);
    drawerFace.position.set(0, 0, 0.010);
    const drawerPull = makeMesh('foos_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.095, 0.018, 0.020, 0.005, 1, 2.5)), matTrim);
    drawerPull.position.set(0, 0, 0.024);
    drawerOff.add(drawerTray, drawerFace, drawerPull);

    const ballGeo = new THREE.SphereGeometry(L.rBall, 12, 10);
    for (const bx of [-0.045, 0.032]) {
        const spareBall = makeMesh(`foos_spare_ball_${bx < 0 ? '1' : '2'}`, ballGeo, matBall);
        spareBall.position.set(bx, -L.drawerH * 0.22 + L.rBall, -L.drawerD * 0.36);
        drawerOff.add(spareBall);
    }

    // Active Match Ball on Pitch
    const matchBall = markNamedPart(makeMesh('foos_match_ball', ballGeo, matBall));
    matchBall.position.set(openAmount * 0.14, L.pitchY + L.rBall, openAmount * 0.04);
    animGroup.add(matchBall);
    ballGeo.dispose();

    // ---- 5. Articulated Spinning Player Rods & Chibi Figurines ----
    const ROD_LAYOUTS = {
        4: [
            { team: 'a', count: 1 }, { team: 'b', count: 2 },
            { team: 'a', count: 2 }, { team: 'b', count: 1 }
        ],
        6: [
            { team: 'a', count: 1 }, { team: 'a', count: 2 }, { team: 'b', count: 3 },
            { team: 'a', count: 3 }, { team: 'b', count: 2 }, { team: 'b', count: 1 }
        ],
        8: [
            { team: 'a', count: 1 }, { team: 'a', count: 2 }, { team: 'b', count: 3 }, { team: 'a', count: 5 },
            { team: 'b', count: 5 }, { team: 'a', count: 3 }, { team: 'b', count: 2 }, { team: 'b', count: 1 }
        ]
    };
    const rodLayout = ROD_LAYOUTS[rodCount] || ROD_LAYOUTS[8];

    const rodHalfL = (L.tableD + 0.20) * 0.5;
    const rodShaftGeo = makeLatheProfile([[0, -rodHalfL], [L.rRod, -rodHalfL], [L.rRod, rodHalfL], [0, rodHalfL]], 10);
    const handleGeo = makeLatheProfile([
        [0, 0], [L.rHandle * 0.72, 0], [L.rHandle * 0.88, 0.012], [L.rHandle, 0.032],
        [L.rHandle * 0.94, 0.072], [L.rHandle * 1.04, 0.100], [L.rHandle * 0.86, 0.118], [0, 0.122]
    ], 12);
    const tipCapGeo = makeLatheProfile([
        [0, 0], [L.rRod * 1.35, 0], [L.rRod * 1.35, 0.015], [L.rRod * 0.9, 0.022], [0, 0.025]
    ], 10);
    const bumperGeo = makeLatheProfile([
        [0, -0.012], [L.rBumper, -0.012], [L.rBumper * 1.05, 0], [L.rBumper, 0.012], [0, 0.012]
    ], 10);
    const bushingGeo = makeLatheProfile([
        [0, -0.008], [L.rBushing, -0.008], [L.rBushing * 0.85, 0.008], [0, 0.008]
    ], 10);

    const pTorsoGeo = makeRoundedBox(0.024, 0.036, 0.026, 0.006, 1, 2.4, 1.15);
    const pHeadGeo = makeSmoothBlob(L.rHead, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.0, scaleY: 1.04, scaleZ: 1.0 });
    const pCapGeo = makeRoundedBox(0.024, 0.012, 0.024, 0.005, 1, 2.3);
    const pLegGeo = makeRoundedBox(0.020, 0.056, 0.020, 0.005, 1, 2.4, 0.78);
    const pBootGeo = makeRoundedBox(0.024, 0.015, 0.019, 0.004, 1, 2.5);

    const spanX = L.innerW * 0.84;
    const stepX = spanX / (rodLayout.length - 1);

    for (let i = 0; i < rodLayout.length; i++) {
        const cfg = rodLayout[i];
        const rx = -spanX * 0.5 + i * stepX;
        const isTeamA = cfg.team === 'a';
        const handleSide = isTeamA ? 1 : -1;
        const teamDir = isTeamA ? 1 : -1;
        const teamMat = isTeamA ? matTeamA : matTeamB;

        // Static bushings on outer cabinet walls
        for (const sz of [-1, 1]) {
            const bush = makeMesh(`foos_bushing_${i}_${sz > 0 ? 'f' : 'b'}`, bushingGeo, matChrome);
            bush.rotation.x = Math.PI * 0.5;
            bush.position.set(rx, L.rodY, sz * (L.tableD * 0.5 + 0.003));
            animGroup.add(bush);
        }

        const rodPivot = mountPivotAtLocal(`rod_${i + 1}_pivot`, animGroup, [rx, L.rodY, 0], {
            role: 'rotary_rod', kind: 'rigid_pivot', axes: ['z'],
            limitsDeg: { z: [-360, 360] }
        });
        if (i === 0 || i === rodLayout.length - 1) markNamedPart(rodPivot);

        const kickAng = openAmount * (isTeamA ? 0.55 : -0.40) * (cfg.count >= 2 ? 1 : 0.35);
        const rodOff = makeOffsetGroup(rodPivot, `rod_${i + 1}_offset`, { rot: [0, 0, kickAng] });

        const shaft = makeMesh(`foos_rod_shaft_${i + 1}`, rodShaftGeo, matChrome);
        shaft.rotation.x = Math.PI * 0.5;
        shaft.position.set(0, 0, handleSide * 0.045);
        rodOff.add(shaft);

        const handle = makeMesh(`foos_rod_handle_${i + 1}`, handleGeo, matRubber);
        handle.rotation.x = handleSide > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        handle.position.set(0, 0, handleSide * (L.tableD * 0.5 + 0.048));
        rodOff.add(handle);

        const tipCap = makeMesh(`foos_rod_tip_${i + 1}`, tipCapGeo, matRubber);
        tipCap.rotation.x = handleSide > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        tipCap.position.set(0, 0, -handleSide * (L.tableD * 0.5 + 0.042));
        rodOff.add(tipCap);

        for (const sz of [-1, 1]) {
            const bump = makeMesh(`foos_rod_bumper_${i + 1}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
            bump.rotation.x = Math.PI * 0.5;
            bump.position.set(0, 0, sz * (L.innerD * 0.5 - 0.016));
            rodOff.add(bump);
        }

        const zOffsets = cfg.count === 1 ? [0]
            : cfg.count === 2 ? [-L.innerD * 0.24, L.innerD * 0.24]
                : cfg.count === 3 ? [-L.innerD * 0.30, 0, L.innerD * 0.30]
                    : [-L.innerD * 0.36, -L.innerD * 0.18, 0, L.innerD * 0.18, L.innerD * 0.36];

        for (let pi = 0; pi < zOffsets.length; pi++) {
            const pGrp = makeGroup(`foos_player_${i + 1}_${pi + 1}`);
            pGrp.position.set(0, 0, zOffsets[pi]);
            const torso = makeMesh(`foos_p_torso_${i + 1}_${pi + 1}`, pTorsoGeo, teamMat);
            torso.position.set(0, 0.012, 0);
            const head = makeMesh(`foos_p_head_${i + 1}_${pi + 1}`, pHeadGeo, matSkin);
            head.position.set(0, 0.040, 0);
            const cap = makeMesh(`foos_p_cap_${i + 1}_${pi + 1}`, pCapGeo, matFrame);
            cap.position.set(-teamDir * 0.002, 0.048, 0);
            const leg = makeMesh(`foos_p_leg_${i + 1}_${pi + 1}`, pLegGeo, matFrame);
            leg.position.set(0, -0.034, 0);
            const boot = makeMesh(`foos_p_boot_${i + 1}_${pi + 1}`, pBootGeo, teamMat);
            boot.position.set(teamDir * 0.004, -0.059, 0);
            pGrp.add(torso, head, cap, leg, boot);
            rodOff.add(pGrp);
        }
    }
    rodShaftGeo.dispose(); handleGeo.dispose(); tipCapGeo.dispose();
    bumperGeo.dispose(); bushingGeo.dispose();
    pTorsoGeo.dispose(); pHeadGeo.dispose(); pCapGeo.dispose(); pLegGeo.dispose(); pBootGeo.dispose();

    // ---- 6. Optional Overhead Stadium Light Arch & Clip-On Cupholders ----
    let archGroup = null;
    if (hasStadiumLights) {
        archGroup = makeGroup('foos_stadium_arch_group');
        const archTopY = L.tableH + 0.36;
        const baseZ = L.tableD * 0.5 - L.wallT * 0.5;

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const ax = sx * 0.20;
            const archPts = [
                [ax, L.tableH + 0.005, baseZ],
                [ax, L.tableH + 0.22, baseZ + 0.02],
                [ax, archTopY, baseZ * 0.42],
                [ax, archTopY, -baseZ * 0.42],
                [ax, L.tableH + 0.22, -(baseZ + 0.02)],
                [ax, L.tableH + 0.005, -baseZ]
            ];
            const tube = markNamedPart(makeMesh(`foos_light_arch_${tag}`, makeTaperedTube(archPts, 0.012, 18, 8), matFrame));
            archGroup.add(tube);
        }

        const bridge = markNamedPart(makeMesh('foos_scoreboard_bridge', bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.105, 0.14, 0.016, 2, 2.4)), matFrame));
        bridge.position.set(0, archTopY, 0);
        archGroup.add(bridge);

        mountSurfaceDecal('foos_score_screen_front', bridge, matScoreDecal, [0.38, 0.074], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
        mountSurfaceDecal('foos_score_screen_back', bridge, matScoreDecal, [0.38, 0.074], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const ledStrip = makeMesh('foos_overhead_led_bar', makeRoundedBox(0.38, 0.012, 0.055, 0.004, 1, 2.5), matGlow, false);
        ledStrip.position.set(0, archTopY - 0.054, 0);
        archGroup.add(ledStrip);

        const cupGeo = makeLatheProfile([
            [0, 0], [0.036, 0], [0.042, 0.074], [0.046, 0.080], [0.036, 0.080], [0.032, 0.010], [0, 0.010]
        ], 12);
        const cupBracketGeo = makeRoundedBox(0.036, 0.022, 0.055, 0.005, 1, 2.5);
        for (const [cx, cz, tag] of [[-L.tableW * 0.5 - 0.048, L.tableD * 0.5 - 0.10, 'rf'], [L.tableW * 0.5 + 0.048, -L.tableD * 0.5 + 0.10, 'lb']]) {
            const cup = makeMesh(`foos_cupholder_${tag}`, cupGeo, matTrim);
            cup.position.set(cx, L.tableH - 0.095, cz);
            const brk = makeMesh(`foos_cup_bracket_${tag}`, cupBracketGeo, matFrame);
            brk.position.set(cx + (cx < 0 ? 0.035 : -0.035), L.tableH - 0.040, cz);
            archGroup.add(cup, brk);
        }
        cupGeo.dispose(); cupBracketGeo.dispose();
        animGroup.add(archGroup);
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.pitchY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.01, -L.drawerD * 0.42], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    if (hasStadiumLights) {
        addSocket('cup_slot', animGroup, [-L.tableW * 0.5 - 0.048, L.tableH - 0.082, L.tableD * 0.5 - 0.10], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addAutoCollider(animGroup, { name: 'col_foosball_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (archGroup) {
        addAutoCollider(archGroup, { name: 'col_foosball_arch', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}