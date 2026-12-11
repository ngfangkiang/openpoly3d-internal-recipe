// Asset: railway_track_switch | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m heavy-rail turnout switch with flush z=±3.0m seams, frog & guard rails,
// switchable point blades, and articulated trackside harp-lever stand + dwarf signal.

export const meta = {
    id: 'railway_track_switch',
    name: 'Railway Track Switch',
    pack: 'railway_metro_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_rail_6m', 'track_switch_turnout', 'tiling_surface'],
    sceneTags: ['railway', 'track', 'switch', 'turnout', 'rail', 'metro', 'modular', 'heavy_rail'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heavy_timber', options: ['heavy_timber', 'metro_concrete', 'industrial_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ballastHeight: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.28, step: 0.02 },
        sleeperCount: { type: 'number', group: 'structure', default: 9, min: 7, max: 11, step: 2 },
        hasSignalBox: { type: 'boolean', group: 'structure', default: true },
        switchDiverted: { type: 'boolean', group: 'state', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Mainline Timber Turnout',
            values: { colorway: 'heavy_timber', accentColor: '', ballastHeight: 0.22, sleeperCount: 9, hasSignalBox: true, switchDiverted: false, nightMode: false }
        },
        compact_min: {
            label: 'Bare Yard Spur',
            values: { colorway: 'heavy_timber', accentColor: '', ballastHeight: 0.16, sleeperCount: 7, hasSignalBox: false, switchDiverted: false, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Metro Diverted',
            values: { colorway: 'metro_concrete', accentColor: '', ballastHeight: 0.28, sleeperCount: 11, hasSignalBox: true, switchDiverted: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Signal Diverted',
            values: { colorway: 'industrial_iron', accentColor: '#FF9E2C', ballastHeight: 0.24, sleeperCount: 9, hasSignalBox: true, switchDiverted: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Concrete Turnout',
            values: { colorway: 'metro_concrete', accentColor: '#00E5FF', ballastHeight: 0.20, sleeperCount: 11, hasSignalBox: false, switchDiverted: true, nightMode: false }
        }
    },
    relatedAssets: ['railway_straight_track', 'railway_signal_gantry', 'railway_level_crossing', 'metro_station_platform'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heavy_timber', 'metro_concrete', 'industrial_iron'], 'heavy_timber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ballastHeight = clamp(options.ballastHeight, 0.16, 0.28, 0.22);
    const sleeperCount = clampInt(options.sleeperCount, 7, 11, 9);
    const hasSignalBox = options.hasSignalBox !== undefined ? Boolean(options.hasSignalBox) : true;
    const switchDiverted = Boolean(options.switchDiverted);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, ballastHeight, sleeperCount, hasSignalBox, switchDiverted, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heavy_timber: {
            ballast: '#6A6E75', curb: '#858B94', sleeper: '#785233',
            iron: '#3A414A', steel: '#C2CCD6', signalBody: '#C93B4B',
            cabinet: '#566270', glowMain: '#3FE070', glowDivert: '#FF9E2C'
        },
        metro_concrete: {
            ballast: '#5B6068', curb: '#9BA2AD', sleeper: '#A8AEB6',
            iron: '#343B44', steel: '#CBD5DF', signalBody: '#D4A24C',
            cabinet: '#6F7B88', glowMain: '#00E5FF', glowDivert: '#FF9E2C'
        },
        industrial_iron: {
            ballast: '#4B4F57', curb: '#6A707A', sleeper: '#524237',
            iron: '#2E343C', steel: '#B4BFC9', signalBody: '#B5403A',
            cabinet: '#434C56', glowMain: '#3FE070', glowDivert: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heavy_timber;
    const defaultGlow = switchDiverted ? pal.glowDivert : pal.glowMain;
    const glowHex = resolveHex(accentColor, defaultGlow);

    const gauge = 1.435;
    const halfG = gauge * 0.5;
    const snap = 6.0;
    const sleeperH = 0.11;
    const sleeperEmbed = 0.022;
    const sleeperTopY = ballastHeight - sleeperEmbed + sleeperH;
    const plateH = 0.018;
    const railBaseY = sleeperTopY + plateH - 0.004;
    const railTotalH = 0.132;
    const railTopY = railBaseY + railTotalH;
    const divertStartZ = -1.80;
    const divertEndX = 1.12;
    const divertSpanZ = snap * 0.5 - divertStartZ;
    const divertExitYaw = Math.atan2(2.0 * divertEndX, divertSpanZ);

    const L = strictLayout({
        snap,
        gauge,
        halfG,
        ballastH: ballastHeight,
        ballastW: 3.10,
        curbW: 0.42,
        curbH: ballastHeight + 0.06,
        sleeperH,
        sleeperD: 0.22,
        sleeperEmbed,
        sleeperTopY,
        plateH,
        railBaseY,
        railTotalH,
        railTopY,
        divertStartZ,
        divertEndX,
        divertSpanZ,
        divertExitYaw,
        switchShiftX: switchDiverted ? 0.082 : 0.0,
        standX: -1.66,
        standZ: -1.48,
        cabinetX: -2.02,
        cabinetZ: 0.78,
        dwarfX: -1.56,
        dwarfZ: 1.82
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matBallast = makeMat('mat_rail_ballast', 'stone_mineral', {
        color: pal.ballast, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', normalScale: 0.85,
        weathering: roleProfile.weatheringPreset
    });
    const matCurb = makeMat('mat_rail_curb', 'stone_mineral', {
        color: pal.curb, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', normalScale: 0.55
    });
    const matSleeper = makeMat('mat_rail_sleeper', 'wood_natural', {
        color: pal.sleeper, roughness: colorway === 'metro_concrete' ? 0.82 : 0.74, metalness: 0.02,
        microTexture: true, microKind: colorway === 'metro_concrete' ? 'stone' : 'wood', normalScale: 0.65
    });
    const matIron = makeMat('mat_rail_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84,
        microTexture: true, microKind: 'metal', normalScale: 0.35
    });
    const matSteel = makeMat('mat_rail_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matSignalBody = makeMat('mat_switch_paint', 'primary_surface', {
        color: pal.signalBody, roughness: 0.42, metalness: 0.08
    });
    const matCabinet = makeMat('mat_relay_cabinet', 'secondary_trim', {
        color: pal.cabinet, roughness: 0.48, metalness: 0.36, hdrMetalness: 0.68,
        microTexture: true, microKind: 'panel_lines', normalScale: 0.35
    });
    const matGlass = makeMat('mat_signal_glass', 'glass_clear', {
        color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_signal_lamp', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_switch_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#232830';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#F2C94C';
        ctx.font = 'bold 84px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SW-04', w * 0.5, h * 0.36, w - 72);
        ctx.fillStyle = '#E6ECF2';
        ctx.font = 'bold 46px sans-serif';
        ctx.fillText(switchDiverted ? 'DIVERTED' : 'MAINLINE', w * 0.5, h * 0.68, w - 72);
    }, { width: 512, height: 320, roughness: 0.38, metalness: 0.25, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heavy_timber;
        const gDef = applied.switchDiverted ? p.glowDivert : p.glowMain;
        const g = rHex(applied.accentColor, gDef);
        if (matByName.mat_rail_ballast) matByName.mat_rail_ballast.color.set(p.ballast);
        if (matByName.mat_rail_curb) matByName.mat_rail_curb.color.set(p.curb);
        if (matByName.mat_rail_sleeper) matByName.mat_rail_sleeper.color.set(p.sleeper);
        if (matByName.mat_rail_iron) matByName.mat_rail_iron.color.set(p.iron);
        if (matByName.mat_rail_steel) matByName.mat_rail_steel.color.set(p.steel);
        if (matByName.mat_switch_paint) matByName.mat_switch_paint.color.set(p.signalBody);
        if (matByName.mat_relay_cabinet) matByName.mat_relay_cabinet.color.set(p.cabinet);
        if (matByName.mat_signal_lamp) {
            matByName.mat_signal_lamp.color.set(g);
            setDayEmissive(matByName.mat_signal_lamp, g, 0.30);
            setNightEmissive(matByName.mat_signal_lamp, g, 1.55);
        }
    });

    const evalDivertX = (z) => {
        if (z <= L.divertStartZ) return 0;
        const u = Math.min(1, (z - L.divertStartZ) / L.divertSpanZ);
        return L.divertEndX * u * u;
    };

    const evalDivertSlope = (z) => {
        if (z <= L.divertStartZ) return 0;
        const u = Math.min(1, (z - L.divertStartZ) / L.divertSpanZ);
        return (2.0 * L.divertEndX * u) / L.divertSpanZ;
    };

    const buildDivertRailPoints = (sideSign, yPos, zMin, zMax, steps) => {
        const pts = [];
        for (let i = 0; i <= steps; i++) {
            const zc = zMin + ((zMax - zMin) * i) / steps;
            const xc = evalDivertX(zc);
            const slope = evalDivertSlope(zc);
            const invLen = 1.0 / Math.hypot(slope, 1.0);
            const tx = slope * invLen;
            const tz = invLen;
            const nx = tz;
            const nz = -tx;
            const px = xc + sideSign * L.halfG * nx;
            const pz = zc + sideSign * L.halfG * nz;
            if (pz <= L.snap * 0.5 - 0.008) {
                pts.push([px, yPos, pz]);
            }
        }
        const last = pts[pts.length - 1];
        if (last && last[2] < L.snap * 0.5 - 0.015) {
            const zTarget = L.snap * 0.5 - 0.008;
            const slopeEnd = evalDivertSlope(L.snap * 0.5);
            const dx = (zTarget - last[2]) * slopeEnd;
            pts.push([last[0] + dx, yPos, zTarget]);
        }
        return pts;
    };

    // 1. Primary Ballast Bed, Turnout Apron & Concrete Drainage Curb (flush z = ±3.0m)
    const mainBallast = markNamedPart(makeMesh(
        'ballast_bed_main',
        makeRoundedBox(L.ballastW, L.ballastH, L.snap, 0.04, { segments: 1, smoothness: smooth, taper: 0.86, taperAnchor: 'bottom', flatAxes: ['z'] }),
        matBallast
    ));
    mainBallast.position.set(0, L.ballastH * 0.5, 0);
    animGroup.add(mainBallast);

    const apronH = L.ballastH - 0.012;
    const apronD = 3.80;
    const apronW = 1.78;
    const divertApron = markNamedPart(makeMesh(
        'ballast_bed_turnout_apron',
        makeRoundedBox(apronW, apronH, apronD, 0.04, { segments: 1, smoothness: smooth, taper: 0.84, taperAnchor: 'bottom', flatAxes: ['z'] }),
        matBallast
    ));
    divertApron.position.set(1.42, apronH * 0.5, L.snap * 0.5 - apronD * 0.5);
    animGroup.add(divertApron);

    const drainCurb = markNamedPart(makeMesh(
        'trackside_drain_curb',
        makeRoundedBox(L.curbW, L.curbH, L.snap, 0.02, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
        matCurb
    ));
    drainCurb.position.set(-(L.ballastW * 0.5 + L.curbW * 0.5 - 0.08), L.curbH * 0.5, 0);
    animGroup.add(drainCurb);

    const drainGeo = makeRecessedPanel(0.28, 0.05, 0.46, 0.036, 0.034, 0.006, { upAxis: '+y' });
    for (const [idx, dz] of [-1.85, 1.85].entries()) {
        const drain = markNamedPart(makeMesh(`trackside_storm_drain_${idx + 1}`, drainGeo, matIron));
        drain.position.set(-(L.ballastW * 0.5 + L.curbW * 0.5 - 0.08), L.curbH - 0.018, dz);
        animGroup.add(drain);
    }
    drainGeo.dispose();

    // 2. Progressive-Width Turnout Sleepers & Bolted Tie Plates
    const plateGeo = makeRoundedBox(0.18, L.plateH, 0.16, 0.004, 1, 2.5);
    const clipGeo = makeRoundedBox(0.036, 0.024, 0.052, 0.004, 1, 2.5);
    const sleeperSpanZ = L.snap - 0.56;

    for (let i = 0; i < sleeperCount; i++) {
        const t = sleeperCount > 1 ? i / (sleeperCount - 1) : 0.5;
        const sz = -sleeperSpanZ * 0.5 + t * sleeperSpanZ;
        const divX = evalDivertX(sz);
        const leftEdge = -1.16;
        const rightEdge = Math.max(1.16, divX + 1.14);
        const sw = rightEdge - leftEdge;
        const scx = (leftEdge + rightEdge) * 0.5;

        const sGeo = makeRoundedBox(sw, L.sleeperH, L.sleeperD, 0.014, 1, smooth);
        const sleeper = makeMesh(`rail_sleeper_${i + 1}`, sGeo, matSleeper);
        sleeper.position.set(scx, L.ballastH - L.sleeperEmbed + L.sleeperH * 0.5, sz);
        if (colorway === 'heavy_timber') {
            sleeper.rotation.y = (rand() - 0.5) * 0.014;
            sleeper.rotation.z = (rand() - 0.5) * 0.008;
        }
        animGroup.add(sleeper);
        sGeo.dispose();

        const plateXs = [-L.halfG, L.halfG];
        if (sz > L.divertStartZ + 0.35) {
            const slope = evalDivertSlope(sz);
            const sec = Math.hypot(slope, 1.0);
            const xDivL = divX + L.halfG * sec;
            const xDivR = divX - L.halfG * sec;
            if (Math.abs(xDivL - L.halfG) > 0.22) plateXs.push(xDivL);
            if (Math.abs(xDivR - L.halfG) > 0.22 && Math.abs(xDivR + L.halfG) > 0.22) plateXs.push(xDivR);
        }
        for (const [pIdx, px] of plateXs.entries()) {
            const plate = makeMesh(`tie_plate_${i + 1}_${pIdx + 1}`, plateGeo, matIron);
            plate.position.set(px, L.sleeperTopY + L.plateH * 0.5 - 0.002, sz);
            animGroup.add(plate);
            if (i % 2 === 0) {
                const clip = makeMesh(`rail_clip_${i + 1}_${pIdx + 1}`, clipGeo, matIron);
                clip.position.set(px + (px >= 0 ? 0.068 : -0.068), L.sleeperTopY + L.plateH + 0.006, sz);
                animGroup.add(clip);
            }
        }
    }
    plateGeo.dispose();
    clipGeo.dispose();

    // 3. Main Straight I-Beam Steel Stock Rails (flush z = ±3.0m)
    const footGeo = makeRoundedBox(0.112, 0.024, L.snap, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const webGeo = makeRoundedBox(0.036, 0.072, L.snap, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.070, 0.044, L.snap, 0.012, { segments: 1, smoothness: 2.4, flatAxes: ['z'] }));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.halfG;
        const foot = makeMesh(`main_rail_foot_${tag}`, footGeo, matIron);
        foot.position.set(rx, L.railBaseY + 0.012, 0);
        animGroup.add(foot);

        const web = makeMesh(`main_rail_web_${tag}`, webGeo, matIron);
        web.position.set(rx, L.railBaseY + 0.056, 0);
        animGroup.add(web);

        const head = markNamedPart(makeMesh(`main_rail_head_${tag}`, headGeo, matSteel));
        head.position.set(rx, L.railBaseY + 0.110, 0);
        animGroup.add(head);
    }
    footGeo.dispose();
    webGeo.dispose();
    headGeo.dispose();

    // 4. Diverging Turnout Curved Rails
    const railMidY = L.railBaseY + L.railTotalH * 0.56;
    const divertLeftPts = buildDivertRailPoints(1, railMidY, L.divertStartZ + 0.35, L.snap * 0.5 + 0.42, 16);
    const divertRightPts = buildDivertRailPoints(-1, railMidY, L.divertStartZ + 0.35, L.snap * 0.5, 16);

    const divertLeftGeo = bakeConvexEdgeHighlight(makeTaperedTube(divertLeftPts, 0.038, {
        tubularSeg: 18, radialSeg: 6, profile: 'rect', aspect: 1.65, normalHint: [0, 1, 0]
    }));
    const divertLeftRail = markNamedPart(makeMesh('divert_rail_outer', divertLeftGeo, matSteel));
    animGroup.add(divertLeftRail);

    const divertRightGeo = bakeConvexEdgeHighlight(makeTaperedTube(divertRightPts, 0.038, {
        tubularSeg: 18, radialSeg: 6, profile: 'rect', aspect: 1.65, normalHint: [0, 1, 0]
    }));
    const divertRightRail = markNamedPart(makeMesh('divert_rail_inner', divertRightGeo, matSteel));
    animGroup.add(divertRightRail);

    // 5. Cast Manganese Frog Diamond & Flanking Check/Guard Rails
    const frogZ = 1.02;
    const frogBase = markNamedPart(makeMesh(
        'turnout_frog_casting',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.068, 0.86, 0.012, 1, 2.5)),
        matIron
    ));
    frogBase.position.set(L.halfG, L.sleeperTopY + 0.042, frogZ);
    frogBase.rotation.y = 0.16;
    animGroup.add(frogBase);

    const frogPoint = makeMesh(
        'turnout_frog_nose',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.062, 0.54, 0.008, 1, 2.5)),
        matSteel
    );
    frogPoint.position.set(L.halfG + 0.02, L.railBaseY + 0.095, frogZ + 0.08);
    frogPoint.rotation.y = 0.14;
    animGroup.add(frogPoint);

    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046, 0.082, 1.18, 0.008, 1, 2.5));
    const guardMain = markNamedPart(makeMesh('check_rail_main_r', guardGeo, matSteel));
    guardMain.position.set(-L.halfG + 0.105, L.railBaseY + 0.068, frogZ);
    animGroup.add(guardMain);

    const guardDiv = markNamedPart(makeMesh('check_rail_divert_l', guardGeo, matSteel));
    guardDiv.position.set(evalDivertX(frogZ) + L.halfG - 0.105, L.railBaseY + 0.068, frogZ);
    guardDiv.rotation.y = Math.atan(evalDivertSlope(frogZ));
    animGroup.add(guardDiv);
    guardGeo.dispose();

    // 6. Movable Switch Point Blades & Stretcher Throw Bars
    const shift = L.switchShiftX;
    const bladeLeftPts = [
        [L.halfG - 0.048 - shift, railMidY, -1.78],
        [L.halfG - 0.062 - shift * 0.65, railMidY, -1.12],
        [L.halfG - 0.085, railMidY, -0.42]
    ];
    const bladeRightPts = [
        [-L.halfG + 0.125 - shift, railMidY, -1.78],
        [-L.halfG + 0.145 - shift * 0.55, railMidY, -1.12],
        [evalDivertX(-0.42) - L.halfG + 0.035, railMidY, -0.42]
    ];
    const bladeLeft = markNamedPart(makeMesh(
        'switch_point_blade_l',
        makeTaperedTube(bladeLeftPts, [0.016, 0.030, 0.034], { tubularSeg: 10, radialSeg: 6, profile: 'rect', aspect: 1.55, normalHint: [0, 1, 0] }),
        matSteel
    ));
    animGroup.add(bladeLeft);

    const bladeRight = markNamedPart(makeMesh(
        'switch_point_blade_r',
        makeTaperedTube(bladeRightPts, [0.016, 0.030, 0.034], { tubularSeg: 10, radialSeg: 6, profile: 'rect', aspect: 1.55, normalHint: [0, 1, 0] }),
        matSteel
    ));
    animGroup.add(bladeRight);

    const throwBarY = L.sleeperTopY + 0.042;
    for (const [bIdx, bz] of [-1.56, -1.14].entries()) {
        const bar = makeMesh(
            `switch_throw_bar_${bIdx + 1}`,
            makeRoundedBox(L.gauge - 0.08, 0.034, 0.048, 0.006, 1, 2.5),
            matIron
        );
        bar.position.set(-shift * 0.5, throwBarY, bz);
        animGroup.add(bar);
    }

    // 7. Trackside Switch Stand, Harp Lever Pivot, Dwarf Signal & Relay Cabinet
    if (hasSignalBox) {
        const standGroup = makeGroup('switch_stand_assembly');
        animGroup.add(standGroup);

        const standBaseH = 0.24;
        const standBase = markNamedPart(makeMesh(
            'switch_stand_base',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46, standBaseH, 0.42, 0.022, 1, 2.4)),
            matIron
        ));
        standBase.position.set(L.standX, L.curbH - 0.02 + standBaseH * 0.5, L.standZ);
        standGroup.add(standBase);

        const linkRod = makeStrutBetween(
            'switch_connecting_rod',
            [L.standX + 0.16, throwBarY, L.standZ],
            [-L.halfG + 0.05, throwBarY, -1.56],
            0.022, matSteel, { embed: 0.02, radialSeg: 6, parent: standGroup }
        );
        markNamedPart(linkRod);

        const harpArc = makeMesh(
            'switch_harp_quadrant',
            bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.22, 0.08, 0.018, 1, 2.4)),
            matSignalBody
        );
        harpArc.position.set(L.standX, L.curbH + standBaseH + 0.08, L.standZ);
        standGroup.add(harpArc);

        const leverPivot = mountPivotAtLocal(
            'switch_lever_pivot',
            standGroup,
            [L.standX, L.curbH + standBaseH + 0.06, L.standZ],
            { role: 'switch_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-38, 38] } }
        );
        const leverOffset = makeOffsetGroup(leverPivot, 'switch_lever_offset', { rot: [0, 0, switchDiverted ? -0.46 : 0.46] });

        const leverRod = markNamedPart(makeMesh(
            'switch_lever_handle',
            makeRoundedBox(0.044, 0.68, 0.044, 0.008, 1, 2.5),
            matSteel
        ));
        leverRod.position.set(0, 0.32, 0.06);
        leverOffset.add(leverRod);

        const rBall = 0.078;
        const leverWeight = makeMesh(
            'switch_lever_counterweight',
            makeLatheProfile([[0, -rBall], [rBall * 0.72, -rBall * 0.65], [rBall, 0], [rBall * 0.72, rBall * 0.65], [0, rBall]], 10),
            matSignalBody
        );
        leverWeight.position.set(0, 0.68, 0.06);
        leverOffset.add(leverWeight);

        const mastH = 1.08;
        const targetMast = makeMesh(
            'switch_target_mast',
            makeRoundedBox(0.054, mastH, 0.054, 0.008, 1, 2.5),
            matIron
        );
        targetMast.position.set(L.standX, L.curbH + standBaseH + mastH * 0.5 - 0.02, L.standZ - 0.08);
        standGroup.add(targetMast);

        const vaneY = L.curbH + standBaseH + mastH - 0.14;
        const vaneTarget = markNamedPart(makeMesh(
            'switch_target_vane',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.32, 0.034, 0.012, 1, 2.4)),
            matSignalBody
        ));
        vaneTarget.position.set(L.standX, vaneY, L.standZ - 0.08);
        vaneTarget.rotation.set(0, switchDiverted ? Math.PI * 0.25 : 0, Math.PI * 0.25);
        standGroup.add(vaneTarget);

        const lanternY = L.curbH + standBaseH + mastH + 0.06;
        const lanternHood = makeMesh(
            'switch_lantern_housing',
            makeRoundedBox(0.18, 0.20, 0.18, 0.02, 1, 2.4),
            matIron
        );
        lanternHood.position.set(L.standX, lanternY, L.standZ - 0.08);
        standGroup.add(lanternHood);

        const rLamp = 0.056;
        const lanternCore = makeMesh(
            'switch_lantern_lamp_core',
            makeRoundedBox(rLamp * 2, rLamp * 2, 0.205, 0.014, 1, 2.4),
            matGlow,
            false
        );
        lanternCore.position.set(L.standX, lanternY, L.standZ - 0.08);
        standGroup.add(lanternCore);

        // Relay Cabinet with 512px Turnout Plaque
        const cabGroup = makeGroup('relay_cabinet_assembly');
        animGroup.add(cabGroup);

        const cabPlinthH = 0.18;
        const cabPlinth = makeMesh(
            'relay_cabinet_plinth',
            makeRoundedBox(0.76, cabPlinthH, 0.62, 0.02, 1, 2.5),
            matCurb
        );
        cabPlinth.position.set(L.cabinetX, L.curbH - 0.03 + cabPlinthH * 0.5, L.cabinetZ);
        cabGroup.add(cabPlinth);

        const cabH = 1.04;
        const cabBody = markNamedPart(makeMesh(
            'relay_cabinet_body',
            bakeConvexEdgeHighlight(makeRoundedBox(0.68, cabH, 0.52, 0.026, 1, 2.4)),
            matCabinet
        ));
        cabBody.position.set(L.cabinetX, L.curbH + cabPlinthH - 0.04 + cabH * 0.5, L.cabinetZ);
        cabGroup.add(cabBody);

        const cabRoof = makeMesh(
            'relay_cabinet_roof',
            bakeConvexEdgeHighlight(makeRoundedBox(0.76, 0.08, 0.60, 0.016, 1, 2.5)),
            matIron
        );
        cabRoof.position.set(L.cabinetX, L.curbH + cabPlinthH + cabH - 0.01, L.cabinetZ);
        cabGroup.add(cabRoof);

        const cabPanel = makeMesh(
            'relay_cabinet_door_recess',
            makeRecessedPanel(0.52, 0.72, 0.05, 0.04, 0.028, 0.008, { upAxis: '+z' }),
            matIron
        );
        cabPanel.position.set(L.cabinetX, L.curbH + cabPlinthH - 0.04 + cabH * 0.48, L.cabinetZ + 0.255);
        cabGroup.add(cabPanel);

        mountSurfaceDecal('relay_cabinet_plaque', cabBody, matPlaque, [0.40, 0.25], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.18], parent: cabGroup
        });

        // Trackside Dwarf Aspect Signal
        const dwarfBase = makeMesh(
            'dwarf_signal_base',
            makeRoundedBox(0.32, 0.16, 0.34, 0.02, 1, 2.5),
            matCurb
        );
        dwarfBase.position.set(L.dwarfX, L.curbH - 0.02 + 0.08, L.dwarfZ);
        animGroup.add(dwarfBase);

        const dwarfHead = markNamedPart(makeMesh(
            'dwarf_signal_head',
            bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.46, 0.28, 0.032, 1, 2.4)),
            matIron
        ));
        dwarfHead.position.set(L.dwarfX, L.curbH + 0.35, L.dwarfZ);
        animGroup.add(dwarfHead);

        const dwarfVisor = makeMesh(
            'dwarf_signal_visor',
            makeRoundedBox(0.20, 0.06, 0.18, 0.01, 1, 2.5),
            matIron
        );
        dwarfVisor.position.set(L.dwarfX, L.curbH + 0.49, L.dwarfZ - 0.18);
        animGroup.add(dwarfVisor);

        const dwarfLamp = makeMesh(
            'dwarf_signal_lamp',
            makeRoundedBox(0.11, 0.11, 0.04, 0.022, 1, 2.4),
            matGlow,
            false
        );
        dwarfLamp.position.set(L.dwarfX, L.curbH + 0.41, L.dwarfZ - 0.135);
        animGroup.add(dwarfLamp);

        const dwarfLens = makeMesh(
            'dwarf_signal_lens',
            makeRoundedBox(0.125, 0.125, 0.024, 0.026, 1, 2.4),
            matGlass,
            false
        );
        dwarfLens.position.set(L.dwarfX, L.curbH + 0.41, L.dwarfZ - 0.155);
        animGroup.add(dwarfLens);

        addAutoCollider(cabGroup, { name: 'col_relay_cabinet', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

    // 8. Modular Track Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.railTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.railTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('exit_port_divert', animGroup, [L.divertEndX, L.railTopY, L.snap * 0.5], [0, L.divertExitYaw, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_track_ballast_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0.22, L.railTopY * 0.5, 0],
        halfExtents: [2.15, L.railTopY * 0.5, L.snap * 0.5],
        layer: 'terrain'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}