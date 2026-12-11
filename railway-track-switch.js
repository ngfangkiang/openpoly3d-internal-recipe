// Asset: railway_track_switch | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// Modular 6m heavy-rail right-hand turnout switch with trapezoidal ballast, graduated sleepers,
// Vignoles steel I-rails, movable switch blades, cast frog, guard rails, and illuminated switch stand.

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
    affordances: ['modular_railway_6m', 'rail_turnout_switch', 'tiling_surface'],
    sceneTags: ['railway', 'track', 'switch', 'turnout', 'metro', 'rail', 'modular', 'transit'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_timber', options: ['heritage_timber', 'modern_concrete', 'industrial_yard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ballastHeight: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.28, step: 0.02 },
        sleeperCount: { type: 'number', group: 'structure', default: 10, min: 8, max: 12, step: 2 },
        hasSwitchStand: { type: 'boolean', group: 'structure', default: true },
        switchDiverge: { type: 'boolean', group: 'state', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Heritage Mainline Switch',
            values: { colorway: 'heritage_timber', accentColor: '', ballastHeight: 0.22, sleeperCount: 10, hasSwitchStand: true, switchDiverge: false, nightMode: false }
        },
        compact_min: {
            label: 'Minimal Yard Turnout',
            values: { colorway: 'heritage_timber', accentColor: '', ballastHeight: 0.16, sleeperCount: 8, hasSwitchStand: false, switchDiverge: false, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Concrete Diverging',
            values: { colorway: 'modern_concrete', accentColor: '', ballastHeight: 0.28, sleeperCount: 12, hasSwitchStand: true, switchDiverge: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Metro Diverge',
            values: { colorway: 'modern_concrete', accentColor: '#00E5FF', ballastHeight: 0.24, sleeperCount: 10, hasSwitchStand: true, switchDiverge: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Industrial Freight Spur',
            values: { colorway: 'industrial_yard', accentColor: '#FF9E2C', ballastHeight: 0.20, sleeperCount: 12, hasSwitchStand: false, switchDiverge: false, nightMode: false }
        }
    },
    relatedAssets: ['railway_straight_track', 'railway_curved_track', 'railway_level_crossing', 'railway_signal_gantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_timber', 'modern_concrete', 'industrial_yard'], 'heritage_timber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ballastHeight = clamp(options.ballastHeight, 0.16, 0.28, 0.22);
    const sleeperCount = clampInt(options.sleeperCount, 8, 12, 10);
    const hasSwitchStand = options.hasSwitchStand !== undefined ? Boolean(options.hasSwitchStand) : true;
    const switchDiverge = Boolean(options.switchDiverge);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, ballastHeight, sleeperCount, hasSwitchStand, switchDiverge, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        heritage_timber: {
            ballast: '#76797F',
            sleeper: '#6E4726',
            rail: '#B8C4D0',
            iron: '#3A414A',
            stand: '#C93B4B',
            brass: '#D4A24C',
            glowStraight: '#3EE67A',
            glowDiverge: '#FF9E2C'
        },
        modern_concrete: {
            ballast: '#888F99',
            sleeper: '#A9B0B8',
            rail: '#C6D1DC',
            iron: '#454D57',
            stand: '#2F6FD6',
            brass: '#D4A24C',
            glowStraight: '#00E5FF',
            glowDiverge: '#FF9E2C'
        },
        industrial_yard: {
            ballast: '#5E5B58',
            sleeper: '#523B29',
            rail: '#AEB8C2',
            iron: '#353A42',
            stand: '#D98A2B',
            brass: '#C9973E',
            glowStraight: '#6EEB83',
            glowDiverge: '#FF6B35'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_timber;
    const defaultGlow = switchDiverge ? pal.glowDiverge : pal.glowStraight;
    const glowHex = resolveHex(accentColor, defaultGlow);

    const rArc = 10.0;
    const curveStartZ = -2.4;
    const curveDz = 3.0 - curveStartZ;
    const divergeExitYaw = Math.asin(curveDz / rArc);
    const divergeEndX = rArc * (1.0 - Math.cos(divergeExitYaw));

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        ballastH: ballastHeight,
        ballastMainW: 2.86,
        gauge: 1.16,
        halfGauge: 0.58,
        sleeperH: 0.13,
        sleeperD: 0.24,
        halfSleeperBase: 1.06,
        sleeperEmbed: 0.028,
        railH: 0.145,
        plateH: 0.024,
        rArc,
        curveStartZ,
        divergeExitYaw,
        divergeEndX,
        bladeStartZ: -2.18,
        bladeEndZ: -0.32,
        throwGap: 0.095,
        standX: -1.62,
        standZ: -1.82,
        ballastTopY: ballastHeight,
        sleeperTopY: ballastHeight - 0.028 + 0.13,
        railBaseY: ballastHeight - 0.028 + 0.13 + 0.016,
        railTopY: ballastHeight - 0.028 + 0.13 + 0.016 + 0.145
    });

    const evalBranch = (z) => {
        if (z <= L.curveStartZ) return { x: 0, yaw: 0, cos: 1, sin: 0 };
        const dz = Math.min(z - L.curveStartZ, L.halfSnap - L.curveStartZ);
        const sinY = Math.min(dz / L.rArc, 0.92);
        const yaw = Math.asin(sinY);
        const cosY = Math.cos(yaw);
        return { x: L.rArc * (1.0 - cosY), yaw, cos: cosY, sin: sinY };
    };

    const matBallast = makeMat('mat_switch_ballast', 'stone_mineral', {
        color: pal.ballast,
        roughness: Math.max(0.88, roleProfile.roughnessLadder.primary),
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matSleeper = makeMat('mat_switch_sleeper', 'wood_natural', {
        color: pal.sleeper,
        roughness: colorway === 'modern_concrete' ? 0.84 : 0.76,
        metalness: 0.03,
        microTexture: true,
        microKind: colorway === 'modern_concrete' ? 'stone' : 'wood',
        weathering: roleProfile.weatheringPreset
    });
    const matRail = makeMat('mat_switch_rail_steel', 'metal_hardware', {
        color: pal.rail,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.92
    });
    const matIron = makeMat('mat_switch_iron', 'secondary_trim', {
        color: pal.iron,
        roughness: 0.44,
        metalness: 0.48,
        hdrMetalness: 0.82
    });
    const matStand = makeMat('mat_switch_stand_paint', 'primary_surface', {
        color: pal.stand,
        roughness: 0.42,
        metalness: 0.12
    });
    const matBrass = makeMat('mat_switch_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.28,
        metalness: 0.55,
        hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_switch_signal_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matTargetDecal = makeCanvasDecal('mat_switch_target_decal', (ctx, w, h) => {
        ctx.fillStyle = switchDiverge ? '#FFF3D6' : '#F4F8FB';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2B313B';
        ctx.lineWidth = w * 0.07;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = switchDiverge ? '#D9532F' : '#268C4E';
        ctx.beginPath();
        if (switchDiverge) {
            ctx.moveTo(w * 0.26, h * 0.72);
            ctx.lineTo(w * 0.58, h * 0.24);
            ctx.lineTo(w * 0.78, h * 0.44);
            ctx.lineTo(w * 0.46, h * 0.78);
        } else {
            ctx.moveTo(w * 0.50, h * 0.18);
            ctx.lineTo(w * 0.74, h * 0.50);
            ctx.lineTo(w * 0.50, h * 0.82);
            ctx.lineTo(w * 0.26, h * 0.50);
        }
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(w * 0.15)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(switchDiverge ? 'DIV' : 'STR', w * 0.5, h * 0.52, w * 0.56);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        roughness: 0.36,
        metalness: 0.06,
        polygonOffset: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_timber;
        const isDiv = Boolean(applied.switchDiverge);
        const g = rHex(applied.accentColor, isDiv ? p.glowDiverge : p.glowStraight);
        if (matByName.mat_switch_ballast) matByName.mat_switch_ballast.color.set(p.ballast);
        if (matByName.mat_switch_sleeper) matByName.mat_switch_sleeper.color.set(p.sleeper);
        if (matByName.mat_switch_rail_steel) matByName.mat_switch_rail_steel.color.set(p.rail);
        if (matByName.mat_switch_iron) matByName.mat_switch_iron.color.set(p.iron);
        if (matByName.mat_switch_stand_paint) matByName.mat_switch_stand_paint.color.set(p.stand);
        if (matByName.mat_switch_brass) matByName.mat_switch_brass.color.set(p.brass);
        if (matByName.mat_switch_signal_glow) {
            matByName.mat_switch_signal_glow.color.set(g);
            setDayEmissive(matByName.mat_switch_signal_glow, g, 0.28);
            setNightEmissive(matByName.mat_switch_signal_glow, g, 1.55);
        }
    });

    // 1. Primary Mass: Trapezoidal Ballast Beds (strict 6.000m Z-depth, flush flatAxes: ['z'])
    const mainBallastGeo = makeRoundedBox(L.ballastMainW, L.ballastH, L.snap, 0.025, {
        segments: 1,
        smoothness: roleProfile.smoothness,
        taper: 0.84,
        taperAnchor: 'bottom',
        flatAxes: ['z']
    });
    const mainBallast = markNamedPart(makeMesh('ballast_main_bed', mainBallastGeo, matBallast));
    mainBallast.position.set(0, L.ballastH * 0.5, 0);
    animGroup.add(mainBallast);

    const branchBallastProfile = [
        [-1.36, 0.0],
        [1.36, 0.0],
        [1.14, L.ballastH - 0.009],
        [-1.14, L.ballastH - 0.009]
    ];
    const branchBallastPath = [];
    const branchBallastStations = [];
    const ballastSteps = 8;
    for (let i = 0; i <= ballastSteps; i++) {
        const t = i / ballastSteps;
        const z = L.curveStartZ + t * (L.halfSnap - L.curveStartZ);
        const br = evalBranch(z);
        branchBallastPath.push([br.x, 0, z]);
        branchBallastStations.push({ t, profile: branchBallastProfile, scaleX: 1, scaleY: 1 });
    }
    const branchBallastGeo = makeLoftSurface(branchBallastPath, branchBallastStations, {
        tubularSeg: 10,
        normalHint: [1, 0, 0],
        binormalHint: [0, 1, 0],
        smoothCapNormals: false
    });
    const branchBallast = markNamedPart(makeMesh('ballast_branch_bed', branchBallastGeo, matBallast));
    animGroup.add(branchBallast);

    if (hasSwitchStand) {
        const standPadGeo = makeRoundedBox(0.92, L.ballastH - 0.012, 1.24, 0.025, {
            segments: 1,
            smoothness: roleProfile.smoothness,
            taper: 0.86,
            taperAnchor: 'bottom'
        });
        const standPad = makeMesh('ballast_stand_pad', standPadGeo, matBallast);
        standPad.position.set(L.standX + 0.10, (L.ballastH - 0.012) * 0.5, L.standZ);
        animGroup.add(standPad);
    }

    // 2. Secondary Mass: Graduated Turnout Sleepers & Bolted Tie-Plates
    const tiePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19, L.plateH, 0.21, 0.004, 1, 2.6));
    const sleeperStartZ = -2.68;
    const sleeperEndZ = 2.68;
    const sleeperStepZ = (sleeperEndZ - sleeperStartZ) / (sleeperCount - 1);
    const sleeperCenterY = L.ballastTopY - L.sleeperEmbed + L.sleeperH * 0.5;
    const plateCenterY = L.sleeperTopY + L.plateH * 0.5 - 0.004;

    for (let i = 0; i < sleeperCount; i++) {
        const z = sleeperStartZ + i * sleeperStepZ;
        const br = evalBranch(z);
        const isHeadblock = hasSwitchStand && Math.abs(z - L.standZ) < sleeperStepZ * 0.95;
        const leftX = isHeadblock ? L.standX - 0.34 : -L.halfSleeperBase;
        const rightX = Math.max(L.halfSleeperBase, br.x + L.halfSleeperBase * br.cos + 0.08);
        const sw = rightX - leftX;
        const cx = (leftX + rightX) * 0.5;

        const sGeo = makeRoundedBox(sw, L.sleeperH, L.sleeperD, 0.014, 1, roleProfile.smoothness);
        const sleeper = makeMesh(`sleeper_tie_${i + 1}`, sGeo, matSleeper);
        sleeper.position.set(cx, sleeperCenterY, z);
        animGroup.add(sleeper);

        const tpL = makeMesh(`tie_plate_str_l_${i + 1}`, tiePlateGeo, matIron);
        tpL.position.set(L.halfGauge, plateCenterY, z);
        animGroup.add(tpL);

        const tpR = makeMesh(`tie_plate_str_r_${i + 1}`, tiePlateGeo, matIron);
        tpR.position.set(-L.halfGauge, plateCenterY, z);
        animGroup.add(tpR);

        if (br.x > 0.22) {
            const tpDivL = makeMesh(`tie_plate_div_l_${i + 1}`, tiePlateGeo, matIron);
            tpDivL.position.set(br.x + L.halfGauge * br.cos, plateCenterY, z);
            tpDivL.rotation.y = br.yaw;
            animGroup.add(tpDivL);
        }
        if (br.x > 0.52) {
            const tpDivR = makeMesh(`tie_plate_div_r_${i + 1}`, tiePlateGeo, matIron);
            tpDivR.position.set(br.x - L.halfGauge * br.cos, plateCenterY, z);
            tpDivR.rotation.y = br.yaw;
            animGroup.add(tpDivR);
        }
    }
    tiePlateGeo.dispose();

    // 3. Gleaming Vignoles Steel I-Beam Rails (Stock, Diverging, Switch Blades, Frog, Guard Rails)
    const RAIL_PROFILE = [
        [-0.064, 0.0],
        [0.064, 0.0],
        [0.064, 0.026],
        [0.022, 0.036],
        [0.022, 0.098],
        [0.044, 0.108],
        [0.044, 0.138],
        [0.032, L.railH],
        [-0.032, L.railH],
        [-0.044, 0.138],
        [-0.044, 0.108],
        [-0.022, 0.098],
        [-0.022, 0.036],
        [-0.064, 0.026]
    ];

    const buildLoftRail = (name, pts, segs) => {
        const stations = pts.map((_, idx) => ({
            t: idx / (pts.length - 1),
            profile: RAIL_PROFILE,
            scaleX: 1,
            scaleY: 1
        }));
        const geo = bakeConvexEdgeHighlight(makeLoftSurface(pts, stations, {
            tubularSeg: segs,
            normalHint: [1, 0, 0],
            binormalHint: [0, 1, 0],
            smoothCapNormals: false
        }));
        return markNamedPart(makeMesh(name, geo, matRail));
    };

    const straightRailR = buildLoftRail('rail_straight_r', [
        [-L.halfGauge, L.railBaseY, -L.halfSnap],
        [-L.halfGauge, L.railBaseY, 0],
        [-L.halfGauge, L.railBaseY, L.halfSnap]
    ], 8);
    animGroup.add(straightRailR);

    const straightRailL = buildLoftRail('rail_straight_l', [
        [L.halfGauge, L.railBaseY, -L.halfSnap],
        [L.halfGauge, L.railBaseY, 0],
        [L.halfGauge, L.railBaseY, L.halfSnap]
    ], 8);
    animGroup.add(straightRailL);

    const divPtsL = [];
    const divPtsR = [];
    const railSteps = 12;
    for (let i = 0; i <= railSteps; i++) {
        const t = i / railSteps;
        const zL = L.bladeEndZ - 0.18 + t * (L.halfSnap - (L.bladeEndZ - 0.18));
        const brL = evalBranch(zL);
        divPtsL.push([brL.x + L.halfGauge * brL.cos, L.railBaseY, zL]);

        const zR = L.bladeEndZ + t * (L.halfSnap - L.bladeEndZ);
        const brR = evalBranch(zR);
        divPtsR.push([brR.x - L.halfGauge * brR.cos, L.railBaseY, zR]);
    }
    animGroup.add(buildLoftRail('rail_diverge_l', divPtsL, 14));
    animGroup.add(buildLoftRail('rail_diverge_r', divPtsR, 14));

    // Movable Switch Blades (Points) + Stretcher Tie Bar
    const tipOffsetL = switchDiverge ? -L.throwGap : -0.012;
    const tipOffsetR = switchDiverge ? 0.012 : L.throwGap;
    const brHeel = evalBranch(L.bladeEndZ);

    const bladeGeoL = bakeConvexEdgeHighlight(makeLoftSurface([
        [L.halfGauge - 0.055 + tipOffsetL, L.railBaseY + 0.002, L.bladeStartZ],
        [L.halfGauge - 0.032 + tipOffsetL * 0.45, L.railBaseY + 0.002, (L.bladeStartZ + L.bladeEndZ) * 0.5],
        [brHeel.x + L.halfGauge * brHeel.cos - 0.018, L.railBaseY + 0.002, L.bladeEndZ]
    ], [
        { t: 0.0, profile: RAIL_PROFILE, scaleX: 0.42, scaleY: 0.94 },
        { t: 0.5, profile: RAIL_PROFILE, scaleX: 0.72, scaleY: 0.97 },
        { t: 1.0, profile: RAIL_PROFILE, scaleX: 0.92, scaleY: 0.99 }
    ], { tubularSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }));
    animGroup.add(markNamedPart(makeMesh('switch_blade_l', bladeGeoL, matRail)));

    const bladeGeoR = bakeConvexEdgeHighlight(makeLoftSurface([
        [-L.halfGauge + 0.055 + tipOffsetR, L.railBaseY + 0.002, L.bladeStartZ],
        [-L.halfGauge + 0.048 + tipOffsetR * 0.48, L.railBaseY + 0.002, (L.bladeStartZ + L.bladeEndZ) * 0.5],
        [brHeel.x - L.halfGauge * brHeel.cos + 0.018, L.railBaseY + 0.002, L.bladeEndZ]
    ], [
        { t: 0.0, profile: RAIL_PROFILE, scaleX: 0.42, scaleY: 0.94 },
        { t: 0.5, profile: RAIL_PROFILE, scaleX: 0.72, scaleY: 0.97 },
        { t: 1.0, profile: RAIL_PROFILE, scaleX: 0.92, scaleY: 0.99 }
    ], { tubularSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }));
    animGroup.add(markNamedPart(makeMesh('switch_blade_r', bladeGeoR, matRail)));

    const tieBarShiftX = switchDiverge ? -L.throwGap * 0.42 : L.throwGap * 0.42;
    const tieBarY = L.sleeperTopY + 0.048;
    const tieBar = markNamedPart(makeMesh('switch_tie_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.gauge + 0.16, 0.036, 0.075, 0.006, 1, 2.5)), matIron));
    tieBar.position.set(tieBarShiftX, tieBarY, L.standZ);
    animGroup.add(tieBar);

    // Cast-Steel Crossing Frog & Flared Guard (Check) Rails
    let frogZ = 2.02;
    let bestDiff = 99;
    for (let z = 0.8; z <= 2.75; z += 0.02) {
        const br = evalBranch(z);
        const diff = Math.abs((br.x - L.halfGauge * br.cos) - L.halfGauge);
        if (diff < bestDiff) {
            bestDiff = diff;
            frogZ = z;
        }
    }
    const frogBr = evalBranch(frogZ);
    const frogBase = markNamedPart(makeMesh('rail_frog_casting', bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.068, 0.96, 0.012, 1, 2.5)), matIron));
    frogBase.position.set(L.halfGauge + 0.03, L.railBaseY + 0.030, frogZ);
    frogBase.rotation.y = frogBr.yaw * 0.48;
    animGroup.add(frogBase);

    const guardRailR = makeMesh('guard_rail_straight_r', bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.112, 1.18, 0.008, 1, 2.5)), matIron);
    guardRailR.position.set(-L.halfGauge + 0.115, L.railBaseY + 0.056, frogZ);
    animGroup.add(guardRailR);

    const guardRailDivL = makeMesh('guard_rail_diverge_l', bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.112, 1.12, 0.008, 1, 2.5)), matIron);
    guardRailDivL.position.set(frogBr.x + L.halfGauge * frogBr.cos - 0.115, L.railBaseY + 0.056, frogZ);
    guardRailDivL.rotation.y = frogBr.yaw;
    animGroup.add(guardRailDivL);

    // Tertiary Detail: Rail Fishplates & Trackside Relay Junction Box
    const fishGeo = makeRoundedBox(0.11, 0.068, 0.34, 0.006, 1, 2.5);
    for (const [fx, fz] of [[-L.halfGauge, -2.55], [L.halfGauge, -2.55], [-L.halfGauge, 2.55], [L.halfGauge, 2.55]]) {
        const fp = makeMesh(`rail_fishplate_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'fwd' : 'aft'}`, fishGeo, matIron);
        fp.position.set(fx, L.railBaseY + 0.062, fz);
        animGroup.add(fp);
    }
    fishGeo.dispose();

    const relayBox = markNamedPart(makeMesh('trackside_relay_box', makeRecessedPanel(0.34, 0.24, 0.42, 0.035, 0.025, 0.008, { upAxis: '+y' }), matIron));
    relayBox.position.set(L.halfSleeperBase + 0.18, L.ballastTopY + 0.08, -1.65);
    animGroup.add(relayBox);
    makeStrutBetween('relay_conduit_pipe', [L.halfSleeperBase + 0.06, L.ballastTopY + 0.04, -1.65], [L.halfGauge + 0.02, L.sleeperTopY + 0.03, -1.65], 0.024, matIron, { parent: animGroup, embed: 0.02 });

    // 4. Optional Mechanical Switch Stand, Throw Lever, Counterweight & Illuminated Target Mast
    if (hasSwitchStand) {
        const standGroup = animGroup;
        const baseY = L.sleeperTopY;
        const standBase = markNamedPart(makeMesh('switch_stand_base', bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.055, 0.56, 0.010, 1, 2.5)), matIron));
        standBase.position.set(L.standX, baseY + 0.018, L.standZ);
        standGroup.add(standBase);

        const harpPts = [
            [-0.17, 0.0],
            [0.17, 0.0],
            [0.14, 0.34],
            [0.08, 0.44],
            [-0.08, 0.44],
            [-0.14, 0.34]
        ];
        const standBody = markNamedPart(makeMesh('switch_stand_housing', bakeConvexEdgeHighlight(makeBeveledExtrude(harpPts, 0.22, 0.014, { axis: 'z', bevelSegments: 2 })), matIron));
        standBody.position.set(L.standX, baseY + 0.040, L.standZ);
        standGroup.add(standBody);

        const boltGeo = makeRoundedBox(0.042, 0.032, 0.042, 0.006, 1, 2.4);
        for (const bx of [-0.16, 0.16]) {
            for (const bz of [-0.20, 0.20]) {
                const bolt = makeMesh(`stand_bolt_${bx > 0 ? 'l' : 'r'}_${bz > 0 ? 'f' : 'a'}`, boltGeo, matBrass);
                bolt.position.set(L.standX + bx, baseY + 0.052, L.standZ + bz);
                standGroup.add(bolt);
            }
        }
        boltGeo.dispose();

        makeStrutBetween(
            'switch_throw_rod',
            [L.standX + 0.14, tieBarY, L.standZ],
            [-L.halfGauge + tieBarShiftX, tieBarY, L.standZ],
            0.024,
            matRail,
            { parent: standGroup, embed: 0.03 }
        );

        const leverPivot = mountPivotAtLocal('switch_lever_pivot', standGroup, [L.standX - 0.12, baseY + 0.26, L.standZ], {
            role: 'switch_lever',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-48, 48] }
        });
        const leverThrowRad = switchDiverge ? 0.56 : -0.56;
        const leverOffset = makeOffsetGroup(leverPivot, 'switch_lever_offset', { rot: [leverThrowRad, 0, 0] });

        const leverArm = markNamedPart(makeMesh('switch_lever_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.72, 0.052, 0.008, 1, 2.5)), matRail));
        leverArm.position.set(0, 0.34, 0);
        leverOffset.add(leverArm);

        const weightGeo = makeLatheProfile([
            [0.0, -0.095],
            [0.068, -0.072],
            [0.098, 0.0],
            [0.068, 0.072],
            [0.0, 0.095]
        ], 12);
        const weightBall = markNamedPart(makeMesh('switch_counterweight', weightGeo, matStand));
        weightBall.position.set(-0.045, 0.44, 0);
        leverOffset.add(weightBall);

        const handleGrip = makeMesh('switch_lever_grip', bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.16, 0.062, 0.012, 1, 2.5)), matBrass);
        handleGrip.position.set(0, 0.72, 0);
        leverOffset.add(handleGrip);

        const targetPivot = mountPivotAtLocal('switch_target_pivot', standGroup, [L.standX, baseY + 0.46, L.standZ], {
            role: 'switch_target',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-90, 90] }
        });
        const targetOffset = makeOffsetGroup(targetPivot, 'switch_target_offset', { rot: [0, switchDiverge ? Math.PI * 0.5 : 0, 0] });

        const mastH = 0.92;
        const mastGeo = makeLatheProfile([
            [0.0, -0.03],
            [0.034, -0.03],
            [0.032, mastH],
            [0.0, mastH]
        ], 10);
        const mastMesh = markNamedPart(makeMesh('switch_target_mast', mastGeo, matRail));
        targetOffset.add(mastMesh);

        const targetDiscGeo = makeLatheProfile([
            [0.0, -0.018],
            [0.21, -0.018],
            [0.22, 0.0],
            [0.21, 0.018],
            [0.0, 0.018]
        ], 16);
        targetDiscGeo.rotateX(Math.PI * 0.5);
        const targetDisc = markNamedPart(makeMesh('switch_target_vane', targetDiscGeo, matStand));
        targetDisc.position.set(0, mastH - 0.34, 0);
        targetOffset.add(targetDisc);

        mountSurfaceDecal('switch_target_decal_fwd', targetDisc, matTargetDecal, [0.36, 0.36], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0045
        });
        mountSurfaceDecal('switch_target_decal_aft', targetDisc, matTargetDecal, [0.36, 0.36], {
            face: '-z',
            shape: 'circle',
            surfaceOffset: 0.0045
        });

        const lanternY = mastH + 0.09;
        const lanternBox = markNamedPart(makeMesh('switch_signal_lantern', bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.20, 0.18, 0.016, 1, 2.5)), matIron));
        lanternBox.position.set(0, lanternY, 0);
        targetOffset.add(lanternBox);

        const lanternCap = makeMesh('switch_lantern_cap', makeLatheProfile([
            [0.0, 0.0],
            [0.125, 0.0],
            [0.10, 0.045],
            [0.042, 0.085],
            [0.0, 0.095]
        ], 12), matBrass);
        lanternCap.position.set(0, lanternY + 0.095, 0);
        targetOffset.add(lanternCap);

        const lensGeo = makeRoundedBox(0.11, 0.11, 0.026, 0.012, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const lensZ = makeMesh(`switch_lantern_lens_${sgn > 0 ? 'fwd' : 'aft'}`, lensGeo, matGlow, false);
            lensZ.position.set(0, lanternY, sgn * 0.088);
            targetOffset.add(lensZ);

            const lensX = makeMesh(`switch_lantern_lens_${sgn > 0 ? 'l' : 'r'}`, lensGeo, matGlow, false);
            lensX.rotation.y = Math.PI * 0.5;
            lensX.position.set(sgn * 0.088, lanternY, 0);
            targetOffset.add(lensX);
        }
        lensGeo.dispose();

        addAutoCollider([standBase, standBody, mastMesh, lanternBox], {
            name: 'col_switch_stand',
            type: 'box',
            parentNode: animGroup,
            layer: 'mechanism'
        });
    }

    // 5. Modular Track Port Sockets & Primary Terrain Collider
    addSocket('entry_port', animGroup, [0, L.railTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port', 'rail_port'] });
    addSocket('exit_port', animGroup, [0, L.railTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port', 'rail_port'] });
    addSocket('exit_port_diverge', animGroup, [L.divergeEndX, L.railTopY, L.halfSnap], [0, L.divergeExitYaw, 0], { accepts: ['road_port', 'rail_port'] });

    addAutoCollider([mainBallast, branchBallast, straightRailR, straightRailL], {
        name: 'col_railway_bed',
        type: 'box',
        parentNode: animGroup,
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