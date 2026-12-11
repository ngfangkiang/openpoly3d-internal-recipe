// Asset: snare_drum | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Concert snare drum on double-braced tripod stand with articulated throw-off strainer lever,
// 8 turret lugs, bottom snare wires, coated batter head decal, hickory sticks, and clip-on stage mic.

export const meta = {
    id: 'snare_drum',
    name: 'Snare Drum',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'percussion_stand', 'snare_throwoff_lever', 'surface_placement'],
    sceneTags: ['snare_drum', 'drum', 'percussion', 'music', 'stage', 'concert', 'instrument', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vintage_maple', options: ['vintage_maple', 'crimson_sparkle', 'brass_concert', 'stage_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shellDepth: { type: 'number', group: 'proportion', default: 0.165, min: 0.13, max: 0.21, step: 0.02 },
        stageRig: { type: 'select', group: 'structure', default: 'full_stage', options: ['full_stage', 'sticks_only', 'clean_stand'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vintage Maple Stage', values: { colorway: 'vintage_maple', accentColor: '', shellDepth: 0.165, stageRig: 'full_stage', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Piccolo Brass Clean', values: { colorway: 'brass_concert', accentColor: '', shellDepth: 0.13, stageRig: 'clean_stand', openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Deep Crimson Parade', values: { colorway: 'crimson_sparkle', accentColor: '', shellDepth: 0.21, stageRig: 'full_stage', openAmount: 0.75, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Live Stage Night Mic', values: { colorway: 'stage_obsidian', accentColor: '#00E5FF', shellDepth: 0.185, stageRig: 'full_stage', openAmount: 0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Studio Sticks Ready', values: { colorway: 'crimson_sparkle', accentColor: '#FF9E2C', shellDepth: 0.145, stageRig: 'sticks_only', openAmount: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bass_kick_drum', 'hi_hat_cymbal_stand', 'stage_guitar_amp', 'studio_drum_throne'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vintage_maple', 'crimson_sparkle', 'brass_concert', 'stage_obsidian'], 'vintage_maple');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shellDepth = clamp(options.shellDepth, 0.13, 0.21, 0.165);
    const stageRig = pick(options.stageRig, ['full_stage', 'sticks_only', 'clean_stand'], 'full_stage');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, shellDepth, stageRig, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vintage_maple: { shell: '#A86E3B', shellMetal: 0.06, shellRough: 0.42, brass: '#D4A24C', leverTip: '#C93B4B', glow: '#FF9E2C' },
        crimson_sparkle: { shell: '#B8293D', shellMetal: 0.22, shellRough: 0.30, brass: '#E0B45A', leverTip: '#2F6FD6', glow: '#FF3B6B' },
        brass_concert: { shell: '#C99B3E', shellMetal: 0.54, shellRough: 0.26, brass: '#E2BE68', leverTip: '#C93B4B', glow: '#FFD166' },
        stage_obsidian: { shell: '#2B303A', shellMetal: 0.24, shellRough: 0.34, brass: '#C8A054', leverTip: '#00B8D4', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.vintage_maple;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasDrumsticks = stageRig === 'full_stage' || stageRig === 'sticks_only';
    const hasStageMic = stageRig === 'full_stage';

    const L = strictLayout({
        S,
        rShell: 0.195 * S,
        rHead: 0.189 * S,
        rHoopInner: 0.191 * S,
        rHoopOuter: 0.210 * S,
        shellH: shellDepth * S,
        hoopH: 0.026 * S,
        batterTopY: 0.78 * S,
        shellTopY: 0.78 * S,
        shellBotY: (0.78 - shellDepth) * S,
        shellMidY: (0.78 - shellDepth * 0.5) * S,
        hoopTopY: 0.78 * S + 0.014 * S,
        hoopBotY: (0.78 - shellDepth) * S - 0.014 * S,
        tilterY: (0.78 - shellDepth) * S - 0.105 * S,
        basketHubY: (0.78 - shellDepth) * S - 0.062 * S,
        collarTopY: 0.32 * S,
        collarMidY: 0.21 * S,
        collarBotY: 0.095 * S,
        rTripodSpread: 0.295 * S,
        rFootBase: 0.026 * S,
        footH: 0.030 * S,
        rTubeBase: 0.018 * S,
        rTubeUpper: 0.013 * S,
        lugCount: 8,
        stickLen: 0.39 * S,
        rStick: 0.0082 * S,
        hasDrumsticks: hasDrumsticks ? 1 : 0,
        hasStageMic: hasStageMic ? 1 : 0
    });

    const matShell = makeMat('mat_drum_shell', 'primary_surface', {
        color: pal.shell, roughness: pal.shellRough, metalness: pal.shellMetal,
        hdrMetalness: colorway === 'brass_concert' ? 0.88 : 0.32,
        microKind: colorway === 'vintage_maple' ? 'wood' : 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matChrome = makeMat('mat_chrome_hw', 'metal_hardware', {
        color: '#D2DCE6', roughness: 0.18, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_brass_accent', 'secondary_trim', {
        color: pal.brass, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.88
    });
    const matHead = makeMat('mat_drum_head', 'cloth_accent', {
        color: '#F4EFE2', roughness: 0.78, metalness: 0.02, microKind: 'cloth'
    });
    const matResonant = makeMat('mat_resonant_head', 'glass_clear', {
        color: '#DCE8F2', roughness: 0.20, metalness: 0.06,
        transparent: true, opacity: 0.56, depthWrite: false, side: THREE.FrontSide
    });
    const matRubber = makeMat('mat_rubber_grip', 'secondary_trim', {
        color: '#252930', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matStick = makeMat('mat_hickory_stick', 'wood_natural', {
        color: '#CFA36E', roughness: 0.68, metalness: 0.02, microKind: 'wood'
    });
    const matCast = makeMat('mat_cast_stand', 'metal_hardware', {
        color: '#343A44', roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82
    });
    const matLeverTip = makeMat('mat_lever_tip', 'cloth_accent', {
        color: pal.leverTip, roughness: 0.44, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_stage_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matHeadDecal = makeCanvasDecal('mat_head_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.48;
        ctx.fillStyle = '#F5F0E3';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(130, 118, 98, 0.22)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = 'rgba(148, 132, 108, 0.14)';
        ctx.beginPath();
        ctx.arc(cx - w * 0.02, cy + h * 0.02, r * 0.28, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#2B303A';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('STAGE PRO', cx, cy - h * 0.24, w * 0.48);
        ctx.fillStyle = '#B8293D';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('COATED 14" SERIES', cx, cy - h * 0.17, w * 0.44);
        ctx.strokeStyle = '#2B303A';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.14, cy - h * 0.205);
        ctx.lineTo(cx + w * 0.14, cy - h * 0.205);
        ctx.stroke();
    }, { size: 512, roughness: 0.78, metalness: 0.02, clipCircle: true });

    const matBadgeDecal = makeCanvasDecal('mat_badge_decal', (ctx, w, h) => {
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3B2A12';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#24190B';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 46px sans-serif';
        ctx.fillText('CUSTOM', w * 0.5, h * 0.38, w * 0.76);
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('SNARE NO. 14', w * 0.5, h * 0.68, w * 0.76);
    }, { width: 256, height: 144, roughness: 0.26, metalness: 0.46, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vintage_maple;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_drum_shell) {
            matByName.mat_drum_shell.color.set(p.shell);
            setBasePbr(matByName.mat_drum_shell, {
                roughness: p.shellRough,
                metalness: p.shellMetal,
                hdrMetalness: applied.colorway === 'brass_concert' ? 0.88 : 0.32
            });
        }
        if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
        if (matByName.mat_lever_tip) matByName.mat_lever_tip.color.set(p.leverTip);
        if (matByName.mat_stage_glow) {
            matByName.mat_stage_glow.color.set(g);
            setDayEmissive(matByName.mat_stage_glow, g, 0.22);
            setNightEmissive(matByName.mat_stage_glow, g, 1.65);
        }
    });

    // === 1. DOUBLE-BRACED TRIPOD SNARE STAND (STATIC BASE ON animGroup) ===
    const colBaseGeo = makeLatheProfile([
        [0, L.collarBotY - 0.012 * S],
        [L.rTubeBase * 1.15, L.collarBotY - 0.012 * S],
        [L.rTubeBase * 1.15, L.collarBotY + 0.016 * S],
        [L.rTubeBase, L.collarBotY + 0.018 * S],
        [L.rTubeBase, L.collarTopY + 0.04 * S],
        [0, L.collarTopY + 0.04 * S]
    ], lodSeg(14, 10));
    const colBase = markNamedPart(makeMesh('stand_base_column', colBaseGeo, matChrome));
    animGroup.add(colBase);
    colBaseGeo.dispose();

    const colCapGeo = makeLatheProfile([
        [0, L.collarBotY - 0.024 * S],
        [L.rTubeBase * 1.12, L.collarBotY - 0.022 * S],
        [L.rTubeBase * 1.18, L.collarBotY - 0.004 * S],
        [0, L.collarBotY - 0.004 * S]
    ], lodSeg(12, 8));
    animGroup.add(makeMesh('stand_column_endcap', colCapGeo, matRubber));
    colCapGeo.dispose();

    const colUpGeo = makeLatheProfile([
        [0, L.collarTopY],
        [L.rTubeUpper, L.collarTopY],
        [L.rTubeUpper, L.tilterY + 0.012 * S],
        [0, L.tilterY + 0.012 * S]
    ], lodSeg(12, 8));
    const colUp = markNamedPart(makeMesh('stand_upper_column', colUpGeo, matChrome));
    animGroup.add(colUp);
    colUpGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, -0.026 * S],
        [L.rTubeBase * 1.65, -0.026 * S],
        [L.rTubeBase * 1.78, -0.010 * S],
        [L.rTubeBase * 1.78, 0.014 * S],
        [L.rTubeBase * 1.48, 0.026 * S],
        [0, 0.026 * S]
    ], lodSeg(14, 10));
    const collarTop = markNamedPart(makeMesh('stand_height_collar', collarGeo, matCast));
    collarTop.position.set(0, L.collarTopY + 0.02 * S, 0);
    const collarMid = makeMesh('stand_tripod_collar', collarGeo, matCast);
    collarMid.position.set(0, L.collarMidY, 0);
    const collarBot = makeMesh('stand_lower_hub', collarGeo, matCast);
    collarBot.position.set(0, L.collarBotY + 0.012 * S, 0);
    animGroup.add(collarTop, collarMid, collarBot);
    collarGeo.dispose();

    const wingNut = makeMesh('stand_height_wingnut', bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.5)), matChrome);
    wingNut.position.set(0, L.collarTopY + 0.024 * S, L.rTubeBase * 2.15);
    const wingStem = makeStrutBetween('stand_wingnut_stem', [0, L.collarTopY + 0.024 * S, L.rTubeBase * 1.2], [0, L.collarTopY + 0.024 * S, L.rTubeBase * 2.1], 0.006 * S, matChrome, { parent: animGroup });
    animGroup.add(wingNut);
    void wingStem;

    const footGeo = makeLatheProfile([
        [0, 0],
        [L.rFootBase, 0],
        [L.rFootBase * 0.96, L.footH * 0.45],
        [L.rFootBase * 0.68, L.footH],
        [0, L.footH]
    ], lodSeg(12, 8));
    for (let i = 0; i < 3; i++) {
        const ang = (i * 120 + 30) * Math.PI / 180;
        const dx = Math.cos(ang), dz = Math.sin(ang);
        const fx = dx * L.rTripodSpread, fz = dz * L.rTripodSpread;
        const foot = markNamedPart(makeMesh(`stand_foot_${i + 1}`, footGeo, matRubber));
        foot.position.set(fx, 0, fz);
        animGroup.add(foot);
        makeStrutBetween(
            `stand_leg_upper_${i + 1}`,
            [dx * L.rTubeBase * 1.35, L.collarMidY, dz * L.rTubeBase * 1.35],
            [fx, L.footH * 0.72, fz],
            [0.010 * S, 0.009 * S], matChrome, { parent: animGroup, embed: 0.015 * S }
        );
        makeStrutBetween(
            `stand_leg_brace_${i + 1}`,
            [dx * L.rTubeBase * 1.35, L.collarBotY + 0.012 * S, dz * L.rTubeBase * 1.35],
            [dx * L.rTripodSpread * 0.56, L.collarMidY * 0.52, dz * L.rTripodSpread * 0.56],
            0.0075 * S, matChrome, { parent: animGroup, embed: 0.014 * S }
        );
    }
    footGeo.dispose();

    const tilterBase = makeMesh('stand_tilter_base', bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.044 * S, 0.058 * S, 0.010 * S, 2, 2.4)), matCast);
    tilterBase.position.set(0, L.tilterY, 0);
    animGroup.add(tilterBase);

    // === 2. ARTICULATED BASKET TILTER PIVOT (ZEROED REST POSE) ===
    const basketPivot = markNamedPart(mountPivotAtLocal('basket_pivot', animGroup, [0, L.tilterY, 0], {
        role: 'tilt_cradle', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-18, 18] }
    }));
    const localShellMidY = L.shellMidY - L.tilterY;
    const localShellBotY = L.shellBotY - L.tilterY;
    const localShellTopY = L.shellTopY - L.tilterY;
    const localBasketHubY = L.basketHubY - L.tilterY;

    const hubGeo = makeLatheProfile([
        [0, 0.006 * S],
        [0.022 * S, 0.006 * S],
        [0.036 * S, localBasketHubY - 0.012 * S],
        [0.036 * S, localBasketHubY + 0.014 * S],
        [0.024 * S, localBasketHubY + 0.026 * S],
        [0, localBasketHubY + 0.026 * S]
    ], lodSeg(14, 10));
    const basketHub = markNamedPart(makeMesh('basket_center_hub', hubGeo, matCast));
    basketPivot.add(basketHub);
    hubGeo.dispose();

    const wheelGeo = makeLatheProfile([
        [0, localBasketHubY - 0.028 * S],
        [0.038 * S, localBasketHubY - 0.028 * S],
        [0.042 * S, localBasketHubY - 0.018 * S],
        [0.038 * S, localBasketHubY - 0.008 * S],
        [0, localBasketHubY - 0.008 * S]
    ], lodSeg(14, 10));
    basketPivot.add(makeMesh('basket_tension_wheel', wheelGeo, matRubber));
    wheelGeo.dispose();

    const clawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.032 * S, 0.034 * S, 0.007 * S, 1, 2.4));
    for (let i = 0; i < 3; i++) {
        const ang = (i * 120 + 90) * Math.PI / 180;
        const cx = Math.cos(ang), cz = Math.sin(ang);
        const rimX = cx * (L.rHoopOuter - 0.004 * S);
        const rimZ = cz * (L.rHoopOuter - 0.004 * S);
        makeStrutBetween(
            `basket_arm_${i + 1}`,
            [cx * 0.024 * S, localBasketHubY + 0.006 * S, cz * 0.024 * S],
            [rimX, localShellBotY - 0.012 * S, rimZ],
            0.008 * S, matChrome, { parent: basketPivot, embed: 0.014 * S }
        );
        const claw = makeMesh(`basket_claw_${i + 1}`, clawGeo, matRubber);
        claw.position.set(rimX, localShellBotY - 0.006 * S, rimZ);
        claw.rotation.y = -ang;
        basketPivot.add(claw);
    }
    clawGeo.dispose();

    // === 3. SNARE DRUM SHELL, HOOPS & HEADS ===
    const shellSeg = lodSeg(28, 16);
    const shellGeo = makeLatheProfile([
        [0, localShellBotY + 0.004 * S],
        [L.rShell - 0.004 * S, localShellBotY + 0.004 * S],
        [L.rShell, localShellBotY + 0.010 * S],
        [L.rShell, localShellMidY - 0.012 * S],
        [L.rShell - 0.005 * S, localShellMidY],
        [L.rShell, localShellMidY + 0.012 * S],
        [L.rShell, localShellTopY - 0.010 * S],
        [L.rShell - 0.004 * S, localShellTopY - 0.004 * S],
        [0, localShellTopY - 0.004 * S]
    ], shellSeg);
    const shellMesh = markNamedPart(makeMesh('snare_drum_shell', shellGeo, matShell));
    basketPivot.add(shellMesh);
    shellGeo.dispose();

    const makeHoopGeo = (yBase, flipDir) => {
        const y0 = yBase;
        const y1 = yBase + flipDir * L.hoopH;
        const yFlange = yBase + flipDir * (L.hoopH * 0.42);
        return makeLatheProfile([
            [L.rHoopInner, y0],
            [L.rHoopOuter, y0],
            [L.rHoopOuter + 0.005 * S, yFlange],
            [L.rHoopOuter, y1],
            [L.rHoopInner, y1],
            [L.rHoopInner, y0]
        ], shellSeg);
    };
    const topHoopGeo = makeHoopGeo(localShellTopY - 0.012 * S, 1);
    const botHoopGeo = makeHoopGeo(localShellBotY + 0.012 * S, -1);
    const topHoop = markNamedPart(makeMesh('snare_hoop_top', topHoopGeo, matChrome));
    const botHoop = markNamedPart(makeMesh('snare_hoop_bottom', botHoopGeo, matChrome));
    basketPivot.add(topHoop, botHoop);
    topHoopGeo.dispose();
    botHoopGeo.dispose();

    const batterGeo = makeLatheProfile([
        [0, localShellTopY - 0.008 * S],
        [L.rHead, localShellTopY - 0.008 * S],
        [L.rHead, localShellTopY],
        [0, localShellTopY]
    ], shellSeg);
    const batterMesh = markNamedPart(makeMesh('snare_batter_head', batterGeo, matHead));
    basketPivot.add(batterMesh);
    batterGeo.dispose();

    const headDecalDia = L.rHead * 1.82;
    mountSurfaceDecal('snare_batter_decal', batterMesh, matHeadDecal, [headDecalDia, headDecalDia], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0025 * S, parent: basketPivot
    });

    const resonantGeo = makeLatheProfile([
        [0, localShellBotY],
        [L.rHead, localShellBotY],
        [L.rHead, localShellBotY + 0.006 * S],
        [0, localShellBotY + 0.006 * S]
    ], lodSeg(22, 14));
    const resonantMesh = markNamedPart(makeMesh('snare_resonant_head', resonantGeo, matResonant, false));
    basketPivot.add(resonantMesh);
    resonantGeo.dispose();

    // Bottom Snare Wires & End Plates (visible from underside & low angles)
    const wirePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.006 * S, 0.072 * S, 0.002 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const wp = makeMesh(`snare_wire_plate_${sgn > 0 ? 'l' : 'r'}`, wirePlateGeo, matBrass);
        wp.position.set(sgn * (L.rHead * 0.78), localShellBotY - 0.005 * S, 0);
        basketPivot.add(wp);
    }
    wirePlateGeo.dispose();
    for (let w = 0; w < 6; w++) {
        const wz = (-0.025 + w * 0.010) * S;
        makeStrutBetween(
            `snare_wire_${w + 1}`,
            [-L.rHead * 0.76, localShellBotY - 0.005 * S, wz],
            [L.rHead * 0.76, localShellBotY - 0.005 * S, wz],
            0.0018 * S, matBrass, { parent: basketPivot, embed: 0.004 * S, radialSeg: 5 }
        );
    }

    // === 4. 8 TURRET LUGS & TENSION RODS (OFFSET 22.5 DEG FROM CARDINAL AXES) ===
    const lugBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.shellH * 0.44, 0.026 * S, 0.007 * S, 2, 2.4));
    const rodHeadGeo = makeLatheProfile([
        [0, -0.006 * S], [0.008 * S, -0.006 * S], [0.008 * S, 0.006 * S], [0.005 * S, 0.012 * S], [0, 0.012 * S]
    ], 8);
    const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.010 * S, 0.020 * S, 0.003 * S, 1, 2.5));
    for (let i = 0; i < L.lugCount; i++) {
        const ang = (i * (360 / L.lugCount) + 22.5) * Math.PI / 180;
        const nx = Math.cos(ang), nz = Math.sin(ang);
        const lugR = L.rShell + 0.004 * S;
        const rodR = L.rHoopOuter + 0.007 * S;

        const lug = makeMesh(`snare_lug_${i + 1}`, lugBodyGeo, matChrome);
        lug.position.set(nx * lugR, localShellMidY, nz * lugR);
        lug.rotation.y = -ang + Math.PI * 0.5;
        basketPivot.add(lug);

        for (const vSign of [-1, 1]) {
            const yEar = vSign > 0 ? localShellTopY + 0.002 * S : localShellBotY - 0.002 * S;
            const yRodStart = localShellMidY + vSign * (L.shellH * 0.18);
            const yRodEnd = yEar + vSign * 0.008 * S;
            const ear = makeMesh(`hoop_ear_${i + 1}_${vSign > 0 ? 't' : 'b'}`, earGeo, matChrome);
            ear.position.set(nx * (L.rHoopOuter + 0.002 * S), yEar, nz * (L.rHoopOuter + 0.002 * S));
            ear.rotation.y = -ang + Math.PI * 0.5;
            basketPivot.add(ear);

            makeStrutBetween(
                `tension_rod_${i + 1}_${vSign > 0 ? 't' : 'b'}`,
                [nx * rodR, yRodStart, nz * rodR],
                [nx * rodR, yRodEnd, nz * rodR],
                0.0038 * S, matChrome, { parent: basketPivot, embed: 0.005 * S, radialSeg: 6 }
            );
            const rHead = makeMesh(`tension_head_${i + 1}_${vSign > 0 ? 't' : 'b'}`, rodHeadGeo, matChrome);
            rHead.position.set(nx * rodR, yRodEnd, nz * rodR);
            if (vSign < 0) rHead.rotation.x = Math.PI;
            basketPivot.add(rHead);
        }
    }
    lugBodyGeo.dispose();
    rodHeadGeo.dispose();
    earGeo.dispose();

    // === 5. FRONT BADGE (+Z), AIR VENT, REAR MUFFLER (-Z) & BUTT PLATE (-X) ===
    const badgePlate = markNamedPart(makeMesh('snare_front_badge', bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.036 * S, 0.012 * S, 0.003 * S, 1, 2.5)), matBrass));
    badgePlate.position.set(0, localShellMidY + 0.004 * S, L.rShell + 0.002 * S);
    basketPivot.add(badgePlate);
    mountSurfaceDecal('snare_badge_decal', badgePlate, matBadgeDecal, [0.056 * S, 0.030 * S], {
        face: '+z', surfaceOffset: 0.002 * S, parent: basketPivot
    });

    const ventGeo = makeLatheProfile([[0.006 * S, 0], [0.011 * S, 0], [0.011 * S, 0.009 * S], [0.006 * S, 0.009 * S], [0.006 * S, 0]], 10);
    const ventMesh = makeMesh('snare_air_vent', ventGeo, matBrass);
    ventMesh.rotation.x = Math.PI * 0.5;
    ventMesh.position.set(0.056 * S, localShellMidY + 0.004 * S, L.rShell - 0.002 * S);
    basketPivot.add(ventMesh);
    ventGeo.dispose();

    const buttPlate = markNamedPart(makeMesh('snare_butt_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.048 * S, 0.054 * S, 0.006 * S, 2, 2.4)), matChrome));
    buttPlate.position.set(-L.rShell - 0.004 * S, localShellMidY, 0);
    basketPivot.add(buttPlate);

    const mufflerGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.014 * S, 0.014 * S], [0.018 * S, 0.018 * S], [0.016 * S, 0.028 * S], [0, 0.028 * S]
    ], 12);
    const mufflerKnob = markNamedPart(makeMesh('snare_rear_muffler_knob', mufflerGeo, matChrome));
    mufflerKnob.rotation.x = -Math.PI * 0.5;
    mufflerKnob.position.set(0, localShellMidY + 0.008 * S, -L.rShell + 0.004 * S);
    basketPivot.add(mufflerKnob);
    mufflerGeo.dispose();

    // === 6. INTERACTIVE SNARE THROW-OFF STRAINER LEVER (+X — HINGE MECHANISM) ===
    const strainerBody = markNamedPart(makeMesh('snare_strainer_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.072 * S, 0.046 * S, 0.007 * S, 2, 2.4)), matChrome));
    strainerBody.position.set(L.rShell + 0.006 * S, localShellMidY, 0);
    basketPivot.add(strainerBody);

    const tensionDialGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.016 * S, 0.010 * S], [0.014 * S, 0.020 * S], [0, 0.020 * S]
    ], 12);
    const tensionDial = makeMesh('snare_strainer_dial', tensionDialGeo, matBrass);
    tensionDial.position.set(L.rShell + 0.012 * S, localShellMidY + 0.032 * S, 0);
    basketPivot.add(tensionDial);
    tensionDialGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', basketPivot, [L.rShell + 0.020 * S, localShellMidY - 0.012 * S, 0], {
        role: 'snare_throwoff', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-55, 0] }, defaultOpenRatio: openAmount
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, 0, -openAmount * 0.92] });
    const leverArm = markNamedPart(makeMesh('snare_throwoff_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.078 * S, 0.016 * S, 0.004 * S, 1, 2.5)), matChrome));
    leverArm.position.set(0.006 * S, 0.032 * S, 0);
    const leverGrip = makeMesh('snare_throwoff_grip', bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.032 * S, 0.024 * S, 0.008 * S, 2, 2.3)), matLeverTip);
    leverGrip.position.set(0.008 * S, 0.076 * S, 0);
    const leverLed = makeMesh('snare_throwoff_led', new THREE.SphereGeometry(0.0055 * S, 8, 6), matGlow, false);
    leverLed.position.set(0.019 * S, 0.076 * S, 0);
    leverOffset.add(leverArm, leverGrip, leverLed);

    // === 7. OPTIONAL STAGE ACCESSORIES (stageRig STRUCTURE KNOB) ===
    if (hasDrumsticks) {
        const stickGeo = makeLatheProfile([
            [0, 0],
            [L.rStick * 0.92, 0.004 * S],
            [L.rStick, 0.018 * S],
            [L.rStick * 0.98, L.stickLen * 0.62],
            [L.rStick * 0.56, L.stickLen * 0.92],
            [L.rStick * 0.78, L.stickLen * 0.965],
            [L.rStick * 0.42, L.stickLen * 0.992],
            [0, L.stickLen]
        ], lodSeg(10, 8));

        const stickL = markNamedPart(makeMesh('drumstick_l', stickGeo, matStick));
        stickL.position.set(-0.072 * S, localShellTopY + L.rStick * 0.96, 0.145 * S);
        stickL.rotation.set(-Math.PI * 0.5, 0.36, 0);

        const stickR = markNamedPart(makeMesh('drumstick_r', stickGeo, matStick));
        stickR.position.set(0.088 * S, localShellTopY + L.rStick * 2.55, 0.132 * S);
        stickR.rotation.set(-Math.PI * 0.5 - 0.028, -0.44, 0);

        basketPivot.add(stickL, stickR);
        stickGeo.dispose();
    }

    if (hasStageMic) {
        const micAng = 225 * Math.PI / 180;
        const mx = Math.cos(micAng) * (L.rHoopOuter + 0.004 * S);
        const mz = Math.sin(micAng) * (L.rHoopOuter + 0.004 * S);
        const clampBox = markNamedPart(makeMesh('stage_mic_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.034 * S, 0.007 * S, 2, 2.4)), matRubber));
        clampBox.position.set(mx, localShellTopY + 0.006 * S, mz);
        clampBox.rotation.y = -micAng;
        basketPivot.add(clampBox);

        const neckPts = [
            [mx, localShellTopY + 0.022 * S, mz],
            [mx * 1.04, localShellTopY + 0.082 * S, mz * 1.04],
            [mx * 0.76, localShellTopY + 0.106 * S, mz * 0.76],
            [mx * 0.56, localShellTopY + 0.082 * S, mz * 0.56]
        ];
        const neckGeo = makeTaperedTube(neckPts, [0.0075 * S, 0.0065 * S, 0.0065 * S, 0.007 * S], lodSeg(14, 10), 8);
        const neckMesh = makeMesh('stage_mic_gooseneck', neckGeo, matCast);
        basketPivot.add(neckMesh);
        neckGeo.dispose();

        const micTipX = mx * 0.52, micTipY = localShellTopY + 0.074 * S, micTipZ = mz * 0.52;
        const micBodyGeo = makeLatheProfile([
            [0, -0.042 * S], [0.012 * S, -0.042 * S], [0.015 * S, 0.010 * S],
            [0.018 * S, 0.026 * S], [0.014 * S, 0.042 * S], [0, 0.044 * S]
        ], 12);
        const micMesh = markNamedPart(makeMesh('stage_mic_capsule', micBodyGeo, matCast));
        micMesh.position.set(micTipX, micTipY, micTipZ);
        micMesh.rotation.set(0.65, -micAng + Math.PI * 0.5, 0.42);
        basketPivot.add(micMesh);
        micBodyGeo.dispose();

        const micLedRingGeo = makeLatheProfile([
            [0.014 * S, 0.004 * S], [0.0175 * S, 0.004 * S], [0.0175 * S, 0.012 * S], [0.014 * S, 0.012 * S], [0.014 * S, 0.004 * S]
        ], 12);
        const micLed = makeMesh('stage_mic_led_ring', micLedRingGeo, matGlow, false);
        micLed.position.set(micTipX, micTipY, micTipZ);
        micLed.rotation.copy(micMesh.rotation);
        basketPivot.add(micLed);
        micLedRingGeo.dispose();
    }

    // === 8. SOCKETS & ANALYTICAL COLLIDERS ===
    addSocket('tabletop_center', basketPivot, [0, localShellTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tool'] });
    addSocket('top_stack', basketPivot, [0, localShellTopY + 0.014 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', basketPivot, [-L.rHoopOuter * 0.72, localShellTopY + 0.014 * S, -L.rHoopOuter * 0.72], [0, 0, 0], { accepts: ['tool', 'prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_snare_shell', type: 'box', parentNode: basketPivot,
        center: [0, localShellMidY, 0],
        halfExtents: [L.rHoopOuter + 0.025 * S, L.shellH * 0.5 + 0.022 * S, L.rHoopOuter + 0.020 * S],
        layer: 'prop'
    });
    addAutoCollider([colBase, colUp], { name: 'col_snare_stand', type: 'box', parentNode: animGroup, pad: 0.22 * S, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}