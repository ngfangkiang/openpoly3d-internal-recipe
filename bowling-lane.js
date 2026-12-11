// Asset: bowling_lane | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: road_track_bridge (8.0m Grid-Locked Arcade Bowling Lane) | Rig: static_diorama
// Features: Maple alley, sunken gutters, pop-up bumpers, 10-pin rack, ball return, pinsetter hood & scoreboard

export const meta = {
    id: 'bowling_lane',
    name: 'Arcade Bowling Lane',
    pack: 'casual_minigame_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_8m', 'bowling_minigame', 'tiling_surface'],
    sceneTags: ['bowling', 'lane', 'arcade', 'alley', 'minigame', 'pins', 'sport', 'track'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_maple', options: ['classic_maple', 'cosmic_neon', 'retro_diner'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hoodHeight: { type: 'number', group: 'proportion', default: 1.55, min: 1.25, max: 1.90, step: 0.05 },
        pinLayout: { type: 'select', group: 'structure', default: 'full_rack', options: ['full_rack', 'split_7_10', 'cleared'] },
        hasBumpers: { type: 'boolean', group: 'structure', default: true },
        hasScoreboard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Classic Maple Alley', values: { colorway: 'classic_maple', accentColor: '', hoodHeight: 1.55, pinLayout: 'full_rack', hasBumpers: true, hasScoreboard: true, nightMode: false } },
        compact_min: { label: 'Open Practice Lane', values: { colorway: 'classic_maple', accentColor: '', hoodHeight: 1.25, pinLayout: 'cleared', hasBumpers: false, hasScoreboard: false, nightMode: false } },
        grand_max: { label: 'Grand Retro Diner', values: { colorway: 'retro_diner', accentColor: '', hoodHeight: 1.90, pinLayout: 'full_rack', hasBumpers: true, hasScoreboard: true, nightMode: false } },
        night_or_state: { label: 'Cosmic Glow Bowl', values: { colorway: 'cosmic_neon', accentColor: '#00E5FF', hoodHeight: 1.65, pinLayout: 'full_rack', hasBumpers: true, hasScoreboard: true, nightMode: true } },
        alt_silhouette: { label: '7-10 Split Challenge', values: { colorway: 'retro_diner', accentColor: '#FF3B6B', hoodHeight: 1.45, pinLayout: 'split_7_10', hasBumpers: false, hasScoreboard: true, nightMode: false } }
    },
    relatedAssets: ['bowling_ball_rack', 'arcade_claw_machine', 'bowling_trophy_pedestal', 'neon_alley_seating_booth'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_maple', 'cosmic_neon', 'retro_diner'], 'classic_maple');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hoodHeight = clamp(options.hoodHeight, 1.25, 1.90, 1.55);
    const pinLayout = pick(options.pinLayout, ['full_rack', 'split_7_10', 'cleared'], 'full_rack');
    const hasBumpers = options.hasBumpers !== undefined ? Boolean(options.hasBumpers) : true;
    const hasScoreboard = options.hasScoreboard !== undefined ? Boolean(options.hasScoreboard) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, hoodHeight, pinLayout, hasBumpers, hasScoreboard, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_maple: {
            maple: '#D8A86C', approach: '#B68049', gutter: '#2B303A',
            curb: '#2F6FD6', trim: '#C93B4B', metal: '#B8C4D0',
            pinWhite: '#FFF6E5', pinStripe: '#C93B4B',
            ballA: '#C93B4B', ballB: '#2F6FD6', ballC: '#3B8C5A',
            glow: '#FF9E2C', screenBg: '#121A2B'
        },
        cosmic_neon: {
            maple: '#3B4268', approach: '#272D4B', gutter: '#171A24',
            curb: '#262C40', trim: '#FF3B6B', metal: '#8C9BB0',
            pinWhite: '#EEF5FB', pinStripe: '#00E5FF',
            ballA: '#FF3B6B', ballB: '#00E5FF', ballC: '#9B51E0',
            glow: '#00E5FF', screenBg: '#0B1020'
        },
        retro_diner: {
            maple: '#DFB67E', approach: '#A96F3C', gutter: '#343842',
            curb: '#35A79C', trim: '#E85A4F', metal: '#D4DCE6',
            pinWhite: '#FFF8EB', pinStripe: '#E85A4F',
            ballA: '#E85A4F', ballB: '#F2C94C', ballC: '#35A79C',
            glow: '#FF9E2C', screenBg: '#1C2230'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_maple;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 8.0,
        deckH: 0.20,
        gutterFloorY: 0.12,
        laneW: 1.28,
        gutterW: 0.22,
        curbW: 0.22,
        curbH: 0.14,
        totalW: 2.16,
        hoodH: hoodHeight,
        hoodD: 1.22,
        foulZ: 2.25,
        pinHeadZ: -1.85,
        pinSpacingZ: 0.24,
        pinSpacingX: 0.23,
        rBall: 0.115,
        rPinMax: 0.056,
        pinH: 0.38
    });

    const smoothVal = roleProfile.smoothness || 2.45;
    const matMaple = makeMat('mat_lane_maple', 'wood_natural', {
        color: pal.maple, roughness: 0.36, metalness: 0.04,
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matApproach = makeMat('mat_lane_approach', 'wood_natural', {
        color: pal.approach, roughness: 0.56, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matGutter = makeMat('mat_gutter_rubber', 'stone_mineral', {
        color: pal.gutter, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matCurb = makeMat('mat_curb_body', 'primary_surface', {
        color: pal.curb, roughness: 0.44, metalness: 0.06,
        microTexture: true, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_curb_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.48, metalness: 0.08
    });
    const matMetal = makeMat('mat_metal_chrome', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPinWhite = makeMat('mat_pin_white', 'primary_surface', {
        color: pal.pinWhite, roughness: 0.26, metalness: 0.04
    });
    const matPinStripe = makeMat('mat_pin_stripe', 'cloth_accent', {
        color: pal.pinStripe, roughness: 0.34, metalness: 0.04
    });
    const matBallA = makeMat('mat_ball_a', 'cloth_accent', { color: pal.ballA, roughness: 0.16, metalness: 0.12 });
    const matBallB = makeMat('mat_ball_b', 'primary_surface', { color: pal.ballB, roughness: 0.16, metalness: 0.12 });
    const matBallC = makeMat('mat_ball_c', 'secondary_trim', { color: pal.ballC, roughness: 0.16, metalness: 0.12 });
    const matGlow = makeMat('mat_neon_accent', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matGlass = makeMat('mat_screen_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.22, depthWrite: false
    });

    const matDecalHood = makeCanvasDecal('mat_decal_hood', (ctx, w, h) => {
        ctx.fillStyle = pal.screenBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.trim;
        ctx.fillRect(28, 30, w - 56, 20);
        ctx.fillRect(28, h - 50, w - 56, 20);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 84px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LANE 01', w * 0.5, h * 0.47, w - 90);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('STRIKE ZONE', w * 0.5, h * 0.72, w - 120);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.32, metalness: 0.06,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.22,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
    });

    const matDecalScore = makeCanvasDecal('mat_decal_score', (ctx, w, h) => {
        ctx.fillStyle = '#0D1526';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#192844';
        ctx.fillRect(16, 16, w - 32, 62);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 36px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('P1  STRIKE! X', 32, 48, 300);
        ctx.fillStyle = '#FFF6E5';
        ctx.textAlign = 'right';
        ctx.fillText('240', w - 32, 48, 120);
        const cols = 6;
        const cellW = (w - 48) / cols;
        ctx.strokeStyle = '#3B5682';
        ctx.lineWidth = 3;
        const marks = ['X', '9/', 'X', 'X', '8/', 'X'];
        const totals = ['20', '40', '70', '98', '118', '240'];
        for (let i = 0; i < cols; i++) {
            const cx = 24 + i * cellW;
            ctx.strokeRect(cx, 96, cellW, 132);
            ctx.fillStyle = '#8FD3F4';
            ctx.font = 'bold 24px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(`${i + 5}`, cx + cellW * 0.5, 118, cellW - 8);
            ctx.fillStyle = glowHex;
            ctx.font = 'bold 34px sans-serif';
            ctx.fillText(marks[i], cx + cellW * 0.5, 158, cellW - 8);
            ctx.fillStyle = '#FFF6E5';
            ctx.font = 'bold 28px sans-serif';
            ctx.fillText(totals[i], cx + cellW * 0.5, 204, cellW - 8);
        }
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.24, metalness: 0.04,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.30 : 0.35,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.30
    });

    const matDecalRear = makeCanvasDecal('mat_decal_rear', (ctx, w, h) => {
        ctx.fillStyle = '#2B313C';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F2C94C';
        ctx.fillRect(14, 14, w - 28, 46);
        ctx.fillStyle = '#181B22';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAUTION', w * 0.5, 38, w - 40);
        ctx.fillStyle = '#E5ECF4';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('AUTO PINSETTER', w * 0.5, 108, w - 36);
        ctx.fillText('UNIT #01 · 240V', w * 0.5, 148, w - 36);
        ctx.strokeStyle = '#F2C94C';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.58, metalness: 0.12
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_maple;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lane_maple) matByName.mat_lane_maple.color.set(p.maple);
        if (matByName.mat_lane_approach) matByName.mat_lane_approach.color.set(p.approach);
        if (matByName.mat_gutter_rubber) matByName.mat_gutter_rubber.color.set(p.gutter);
        if (matByName.mat_curb_body) matByName.mat_curb_body.color.set(p.curb);
        if (matByName.mat_curb_trim) matByName.mat_curb_trim.color.set(p.trim);
        if (matByName.mat_pin_white) matByName.mat_pin_white.color.set(p.pinWhite);
        if (matByName.mat_pin_stripe) matByName.mat_pin_stripe.color.set(p.pinStripe);
        if (matByName.mat_ball_a) matByName.mat_ball_a.color.set(p.ballA);
        if (matByName.mat_ball_b) matByName.mat_ball_b.color.set(p.ballB);
        if (matByName.mat_ball_c) matByName.mat_ball_c.color.set(p.ballC);
        if (matByName.mat_neon_accent) {
            matByName.mat_neon_accent.color.set(g);
            setDayEmissive(matByName.mat_neon_accent, g, 0.28);
            setNightEmissive(matByName.mat_neon_accent, g, 1.55);
        }
    });

    // ---- 1. Primary 8.0m Sub-Base, Maple Alley Deck & Approach ----
    const subBase = markNamedPart(makeMesh(
        'lane_subbase',
        makeRoundedBox(L.totalW, L.gutterFloorY, L.snap, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
        matGutter
    ));
    subBase.position.set(0, L.gutterFloorY * 0.5, 0);
    animGroup.add(subBase);

    const alleySpanZ = L.foulZ + L.snap * 0.5;
    const alleyThick = L.deckH - L.gutterFloorY + 0.02;
    const mapleDeck = markNamedPart(makeMesh(
        'lane_maple_deck',
        makeRoundedBox(L.laneW, alleyThick, alleySpanZ, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
        matMaple
    ));
    mapleDeck.position.set(0, L.deckH - alleyThick * 0.5, -L.snap * 0.5 + alleySpanZ * 0.5);
    animGroup.add(mapleDeck);

    const approachSpanZ = L.snap * 0.5 - L.foulZ;
    const approachDeck = markNamedPart(makeMesh(
        'lane_approach_deck',
        makeRoundedBox(L.laneW + L.gutterW * 2 - 0.016, alleyThick, approachSpanZ, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
        matApproach
    ));
    approachDeck.position.set(0, L.deckH - alleyThick * 0.5, L.foulZ + approachSpanZ * 0.5);
    animGroup.add(approachDeck);

    // Solid raised foul line, approach alignment dots & chevron targeting arrows (>= 0.012m)
    const foulLine = markNamedPart(makeMesh(
        'lane_foul_line',
        makeRoundedBox(L.laneW - 0.02, 0.014, 0.065, 0.004, 1, 2.6),
        matPinStripe
    ));
    foulLine.position.set(0, L.deckH + 0.007, L.foulZ);
    animGroup.add(foulLine);

    const dotGeo = makeRoundedBox(0.044, 0.013, 0.044, 0.010, 1, 2.4);
    for (let i = -2; i <= 2; i++) {
        const dot = makeMesh(`approach_dot_${i + 3}`, dotGeo, matCurb);
        dot.position.set(i * 0.22, L.deckH + 0.0065, L.foulZ + 0.42);
        animGroup.add(dot);
    }
    dotGeo.dispose();

    const arrowPts = [[0, -0.11], [0.048, 0.07], [0, 0.025], [-0.048, 0.07]];
    const arrowGeo = makeBeveledExtrude(arrowPts, 0.014, 0.002, { axis: 'y', bevelSegments: 1 });
    for (let i = -3; i <= 3; i++) {
        const ax = i * 0.165;
        const az = 0.72 + Math.abs(i) * 0.14;
        const arrow = makeMesh(`lane_arrow_${i + 4}`, arrowGeo, matApproach);
        arrow.position.set(ax, L.deckH + 0.007, az);
        animGroup.add(arrow);
    }
    arrowGeo.dispose();

    // ---- 2. Twin Recessed Gutters, Outer Curbs, Neon Rails & Optional Bumpers ----
    const gutterDrainGeo = makeRecessedPanel(0.16, 0.04, 0.34, 0.024, 0.028, 0.004, { upAxis: '+y' });
    const curbTotalH = L.deckH + L.curbH;
    const gutterLen = L.foulZ + L.snap * 0.5;
    const bumperSpanZ = 4.65;
    const bumperCenterZ = -0.15;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gutterX = sgn * (L.laneW * 0.5 + L.gutterW * 0.5);
        const curbX = sgn * (L.laneW * 0.5 + L.gutterW + L.curbW * 0.5);

        const curb = markNamedPart(makeMesh(
            `lane_curb_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, curbTotalH, L.snap, 0.022, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] })),
            matCurb
        ));
        curb.position.set(curbX, curbTotalH * 0.5, 0);
        animGroup.add(curb);

        const curbCap = makeMesh(
            `lane_curb_cap_${tag}`,
            makeRoundedBox(L.curbW - 0.04, 0.026, L.snap - 0.02, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
            matTrim
        );
        curbCap.position.set(curbX, curbTotalH + 0.011, 0);
        animGroup.add(curbCap);

        const gutterEdge = makeMesh(
            `gutter_liner_${tag}`,
            makeRoundedBox(0.036, 0.032, gutterLen, 0.008, { segments: 1, smoothness: 2.4, flatAxes: ['z'] }),
            matGutter
        );
        gutterEdge.position.set(gutterX - sgn * (L.gutterW * 0.5 - 0.024), L.gutterFloorY + 0.014, -L.snap * 0.5 + gutterLen * 0.5);
        animGroup.add(gutterEdge);

        const gutterDrain = markNamedPart(makeMesh(`gutter_drain_${tag}`, gutterDrainGeo, matMetal));
        gutterDrain.position.set(gutterX, L.gutterFloorY - 0.008, -2.52);
        animGroup.add(gutterDrain);

        const neonStrip = makeMesh(
            `gutter_neon_${tag}`,
            makeRoundedBox(0.022, 0.022, 4.90, 0.006, 1, 2.4),
            matGlow,
            false
        );
        neonStrip.position.set(curbX - sgn * (L.curbW * 0.5 + 0.008), L.deckH + 0.065, -0.20);
        animGroup.add(neonStrip);

        if (hasBumpers) {
            const bumperRail = markNamedPart(makeMesh(
                `bumper_rail_${tag}`,
                makeRoundedBox(0.058, 0.058, bumperSpanZ, 0.024, 1, 2.2),
                matTrim
            ));
            bumperRail.position.set(gutterX, L.deckH + 0.165, bumperCenterZ);
            animGroup.add(bumperRail);

            for (const bz of [-2.15, -0.82, 0.52, 1.85]) {
                const strut = makeStrutBetween(
                    `bumper_stanchion_${tag}_${bz}`,
                    [curbX - sgn * 0.04, curbTotalH - 0.02, bz],
                    [gutterX, L.deckH + 0.165, bz],
                    0.016, matMetal, { embed: 0.02, radialSeg: 8 }
                );
                animGroup.add(strut);
            }
        }
    }
    gutterDrainGeo.dispose();

    // ---- 3. Pinsetter Masking Hood, Recessed Pin Pit & Back-3/4 Machinery Detail ----
    const hoodGroup = new THREE.Group();
    hoodGroup.name = 'pinsetter_hood_assembly';
    animGroup.add(hoodGroup);

    const hoodFrontZ = -L.snap * 0.5 + L.hoodD;
    const hoodCenterZ = -L.snap * 0.5 + L.hoodD * 0.5;
    const hoodTopY = L.deckH + L.hoodH;
    const sideWallH = hoodTopY - curbTotalH + 0.025;
    const sideWallW = L.curbW - 0.024;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wx = sgn * (L.laneW * 0.5 + L.gutterW + L.curbW * 0.5);
        const sideWall = markNamedPart(makeMesh(
            `pinsetter_wall_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(sideWallW, sideWallH, L.hoodD, 0.020, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] })),
            matCurb
        ));
        sideWall.position.set(wx, curbTotalH - 0.02 + sideWallH * 0.5, hoodCenterZ);
        hoodGroup.add(sideWall);
    }

    const backWallW = L.totalW - 0.032;
    const backWallH = hoodTopY - L.deckH + 0.02;
    const backWallD = 0.22;
    const backWall = markNamedPart(makeMesh(
        'pinsetter_back_wall',
        bakeConvexEdgeHighlight(makeRoundedBox(backWallW, backWallH, backWallD, 0.018, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] })),
        matCurb
    ));
    backWall.position.set(0, L.deckH - 0.015 + backWallH * 0.5, -L.snap * 0.5 + backWallD * 0.5);
    hoodGroup.add(backWall);

    const rearLouver = markNamedPart(makeMesh(
        'pinsetter_rear_louver',
        makeRecessedPanel(0.76, 0.52, 0.055, 0.045, 0.036, 0.008, { upAxis: '-z' }),
        matGutter
    ));
    rearLouver.position.set(-0.42, L.deckH + backWallH * 0.48, -L.snap * 0.5 + 0.026);
    hoodGroup.add(rearLouver);

    const rearPlateHost = makeMesh(
        'pinsetter_rear_plate',
        makeRoundedBox(0.56, 0.46, 0.032, 0.008, 1, 2.4),
        matMetal
    );
    rearPlateHost.position.set(0.46, L.deckH + backWallH * 0.50, -L.snap * 0.5 + 0.016);
    hoodGroup.add(rearPlateHost);
    mountSurfaceDecal('decal_rear_caution', rearPlateHost, matDecalRear, [0.44, 0.38], {
        face: '-z', surfaceOffset: 0.0045, parent: hoodGroup
    });

    const pitCushion = markNamedPart(makeMesh(
        'pin_pit_cushion',
        makeRoundedBox(L.laneW + L.gutterW * 1.85, 0.42, 0.14, 0.032, 1, 2.3),
        matGutter
    ));
    pitCushion.position.set(0, L.deckH + 0.20, -L.snap * 0.5 + backWallD + 0.06);
    hoodGroup.add(pitCushion);

    const fasciaH = Math.max(0.56, L.hoodH * 0.50);
    const fasciaBotY = hoodTopY - fasciaH;
    const hoodFront = markNamedPart(makeMesh(
        'pinsetter_hood_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.totalW - 0.056, fasciaH, 0.22, 0.026, 1, smoothVal)),
        matCurb
    ));
    hoodFront.position.set(0, fasciaBotY + fasciaH * 0.5, hoodFrontZ - 0.11);
    hoodGroup.add(hoodFront);

    mountSurfaceDecal('decal_hood_marquee', hoodFront, matDecalHood, [1.58, fasciaH * 0.72], {
        face: '+z', surfaceOffset: 0.0045, parent: hoodGroup
    });

    const hoodCrown = markNamedPart(makeMesh(
        'pinsetter_roof_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.totalW + 0.04, 0.095, L.hoodD, 0.022, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] })),
        matTrim
    ));
    hoodCrown.position.set(0, hoodTopY + 0.04, hoodCenterZ);
    hoodGroup.add(hoodCrown);

    const pitLightBar = makeMesh(
        'pin_deck_light',
        makeRoundedBox(L.laneW - 0.12, 0.036, 0.065, 0.010, 1, 2.4),
        matGlow,
        false
    );
    pitLightBar.position.set(0, fasciaBotY - 0.014, hoodFrontZ - 0.22);
    hoodGroup.add(pitLightBar);

    // Top-down machinery roof vents & chrome conduits
    const roofVentGeo = makeRecessedPanel(0.46, 0.065, 0.42, 0.045, 0.042, 0.008, { upAxis: '+y' });
    for (const vx of [-0.46, 0.46]) {
        const vent = makeMesh(`pinsetter_roof_vent_${vx > 0 ? 'l' : 'r'}`, roofVentGeo, matGutter);
        vent.position.set(vx, hoodTopY + 0.11, hoodCenterZ - 0.06);
        hoodGroup.add(vent);
    }
    roofVentGeo.dispose();

    const conduit = makeStrutBetween(
        'pinsetter_roof_conduit',
        [-0.78, hoodTopY + 0.10, hoodCenterZ + 0.28],
        [0.78, hoodTopY + 0.10, hoodCenterZ + 0.28],
        0.024, matMetal, { embed: 0.015, radialSeg: 8 }
    );
    hoodGroup.add(conduit);

    // ---- 4. Sculpted Bowling Pins (10-Pin Full Rack or 7-10 Split) ----
    if (pinLayout !== 'cleared') {
        const pinProfile = [
            [0.0, 0.0],
            [0.030, 0.0],
            [0.042, 0.055],
            [0.056, 0.125],
            [0.053, 0.185],
            [0.036, 0.245],
            [0.026, 0.282],
            [0.032, 0.322],
            [0.033, 0.352],
            [0.022, 0.372],
            [0.0, 0.380]
        ];
        const pinGeo = makeLatheProfile(pinProfile, 12);
        const stripeGeo = makeLatheProfile([
            [0.0, 0.256], [0.032, 0.256], [0.029, 0.286], [0.0, 0.286]
        ], 12);

        const pinPositions = [];
        if (pinLayout === 'full_rack') {
            for (let row = 0; row < 4; row++) {
                const pz = L.pinHeadZ - row * L.pinSpacingZ;
                for (let col = 0; col <= row; col++) {
                    const px = (col - row * 0.5) * L.pinSpacingX;
                    pinPositions.push([px, pz]);
                }
            }
        } else {
            const backZ = L.pinHeadZ - 3 * L.pinSpacingZ;
            pinPositions.push([-1.5 * L.pinSpacingX, backZ], [1.5 * L.pinSpacingX, backZ]);
        }

        pinPositions.forEach(([px, pz], idx) => {
            const pinMesh = makeMesh(`bowling_pin_${idx + 1}`, pinGeo, matPinWhite);
            pinMesh.position.set(px, L.deckH - 0.004, pz);
            animGroup.add(pinMesh);

            const band = makeMesh(`bowling_pin_stripe_${idx + 1}`, stripeGeo, matPinStripe, false);
            band.position.set(px, L.deckH - 0.004, pz);
            animGroup.add(band);
        });
        pinGeo.dispose();
        stripeGeo.dispose();
    }

    // ---- 5. Asymmetric Ball Return Console & 3 Glossy Bowling Balls (+X Approach Side) ----
    const retX = L.laneW * 0.5 + L.gutterW + L.curbW * 0.5;
    const retHoodZ = 2.68;
    const retHood = markNamedPart(makeMesh(
        'ball_return_hood',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.36, 0.44, 0.055, 1, 2.3)),
        matCurb
    ));
    retHood.position.set(retX, curbTotalH + 0.16, retHoodZ);
    animGroup.add(retHood);

    const retTunnel = markNamedPart(makeMesh(
        'ball_return_tunnel',
        makeRecessedPanel(0.22, 0.22, 0.055, 0.028, 0.038, 0.006, { upAxis: '+z' }),
        matGutter
    ));
    retTunnel.position.set(retX, curbTotalH + 0.14, retHoodZ + 0.205);
    animGroup.add(retTunnel);

    const retNeon = makeMesh(
        'ball_return_glow',
        makeRoundedBox(0.24, 0.026, 0.026, 0.008, 1, 2.4),
        matGlow,
        false
    );
    retNeon.position.set(retX, curbTotalH + 0.31, retHoodZ + 0.215);
    animGroup.add(retNeon);

    const railEndZ = 3.78;
    const railY = curbTotalH + 0.16;
    for (const rxOff of [-0.068, 0.068]) {
        const rail = makeStrutBetween(
            `ball_return_rail_${rxOff > 0 ? 'l' : 'r'}`,
            [retX + rxOff, railY, retHoodZ + 0.16],
            [retX + rxOff, railY, railEndZ],
            0.015, matMetal, { embed: 0.02, radialSeg: 8 }
        );
        animGroup.add(rail);
    }
    const retStopPost = makeStrutBetween(
        'ball_return_end_post',
        [retX, curbTotalH - 0.02, railEndZ],
        [retX, railY + 0.04, railEndZ],
        0.022, matMetal, { embed: 0.02, radialSeg: 8 }
    );
    animGroup.add(retStopPost);

    const ballGeo = new THREE.SphereGeometry(L.rBall, 14, 12);
    const ballMats = [matBallA, matBallB, matBallC];
    const ballZs = [3.08, 3.34, 3.60];
    ballZs.forEach((bz, idx) => {
        const ball = markNamedPart(makeMesh(`bowling_ball_${idx + 1}`, ballGeo, ballMats[idx]));
        ball.position.set(retX, railY + L.rBall - 0.024, bz);
        animGroup.add(ball);
    });
    ballGeo.dispose();

    // ---- 6. Optional Overhead Scoring Monitor & Brushed-Chrome Gantry ----
    if (hasScoreboard) {
        const gantryZ = 1.45;
        const gantryTopY = L.deckH + Math.max(1.65, L.hoodH + 0.22);
        const postX = L.laneW * 0.5 + L.gutterW + L.curbW * 0.5;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const col = makeStrutBetween(
                `scoreboard_column_${tag}`,
                [sgn * postX, curbTotalH - 0.02, gantryZ],
                [sgn * postX, gantryTopY, gantryZ],
                0.028, matMetal, { embed: 0.025, radialSeg: 8 }
            );
            animGroup.add(col);
        }

        const crossBeam = makeStrutBetween(
            'scoreboard_crossbeam',
            [-postX, gantryTopY - 0.02, gantryZ],
            [postX, gantryTopY - 0.02, gantryZ],
            0.026, matMetal, { embed: 0.02, radialSeg: 8 }
        );
        animGroup.add(crossBeam);

        const monitorW = 1.06;
        const monitorH = 0.52;
        const monitorD = 0.16;
        const monitorY = gantryTopY - 0.26;
        const monitor = markNamedPart(makeMesh(
            'scoreboard_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(monitorW, monitorH, monitorD, 0.026, 1, 2.3)),
            matCurb
        ));
        monitor.position.set(0, monitorY, gantryZ);
        animGroup.add(monitor);

        mountSurfaceDecal('decal_scoreboard_ui', monitor, matDecalScore, [monitorW * 0.86, monitorH * 0.80], {
            face: '+z', surfaceOffset: 0.0045, parent: animGroup
        });

        const screenGlass = makeMesh(
            'scoreboard_glass',
            makeRoundedBox(monitorW * 0.88, monitorH * 0.82, 0.012, 0.004, 1, 2.4),
            matGlass,
            false
        );
        screenGlass.position.set(0, monitorY, gantryZ + monitorD * 0.5 + 0.012);
        animGroup.add(screenGlass);

        const monitorBackGrille = makeMesh(
            'scoreboard_rear_grille',
            makeRecessedPanel(0.62, 0.26, 0.04, 0.03, 0.026, 0.005, { upAxis: '-z' }),
            matGutter
        );
        monitorBackGrille.position.set(0, monitorY, gantryZ - monitorD * 0.5 + 0.012);
        animGroup.add(monitorBackGrille);
    }

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('entry_port', animGroup, [0, L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('ball_spawn', animGroup, [retX, railY + L.rBall * 2 + 0.04, 3.34], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([subBase, mapleDeck, approachDeck], { name: 'col_lane_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(hoodGroup, { name: 'col_pinsetter_hood', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}