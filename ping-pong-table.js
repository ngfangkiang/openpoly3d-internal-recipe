// Asset: ping_pong_table | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Folding tournament table tennis table with hinged leaves, wheeled trolley, net assembly, scoreboard, and paddles.
// Rig: hinge_mechanism (leaf_l_pivot, leaf_r_pivot) | Align: bottom-only | PBR: vinyl_chibi studio ladder

export const meta = {
    id: 'ping_pong_table',
    name: 'Folding Ping Pong Table',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['table_tennis', 'foldable_table', 'surface_placement', 'recreation_furniture'],
    sceneTags: ['ping_pong', 'table_tennis', 'gym', 'sports', 'furniture', 'folding', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tournament_blue', options: ['tournament_blue', 'classic_green', 'obsidian_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tableLength: { type: 'number', group: 'proportion', default: 2.40, min: 2.00, max: 2.74, step: 0.12 },
        hasPaddlesAndBalls: { type: 'boolean', group: 'structure', default: true },
        hasScoreboard: { type: 'boolean', group: 'structure', default: true },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Tournament Blue Match',
            values: { colorway: 'tournament_blue', accentColor: '', tableLength: 2.40, hasPaddlesAndBalls: true, hasScoreboard: true, foldAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Compact Rec Green',
            values: { colorway: 'classic_green', accentColor: '', tableLength: 2.00, hasPaddlesAndBalls: false, hasScoreboard: false, foldAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'ITTF Pro Obsidian',
            values: { colorway: 'obsidian_pro', accentColor: '#FF9E2C', tableLength: 2.74, hasPaddlesAndBalls: true, hasScoreboard: true, foldAmount: 0.0, nightMode: false }
        },
        night_or_state: {
            label: 'Night Playback Mode',
            values: { colorway: 'tournament_blue', accentColor: '#00E5FF', tableLength: 2.40, hasPaddlesAndBalls: true, hasScoreboard: false, foldAmount: 0.5, nightMode: true }
        },
        alt_silhouette: {
            label: 'Folded Storage Rack',
            values: { colorway: 'classic_green', accentColor: '', tableLength: 2.24, hasPaddlesAndBalls: false, hasScoreboard: true, foldAmount: 1.0, nightMode: false }
        }
    },
    relatedAssets: ['gym_locker_bench', 'sports_equipment_rack', 'arcade_air_hockey_table', 'stadium_scoreboard_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tournament_blue', 'classic_green', 'obsidian_pro'], 'tournament_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tableLength = clamp(options.tableLength, 2.00, 2.74, 2.40);
    const hasPaddlesAndBalls = options.hasPaddlesAndBalls !== undefined ? Boolean(options.hasPaddlesAndBalls) : true;
    const hasScoreboard = options.hasScoreboard !== undefined ? Boolean(options.hasScoreboard) : true;
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, tableLength, hasPaddlesAndBalls, hasScoreboard, foldAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tournament_blue: {
            surface: '#1E5BB8', apron: '#252C38', frame: '#323A46', chrome: '#C0CCD8',
            rubber: '#282D34', net: '#242A33', netTape: '#F4F7FA', wood: '#C89B6E',
            paddleRed: '#D43845', paddleBlk: '#23272E', ball: '#FFF6E5', glow: '#00E5FF', badgeBg: '#163D7A'
        },
        classic_green: {
            surface: '#1F6E4B', apron: '#27312E', frame: '#384148', chrome: '#C4CDD6',
            rubber: '#292D32', net: '#22282E', netTape: '#F6F5EE', wood: '#B88454',
            paddleRed: '#C93B4B', paddleBlk: '#242830', ball: '#FF9E2C', glow: '#FF9E2C', badgeBg: '#164E35'
        },
        obsidian_pro: {
            surface: '#2C3442', apron: '#1E222A', frame: '#363D48', chrome: '#D4A24C',
            rubber: '#1F2329', net: '#1C2128', netTape: '#FFF6E5', wood: '#8E5E36',
            paddleRed: '#E03E4F', paddleBlk: '#1B1F26', ball: '#FF9E2C', glow: '#FF9E2C', badgeBg: '#1A1E26'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tournament_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfL = tableLength * 0.5;
    const L = strictLayout({
        tableL: tableLength,
        halfL,
        tableW: 1.46,
        halfW: 0.73,
        tableH: 0.76,
        topThick: 0.042,
        apronH: 0.056,
        apronThick: 0.024,
        hingeX: 0.060,
        hingeY: 0.718,
        centerGapHalf: 0.004,
        leafLen: halfL - 0.004,
        netH: 0.1525,
        netPostOut: 0.048,
        rCaster: 0.048,
        casterW: 0.030,
        trolleyHalfX: 0.135,
        trolleyHalfZ: 0.56,
        trolleyBeamY: 0.145,
        legTube: 0.042,
        outerLegX: halfL - 0.24,
        outerLegZ: 0.52,
        foldRad: (84 * Math.PI) / 180,
        smooth: roleProfile.smoothness || 2.5,
        isFoldedStow: foldAmount > 0.15 ? 1 : 0
    });

    const matSurface = makeMat('mat_table_surface', 'primary_surface', {
        color: pal.surface, roughness: 0.44, metalness: 0.02, weathering: 'none'
    });
    const matApron = makeMat('mat_table_apron', 'secondary_trim', {
        color: pal.apron, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.80, weathering: 'subtle'
    });
    const matFrame = makeMat('mat_steel_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
    });
    const matChrome = makeMat('mat_chrome_hw', 'metal_hardware', {
        color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_rubber_caster', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matNet = makeMat('mat_net_mesh', 'cloth_accent', {
        color: pal.net, roughness: 0.84, metalness: 0.01, microKind: 'cloth'
    });
    const matNetTape = makeMat('mat_net_tape', 'cloth_accent', {
        color: pal.netTape, roughness: 0.76, metalness: 0.01, microKind: 'cloth'
    });
    const matWood = makeMat('mat_paddle_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.02
    });
    const matPaddleRed = makeMat('mat_paddle_red', 'cloth_accent', {
        color: pal.paddleRed, roughness: 0.78, metalness: 0.02, microKind: 'rubber'
    });
    const matPaddleBlk = makeMat('mat_paddle_black', 'secondary_trim', {
        color: pal.paddleBlk, roughness: 0.78, metalness: 0.02, microKind: 'rubber'
    });
    const matBall = makeMat('mat_ball_white', 'primary_surface', {
        color: pal.ball, roughness: 0.36, metalness: 0.02
    });
    const matLed = makeMat('mat_led_accent', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tournament_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_table_surface) matByName.mat_table_surface.color.set(p.surface);
        if (matByName.mat_table_apron) matByName.mat_table_apron.color.set(p.apron);
        if (matByName.mat_steel_frame) matByName.mat_steel_frame.color.set(p.frame);
        if (matByName.mat_chrome_hw) matByName.mat_chrome_hw.color.set(p.chrome);
        if (matByName.mat_net_tape) matByName.mat_net_tape.color.set(p.netTape);
        if (matByName.mat_paddle_wood) matByName.mat_paddle_wood.color.set(p.wood);
        if (matByName.mat_paddle_red) matByName.mat_paddle_red.color.set(p.paddleRed);
        if (matByName.mat_ball_white) matByName.mat_ball_white.color.set(p.ball);
        if (matByName.mat_led_accent) {
            matByName.mat_led_accent.color.set(g);
            setDayEmissive(matByName.mat_led_accent, g, 0.22);
            setNightEmissive(matByName.mat_led_accent, g, 1.55);
        }
    });

    // ---- Canvas Decals (Court Lines, Net Grid, Brand Badge, Scoreboard) ----
    const makeCourtDecal = (sideTag) => makeCanvasDecal(`decal_court_${sideTag}`, (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const pad = 16;
        const lineW = 14;
        ctx.strokeStyle = '#F6F9FC';
        ctx.lineWidth = lineW;
        ctx.lineCap = 'square';
        // Top & bottom sidelines
        ctx.beginPath();
        ctx.moveTo(0, pad); ctx.lineTo(w - pad, pad);
        ctx.moveTo(0, h - pad); ctx.lineTo(w - pad, h - pad);
        // Outer endline (for +X left half it is right edge; for -X right half it is left edge)
        if (sideTag === 'l') {
            ctx.moveTo(w - pad, pad); ctx.lineTo(w - pad, h - pad);
        } else {
            ctx.moveTo(pad, pad); ctx.lineTo(pad, h - pad);
            ctx.moveTo(pad, pad); ctx.lineTo(w, pad);
            ctx.moveTo(pad, h - pad); ctx.lineTo(w, h - pad);
        }
        ctx.stroke();
        // Center doubles service line
        ctx.lineWidth = 6;
        ctx.beginPath();
        if (sideTag === 'l') {
            ctx.moveTo(0, h * 0.5); ctx.lineTo(w - pad, h * 0.5);
        } else {
            ctx.moveTo(pad, h * 0.5); ctx.lineTo(w, h * 0.5);
        }
        ctx.stroke();
        // Subtle corner emblem
        ctx.fillStyle = 'rgba(255,255,255,0.22)';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = sideTag === 'l' ? 'right' : 'left';
        ctx.fillText('PRO 25', sideTag === 'l' ? w - 34 : 34, h - 34, 140);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.02, transparent: true });

    const decalCourtL = makeCourtDecal('l');
    const decalCourtR = makeCourtDecal('r');

    const decalNetGrid = makeCanvasDecal('decal_net_grid', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(235, 242, 248, 0.52)';
        ctx.lineWidth = 2;
        const step = 14;
        for (let x = 0; x <= w; x += step) {
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
        }
        for (let y = 0; y <= h; y += step) {
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        }
        ctx.fillStyle = 'rgba(245, 248, 252, 0.90)';
        ctx.fillRect(0, 0, w, 12);
    }, { width: 512, height: 128, roughness: 0.80, metalness: 0.01, transparent: true });

    const decalTrolleyBadge = makeCanvasDecal('decal_trolley_badge', (ctx, w, h) => {
        ctx.fillStyle = pal.badgeBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E8EEF5';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('OPENPOLY PRO', w * 0.5, h * 0.48, w - 40);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('TOURNAMENT SERIES · 25MM', w * 0.5, h * 0.78, w - 40);
    }, { width: 512, height: 160, roughness: 0.36, metalness: 0.12, transparent: false });

    const decalScoreboard = makeCanvasDecal('decal_scoreboard_face', (ctx, w, h) => {
        ctx.fillStyle = '#1B2028';
        ctx.fillRect(0, 0, w, h);
        // Team header bars
        ctx.fillStyle = '#D43845';
        ctx.fillRect(20, 18, 210, 42);
        ctx.fillStyle = '#256AD6';
        ctx.fillRect(282, 18, 210, 42);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('HOME', 125, 48, 190);
        ctx.fillText('GUEST', 387, 48, 190);
        // Flip cards
        ctx.fillStyle = '#F7F9FC';
        ctx.fillRect(26, 74, 198, 152);
        ctx.fillRect(288, 74, 198, 152);
        // Flip hinge line
        ctx.fillStyle = '#1B2028';
        ctx.fillRect(26, 148, 198, 4);
        ctx.fillRect(288, 148, 198, 4);
        ctx.font = 'bold 116px sans-serif';
        ctx.fillText('11', 125, 192, 180);
        ctx.fillText('09', 387, 192, 180);
        // Center set indicator
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('SET', 256, 118, 52);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 40px sans-serif';
        ctx.fillText('2-1', 256, 168, 52);
    }, {
        width: 512, height: 256, roughness: 0.26, metalness: 0.04, transparent: false,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.06,
        nightEmissive: '#DDEEFF', nightEmissiveIntensity: 0.55
    });

    // ---- 1. Center Wheeled Trolley & Undercarriage ----
    const trolleyGroup = makeGroup('center_trolley');
    animGroup.add(trolleyGroup);

    // Lower H-frame beams
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const rail = markNamedPart(makeMesh(
            `trolley_lower_rail_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.048, 0.052, L.trolleyHalfZ * 2, 0.010, 2, L.smooth)),
            matFrame
        ));
        rail.position.set(sx * L.trolleyHalfX, L.trolleyBeamY, 0);
        trolleyGroup.add(rail);
    }
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const cross = makeMesh(
            `trolley_lower_cross_${tag}`,
            makeRoundedBox(L.trolleyHalfX * 2 + 0.03, 0.044, 0.048, 0.008, 1, L.smooth),
            matFrame
        );
        cross.position.set(0, L.trolleyBeamY, sz * (L.trolleyHalfZ - 0.045));
        trolleyGroup.add(cross);
    }

    // 4 Swivel Casters resting cleanly on y = 0
    const casterWheelGeo = makeLatheProfile([
        [0, -L.casterW * 0.5], [L.rCaster * 0.88, -L.casterW * 0.5], [L.rCaster, -L.casterW * 0.32],
        [L.rCaster, L.casterW * 0.32], [L.rCaster * 0.88, L.casterW * 0.5], [0, L.casterW * 0.5]
    ], 14);
    const casterHubGeo = makeLatheProfile([
        [0, -L.casterW * 0.56], [L.rCaster * 0.44, -L.casterW * 0.56],
        [L.rCaster * 0.44, L.casterW * 0.56], [0, L.casterW * 0.56]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cx = sx * L.trolleyHalfX;
            const cz = sz * (L.trolleyHalfZ - 0.06);
            const wheel = markNamedPart(makeMesh(`caster_wheel_${tag}`, casterWheelGeo, matRubber));
            wheel.rotation.z = Math.PI * 0.5;
            wheel.position.set(cx, L.rCaster, cz);
            const hub = makeMesh(`caster_hub_${tag}`, casterHubGeo, matChrome);
            hub.rotation.z = Math.PI * 0.5;
            hub.position.set(cx, L.rCaster, cz);
            const fork = makeMesh(`caster_fork_${tag}`, makeRoundedBox(0.044, 0.072, 0.056, 0.008, 1, 2.5), matChrome);
            fork.position.set(cx, L.rCaster + 0.048, cz);
            const brake = makeMesh(`caster_brake_${tag}`, makeRoundedBox(0.032, 0.014, 0.036, 0.004, 1, 2.5), matPaddleRed);
            brake.position.set(cx + sx * 0.022, L.rCaster + 0.036, cz + sz * 0.034);
            trolleyGroup.add(wheel, hub, fork, brake);
        }
    }
    casterWheelGeo.dispose();
    casterHubGeo.dispose();

    // Twin vertical A-frame center columns + diagonal braces
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const colZ = sz * (L.trolleyHalfZ - 0.045);
        const colH = L.hingeY - L.trolleyBeamY;
        const col = markNamedPart(makeMesh(
            `trolley_mast_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.064, colH, 0.056, 0.012, 2, L.smooth)),
            matFrame
        ));
        col.position.set(0, L.trolleyBeamY + colH * 0.5, colZ);
        trolleyGroup.add(col);
        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `trolley_brace_${tag}_${sx > 0 ? 'l' : 'r'}`,
                [sx * L.trolleyHalfX, L.trolleyBeamY + 0.01, colZ],
                [0, L.hingeY - 0.14, colZ],
                0.016, matFrame, { parent: trolleyGroup, embed: 0.018 }
            );
        }
        // Center brand apron panel on both +Z (front) and -Z (back)
        const badgePanel = makeMesh(
            `trolley_badge_${tag}`,
            makeRoundedBox(0.32, 0.11, 0.022, 0.006, 1, 2.5),
            matApron
        );
        badgePanel.position.set(0, L.trolleyBeamY + colH * 0.48, colZ + sz * 0.032);
        trolleyGroup.add(badgePanel);
        mountSurfaceDecal(`trolley_badge_decal_${tag}`, badgePanel, decalTrolleyBadge, [0.28, 0.088], {
            face: sz > 0 ? '+z' : '-z', surfaceOffset: 0.0045
        });
    }

    // Upper center hinge spine beam
    const hingeSpine = markNamedPart(makeMesh(
        'trolley_hinge_spine',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hingeX * 2 + 0.04, 0.054, L.trolleyHalfZ * 2 + 0.04, 0.010, 2, L.smooth)),
        matApron
    ));
    hingeSpine.position.set(0, L.hingeY - 0.024, 0);
    trolleyGroup.add(hingeSpine);

    // Front & rear recessed ball/paddle storage caddies (ensures Back 3/4 richness)
    const caddyTrayF = markNamedPart(makeMesh(
        'trolley_caddy_f',
        makeRecessedPanel(0.24, 0.12, 0.11, 0.014, 0.095, 0.005, { upAxis: '+y' }),
        matApron
    ));
    caddyTrayF.position.set(0, L.trolleyBeamY + 0.075, L.trolleyHalfZ + 0.048);
    const caddyTrayB = markNamedPart(makeMesh(
        'trolley_caddy_b',
        makeRecessedPanel(0.24, 0.12, 0.11, 0.014, 0.095, 0.005, { upAxis: '+y' }),
        matApron
    ));
    caddyTrayB.position.set(0, L.trolleyBeamY + 0.075, -L.trolleyHalfZ - 0.048);
    trolleyGroup.add(caddyTrayF, caddyTrayB);

    // Safety fold-lock release bar on both ends
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const latch = makeMesh(`safety_latch_${tag}`, makeRoundedBox(0.14, 0.022, 0.024, 0.006, 1, 2.5), matChrome);
        latch.position.set(0, L.hingeY - 0.068, sz * (L.trolleyHalfZ + 0.022));
        trolleyGroup.add(latch);
    }

    // ---- 2. Center Net & Clamped Post Assembly ----
    const netGroup = makeGroup('net_assembly');
    animGroup.add(netGroup);

    const postKnobGeo = makeLatheProfile([
        [0, 0], [0.022, 0], [0.024, 0.018], [0.014, 0.026], [0.014, 0.050], [0, 0.050]
    ], 10);
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const pz = sz * (L.halfW + L.netPostOut);
        // Support arm from center hinge spine out to net post
        makeStrutBetween(
            `net_bracket_arm_${tag}`,
            [0, L.hingeY - 0.02, sz * (L.trolleyHalfZ - 0.02)],
            [0, L.hingeY - 0.02, pz],
            0.016, matFrame, { parent: netGroup, embed: 0.015 }
        );
        const postH = L.netH + 0.065;
        const post = markNamedPart(makeMesh(
            `net_post_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.026, postH, 0.026, 0.006, 2, L.smooth)),
            matChrome
        ));
        post.position.set(0, L.tableH + L.netH - postH * 0.5, pz);
        const clampJaw = makeMesh(`net_clamp_${tag}`, makeRoundedBox(0.036, 0.060, 0.056, 0.008, 1, 2.5), matApron);
        clampJaw.position.set(0, L.tableH - 0.032, pz - sz * 0.018);
        const knob = makeMesh(`net_clamp_knob_${tag}`, postKnobGeo, matRubber);
        knob.position.set(0, L.tableH - 0.095, pz);
        const capLed = makeMesh(`net_post_led_${tag}`, makeRoundedBox(0.028, 0.012, 0.028, 0.004, 1, 2.5), matLed, false);
        capLed.position.set(0, L.tableH + L.netH + 0.006, pz);
        netGroup.add(post, clampJaw, knob, capLed);
    }
    postKnobGeo.dispose();

    const netSpanZ = L.tableW + L.netPostOut * 2 - 0.016;
    const netBody = markNamedPart(makeMesh(
        'net_mesh_body',
        makeRoundedBox(0.008, L.netH - 0.014, netSpanZ, 0.002, 1, 2.5),
        matNet
    ));
    netBody.position.set(0, L.tableH + L.netH * 0.5 - 0.004, 0);
    netGroup.add(netBody);
    mountSurfaceDecal('net_grid_decal_l', netBody, decalNetGrid, [netSpanZ - 0.01, L.netH - 0.018], { face: '+x', surfaceOffset: 0.003 });
    mountSurfaceDecal('net_grid_decal_r', netBody, decalNetGrid, [netSpanZ - 0.01, L.netH - 0.018], { face: '-x', surfaceOffset: 0.003 });

    const netTopTape = makeMesh(
        'net_top_tape',
        makeRoundedBox(0.012, 0.018, netSpanZ + 0.008, 0.004, 1, 2.5),
        matNetTape
    );
    netTopTape.position.set(0, L.tableH + L.netH - 0.009, 0);
    netGroup.add(netTopTape);

    // ---- 3. Hinged Left (+X) & Right (-X) Tabletop Leaves ----
    const leafHosts = {};
    const footGeo = makeLatheProfile([
        [0, 0], [0.028, 0], [0.028, 0.014], [0.018, 0.022], [0.018, 0.042], [0, 0.042]
    ], 10);

    for (const sx of [1, -1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const pivotName = `leaf_${tag}_pivot`;
        const leafPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sx * L.hingeX, L.hingeY, 0], {
            role: 'table_leaf_fold',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: sx > 0 ? { z: [0, 84] } : { z: [-84, 0] },
            defaultOpenRatio: foldAmount
        }));
        const leafOff = makeOffsetGroup(leafPivot, `leaf_${tag}_fold_offset`, {
            rot: [0, 0, sx * foldAmount * L.foldRad]
        });
        leafHosts[tag] = leafOff;

        // Local X center of this tabletop half relative to leafPivot at sx * L.hingeX
        // World span when flat: sx * [L.centerGapHalf .. L.halfL]
        const leafCenterX = sx * ((L.centerGapHalf + L.halfL) * 0.5 - L.hingeX);
        const topLocalY = L.topThick * 0.5;

        const topSlab = markNamedPart(makeMesh(
            `tabletop_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.leafLen, L.topThick, L.tableW, 0.010, 2, L.smooth)),
            matSurface
        ));
        topSlab.position.set(leafCenterX, topLocalY, 0);
        leafOff.add(topSlab);

        mountSurfaceDecal(
            `court_lines_${tag}`,
            topSlab,
            sx > 0 ? decalCourtL : decalCourtR,
            [L.leafLen - 0.012, L.tableW - 0.012],
            { face: '+y', surfaceOffset: 0.0045 }
        );

        // Under-table perimeter steel apron (inset from outer edge so zero Z-fighting)
        const apronY = -L.apronH * 0.5 + 0.004;
        const outerApronX = sx * (L.halfL - L.hingeX - 0.028);
        const outerApron = makeMesh(
            `apron_end_${tag}`,
            makeRoundedBox(L.apronThick, L.apronH, L.tableW - 0.06, 0.006, 1, L.smooth),
            matApron
        );
        outerApron.position.set(outerApronX, apronY, 0);
        leafOff.add(outerApron);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const sideApron = makeMesh(
                `apron_side_${tag}_${zTag}`,
                makeRoundedBox(L.leafLen - 0.06, L.apronH, L.apronThick, 0.006, 1, L.smooth),
                matApron
            );
            sideApron.position.set(leafCenterX, apronY, sz * (L.halfW - 0.028));
            leafOff.add(sideApron);

            // Chunky rubber corner bumper guard
            const cornerGuard = makeMesh(
                `corner_guard_${tag}_${zTag}`,
                makeRoundedBox(0.064, L.topThick + 0.012, 0.064, 0.014, 2, 2.3),
                matRubber
            );
            cornerGuard.position.set(sx * (L.halfL - L.hingeX - 0.020), topLocalY - 0.002, sz * (L.halfW - 0.020));
            leafOff.add(cornerGuard);

            // Chrome hinge knuckle bridging leaf to center trolley spine
            const knuckle = makeMesh(
                `hinge_knuckle_${tag}_${zTag}`,
                makeRoundedBox(0.042, 0.044, 0.056, 0.008, 1, 2.5),
                matChrome
            );
            knuckle.position.set(0, -0.018, sz * (L.trolleyHalfZ - 0.05));
            leafOff.add(knuckle);
        }

        // Outer H-Frame Leg Assembly (contacts floor y = 0 when flat)
        const legX = sx * (L.outerLegX - L.hingeX);
        const legTopY = -0.012;
        const legBotY = -L.hingeY + 0.036;
        const legLen = legTopY - legBotY;
        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const legZ = sz * L.outerLegZ;
            const leg = markNamedPart(makeMesh(
                `outer_leg_${tag}_${zTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.legTube, legLen, L.legTube, 0.009, 2, L.smooth)),
                matFrame
            ));
            leg.position.set(legX, (legTopY + legBotY) * 0.5, legZ);
            const foot = makeMesh(`level_foot_${tag}_${zTag}`, footGeo, matChrome);
            foot.position.set(legX, -L.hingeY, legZ);
            leafOff.add(leg, foot);

            // Diagonal locking support strut from leg mid-height to inner underside of tabletop
            makeStrutBetween(
                `outer_leg_strut_${tag}_${zTag}`,
                [legX, legBotY + legLen * 0.42, legZ],
                [sx * (L.outerLegX * 0.42 - L.hingeX), -0.018, legZ],
                0.014, matChrome, { parent: leafOff, embed: 0.016 }
            );
        }

        // Horizontal crossbar tying the two outer legs together
        const crossbar = makeMesh(
            `outer_crossbar_${tag}`,
            makeRoundedBox(0.032, 0.036, L.outerLegZ * 2, 0.007, 1, L.smooth),
            matFrame
        );
        crossbar.position.set(legX, legBotY + legLen * 0.28, 0);
        leafOff.add(crossbar);
    }
    footGeo.dispose();

    // ---- 4. Optional Structure Knob: Sculpted Paddles & Balls ----
    if (hasPaddlesAndBalls) {
        // Sculpted paddle blade profile (oval head + neck)
        const bladePts = [];
        const segs = 16;
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            const px = Math.cos(a) * 0.075;
            const pz = Math.sin(a) * 0.082;
            bladePts.push([px, pz]);
        }
        const bladeWoodGeo = makeBeveledExtrude(bladePts, 0.008, 0.002, { axis: 'y', bevelSegments: 1 });
        const rubberPadGeo = makeBeveledExtrude(bladePts.map(([x, z]) => [x * 0.96, z * 0.96]), 0.003, 0.001, { axis: 'y', bevelSegments: 1 });
        const handleGeo = makeLatheProfile([
            [0, 0], [0.016, 0], [0.013, 0.045], [0.012, 0.095], [0.015, 0.105], [0, 0.105]
        ], 10, [1.15, 1.0, 0.72]);

        const buildPaddle = (name, parent, pos, rot) => {
            const grp = makeGroup(name);
            const woodBlade = makeMesh(`${name}_blade`, bladeWoodGeo, matWood);
            const redPad = makeMesh(`${name}_red_pad`, rubberPadGeo, matPaddleRed);
            redPad.position.y = 0.0045;
            const blkPad = makeMesh(`${name}_blk_pad`, rubberPadGeo, matPaddleBlk);
            blkPad.position.y = -0.0045;
            const handle = makeMesh(`${name}_handle`, handleGeo, matWood);
            handle.rotation.x = Math.PI * 0.5;
            handle.position.set(0, 0, 0.074);
            grp.add(woodBlade, redPad, blkPad, handle);
            grp.position.set(pos[0], pos[1], pos[2]);
            grp.rotation.set(rot[0], rot[1], rot[2]);
            parent.add(grp);
            return markNamedPart(grp);
        };

        const rBall = 0.020;
        const ballGeo = new THREE.SphereGeometry(rBall, 12, 10);

        if (!L.isFoldedStow) {
            // Flat match layout: paddles resting naturally on left & right courts
            const pOffX = (L.halfL - L.hingeX) * 0.62;
            buildPaddle('paddle_l', leafHosts.l, [pOffX, L.topThick + 0.012, 0.24], [0, -0.45 + (rand() - 0.5) * 0.08, 0]);
            buildPaddle('paddle_r', leafHosts.r, [-pOffX, L.topThick + 0.012, -0.22], [0, 2.55 + (rand() - 0.5) * 0.08, 0]);

            const ball1 = makeMesh('ping_pong_ball_1', ballGeo, matBall);
            ball1.position.set(pOffX - 0.14, L.topThick + rBall, 0.10);
            leafHosts.l.add(ball1);

            const ball2 = makeMesh('ping_pong_ball_2', ballGeo, matBall);
            ball2.position.set(-pOffX + 0.16, L.topThick + rBall, -0.08);
            leafHosts.r.add(ball2);

            const ball3 = makeMesh('ping_pong_ball_3', ballGeo, matBall);
            ball3.position.set(0.05, L.trolleyBeamY + 0.052 + rBall, L.trolleyHalfZ + 0.048);
            trolleyGroup.add(ball3);
        } else {
            // Folded storage layout: paddles & balls stowed upright inside front & rear caddies
            buildPaddle('paddle_l', trolleyGroup, [-0.045, L.trolleyBeamY + 0.165, L.trolleyHalfZ + 0.046], [Math.PI * 0.5, 0.12, 0]);
            buildPaddle('paddle_r', trolleyGroup, [0.045, L.trolleyBeamY + 0.165, -L.trolleyHalfZ - 0.046], [Math.PI * 0.5, -0.14, 0]);

            for (let i = 0; i < 3; i++) {
                const ball = makeMesh(`ping_pong_ball_${i + 1}`, ballGeo, matBall);
                ball.position.set(0.055 - i * 0.042, L.trolleyBeamY + 0.052 + rBall, L.trolleyHalfZ + 0.052);
                trolleyGroup.add(ball);
            }
        }
        bladeWoodGeo.dispose();
        rubberPadGeo.dispose();
        handleGeo.dispose();
        ballGeo.dispose();
    }

    // ---- 5. Optional Structure Knob: Flip-Card Tabletop Scoreboard ----
    if (hasScoreboard) {
        const sbGroup = makeGroup('scoreboard_assembly');
        const sbZ = L.halfW + L.netPostOut + 0.068;
        const sbBaseY = L.tableH - 0.015;
        sbGroup.position.set(0, sbBaseY, sbZ);
        animGroup.add(sbGroup);

        // Support pedestal bracket connecting scoreboard to front net post
        makeStrutBetween(
            'scoreboard_mount_arm',
            [0, -0.025, -0.068],
            [0, -0.025, 0],
            0.014, matChrome, { parent: sbGroup, embed: 0.012 }
        );

        const sbBase = markNamedPart(makeMesh(
            'scoreboard_base',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.024, 0.10, 0.006, 2, L.smooth)),
            matApron
        ));
        sbBase.position.set(0, 0.012, 0);

        const sbBody = markNamedPart(makeMesh(
            'scoreboard_housing',
            makeRoundedBox(0.30, 0.155, 0.046, 0.008, 2, L.smooth),
            matFrame
        ));
        sbBody.position.set(0, 0.098, 0);
        sbGroup.add(sbBase, sbBody);

        mountSurfaceDecal('scoreboard_decal_f', sbBody, decalScoreboard, [0.276, 0.136], { face: '+z', surfaceOffset: 0.0045 });
        mountSurfaceDecal('scoreboard_decal_b', sbBody, decalScoreboard, [0.276, 0.136], { face: '-z', surfaceOffset: 0.0045 });

        // Top chrome flip rings
        const ringGeo = new THREE.TorusGeometry(0.012, 0.003, 6, 10);
        for (const rx of [-0.095, -0.035, 0.035, 0.095]) {
            const ring = makeMesh(`scoreboard_ring_${rx > 0 ? 'l' : 'r'}_${Math.round(Math.abs(rx) * 100)}`, ringGeo, matChrome);
            ring.rotation.y = Math.PI * 0.5;
            ring.position.set(rx, 0.178, 0);
            sbGroup.add(ring);
        }
        ringGeo.dispose();

        // Localized LED status accent bar along scoreboard base
        const sbLed = makeMesh('scoreboard_led_strip', makeRoundedBox(0.24, 0.008, 0.012, 0.003, 1, 2.5), matLed, false);
        sbLed.position.set(0, 0.022, 0.046);
        sbGroup.add(sbLed);
    }

    // ---- 6. Standard Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', leafHosts.l, [(L.halfL - L.hingeX) * 0.5, L.topThick, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', leafHosts.r, [-(L.halfL - L.hingeX) * 0.5, L.topThick, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.trolleyBeamY + 0.06, L.trolleyHalfZ + 0.048], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(trolleyGroup, { name: 'col_trolley_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(leafHosts.l, { name: 'col_leaf_l', type: 'box', parentNode: leafHosts.l, layer: 'prop' });
    addAutoCollider(leafHosts.r, { name: 'col_leaf_r', type: 'box', parentNode: leafHosts.r, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}