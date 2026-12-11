// Asset: rail_turnout_switch | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m heavy-rail turnout switch with diverging right-hand/left-hand branch,
// trapezoidal ballast, graduated bearer sleepers, I-beam rails, manganese frog, and harp switch stand.

export const meta = {
    id: 'rail_turnout_switch',
    name: 'Rail Turnout Switch',
    pack: 'railway_metro_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_rail_6m', 'turnout_switch', 'tiling_surface'],
    sceneTags: ['rail', 'railway', 'track', 'turnout', 'switch', 'train', 'metro', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'timber_heritage', options: ['timber_heritage', 'metro_concrete', 'industrial_yard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ballastHeight: { type: 'number', group: 'proportion', default: 0.20, min: 0.14, max: 0.28, step: 0.02 },
        sleeperCount: { type: 'number', group: 'structure', default: 10, min: 8, max: 12, step: 1 },
        hasSwitchStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Heritage Timber Turnout', values: { colorway: 'timber_heritage', accentColor: '', ballastHeight: 0.20, sleeperCount: 10, hasSwitchStand: true, nightMode: false } },
        compact_min: { label: 'Low-Ballast Bare Switch', values: { colorway: 'timber_heritage', accentColor: '', ballastHeight: 0.14, sleeperCount: 8, hasSwitchStand: false, nightMode: false } },
        grand_max: { label: 'Heavy Metro Concrete', values: { colorway: 'metro_concrete', accentColor: '', ballastHeight: 0.28, sleeperCount: 12, hasSwitchStand: true, nightMode: false } },
        night_or_state: { label: 'Night Signal Turnout', values: { colorway: 'metro_concrete', accentColor: '#00E5FF', ballastHeight: 0.22, sleeperCount: 10, hasSwitchStand: true, nightMode: true } },
        alt_silhouette: { label: 'Industrial Freight Yard', values: { colorway: 'industrial_yard', accentColor: '#FF9E2C', ballastHeight: 0.18, sleeperCount: 9, hasSwitchStand: false, nightMode: false } }
    },
    relatedAssets: ['rail_straight_6m', 'rail_level_crossing', 'rail_signal_gantry', 'rail_buffer_stop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeGroup,
        makeRoundedBox, makeLoftSurface, makeLatheProfile, makeRecessedPanel,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['timber_heritage', 'metro_concrete', 'industrial_yard'], 'timber_heritage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ballastHeight = clamp(options.ballastHeight, 0.14, 0.28, 0.20);
    const sleeperCount = clampInt(options.sleeperCount, 8, 12, 10);
    const hasSwitchStand = options.hasSwitchStand !== undefined ? Boolean(options.hasSwitchStand) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, ballastHeight, sleeperCount, hasSwitchStand, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        timber_heritage: {
            ballast: '#7A7E85', sleeper: '#6E4726', rail: '#B8C4D0',
            iron: '#3A414A', stand: '#C93B4B', trim: '#E5B242',
            trough: '#5A616C', glow: '#FF9E2C'
        },
        metro_concrete: {
            ballast: '#69707A', sleeper: '#9BA2AB', rail: '#C5D0DC',
            iron: '#353C45', stand: '#2F6FD6', trim: '#F2C94C',
            trough: '#4E5560', glow: '#00E5FF'
        },
        industrial_yard: {
            ballast: '#635C56', sleeper: '#5A3A22', rail: '#A8B3BE',
            iron: '#2E343C', stand: '#D97228', trim: '#D4A24C',
            trough: '#484D54', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.timber_heritage;
    const glowHex = resolveHex(accentColor, pal.glow);

    const snap = 6.0;
    const halfSnap = snap * 0.5;
    const gauge = 1.435;
    const halfGauge = gauge * 0.5;
    const zSwitchStart = -2.10;
    const branchSpanZ = halfSnap - zSwitchStart;
    const branchEndX = 1.32;
    const branchExitYaw = Math.atan2(2 * branchEndX, branchSpanZ);
    const sleeperH = 0.14;
    const sleeperEmbed = 0.035;
    const sleeperTopY = ballastHeight + sleeperH - sleeperEmbed;
    const tiePlateH = 0.022;
    const railH = 0.15;
    const railBaseY = sleeperTopY + tiePlateH - 0.004;
    const railTopY = railBaseY + railH;

    const L = strictLayout({
        snap,
        halfSnap,
        gauge,
        halfGauge,
        ballastW: 3.10,
        ballastH: ballastHeight,
        sleeperH,
        sleeperD: 0.24,
        sleeperEmbed,
        sleeperTopY,
        tiePlateH,
        railH,
        railBaseY,
        railTopY,
        zSwitchStart,
        branchSpanZ,
        branchEndX,
        branchExitYaw,
        standX: -1.56,
        standZ: -1.68,
        sleeperCount,
        hasSwitchStand
    });

    const evalBranchX = (z) => {
        if (z <= L.zSwitchStart) return 0;
        const u = Math.min(1, Math.max(0, (z - L.zSwitchStart) / L.branchSpanZ));
        return L.branchEndX * u * u;
    };
    const evalBranchDxDz = (z) => {
        if (z <= L.zSwitchStart) return 0;
        const u = Math.min(1, Math.max(0, (z - L.zSwitchStart) / L.branchSpanZ));
        return (2 * L.branchEndX * u) / L.branchSpanZ;
    };
    const evalBranchRailPoint = (z, sideSign) => {
        const cx = evalBranchX(z);
        const slope = evalBranchDxDz(z);
        const invLen = 1 / Math.hypot(1, slope);
        const nx = invLen;
        const nz = -slope * invLen;
        return [cx + sideSign * L.halfGauge * nx, L.railBaseY, z + sideSign * L.halfGauge * nz];
    };

    const isConcrete = colorway === 'metro_concrete';
    const matBallast = makeMat('mat_rail_ballast', 'stone_mineral', {
        color: pal.ballast, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', normalScale: 0.55,
        weathering: roleProfile.weatheringPreset
    });
    const matSleeper = makeMat('mat_rail_sleeper', isConcrete ? 'stone_mineral' : 'wood_natural', {
        color: pal.sleeper, roughness: isConcrete ? 0.84 : 0.74, metalness: 0.02,
        microTexture: true, microKind: isConcrete ? 'stone' : 'wood', normalScale: 0.42,
        weathering: roleProfile.weatheringPreset
    });
    const matRail = makeMat('mat_rail_steel', 'metal_hardware', {
        color: pal.rail, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        microTexture: true, microKind: 'metal', normalScale: 0.18
    });
    const matIron = makeMat('mat_rail_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
        microTexture: true, microKind: 'metal', normalScale: 0.25
    });
    const matStand = makeMat('mat_switch_stand', 'primary_surface', {
        color: pal.stand, roughness: 0.44, metalness: 0.12
    });
    const matTrim = makeMat('mat_switch_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.38, metalness: 0.18
    });
    const matTrough = makeMat('mat_cable_trough', 'stone_mineral', {
        color: pal.trough, roughness: 0.86, metalness: 0.04,
        microTexture: true, microKind: 'stone', normalScale: 0.32
    });
    const matGlow = makeMat('mat_signal_lantern', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_switch_target_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F7F3E9';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#232830';
        ctx.lineWidth = 14;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.stand;
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.48);
        ctx.lineTo(w * 0.58, h * 0.20);
        ctx.lineTo(w * 0.58, h * 0.36);
        ctx.lineTo(w * 0.84, h * 0.36);
        ctx.lineTo(w * 0.84, h * 0.60);
        ctx.lineTo(w * 0.58, h * 0.60);
        ctx.lineTo(w * 0.58, h * 0.76);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#1E242B';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SW-01', w * 0.50, h * 0.86, w * 0.80);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.05, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.timber_heritage;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rail_ballast) matByName.mat_rail_ballast.color.set(p.ballast);
        if (matByName.mat_rail_sleeper) matByName.mat_rail_sleeper.color.set(p.sleeper);
        if (matByName.mat_rail_steel) matByName.mat_rail_steel.color.set(p.rail);
        if (matByName.mat_rail_iron) matByName.mat_rail_iron.color.set(p.iron);
        if (matByName.mat_switch_stand) matByName.mat_switch_stand.color.set(p.stand);
        if (matByName.mat_switch_trim) matByName.mat_switch_trim.color.set(p.trim);
        if (matByName.mat_cable_trough) matByName.mat_cable_trough.color.set(p.trough);
        if (matByName.mat_signal_lantern) {
            matByName.mat_signal_lantern.color.set(g);
            setDayEmissive(matByName.mat_signal_lantern, g, 0.25);
            setNightEmissive(matByName.mat_signal_lantern, g, 1.55);
        }
    });

    // 1. Primary Massing: Mainline Ballast Bed (flat Z seams) + Diverging Branch Ballast Loft
    const mainBallast = markNamedPart(makeMesh(
        'rail_ballast_main',
        makeRoundedBox(L.ballastW, L.ballastH, L.snap, 0.028, {
            segments: 1, smoothness: 2.3, taper: 0.84, flatAxes: ['z']
        }),
        matBallast
    ));
    mainBallast.position.set(0, L.ballastH * 0.5, 0);
    animGroup.add(mainBallast);

    const branchBallastH = L.ballastH - 0.008;
    const branchBallastProfile = [
        [-1.32, 0],
        [-1.12, branchBallastH],
        [1.12, branchBallastH],
        [1.32, 0]
    ];
    const branchBallastPath = [];
    const branchBallastStations = [];
    const bbSamples = 8;
    for (let i = 0; i <= bbSamples; i++) {
        const u = i / bbSamples;
        const z = -1.60 + u * (L.halfSnap - -1.60);
        const cx = evalBranchX(z);
        branchBallastPath.push([cx, 0, z]);
        const widthScale = 0.72 + 0.28 * Math.min(1, u * 1.6);
        branchBallastStations.push({ t: u, profile: branchBallastProfile, scaleX: widthScale, scaleY: 1 });
    }
    const branchBallast = markNamedPart(makeMesh(
        'rail_ballast_branch',
        makeLoftSurface(branchBallastPath, branchBallastStations, {
            tubularSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
        }),
        matBallast
    ));
    animGroup.add(branchBallast);

    // Trackside concrete cable duct along -X shoulder
    const ductGeo = makeRecessedPanel(0.28, 0.11, 2.20, 0.035, 0.055, 0.008, { upAxis: '+y' });
    const cableDuct = markNamedPart(makeMesh('rail_cable_duct', ductGeo, matTrough));
    cableDuct.position.set(-1.58, L.ballastH * 0.52, 1.35);
    animGroup.add(cableDuct);
    ductGeo.dispose();

    // 2. Secondary Structure: Graduated Turnout Bearer Sleepers & Bolted Tie-Plates
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, L.tiePlateH, 0.26, 0.004, 1, 2.4));
    const clipGeo = makeRoundedBox(0.055, 0.030, 0.045, 0.004, 1, 2.4);
    const sleeperSpan = L.snap - 0.56;

    for (let i = 0; i < L.sleeperCount; i++) {
        const u = L.sleeperCount > 1 ? i / (L.sleeperCount - 1) : 0.5;
        const sz = -sleeperSpan * 0.5 + u * sleeperSpan;
        const branchX = evalBranchX(sz);
        const isHeadblock = hasSwitchStand && Math.abs(sz - L.standZ) < (sleeperSpan / L.sleeperCount) * 0.75;
        const xMin = isHeadblock ? -1.96 : -1.16;
        const xMax = Math.max(1.16, branchX + 1.16);
        const sw = xMax - xMin;
        const scx = (xMin + xMax) * 0.5;

        const sleeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(sw, L.sleeperH, L.sleeperD, 0.014, 1, 2.3));
        const sleeper = makeMesh(`rail_sleeper_${i + 1}`, sleeperGeo, matSleeper);
        sleeper.position.set(scx, L.sleeperTopY - L.sleeperH * 0.5, sz);
        sleeper.rotation.y = (rand() - 0.5) * 0.012;
        animGroup.add(sleeper);
        sleeperGeo.dispose();

        // Collect rail X positions at this sleeper (deduplicating close points near the switch toe/frog)
        const railXs = [-L.halfGauge, L.halfGauge];
        if (sz > L.zSwitchStart + 0.25) {
            const bLeftX = branchX - L.halfGauge;
            const bRightX = branchX + L.halfGauge;
            if (railXs.every((rx) => Math.abs(rx - bLeftX) > 0.24)) railXs.push(bLeftX);
            if (railXs.every((rx) => Math.abs(rx - bRightX) > 0.24)) railXs.push(bRightX);
        }

        for (let r = 0; r < railXs.length; r++) {
            const rx = railXs[r];
            const plate = makeMesh(`rail_tieplate_${i + 1}_${r + 1}`, plateGeo, matIron);
            plate.position.set(rx, L.sleeperTopY + L.tiePlateH * 0.5 - 0.004, sz);
            animGroup.add(plate);

            if (i % 2 === 0) {
                const clip = makeMesh(`rail_clip_${i + 1}_${r + 1}`, clipGeo, matIron);
                clip.position.set(rx + (r % 2 === 0 ? -0.075 : 0.075), L.sleeperTopY + L.tiePlateH + 0.008, sz);
                animGroup.add(clip);
            }
        }
    }
    plateGeo.dispose();
    clipGeo.dispose();

    // 3. Hero Metalwork: I-Beam Steel Rails (Mainline + Diverging Branch)
    const railProfile = [
        [-0.058, 0.000],
        [-0.058, 0.022],
        [-0.020, 0.036],
        [-0.020, 0.106],
        [-0.040, 0.118],
        [-0.036, 0.146],
        [-0.022, 0.150],
        [0.022, 0.150],
        [0.036, 0.146],
        [0.040, 0.118],
        [0.020, 0.106],
        [0.020, 0.036],
        [0.058, 0.022],
        [0.058, 0.000]
    ];

    const buildStraightRail = (name, xPos, z0, z1) => {
        const geo = bakeConvexEdgeHighlight(makeLoftSurface(
            [[xPos, L.railBaseY, z0], [xPos, L.railBaseY, z1]],
            [{ t: 0, profile: railProfile }, { t: 1, profile: railProfile }],
            { tubularSeg: 4, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false }
        ));
        return markNamedPart(makeMesh(name, geo, matRail));
    };

    animGroup.add(buildStraightRail('rail_main_left', -L.halfGauge, -L.halfSnap, L.halfSnap));
    animGroup.add(buildStraightRail('rail_main_right', L.halfGauge, -L.halfSnap, L.halfSnap));

    // Curved diverging rails clamped strictly to z <= +halfSnap
    const buildBranchRail = (name, sideSign, zStart, zEnd, samples) => {
        const pts = [];
        const stats = [];
        for (let i = 0; i <= samples; i++) {
            const u = i / samples;
            const z = zStart + u * (zEnd - zStart);
            const pt = evalBranchRailPoint(z, sideSign);
            pt[2] = Math.min(L.halfSnap, Math.max(-L.halfSnap, pt[2]));
            pts.push(pt);
            stats.push({ t: u, profile: railProfile });
        }
        const geo = bakeConvexEdgeHighlight(makeLoftSurface(pts, stats, {
            tubularSeg: samples, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
        }));
        return markNamedPart(makeMesh(name, geo, matRail));
    };

    animGroup.add(buildBranchRail('rail_branch_outer', 1, L.zSwitchStart + 0.10, L.halfSnap, 12));
    animGroup.add(buildBranchRail('rail_branch_inner', -1, L.zSwitchStart + 0.10, L.halfSnap, 12));

    // Tapered Movable Switch Point Blades + Stretcher Bars
    const bladeProfile = [
        [-0.022, 0.008],
        [-0.018, 0.136],
        [0.018, 0.136],
        [0.022, 0.008]
    ];
    for (const [bIdx, bSide] of [[-1, 'l'], [1, 'r']].entries()) {
        const sgn = bSide === 'l' ? -1 : 1;
        const xToe = sgn === -1 ? -L.halfGauge + 0.08 : L.halfGauge - 0.16;
        const zToe = -1.92;
        const zHeel = -0.35;
        const heelPt = evalBranchRailPoint(zHeel, sgn);
        const bladePts = [
            [xToe, L.railBaseY, zToe],
            [(xToe + heelPt[0]) * 0.5, L.railBaseY, (zToe + zHeel) * 0.5],
            [sgn === -1 ? heelPt[0] : L.halfGauge - 0.04, L.railBaseY, zHeel]
        ];
        const bladeGeo = makeLoftSurface(bladePts, [
            { t: 0, profile: bladeProfile, scaleX: 0.45, scaleY: 0.90 },
            { t: 0.5, profile: bladeProfile, scaleX: 0.82, scaleY: 0.96 },
            { t: 1, profile: bladeProfile, scaleX: 1.0, scaleY: 1.0 }
        ], { tubularSeg: 6, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false });
        const blade = markNamedPart(makeMesh(`switch_point_blade_${bSide}_${bIdx}`, bladeGeo, matRail));
        animGroup.add(blade);
    }

    // Two transverse stretcher bars tying the switch blades together
    for (const [idx, bz] of [-1.68, -1.12].entries()) {
        const bar = makeStrutBetween(
            `switch_stretcher_bar_${idx + 1}`,
            [-L.halfGauge + 0.04, L.railBaseY + 0.045, bz],
            [L.halfGauge - 0.08, L.railBaseY + 0.045, bz],
            0.022, matIron, { embed: 0.015, radialSeg: 8, parent: animGroup }
        );
        markNamedPart(bar);
    }

    // Manganese Steel Frog Casting at intersection of inner diverging rail & straight right rail
    // Solve evalBranchX(z) - halfGauge = +halfGauge => branchEndX * u^2 = gauge => u = sqrt(gauge / branchEndX)
    // With branchEndX = 1.32 and gauge = 1.435, the crossing sits near z = +1.95 (inner rail approaches +halfGauge)
    const frogZ = 1.55;
    const frogX = L.halfGauge - 0.06;
    const frogBlock = markNamedPart(makeMesh(
        'rail_frog_casting',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32, L.railH + 0.010, 0.88, 0.014, 1, 2.4)),
        matIron
    ));
    frogBlock.position.set(frogX, L.railBaseY + (L.railH + 0.010) * 0.5 - 0.004, frogZ);
    frogBlock.rotation.y = 0.14;
    animGroup.add(frogBlock);

    // Opposite Guard / Check Rail on the -X straight stock rail to protect the frog
    const guardRail = markNamedPart(makeMesh(
        'rail_guard_check',
        bakeConvexEdgeHighlight(makeRoundedBox(0.055, L.railH * 0.88, 1.35, 0.010, 1, 2.4)),
        matIron
    ));
    guardRail.position.set(-L.halfGauge + 0.11, L.railBaseY + L.railH * 0.44, frogZ);
    animGroup.add(guardRail);

    // Rail Joint Fishplates near the entry/exit ends
    const fishGeo = makeRoundedBox(0.032, 0.072, 0.36, 0.005, 1, 2.4);
    for (const fz of [-2.42, 2.42]) {
        for (const fx of [-L.halfGauge - 0.044, L.halfGauge + 0.044]) {
            const fp = makeMesh(`rail_fishplate_${fx > 0 ? 'r' : 'l'}_${fz > 0 ? 'f' : 'b'}`, fishGeo, matIron);
            fp.position.set(fx, L.railBaseY + 0.068, fz);
            animGroup.add(fp);
        }
    }
    fishGeo.dispose();

    // 4. Trackside Harp Switch Stand, Throw Lever, Connecting Rod & Signal Lantern
    let standGroup = null;
    if (L.hasSwitchStand) {
        standGroup = makeGroup('switch_stand_assembly');
        standGroup.position.set(L.standX, L.sleeperTopY - 0.015, L.standZ);
        animGroup.add(standGroup);

        // Cast-iron base plinth
        const standBase = markNamedPart(makeMesh(
            'switch_stand_base',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.12, 0.52, 0.018, 1, 2.4)),
            matIron
        ));
        standBase.position.set(0, 0.06, 0);
        standGroup.add(standBase);

        // Harp housing body
        const standBody = markNamedPart(makeMesh(
            'switch_stand_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.30, 0.42, 0.34, 0.024, { segments: 1, smoothness: 2.3, taper: 0.72 })),
            matStand
        ));
        standBody.position.set(0, 0.31, 0);
        standGroup.add(standBody);

        // Safety collar band
        const standCollar = makeMesh(
            'switch_stand_collar',
            makeRoundedBox(0.32, 0.06, 0.36, 0.012, 1, 2.4),
            matTrim
        );
        standCollar.position.set(0, 0.14, 0);
        standGroup.add(standCollar);

        // Connecting steel throw-rod from switch stand directly to -X switch point blade
        makeStrutBetween(
            'switch_throw_rod',
            [L.standX + 0.12, L.railBaseY + 0.045, L.standZ],
            [-L.halfGauge + 0.05, L.railBaseY + 0.045, L.standZ],
            0.024, matIron, { embed: 0.02, radialSeg: 8, parent: animGroup }
        );

        // Angled throw lever arm + heavy counterweight sphere
        makeStrutBetween(
            'switch_throw_lever',
            [0.02, 0.24, 0.14],
            [-0.18, 0.62, 0.32],
            0.022, matIron, { embed: 0.02, radialSeg: 8, parent: standGroup }
        );
        const rWeight = 0.082;
        const weightGeo = makeLatheProfile([
            [0, -rWeight], [rWeight * 0.78, -rWeight * 0.62], [rWeight, 0],
            [rWeight * 0.78, rWeight * 0.62], [0, rWeight]
        ], 10);
        const counterweight = markNamedPart(makeMesh('switch_counterweight', weightGeo, matTrim));
        counterweight.position.set(-0.18, 0.62, 0.32);
        standGroup.add(counterweight);
        weightGeo.dispose();

        // Vertical target mast
        const rMast = 0.026;
        makeStrutBetween(
            'switch_target_mast',
            [0, 0.48, 0],
            [0, 1.38, 0],
            rMast, matIron, { embed: 0.03, radialSeg: 8, parent: standGroup }
        );

        // Target sign backing plate + 256px canvas decal on both front (+Z) and back (-Z)
        const targetPlate = markNamedPart(makeMesh(
            'switch_target_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.36, 0.036, 0.010, 1, 2.4)),
            matIron
        ));
        targetPlate.position.set(0, 1.04, 0);
        standGroup.add(targetPlate);
        mountSurfaceDecal('switch_target_decal_front', targetPlate, matSignDecal, [0.31, 0.31], {
            face: '+z', surfaceOffset: 0.0045
        });
        mountSurfaceDecal('switch_target_decal_back', targetPlate, matSignDecal, [0.31, 0.31], {
            face: '-z', surfaceOffset: 0.0045
        });

        // Top Signal Lantern Housing + Localized Glowing Lenses
        const lanternHead = markNamedPart(makeMesh(
            'switch_lantern_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.22, 0.20, 0.018, 1, 2.4)),
            matIron
        ));
        lanternHead.position.set(0, 1.44, 0);
        standGroup.add(lanternHead);

        const lanternCapGeo = makeLatheProfile([
            [0, 0], [0.13, 0], [0.11, 0.05], [0.04, 0.09], [0, 0.11]
        ], 10);
        const lanternCap = makeMesh('switch_lantern_cap', lanternCapGeo, matStand);
        lanternCap.position.set(0, 1.54, 0);
        standGroup.add(lanternCap);
        lanternCapGeo.dispose();

        const lensGeo = makeRoundedBox(0.11, 0.11, 0.026, 0.008, 1, 2.4);
        for (const lz of [-0.098, 0.098]) {
            const lens = makeMesh(`switch_lantern_lens_${lz > 0 ? 'f' : 'b'}`, lensGeo, matGlow, false);
            lens.position.set(0, 1.44, lz);
            standGroup.add(lens);
        }
        lensGeo.dispose();
    }

    // 5. Modular Ports & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.railTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['rail_port'] });
    addSocket('exit_port', animGroup, [0, L.railTopY, L.halfSnap], [0, 0, 0], { accepts: ['rail_port'] });
    addSocket('branch_exit_port', animGroup, [L.branchEndX, L.railTopY, L.halfSnap], [0, L.branchExitYaw, 0], { accepts: ['rail_port'] });

    addAutoCollider([mainBallast, branchBallast], { name: 'col_rail_ballast', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (standGroup) {
        addAutoCollider(standGroup, { name: 'col_switch_stand', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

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